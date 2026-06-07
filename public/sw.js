const CACHE_VERSION = "accessibility-demo-v1";

const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGE_CACHE = `${CACHE_VERSION}-pages`;

const APP_SHELL = [
  "/",
  "/offline",
  "/features",
  "/playground",
  "/manifest.webmanifest",
];

// -----------------------------
// INSTALL
// -----------------------------
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await cache.addAll(APP_SHELL);
      self.skipWaiting();
    })
  );
});

// -----------------------------
// ACTIVATE
// -----------------------------
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter((key) => !key.startsWith(CACHE_VERSION))
          .map((key) => caches.delete(key))
      );
      self.clients.claim();
    })
  );
});

// -----------------------------
// FETCH STRATEGY
// -----------------------------
self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // External requests → network first
  if (url.origin !== self.location.origin) {
    event.respondWith(networkFirst(request));
    return;
  }

  // HTML navigation → page strategy
  if (
    request.mode === "navigate" ||
    request.headers.get("accept")?.includes("text/html")
  ) {
    event.respondWith(pageStrategy(request));
    return;
  }

  // Static assets → cache first
  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Default → network first
  event.respondWith(networkFirst(request));
});

// -----------------------------
// HELPERS
// -----------------------------
function isStaticAsset(path) {
  return (
    path.startsWith("/_next/") ||
    path.endsWith(".css") ||
    path.endsWith(".js") ||
    path.endsWith(".png") ||
    path.endsWith(".jpg") ||
    path.endsWith(".jpeg") ||
    path.endsWith(".webp") ||
    path.endsWith(".svg") ||
    path.endsWith(".ico") ||
    path.endsWith(".webmanifest")
  );
}

// -----------------------------
// CACHE FIRST (assets)
// -----------------------------
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  const cache = await caches.open(STATIC_CACHE);
  cache.put(request, response.clone());

  return response;
}

// -----------------------------
// NETWORK FIRST (API / dynamic)
// -----------------------------
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(STATIC_CACHE);
    cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await caches.match(request);
    return cached || caches.match("/offline");
  }
}

// -----------------------------
// PAGE STRATEGY (important fix)
// -----------------------------
async function pageStrategy(request) {
  try {
    const response = await fetch(request);
    const cache = await caches.open(PAGE_CACHE);
    cache.put(request, response.clone());
    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;

    const home = await caches.match("/");
    return home || caches.match("/offline");
  }
}