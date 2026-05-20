const CACHE_NAME = 'sotad-cache-v1';

// Lista de archivos que se guardarán para uso offline
const ASSETS = [
  './',
  './index.html',
  './css/main.css',
  './pages/admin.html',
  './pages/usuario.html',
  './js/db.js',
  './manifest.json'
];

// Instalar el Service Worker y almacenar los archivos en caché
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activar el SW y limpiar cachés antiguas si cambias la versión
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estrategia de caché: Intentar red, si falla, usar caché (Network-first / Cache-fallback)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).catch(() => {
      return caches.match(e.request);
    })
  );
});