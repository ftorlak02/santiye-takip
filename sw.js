const CACHE = 'santiye-v2';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./santiye-takip.html', './manifest.json', './icon-192.png', './icon-512.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Firebase ve Google istekleri doğrudan ağa gider
  // Önce ağdan dene (güncellemeler hemen gelsin), internet yoksa önbellekten aç
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});