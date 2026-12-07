"use strict";
// Qasthra service worker (TypeScript source). Compiled to service.js:
//   tsc service.ts --outFile service.js --module none --target ES2020 --lib ES2020,WebWorker --strict
// Network-first so updates always arrive, cache only as an offline fallback.
/// <reference lib="webworker" />
const sw = self;
const CACHE = 'qasthra-offline-v25';
const SHELL = ['./', 'index.html', 'index.css', 'index.js', 'manifest.webmanifest',
    'Sources/Icons/Qasthra.svg', 'Sources/Icons/Qast.svg', 'Sources/Images/Qasthra-192.png', 'Sources/Images/Qasthra-512.png', 'Sources/Images/Qasthra-maskable-192.png', 'Sources/Images/Qasthra-maskable-512.png', 'Sources/Images/Qasthra.png'];
sw.addEventListener('install', (e) => {
    sw.skipWaiting();
    e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' }))))));
});
sw.addEventListener('activate', (e) => {
    e.waitUntil((async () => {
        for (const k of await caches.keys())
            if (k !== CACHE)
                await caches.delete(k);
        await sw.clients.claim();
    })());
});
sw.addEventListener('fetch', (e) => {
    const r = e.request;
    if (r.method !== 'GET' || r.headers.has('range'))
        return;
    const u = new URL(r.url);
    if (u.origin !== sw.location.origin)
        return; // Supabase, Turnstile, fonts and CDNs are never touched
    e.respondWith((async () => {
        try {
            const media = u.pathname.indexOf('/Sources/') >= 0;
            if (media) {
                const hit0 = await caches.match(r);
                if (hit0) {
                    e.waitUntil(fetch(r, { cache: 'no-cache' })
                        .then((x) => x.status === 200 ? caches.open(CACHE).then((c) => c.put(r, x)) : undefined)
                        .catch(() => { }));
                    return hit0;
                }
            }
            const res = await fetch(r, { cache: media ? 'default' : 'no-cache' });
            if (res.status === 200) {
                const c = await caches.open(CACHE);
                c.put(r.mode === 'navigate' ? 'index.html' : r, res.clone()).catch(() => { });
            }
            return res;
        }
        catch (err) {
            const hit = await caches.match(r, { ignoreSearch: true });
            if (hit)
                return hit;
            if (r.mode === 'navigate') {
                const home = (await caches.match('index.html')) || (await caches.match('./'));
                if (home)
                    return home;
            }
            return Response.error();
        }
    })());
});
