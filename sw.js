const CACHE = 'pritam-portfolio-2-v30';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=12',
  './app.js?v=12',
  './js/catalog_data.js',
  './js/labs_suite.js?v=12',
  './js/frontier_labs.js',
  './js/nextgen_labs.js?v=12',
  './js/executive_modules.js?v=12',
  './js/recruiter_tools.js?v=12',
  './js/frontier_showcase.js?v=12',
  './js/kinetic_atelier.js?v=12',
  './data/repos_catalog.json',
  './data/health_status.json',
  './assets/favicon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        if (resp.ok && e.request.url.startsWith(self.location.origin)) {
          const clone = resp.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
