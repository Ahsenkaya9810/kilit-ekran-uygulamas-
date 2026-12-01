self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => e.respondWith(fetch(e.request).then((r) => { const k = r.clone(); caches.open("k1").then((c) => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request))));
