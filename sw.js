
const CACHE_NAME='greenmarket-pwa-v3';
const FILES=[
 './',
 './index.html',
 './Contact.html',
 './Garden Accessories.html',
 './Services.html',
 './seeds.html',
 './Soil & Fertilizers.html',
 './style.css',
 './icon-192.png',
 './icon-512.png',
 './manifest.json'
];

self.addEventListener('install', e => {
 e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(FILES)));
 self.skipWaiting();
});

self.addEventListener('activate', e => {
 e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
 e.respondWith(
   caches.match(e.request).then(r => r || fetch(e.request))
 );
});
