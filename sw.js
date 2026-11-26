// Keeps the kiosk running when the booth Wi-Fi drops: the page and its files are saved on the iPad.
// Bump the version whenever you publish a change so old copies are cleared.
const CACHE = "blekka-kiosk-v1";
const FILES = [
  "./",
  "./index.html",
  "./fonts.css",
  "./manifest.webmanifest",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/plex-arabic-arabic-400.woff2",
  "./fonts/plex-arabic-arabic-500.woff2",
  "./fonts/plex-arabic-arabic-600.woff2",
  "./fonts/plex-arabic-arabic-700.woff2",
  "./fonts/plex-arabic-latin-400.woff2",
  "./fonts/plex-arabic-latin-500.woff2",
  "./fonts/plex-arabic-latin-600.woff2",
  "./fonts/plex-arabic-latin-700.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.mode === "navigate") {
    // The page: fetch a fresh copy when online, use the saved one after 3 seconds or when offline.
    e.respondWith(new Promise((resolve) => {
      let done = false;
      const finish = (res) => { if (!done && res) { done = true; resolve(res); } };
      const fromCache = () => caches.match("./index.html").then(finish);
      const timer = setTimeout(fromCache, 3000);
      fetch(req)
        .then((res) => {
          clearTimeout(timer);
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
          finish(res);
        })
        .catch(() => { clearTimeout(timer); fromCache().then(() => finish(Response.error())); });
    }));
    return;
  }

  // Fonts, icons and the rest: saved copy first, network otherwise.
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
