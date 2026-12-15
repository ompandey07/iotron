const SHELL_CACHE = 'iotron-shell-v1';
const RUNTIME_CACHE = 'iotron-runtime-v1';

const SHELL_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './Logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/lucide@0.383.0/dist/umd/lucide.min.js',
  'https://cdn.jsdelivr.net/npm/avr8js@0.21.1/+esm'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE);
      await shell.addAll(SHELL_ASSETS);

      const runtime = await caches.open(RUNTIME_CACHE);
      await Promise.allSettled(
        CDN_ASSETS.map(async (url) => {
          const res = await fetch(url, { mode: 'cors' });
          if (res.ok) await runtime.put(url, res);
        })
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) {
        cache.put(request, res.clone());
      }
      return res;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }

  const networkRes = await networkPromise;
  if (networkRes) return networkRes;

  throw new Error('Network unavailable and no cached response');
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Never intercept compiler API requests
  if (url.hostname === 'hexi.wokwi.com') return;

  // Navigation requests: serve cached app shell immediately and revalidate,
  // falling back to offline.html if not cached and offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(SHELL_CACHE);
        const cached =
          (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match('./index.html')) ||
          (await cache.match('./'));

        const networkFetch = fetch(request)
          .then((res) => {
            if (res && res.ok) {
              cache.put('./index.html', res.clone());
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }

        const networkRes = await networkFetch;
        if (networkRes) return networkRes;

        return (await cache.match('./offline.html')) || Response.error();
      })()
    );
    return;
  }

  // Same-origin static assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      staleWhileRevalidate(request, SHELL_CACHE).catch(async () => {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match(request)) || Response.error();
      })
    );
    return;
  }

  // Trusted CDN libraries (lucide, avr8js, esm dependencies)
  if (url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(
      staleWhileRevalidate(request, RUNTIME_CACHE).catch(() => Response.error())
    );
  }
});
