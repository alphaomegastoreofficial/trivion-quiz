"use strict";

/* =========================================================
   TRIVION SERVICE WORKER
   Developed by Alpha Omega Store

   Offline policy:
   - Cache only the explicit application-shell allowlist.
   - Never cache cross-origin, redirected, opaque, or invalid
     responses.
   - Cached question data is for offline play only. It is not
     authoritative for accounts, scores, or global rankings.
========================================================= */

const CACHE_NAME = "trivion-cache-v5";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./src/css/style.css",
  "./src/js/app.js",
  "./data/questions.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

const SCOPE_URL = new URL(self.registration.scope);
const APP_URLS = APP_FILES.map((path) => new URL(path, SCOPE_URL));
const APP_URL_SET = new Set(APP_URLS.map((url) => url.href));
const QUESTION_BANK_URL = new URL("./data/questions.json", SCOPE_URL).href;
const INDEX_URL = new URL("./index.html", SCOPE_URL).href;

const MIME_RULES = [
  { test: (path) => path.endsWith(".html") || path.endsWith("/"), types: ["text/html"] },
  { test: (path) => path.endsWith(".css"), types: ["text/css"] },
  {
    test: (path) => path.endsWith(".js"),
    types: ["text/javascript", "application/javascript"]
  },
  {
    test: (path) => path.endsWith(".json"),
    types: ["application/json", "application/manifest+json"]
  },
  { test: (path) => path.endsWith(".png"), types: ["image/png"] }
];

function isWithinAppScope(url) {
  return (
    url.origin === SCOPE_URL.origin &&
    url.pathname.startsWith(SCOPE_URL.pathname)
  );
}

function hasExpectedContentType(url, response) {
  const rule = MIME_RULES.find((item) => item.test(url.pathname));

  if (!rule) return false;

  const contentType = (response.headers.get("content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();

  return rule.types.includes(contentType);
}

function isSafeCacheResponse(response, requestedUrl) {
  if (!response || response.status !== 200 || !response.ok) return false;
  if (response.redirected) return false;
  if (response.type === "opaque" || response.type === "opaqueredirect") {
    return false;
  }

  const requested = new URL(requestedUrl);
  const finalUrl = response.url ? new URL(response.url) : requested;

  if (!isWithinAppScope(requested) || !isWithinAppScope(finalUrl)) {
    return false;
  }

  return hasExpectedContentType(requested, response);
}

async function cacheValidatedResponse(cache, requestUrl, response) {
  if (!isSafeCacheResponse(response, requestUrl)) return false;

  await cache.put(requestUrl, response.clone());
  return true;
}

async function fetchAndValidate(requestUrl) {
  const response = await fetch(requestUrl, {
    method: "GET",
    credentials: "same-origin",
    redirect: "follow",
    cache: "no-cache"
  });

  if (!isSafeCacheResponse(response, requestUrl)) {
    throw new Error("TRIVION rejected an invalid or redirected resource.");
  }

  return response;
}

async function precacheApplicationShell() {
  const cache = await caches.open(CACHE_NAME);

  for (const url of APP_URLS) {
    const response = await fetchAndValidate(url.href);
    await cache.put(url.href, response);
  }
}

async function getCachedOrOfflineResponse(cacheUrl, fallbackText) {
  const cached = await caches.match(cacheUrl);

  if (cached) return cached;

  return new Response(fallbackText, {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      await precacheApplicationShell();
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith("trivion-cache-") && name !== CACHE_NAME
          )
          .map((name) => caches.delete(name))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);

  if (!isWithinAppScope(requestUrl)) return;

  // Only app-shell files and navigations are handled by this worker.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetchAndValidate(request.url);

          // Cache only the known app entry point, not arbitrary routes.
          if (requestUrl.pathname === new URL(INDEX_URL).pathname) {
            const cache = await caches.open(CACHE_NAME);
            await cacheValidatedResponse(cache, INDEX_URL, response);
          }

          return response;
        } catch (error) {
          return getCachedOrOfflineResponse(
            INDEX_URL,
            "TRIVION is offline and the application shell is not cached."
          );
        }
      })()
    );

    return;
  }

  const normalizedUrl = new URL(requestUrl.href);
  normalizedUrl.search = "";
  normalizedUrl.hash = "";

  if (!APP_URL_SET.has(normalizedUrl.href)) return;

  if (normalizedUrl.href === QUESTION_BANK_URL) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetchAndValidate(QUESTION_BANK_URL);
          const cache = await caches.open(CACHE_NAME);
          await cacheValidatedResponse(cache, QUESTION_BANK_URL, response);
          return response;
        } catch (error) {
          return getCachedOrOfflineResponse(
            QUESTION_BANK_URL,
            JSON.stringify({
              success: false,
              message: "Question data is unavailable offline."
            })
          );
        }
      })()
    );

    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(normalizedUrl.href);
      if (cached) return cached;

      try {
        const response = await fetchAndValidate(normalizedUrl.href);
        const cache = await caches.open(CACHE_NAME);
        await cacheValidatedResponse(cache, normalizedUrl.href, response);
        return response;
      } catch (error) {
        return new Response("TRIVION resource is unavailable offline.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })()
  );
});
