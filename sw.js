const CACHE = 'pritam-portfolio-2-v38';
const ASSETS = [
  './',
  './index.html',
  './404.html',
  './mis/',
  './mis/index.html',
  './analytics-engineering/',
  './analytics-engineering/index.html',
  './styles/tokens.css?v=17',
  './styles.css?v=17',
  './app.js?v=17',
  './js/prepaint.js?v=17',
  './js/security_utils.js?v=17',
  './js/sovereign_core.js?v=17',
  './js/track_edition.js?v=17',
  './js/catalog_data.js?v=17',
  './js/labs_suite.js?v=17',
  './js/frontier_labs.js?v=17',
  './js/nextgen_labs.js?v=17',
  './js/bi_simulator_lab.js?v=17',
  './js/forecasting_salon_lab.js?v=17',
  './js/sql_os_sandbox.js?v=17',
  './js/mis_theater_pro.js?v=17',
  './js/executive_modules.js?v=17',
  './js/recruiter_tools.js?v=17',
  './js/frontier_showcase.js?v=17',
  './js/kinetic_atelier.js?v=17',
  './js/atelier_continuum.js?v=17',
  './js/recruiter_suite_v5.js?v=17',
  './js/atelier_monoliths_v6.js?v=17',
  './js/audio_recruiter_studio_v8.js?v=17',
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
