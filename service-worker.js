var CACHE_NAME = 'steelflow-app-v33';
var APP_FILES = [
  './',
  './index.html',
  './boq.html',
  './boq.js',
  './boq-core.js',
  './xlsx-read.js',
  './pdf-read.js',
  './sections.html',
  './sections.js',
  './sections-core.js',
  './tools.html',
  './tools.js',
  './theme.css',
  './chrome.js',
  './prices.html',
  './privacy.html',
  './quote.html',
  './quote.css',
  './quote.js',
  './cutting.html',
  './cutting.css',
  './cutting.js',
  './cutting-core.js',
  './store.js',
  './xlsx.js',
  './styles.css',
  './prices.css',
  './catalog.js',
  './calculator.js',
  './app.js',
  './price-config.js',
  './app-config.js',
  './lang-init.js',
  './privacy.js',
  './prices.js',
  './manifest.webmanifest',
  './icons/app-icon.svg',
  './icons/app-icon-180.png',
  './icons/app-icon-192.png',
  './icons/app-icon-512.png',
  './icons/app-icon-maskable-192.png',
  './icons/app-icon-maskable-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(APP_FILES.map(function (url) { return new Request(url, { cache: 'reload' }); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) {
          return key.indexOf('steelflow-app-') === 0 && key !== CACHE_NAME;
        }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // Network first so a new release is picked up; fall back to the SAME page offline.
    event.respondWith(
      fetch(request).catch(function () {
        return caches.match(request, { ignoreSearch: true })
          .then(function (page) { return page || caches.match('./index.html'); });
      })
    );
    return;
  }

  // Stale-while-revalidate: instant from cache, refreshed in the background,
  // so a forgotten CACHE_NAME bump no longer pins users to old scripts.
  event.respondWith(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.match(request).then(function (cached) {
        var refresh = fetch(request).then(function (response) {
          if (response && response.ok) cache.put(request, response.clone());
          return response;
        }).catch(function () { return cached; });
        return cached || refresh;
      });
    })
  );
});

