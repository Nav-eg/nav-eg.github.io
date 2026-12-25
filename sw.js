const CACHE = 'nav-v65';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/css/app.css',
  'assets/css/v2.css',
  'assets/icons/logo.png',
  'assets/icons/logo-splash-420.png',
  'assets/icons/logo-splash-840.png',
  'assets/icons/logo-splash-1260.png',
  'assets/icons/logo-splash-1680.png',
  'assets/fonts.css',
  'assets/js/data.js',
  'assets/js/bot.js',
  'assets/js/app.js',
  'assets/icons/favicon.svg',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png',
  'assets/icons/apple-touch-icon.png',
  'assets/img/mascot-320.png',
  'assets/img/mascot-560.png',
  'assets/img/mascot-body-320.png',
  'assets/img/mascot-body-560.png',
  'assets/img/mascot-hand.png',
  'assets/img/door-192.png',
  'assets/img/mascot-head-256.png',
  'assets/img/mascot-face-256.png',
  'assets/video/nav-intro.mp4',
  'assets/img/nav-intro-poster.jpg',
  'assets/audio/nav-intro.m4a',
  'assets/audio/nav-intro.ogg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
