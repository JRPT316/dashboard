/**
 * ═══════════════════════════════════════════════════════
 * ByteRaptor Solutions — Learning Dashboard
 * Service Worker v1.0.0
 * ═══════════════════════════════════════════════════════
 *
 * Responsibilities:
 *  1. Pre-cache all critical app assets on install
 *  2. Serve cached assets when offline (Cache-First strategy)
 *  3. Network-first for Google Fonts and CDN scripts
 *  4. Clean up old caches on activation
 *
 * Strategy: Cache-First for app shell, Network-First for CDN
 */

const CACHE_NAME     = 'byteraptordash-v1.0.0';
const CDN_CACHE_NAME = 'byteraptordash-cdn-v1.0.0';

// ── App shell assets to pre-cache on install ──────────────
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

// ── CDN resources (Chart.js, Google Fonts) ────────────────
const CDN_URLS = [
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js',
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:wght@400;700&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap',
];

// ── INSTALL: Pre-cache app shell ──────────────────────────
self.addEventListener('install', event => {
  console.log('[SW] Installing ByteRaptor Dashboard v1.0.0');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[SW] Pre-caching app shell');
        return cache.addAll(APP_SHELL);
      })
      .then(() => {
        // Pre-cache CDN resources separately so failures don't block install
        return caches.open(CDN_CACHE_NAME).then(cache =>
          Promise.allSettled(CDN_URLS.map(url => cache.add(url)))
        );
      })
      .then(() => self.skipWaiting()) // Activate immediately
  );
});

// ── ACTIVATE: Delete old caches ───────────────────────────
self.addEventListener('activate', event => {
  console.log('[SW] Activating — cleaning up old caches');
  const validCaches = [CACHE_NAME, CDN_CACHE_NAME];
  event.waitUntil(
    caches.keys()
      .then(cacheNames =>
        Promise.all(
          cacheNames
            .filter(name => !validCaches.includes(name))
            .map(name => {
              console.log('[SW] Deleting old cache:', name);
              return caches.delete(name);
            })
        )
      )
      .then(() => self.clients.claim()) // Take control immediately
  );
});

// ── FETCH: Serve from cache / network ─────────────────────
self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // ── Google Fonts & CDN: Network-first, fallback to cache ──
  if (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdnjs.cloudflare.com')
  ) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          // Clone and store in CDN cache for offline fallback
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CDN_CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Network failed — serve from CDN cache
          return caches.match(event.request);
        })
    );
    return;
  }

  // ── App Shell: Cache-first, fallback to network ───────────
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          // Serve from cache immediately
          return cachedResponse;
        }
        // Not in cache — fetch from network and cache it
        return fetch(event.request).then(networkResponse => {
          if (networkResponse && networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return networkResponse;
        });
      })
      .catch(() => {
        // Both cache and network failed — serve offline fallback
        return caches.match('./index.html');
      })
  );
});
