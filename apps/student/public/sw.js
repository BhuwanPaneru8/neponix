/*
 * Service worker (D-050). Makes the app installable and keeps pages a learner has opened available
 * offline alongside downloaded chapter packs (L-07, M5).
 *
 * - Build-time shell + hashed entry assets (/sw-precache.json): warmed during install for instant
 *   first-visit offline resilience.
 * - App shell (navigations): network first, falling back to the cached shell when offline.
 * - Built assets (/assets/*): cache first; file names are content-hashed, so they never go stale.
 * - Learning API (catalog, outline, topic/chapter packs, practice, mocks): network first with cached fallback.
 * - Images (/v1/media/images/*): cache first; renditions never change.
 * Nothing else is cached: never staff routes, never POSTs, never personal data.
 */
const VERSION = "v1";
const SHELL = `shell-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const DATA = `data-${VERSION}`;
const IMAGES = `images-${VERSION}`;
const LIMITS = { [DATA]: 200, [IMAGES]: 300 };
const FALLBACK_SHELL_URLS = ["/", "/manifest.webmanifest", "/favicon.svg"];

async function warmPrecache() {
  let urls = FALLBACK_SHELL_URLS;
  try {
    const manifestRes = await fetch("/sw-precache.json", { cache: "no-store" });
    if (manifestRes.ok) {
      const manifest = await manifestRes.json();
      if (Array.isArray(manifest.urls) && manifest.urls.length > 0) {
        urls = manifest.urls;
      }
    }
  } catch {
    // Offline during install or dev mode without manifest: fall back to static shell entries.
  }

  const shellUrls = urls.filter((u) => !u.startsWith("/assets/"));
  const assetUrls = urls.filter((u) => u.startsWith("/assets/"));
  const [shellCache, assetsCache] = await Promise.all([caches.open(SHELL), caches.open(ASSETS)]);
  await Promise.all([
    shellUrls.length > 0 ? shellCache.addAll(shellUrls).catch(() => {}) : Promise.resolve(),
    assetUrls.length > 0 ? assetsCache.addAll(assetUrls).catch(() => {}) : Promise.resolve(),
  ]);
}

self.addEventListener("install", (event) => {
  event.waitUntil(warmPrecache().then(() => self.skipWaiting()));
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

async function safePut(cache, key, response) {
  try {
    await cache.put(key, response);
  } catch {
    // Storage quota exceeded: keep serving the network response without crashing the fetch.
  }
}

async function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function networkFirst(event, request, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(fallbackUrl ?? request, { ignoreVary: true });
  try {
    // On slow 3G "lie-fi", avoid stalling forever when a cached copy is already available.
    const response = cached ? await fetchWithTimeout(request, 4000) : await fetch(request);
    if (response.ok) {
      await safePut(cache, fallbackUrl ?? request, response.clone());
      event.waitUntil(trim(cacheName));
    } else if (response.status >= 500 && cached) {
      return cached;
    }
    return response;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(event, request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, { ignoreVary: true });
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    await safePut(cache, request, response.clone());
    event.waitUntil(trim(cacheName));
  }
  return response;
}

const LEARNING_API =
  /^\/v1\/(catalog|curricula\/[^/]+\/outline|nodes\/[^/]+(?:\/practice)?|packs\/chapters\/[^/]+|mocks(?:\/[^/]+)?)$/;

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(event, request, SHELL, "/"));
  } else if (url.pathname.startsWith("/assets/")) {
    event.respondWith(cacheFirst(event, request, ASSETS));
  } else if (url.pathname.startsWith("/v1/media/images/")) {
    event.respondWith(cacheFirst(event, request, IMAGES));
  } else if (LEARNING_API.test(url.pathname)) {
    event.respondWith(networkFirst(event, request, DATA));
  }
});
