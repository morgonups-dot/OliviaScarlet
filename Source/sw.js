/* Service Worker - Scarlett Secret (Sprint 4) */
const CACHE_NAME = 'scarlett-secret-v1';
const SHELL_ASSETS = ['./catalog.html', './manifest.json', './css/styles.css', './js/app.js', './sw.js'];

self.addEventListener('install', function (e) {
    e.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
        return cache.addAll(SHELL_ASSETS);
    }));
});

self.addEventListener('activate', function (e) {
    e.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }));
});

self.addEventListener('fetch', function (e) {
    if (e.request.method !== 'GET') return;
    e.respondWith(
        caches.match(e.request).then(function (hit) {
            if (hit) return hit;
            return fetch(e.request).then(function (res) {
                if (res && res.ok) {
                    var copy = res.clone();
                    caches.open(CACHE_NAME).then(function (cache) { cache.put(e.request, copy); });
                }
                return res;
            });
        })
    );
});
