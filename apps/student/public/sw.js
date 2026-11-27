/*
 * Service worker (D-050). Makes the app installable and keeps pages a learner has opened available
 * offline. Full chapter downloads arrive in M5 (L-07); this is the foundation.
 *
 * - App shell (navigations): network first, falling back to the cached shell when offline.
 * - Built assets (/assets/*): cache first; file names are content-hashed, so they never go stale.
 * - Learning API (catalog, outline, topic pages): network first, falling back to the last copy.
 * - Images (/v1/media/images/*): cache first; renditions never change.
 * Nothing else is cached: never staff routes, never POSTs, never personal data.
 */
const VERSION = "v1";
const SHELL = `shell-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const DATA = `data-${VERSION}`;
const IMAGES = `images-${VERSION}`;
const LIMITS = { [DATA]: 200, [IMAGES]: 300 };

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(["/", "/manifest.webmanifest", "/favicon.svg"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL, ASSETS, DATA, IMAGES]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** Keeps a cache from growing without bound on small phones: drops the oldest entries. */
async function trim(cacheName) {
  const limit = LIMITS[cacheName];
  if (!limit) return;
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(key);
}

async function networkFirst(request, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) {
      await cache.put(fallbackUrl ?? request, response.clone());
      trim(cacheName);
    }
    return response;
  } catch (error) {
    const cached = await cache.match(fallbackUrl ?? request);
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    await cache.put(request, response.clone());
    trim(cacheName);
  }
  return response;
}

const LEARNING_API = /^\/v1\/(catalog|curricula\/[^/]+\/outline|nodes\/[^/]+)$/;

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request, SHELL, "/"));
  } else if (url.pathname.startsWith("/assets/")) {
    event.respondWith(cacheFirst(request, ASSETS));
  } else if (url.pathname.startsWith("/v1/media/images/")) {
    event.respondWith(cacheFirst(request, IMAGES));
  } else if (LEARNING_API.test(url.pathname)) {
    event.respondWith(networkFirst(request, DATA));
  }
});
