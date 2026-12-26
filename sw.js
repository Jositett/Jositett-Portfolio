/* Portfolio Service Worker v2.0.0 — Cache-Poisoning Guarded */
'use strict';

const CACHE_VERSION = '2.0.1';
const CACHE_NAME = 'jositett-portfolio-v' + CACHE_VERSION;

const STATIC_ASSET_PREFIXES = ['/js/', '/css/', '/images/', '/assets/'];
const PRECACHE_URLS = [
  './',
  './index.html',
  './css/style.css?v=2.0.1',
  './js/index.js?v=2.0.1',
  './manifest.webmanifest?v=2.0.1',
  './images/favicon.svg?v=2.0.1',
  './images/jositett-portrait.webp?v=2.0.1',
  './images/jositett-portrait.jpg?v=2.0.1'
];

function isStaticAssetPath(pathname) {
  return STATIC_ASSET_PREFIXES.some((prefix) => pathname.includes(prefix));
}

function isPoisonedStaticResponse(pathname, response) {
  if (!isStaticAssetPath(pathname)) return false;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  return contentType.includes('text/html') || contentType.includes('application/json');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('jositett-portfolio-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/sw.js')) return;

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.ok && !isPoisonedStaticResponse(url.pathname, networkRes)) {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached && !isPoisonedStaticResponse(url.pathname, cached)) {
            return cached;
          }
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
