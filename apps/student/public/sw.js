/*
 * Service worker (D-050). Makes the app installable and keeps pages a learner has opened available
 * offline alongside downloaded chapter packs (L-07, M5).
 *
 * - Build-time lists in /sw-precache.json (D-156): `core` (the shell and the scripts, styles and
 *   font every page loads, which the visit has just downloaded anyway) is warmed during install,
 *   so a first visit costs no extra data. `full` (every route, the PDF reader, the maths fonts) is
 *   warmed only when the learner saves a chapter for offline use ("warm-offline" message).
 *   Each build stamps BUILD below, so a deploy installs a fresh worker that drops stale assets.
 * - App shell (navigations): network first, falling back to the cached shell when offline.
 * - Built assets (/assets/*): cache first; file names are content-hashed, so they never go stale.
 * - Learning API (catalog, outline, topic/chapter packs, practice, mocks): network first with cached fallback.
 * - Images (/v1/media/images/*): cache first; renditions never change.
 * Nothing else is cached: never staff routes, never POSTs, never personal data.
 */
const VERSION = "v1";
// Replaced with the build's precache version by vite.config.ts, so every deploy updates the worker.
const BUILD = "dev";
const SHELL = `shell-${VERSION}`;
const ASSETS = `assets-${VERSION}`;
const DATA = `data-${VERSION}`;
const IMAGES = `images-${VERSION}`;
const LIMITS = { [DATA]: 200, [IMAGES]: 300 };
const FALLBACK_SHELL_URLS = ["/", "/manifest.webmanifest", "/favicon.svg"];

/** The build's precache lists, or a minimal shell when offline or in development. */
async function readManifest() {
  try {
    const res = await fetch(`/sw-precache.json?build=${BUILD}`, { cache: "no-store" });
    if (res.ok) {
      const manifest = await res.json();
      const core = Array.isArray(manifest.core) ? manifest.core : manifest.urls;
      if (Array.isArray(core) && core.length > 0) {
        return { core, full: Array.isArray(manifest.full) ? manifest.full : core };
      }
    }
  } catch {
    // Offline during install, or development without a manifest.
  }
  return null;
}

async function warm(urls) {
  const shellUrls = urls.filter((u) => !u.startsWith("/assets/"));
  const assetUrls = urls.filter((u) => u.startsWith("/assets/"));
  const [shellCache, assetsCache] = await Promise.all([caches.open(SHELL), caches.open(ASSETS)]);
  // One by one, skipping what is cached: a failed file never stops the rest.
  await Promise.all([
    ...shellUrls.map((u) => shellCache.add(u).catch(() => {})),
    ...assetUrls.map(async (u) => {
      if (await assetsCache.match(u)) return;
      await assetsCache.add(u).catch(() => {});
    }),
  ]);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    readManifest()
      .then((m) => warm(m ? m.core : FALLBACK_SHELL_URLS))
      .then(() => self.skipWaiting()),
  );
});

/** Drops hashed assets earlier builds left behind, which would otherwise pile up on small phones. */
async function pruneAssets() {
  const manifest = await readManifest();
  if (!manifest) return;
  const keep = new Set(manifest.full);
  const cache = await caches.open(ASSETS);
  for (const key of await cache.keys()) {
    if (!keep.has(new URL(key.url).pathname)) await cache.delete(key);
  }
}

/** The page asks for everything needed offline once the learner saves a chapter (D-156). */
self.addEventListener("message", (event) => {
  if (event.data?.type !== "warm-offline") return;
  const reply = event.ports?.[0];
  event.waitUntil(
    readManifest()
      .then((m) => (m ? warm(m.full) : undefined))
      .then(
        () => reply?.postMessage({ ok: true }),
        () => reply?.postMessage({ ok: false }),
      ),
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL, ASSETS, DATA, IMAGES]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => pruneAssets().catch(() => {}))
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
  /^\/v1\/(blog(?:\/[a-z0-9-]+)?|catalog(?:\/subjects)?|curricula\/[^/]+\/outline|nodes\/[^/]+(?:\/practice)?|packs\/chapters\/[^/]+|mocks(?:\/[^/]+)?)$/;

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
