// Service worker: makes the app work offline.
// App files: network first (so updates arrive immediately), cache as fallback.
// Word recordings (audio/): cache first — they never change.

const CACHE = 'duotingo-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isLibrary = url.hostname === 'cdn.jsdelivr.net'; // the Supabase client library (versioned, safe to cache)
  if (url.origin !== self.location.origin && !isLibrary) return; // Supabase API calls go straight to the network

  if (url.pathname.includes('/audio/') || isLibrary) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw new Error('Offline and not cached');
    }
  })());
});
