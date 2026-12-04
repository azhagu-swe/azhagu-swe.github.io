const CACHE_VERSION = "2026.12.04";
const OFFLINE_CACHE = `portfolio-offline-${CACHE_VERSION}`;
const PAGES_CACHE = `portfolio-pages-${CACHE_VERSION}`;
const STATIC_CACHE = `portfolio-static-${CACHE_VERSION}`;
const ASSETS_CACHE = `portfolio-assets-${CACHE_VERSION}`;
const OFFLINE_URL = "/offline.html";

const ACTIVE_CACHES = new Set([
    OFFLINE_CACHE,
    PAGES_CACHE,
    STATIC_CACHE,
    ASSETS_CACHE,
]);

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(OFFLINE_CACHE)
            .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => !ACTIVE_CACHES.has(key))
                        .map((key) => caches.delete(key))
                )
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener("message", (event) => {
    if (event.data && event.data.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});

async function networkFirst(request, cacheName, fallbackUrl) {
    const cache = await caches.open(cacheName);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
        const response = await fetch(request, {
            cache: "no-cache",
            signal: controller.signal,
        });
        clearTimeout(timeoutId);

        if (response && response.ok && response.type === "basic") {
            cache.put(request, response.clone());
            return response;
        }

        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        return response;
    } catch {
        clearTimeout(timeoutId);
        const cached = await cache.match(request, { ignoreSearch: true });
        if (cached) return cached;
        if (fallbackUrl) {
            const offline = await caches.match(fallbackUrl);
            if (offline) return offline;
        }
        return Response.error();
    }
}

async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
        const response = await fetch(request);
        if (response && response.ok && response.type === "basic") {
            cache.put(request, response.clone());
        }
        return response;
    } catch {
        return Response.error();
    }
}

async function staleWhileRevalidate(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    const networkPromise = fetch(request)
        .then((response) => {
            if (response && response.ok && response.type !== "opaque") {
                cache.put(request, response.clone());
            }
            return response;
        })
        .catch(() => undefined);

    return cached || (await networkPromise) || Response.error();
}

self.addEventListener("fetch", (event) => {
    const { request } = event;
    if (request.method !== "GET") return;

    const url = new URL(request.url);
    if (url.protocol !== "http:" && url.protocol !== "https:") return;

    // Never intercept or cache future API / AI Agent endpoints
    if (url.origin === self.location.origin && url.pathname.startsWith("/api/")) {
        return;
    }

    // Navigation requests: Network-first so GitHub Pages deploys take effect immediately
    if (request.mode === "navigate") {
        event.respondWith(networkFirst(request, PAGES_CACHE, OFFLINE_URL));
        return;
    }

    // Machine-readable feeds, search index, and SW itself: never serve stale
    if (
        url.origin === self.location.origin &&
        (url.pathname === "/sw.js" ||
            url.pathname === "/llms.txt" ||
            url.pathname === "/llms-full.txt" ||
            url.pathname === "/rss.xml" ||
            url.pathname === "/sitemap.xml" ||
            url.pathname === "/search-index.json" ||
            url.pathname === "/resume.json")
    ) {
        event.respondWith(
            fetch(request, { cache: "no-cache" }).catch(
                async () => (await caches.match(request)) || Response.error()
            )
        );
        return;
    }

    // Content-hashed Next.js build assets: Cache-first, purged on new CACHE_VERSION activate
    if (url.origin === self.location.origin && url.pathname.startsWith("/_next/static/")) {
        event.respondWith(cacheFirst(request, STATIC_CACHE));
        return;
    }

    // Images, icons, and PDFs: Stale-while-revalidate under versioned ASSETS_CACHE
    if (
        url.origin === self.location.origin &&
        /\.(?:png|jpg|jpeg|svg|gif|webp|ico|woff2?|pdf)$/i.test(url.pathname)
    ) {
        event.respondWith(staleWhileRevalidate(request, ASSETS_CACHE));
        return;
    }
});
