const CACHE_NAME = 'make-money-v1';

// Daftar semua file yang ingin bisa diakses secara offline
const urlsToCache = [
  './',
  './index.html',
  './expenses.html',
  './income.html',
  './settings.html',
  './statistics.html',
  './style.css',
  './script.js',
  './chart-config.js',
  './data.json',
  './manifest.json',
  './money.png', // Pastikan path ikon benar
  './money.png'
];

// 1. Tahap Install: Menyimpan file ke dalam Cache Storage
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('PWA: Membuka cache dan menyimpan aset');
      return cache.addAll(urlsToCache);
    })
  );
});

// 2. Tahap Activate: Menghapus cache lama jika ada update versi (v1 ke v2, dst)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log('PWA: Menghapus cache lama:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// 3. Tahap Fetch: Mengambil data dari cache jika sedang offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Jika ditemukan di cache, gunakan itu. Jika tidak, ambil dari jaringan (internet).
      return response || fetch(event.request);
    })
  );
});
