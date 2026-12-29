const CACHE = 'dw-pwa-v27';
const ASSETS = ['./', './index.html', './game.js?v=27', './manifest.json', './icon.svg', './assets/map-bg.jpg', './assets/desk-frame.png', './assets/cash.png', './assets/fuel.png', './assets/ammo.png', './assets/workshop.png', './assets/gas.png', './assets/barricade.png', './assets/sold.png', './assets/assault.png', './assets/truck.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});