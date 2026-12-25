const CACHE_VERSION = 'ntfd-emt-drugs-v1.0.4';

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

const STATIC_MEDIA_RE = /\.(?:jpg|jpeg|png|webp|svg|ico)$/i;
const NETWORK_TIMEOUT_MS = 2000;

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

function fetchAndCache(request) {
  return fetch(request, { cache: 'no-cache' }).then((response) => {
    if (response && response.status === 200 && response.type === 'basic') {
      const copy = response.clone();
      caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
    }
    return response;
  });
}

function matchCacheFallback(request) {
  return caches.match(request, { ignoreSearch: true }).then((cached) => {
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return caches.match('./index.html').then((idx) => (
        idx || new Response('離線狀態下無法載入頁面', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        })
      ));
    }
    return new Response('離線狀態下無法載入此資源', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  });
}

function networkFirstWithTimeout(request, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (resp) => {
      if (settled) return;
      settled = true;
      resolve(resp);
    };

    const timer = setTimeout(() => {
      matchCacheFallback(request).then(finish);
    }, timeoutMs);

    fetchAndCache(request)
      .then((resp) => {
        clearTimeout(timer);
        if (resp && resp.ok) {
          finish(resp);
        } else {
          matchCacheFallback(request).then(finish);
        }
      })
      .catch(() => {
        clearTimeout(timer);
        matchCacheFallback(request).then(finish);
      });
  });
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Static photos & icons: Cache-First for instant offline speed
  if (STATIC_MEDIA_RE.test(url.pathname)) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetchAndCache(event.request).catch(() => matchCacheFallback(event.request));
      })
    );
    return;
  }

  // HTML, CSS, JS, Data: Network-First (2s timeout) -> Cache Fallback
  event.respondWith(networkFirstWithTimeout(event.request, NETWORK_TIMEOUT_MS));
});
