const CACHE_NAME = "tienganh-v10-mobile-fix";

const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=99",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./data/lop1.js",
  "./data/lop2.js",
  "./data/lop3.js",
  "./data/lop4.js",
  "./data/lop5.js",
  "./data/lop6.js",
  "./data/lop7.js",
  "./data/lop8.js",
  "./data/lop9.js",
  "./data/topics.js",
  "./data/ipa.js"
];

function isNetworkFirstRequest(url) {
  const href = url.href.toLowerCase();
  const host = url.hostname.toLowerCase();
  return (
    host.includes("firebase") ||
    host.includes("firebaseio.com") ||
    host.includes("firebasedatabase.app") ||
    host.includes("googleapis.com") ||
    host.includes("gstatic.com") ||
    host.includes("accounts.google.com") ||
    href.includes("/__/auth/")
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Network-first for Firebase Auth, Realtime Database, and Google APIs
  if (isNetworkFirstRequest(url)) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req))
    );
    return;
  }

  // Only cache same-origin static assets (Cache-first for instant load & offline study)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((networkResp) => {
          if (networkResp && networkResp.status === 200) {
            const copy = networkResp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkResp;
        });
      })
    );
  }
});
