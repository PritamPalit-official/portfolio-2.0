const CACHE = 'pritam-portfolio-2-v5000';
const ASSETS = [
  './',
  './index.html',
  './404.html',
  './mis/',
  './mis/index.html',
  './analytics-engineering/',
  './analytics-engineering/index.html',
  './styles/tokens.css?v=17',
  './styles.css?v=500',
  './app.js?v=500',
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
  './js/atelier_pavilions_registry.js?v=500',
  './js/pavilion_quant_privacy_macro.js?v=22',
  './js/pavilion_vis_perf_search.js?v=22',
  './js/pavilion_domain_studios.js?v=22',
  './js/pavilion_lakehouse_revops_retail.js?v=40',
  './js/pavilion_valuation_payments_esg.js?v=40',
  './js/pavilion_bayes_semantic_interview.js?v=40',
  './js/studio_distributed_debt.js?v=100',
  './js/studio_experiment_clinical.js?v=100',
  './js/studio_supply_semantic_bi.js?v=100',
  './js/studio_marketplace_finops.js?v=100',
  './js/studio_swiss_contrast_print.js?v=100',
  './js/studio_basel_frtb_lcr.js?v=150',
  './js/studio_logistics_ev_port.js?v=150',
  './js/studio_telecom_ott_saas.js?v=150',
  './js/studio_arrow_delta_governance.js?v=150',
  './js/studio_ldi_ppa_consolidations.js?v=200',
  './js/studio_bi_translator_trace.js?v=200',
  './js/studio_credit_stress_ccar.js?v=200',
  './js/studio_algo_execution_lob.js?v=200',
  './js/studio_sovereign_macro_fx.js?v=500',
  './js/studio_quant_credit_xva.js?v=500',
  './js/studio_lakehouse_iceberg_ray.js?v=500',
  './js/studio_causal_bandit_policy.js?v=500',
  './js/studio_governance_ifrs_sox.js?v=500',
  './js/pavilion_monolith_crown.js?v=500',
  './data/atelier_100k_realms.json',
  './data/atelier_150k_realms.json',
  './data/atelier_200k_realms.json',
  './data/atelier_300k_realms.json',
  './data/atelier_400k_realms.json',
  './data/atelier_500k_realms.json',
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
