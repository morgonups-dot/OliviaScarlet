const CACHE_NAME = 'scarlett-secret-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/Source/css/styles.css',
    '/Source/js/app.js',
    '/Assets/icon.svg'
];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
    e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
