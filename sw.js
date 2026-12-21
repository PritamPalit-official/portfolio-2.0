const CACHE = 'pritam-portfolio-2-v32';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=14',
  './app.js?v=13',
  './js/catalog_data.js',
  './js/labs_suite.js?v=13',
  './js/frontier_labs.js',
  './js/nextgen_labs.js?v=13',
  './js/executive_modules.js?v=13',
  './js/recruiter_tools.js?v=13',
  './js/frontier_showcase.js?v=13',
  './js/kinetic_atelier.js?v=13',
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
