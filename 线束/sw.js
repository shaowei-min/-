const CACHE = 'harness-app-v2';
const ASSETS = [
  './线束产线管理系统.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        try {
          const copy = res.clone();
          if (res.ok) caches.open(CACHE).then(c => c.put(e.request, copy));
        } catch (_) {}
        return res;
      }).catch(() => caches.match('./线束产线管理系统.html'));
    })
  );
});
