const cacheName = 'v1';
const cacheAssets = ['index.html', 'style.css', 'app.js'];

// ติดตั้ง Service Worker
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(cacheName).then(cache => {
            cache.addAll(cacheAssets);
        })
    );
});

// ดึงข้อมูลจาก Cache
self.addEventListener('fetch', e => {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
