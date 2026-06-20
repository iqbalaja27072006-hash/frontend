self.addEventListener("install", event => {

    console.log("Service Worker Installed");

});

self.addEventListener("activate", event => {

    console.log("Service Worker Activated");

});

self.addEventListener("fetch", event => {

});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker berhasil didaftarkan!', reg))
            .catch(err => console.log('Registrasi Service Worker gagal:', err));
    });
}
const CACHE_NAME = 'profil-cache-v1';
const assetsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/manifest.json'
];

// Tahap Install: Menyimpan aset ke cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(assetsToCache);
        })
    );
});

// Tahap Fetch: Mengambil aset dari cache jika offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            return cachedResponse || fetch(event.request);
        })
    );
});