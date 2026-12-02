# i button: leaves the author line and sits at the far top right of the title row
/replace(script.js|const au = el('p', 'qd-au', 'Author: ' + x.author), ib = el('button', 'qd-i'); ib.type = 'button'; ib.setAttribute('aria-label', 'Information'); ib.setAttribute('aria-haspopup', 'true'); ib.setAttribute('aria-expanded', 'false'); ib.innerHTML = '<span aria-hidden="true">i</span>'; au.appendChild(ib); sc.appendChild(au);|sc.appendChild(el('p', 'qd-au', 'Author: ' + x.author));)
/replace(script.js|const h = el('div', 'qd-h');|const ib = el('button', 'qd-i'); ib.type = 'button'; ib.setAttribute('aria-label', 'Information'); ib.setAttribute('aria-haspopup', 'true'); ib.setAttribute('aria-expanded', 'false'); ib.innerHTML = '<span aria-hidden="true">i</span>'; const h = el('div', 'qd-h');)
/replace(script.js|if (can) h.appendChild(mkVote()); sc.appendChild(h);|if (can) h.appendChild(mkVote()); h.appendChild(ib); sc.appendChild(h);)
/replace(style.css|.qd-i{display:inline-block;margin:-4px 0 -4px 2px;|.qd-i{flex:none;display:block;margin:2px -6px 0 0;)
/replace(style.css|font:italic 600 1em/1 Georgia|font:italic 600 14px/1 Georgia)
/replace(style.css|-webkit-tap-highlight-color:transparent;vertical-align:baseline}|-webkit-tap-highlight-color:transparent})
# Article spacing: even gaps now that the tags row is gone
/replace(style.css|.qd-au{margin:2px 0 10px;|.qd-au{margin:2px 0 14px;)
/replace(style.css|.qd-ds{margin:0 0 12px;|.qd-ds{margin:0 0 16px;)
# Cache: results per search term kept in memory for 1 hour, cleared on sign in or out
/replace(script.js|const ls = el('div', 'qd-ls'); rows.forEach((x) => ls.appendChild(card(x, can && !x.mine))); const ld0 = p.querySelector('.qd-ld'); if (ld0) ld0.remove(); const old = p.querySelector('.qd-in'); if (old) old.remove(); p.classList.add('qd-r'); p.appendChild(ls); };|if (CACHE.size > 50) CACHE.delete(CACHE.keys().next().value); CACHE.set(t, { at: Date.now(), rows: rows, can: can }); mount(p, rows, can); };)
/replace(script.js|let rows = null; try { const r = await window.db.rpc('browse_qasdats'|const hit = CACHE.get(t); if (hit && Date.now() - hit.at < TTL) { if (!p.isConnected) return; if (!hit.rows.length) { idle(p); return; } mount(p, hit.rows, hit.can); return; } let rows = null; try { const r = await window.db.rpc('browse_qasdats')
/replace(script.js|rows = r.error ? null : r.data; } catch (e) {}|rows = r.error ? null : r.data; } catch (e) {} const okq = Array.isArray(rows);)
/replace(script.js|if (!rows.length && p.isConnected) { idle(p); return; }|if (!rows.length && p.isConnected) { if (okq) CACHE.set(t, { at: Date.now(), rows: [], can: false }); idle(p); return; })
/replace(script.js|const idle = (p) => {|const CACHE = new Map(), TTL = 3600000; (function w() { if (window.db && window.db.auth) window.db.auth.onAuthStateChange(() => CACHE.clear()); else setTimeout(w, 400); })(); const mount = (p, rows, can) => { const ls = el('div', 'qd-ls'); rows.forEach((x) => ls.appendChild(card(x, can && !x.mine))); const ld0 = p.querySelector('.qd-ld'); if (ld0) ld0.remove(); const old = p.querySelector('.qd-in'); if (old) old.remove(); p.classList.add('qd-r'); p.appendChild(ls); }; const idle = (p) => {)
