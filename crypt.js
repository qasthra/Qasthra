// crypt.js -- Qasthra browser encryption (AES-256-GCM, key kept non-extractable in IndexedDB).
// Loads before script.js: decrypts saved browsing data into memory, then starts script.js.
(() => {
  const KEYS = ['hist', 'saved', 'worlds', 'outbox'], P = 'qb:', F = 'enc1.', mem = {}, run = {};
  let on = false, kp = null, lost = 0;
  const lg = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const ls = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  const unb = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const rq = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const idb = () => new Promise((ok, no) => { const r = indexedDB.open('qcrypt', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const key = (make) => {
    if (kp) return kp;
    kp = (async () => {
      const d = await idb();
      try {
        let k = await rq(d.transaction('k').objectStore('k').get('main'));
        if (!k && make) {
          k = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
          await rq(d.transaction('k', 'readwrite').objectStore('k').put(k, 'main'));
        }
        if (!k) throw new Error('no key');
        return k;
      } finally { d.close(); }
    })();
    kp.catch(() => { kp = null; });
    return kp;
  };
  const isE = (t) => typeof t === 'string' && t.indexOf(F) === 0;
  const enc = async (t) => {
    const k = await key(true), iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(t)));
    return F + b64(iv) + '.' + b64(c);
  };
  const dec = async (t) => {
    const p = String(t).slice(F.length).split('.'), k = await key(false);
    return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb(p[0]) }, k, unb(p[1])));
  };
  // write one stored key encrypted; writes are queued so the newest data always lands last
  const persist = (k) => {
    run[k] = (run[k] || Promise.resolve()).then(async () => {
      if (!on || mem[k] == null) return;
      const v = await enc(mem[k]);
      if (on && mem[k] != null) ls(P + k, v);
    }).catch(() => {});
  };
  window.QCRYPT = {
    get: (k) => (KEYS.indexOf(k) < 0 ? lg(P + k) : mem[k] == null ? null : mem[k]),
    set: (k, v) => {
      if (KEYS.indexOf(k) < 0) { ls(P + k, v); return; }
      mem[k] = v;
      if (on) persist(k); else ls(P + k, v);
    },
    mode: (v) => {
      on = !!v;
      KEYS.forEach((k) => { if (mem[k] == null) return; if (on) persist(k); else ls(P + k, mem[k]); });
    },
    wipe: () => { KEYS.forEach((k) => { delete mem[k]; }); },
    e: async (t) => (on && t ? enc(String(t)) : t),
    d: async (t) => (isE(t) ? dec(t) : t),
    rows: async (rs) => {
      for (const r of rs || []) {
        for (const f of ['title', 'q']) {
          if (!isE(r[f])) continue;
          try { r[f] = await dec(r[f]); } catch (e) { r.bad = true; }
        }
      }
    },
  };
  const start = () => { const s = document.createElement('script'); s.src = 'script.js'; s.async = false; document.body.appendChild(s); };
  (async () => {
    try {
      let m = null;
      try { m = JSON.parse(lg(P + 'acstatus')); } catch (e) {}
      on = m === 'Encrypted' || m === 'Private';
      for (const k of KEYS) {
        const raw = lg(P + k);
        if (isE(raw)) { try { mem[k] = await dec(raw); } catch (e) { if (e && (e.message === 'no key' || e.name === 'OperationError')) { lost = 1; try { localStorage.removeItem(P + k); } catch (e2) {} } } } else if (raw != null) mem[k] = raw;
      }
      if (on) KEYS.forEach((k) => { if (mem[k] != null && !isE(lg(P + k))) persist(k); });
    } catch (e) {}
    window.QCRYPT.lost = lost;
    start();
  })();
})();
