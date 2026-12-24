const CACHE_VERSION = 'ntfd-emt-drugs-v1.0.1';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './data/drugs-data.js',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/ntfd-logo.png',
  './assets/icons/emt7-logo.png',
  './assets/drugs/01-aspirin.jpg',
  './assets/drugs/02-atropine-cardiac.jpg',
  './assets/drugs/03-brilinta.jpg',
  './assets/drugs/04-ntg.jpg',
  './assets/drugs/05-sodium-bicarbonate.jpg',
  './assets/drugs/06-tramadol.jpg',
  './assets/drugs/07-transamin.jpg',
  './assets/drugs/08-epinephrine-ohca.jpg',
  './assets/drugs/09-amiodarone.jpg',
  './assets/drugs/10-d50w.jpg',
  './assets/drugs/11-berotec.jpg',
  './assets/drugs/12-ventolin.jpg',
  './assets/drugs/13-midazolam-seizure.jpg',
  './assets/drugs/14-epinephrine-anaphylaxis.jpg',
  './assets/drugs/15-atropine-dai.jpg',
  './assets/drugs/16-midazolam-dai.jpg',
  './assets/drugs/17-ketamine-dai.jpg',
  './assets/drugs/18-succinylcholine-dai.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('離線狀態下無法載入此資源', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        });
    })
  );
});
