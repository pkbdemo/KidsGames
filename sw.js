// 鴨鴨躲貓貓 service worker.
// Network-first for everything (files are tiny and unhashed), cache as the
// offline fallback. Bump CACHE_NAME on every release.
const CACHE_NAME = 'duck-hide-v15-1';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './src/styles.css',
  './src/main.js',
  './src/draw.js',
  './src/audio.js',
  './src/util.js',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './voice/done1.mp3',
  './voice/done2.mp3',
  './voice/done3.mp3',
  './voice/hide.mp3',
  './voice/n1.mp3',
  './voice/n2.mp3',
  './voice/n3.mp3',
  './voice/n4.mp3',
  './voice/n5.mp3',
  './voice/night.mp3',
  './voice/seek1.mp3',
  './voice/seek2.mp3',
  './voice/start.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Also clears the old 30 MB v14 3D caches.
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
      )
  );
});
