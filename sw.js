// 鴨鴨樂園 service worker.
// Network-first for everything (files are tiny and unhashed), cache as the
// offline fallback. Bump CACHE_NAME on every release.
const CACHE_NAME = 'duck-park-v20-0';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './src/styles.css',
  './src/main.js',
  './src/app.js',
  './src/fx.js',
  './src/duck.js',
  './src/bath.js',
  './src/town.js',
  './src/band.js',
  './src/train.js',
  './src/trainart.js',
  './src/meal.js',
  './src/foods.js',
  './src/animals.js',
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
  './voice/tail.mp3',
  './voice/last.mp3',
  './voice/seek2.mp3',
  './voice/start.mp3',
  './voice/b_start.mp3',
  './voice/b_dog.mp3',
  './voice/b_cat.mp3',
  './voice/b_pig.mp3',
  './voice/b_cow.mp3',
  './voice/b_sheep.mp3',
  './voice/b_scrub.mp3',
  './voice/b_tickle.mp3',
  './voice/b_rinse.mp3',
  './voice/b_dry.mp3', './voice/b_last.mp3',
  './voice/t_start.mp3',
  './voice/t_tap.mp3',
  './voice/t_last.mp3',
  './voice/t_dog.mp3',
  './voice/t_cat.mp3',
  './voice/t_pig.mp3',
  './voice/t_cow.mp3',
  './voice/t_sheep.mp3',
  './voice/t_duck.mp3',
  './voice/t_rabbit.mp3',
  './voice/t_bear.mp3',
  './voice/t_shh.mp3',
  './voice/t_done.mp3',
  './voice/t_next.mp3',
  './voice/t_all.mp3',
  './voice/b_clean1.mp3',
  './voice/b_clean2.mp3',
  './voice/b_all.mp3',
  './voice/b_night.mp3',
  './voice/s_dog.mp3',
  './voice/s_cat.mp3',
  './voice/s_pig.mp3',
  './voice/s_cow.mp3',
  './voice/s_sheep.mp3',
  './sounds/cat.mp3',
  './sounds/cow.mp3',
  './sounds/sheep.mp3',
  './sounds/dog.mp3',
  './sounds/duck.mp3',
  './sounds/pig.mp3',
  './voice/m_start.mp3',
  './voice/m_tap.mp3',
  './voice/m_last.mp3',
  './voice/m_star.mp3',
  './voice/m_tiger.mp3',
  './voice/m_farm.mp3',
  './voice/m_bee.mp3',
  './voice/m_all.mp3',
  './voice/m_done1.mp3',
  './voice/m_done2.mp3',
  './voice/m_next.mp3',
  './voice/m_night.mp3',
  './voice/r_start.mp3',
  './voice/r_tap.mp3',
  './voice/r_last.mp3',
  './voice/r_go.mp3',
  './voice/r_tunnel.mp3',
  './voice/r_park.mp3',
  './voice/r_sea.mp3',
  './voice/r_snow.mp3',
  './voice/r_off.mp3',
  './voice/r_fun1.mp3',
  './voice/r_fun2.mp3',
  './voice/r_next.mp3',
  './voice/r_night.mp3',
  './voice/r_dog.mp3',
  './voice/r_cat.mp3',
  './voice/r_pig.mp3',
  './voice/r_cow.mp3',
  './voice/r_sheep.mp3',
  './voice/r_rabbit.mp3',
  './voice/r_bear.mp3',
  './voice/h_start.mp3',
  './voice/h_morning.mp3',
  './voice/h_noon.mp3',
  './voice/h_evening.mp3',
  './voice/h_tap.mp3',
  './voice/h_last.mp3',
  './voice/h_wipe.mp3',
  './voice/h_wtap.mp3',
  './voice/h_full1.mp3',
  './voice/h_full2.mp3',
  './voice/h_night.mp3',
  './voice/h_dog1.mp3',
  './voice/h_dog2.mp3',
  './voice/h_cat1.mp3',
  './voice/h_cat2.mp3',
  './voice/h_pig1.mp3',
  './voice/h_pig2.mp3',
  './voice/h_cow1.mp3',
  './voice/h_cow2.mp3',
  './voice/h_sheep1.mp3',
  './voice/h_sheep2.mp3',
  './voice/h_duck1.mp3',
  './voice/h_duck2.mp3',
  './voice/h_rabbit1.mp3',
  './voice/h_rabbit2.mp3',
  './voice/h_bear1.mp3',
  './voice/h_bear2.mp3',
  './voice/menu.mp3',
];

self.addEventListener('install', (event) => {
  // One by one: addAll() would keep nothing at all if a single file were missing.
  event.waitUntil(caches.open(CACHE_NAME).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).catch(() => {}));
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
