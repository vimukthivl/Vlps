const CACHE_NAME = 'yt-bg-player-v1';
const URLS = ['/', '/index.html'];

self.addEventListener('install', ev=>{
  ev.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(URLS)));
  self.skipWaiting();
});

self.addEventListener('activate', ev=>{
  ev.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', ev=>{
  ev.respondWith(caches.match(ev.request).then(resp=>resp || fetch(ev.request)));
});