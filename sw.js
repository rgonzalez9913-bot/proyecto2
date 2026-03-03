const CACHE_NAME = 'borderflow-cache-v3';
const urlsToCache = [
    './',
    './index.html',
    './style.css',
    './mobile.css',
    './app.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
    'https://unpkg.com/lucide@latest'
];

self.addEventListener('install', event => {
    self.skipWaiting(); // Obliga al Service Worker a instalarse de inmediato y derrocar a la versión anterior
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('activate', event => {
    // Borra la versión en Caché 1 o 2 (Versiones zombis pasadas)
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim()) // Toma el control de la página en ese milisegundo
    );
});

self.addEventListener('fetch', event => {
    // Estrategia Network-First: Siempre busca Internet fresco, solo usa caché local PWA si no hay internet (offline)
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
