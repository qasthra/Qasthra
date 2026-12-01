// Qasthra service worker: network-first so updates always arrive, cache only as an offline fallback.
const CACHE = 'qasthra-offline-v14';
const SHELL = ['./', 'index.html', 'style.css', 'crypt.js', 'script.js', 'pwa.js', 'manifest.webmanifest',
               'Sources/Icons/Qasthra.svg', 'Sources/Icons/Qast.svg', 'Sources/Images/Qasthra-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' }))))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // Supabase, Turnstile, fonts and CDNs are never touched
  e.respondWith((async () => {
    try {
      const media = u.pathname.indexOf('/Sources/') >= 0;
      if (media) { const hit0 = await caches.match(r); if (hit0) { e.waitUntil(fetch(r, { cache: 'no-cache' }).then(x => x.status === 200 ? caches.open(CACHE).then(c => c.put(r, x)) : 0).catch(() => {})); return hit0; } }
      const res = await fetch(r, { cache: media ? 'default' : 'no-cache' });
      if (res.status === 200) {
        const c = await caches.open(CACHE);
        c.put(r.mode === 'navigate' ? 'index.html' : r, res.clone()).catch(() => {});
      }
      return res;
    } catch (err) {
      const hit = await caches.match(r, { ignoreSearch: true });
      if (hit) return hit;
      if (r.mode === 'navigate') {
        const home = (await caches.match('index.html')) || (await caches.match('./'));
        if (home) return home;
      }
      return Response.error();
    }
  })());
});
