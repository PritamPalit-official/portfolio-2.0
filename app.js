const FLAGSHIPS = [
  {
    id: 'ga4',
    pin: '01 · DATA ENGINEERING',
    title: 'GA4 Clickstream & Funnel Warehouse',
    metric: '92.38% Pruning Savings · 16/16 dbt Tests · $0.00 Diff',
    summary:
      'Modeled 60,000 nested GA4 events across 90 daily shards using scalar UNNEST(event_params) and incremental dbt marts, isolating a 39.89 pp Mobile vs. Desktop checkout gap at 236,304 events/s.',
    decision:
      'Used scalar subqueries on nested event_params before session rollup and clustered marts by device_category + _TABLE_SUFFIX partition bounds to prevent row explosion and cut bytes scanned.',
    lineage: ['90 Daily GA4 Shards', 'Scalar UNNEST()', 'dbt Incremental Marts', 'Looker & Streamlit'],
    benchmarks: [
      ['Bytes Pruned', '92.38% reduction vs unpartitioned scan'],
      ['Throughput', '236,304 events / sec in DuckDB mart build'],
      ['Contract Tests', '16 / 16 dbt schema & reconciliation checks ($0.00 diff)'],
    ],
    stack: ['BigQuery', 'dbt-core', 'DuckDB', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://ga4-dbt-clickstream-warehouse-o7gerpcu53kspldqwbgble.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/ga4_clickstream_cockpit/GA4ClickstreamFunnelWarehouse',
      portal: 'https://pritampalit-official.github.io/ga4-dbt-clickstream-warehouse/',
      repo: 'https://github.com/PritamPalit-official/ga4-dbt-clickstream-warehouse',
    },
  },
  {
    id: 'synthea',
    pin: '02 · CLINICAL BI & LODs',
    title: 'Synthea Patient Care-Gap Clinical Cockpit',
    metric: '+18.56 pp Bias Exposed · $4.76M / 1,705.8 ER Avoided',
    summary:
      'Joined 60,000 longitudinal EHR encounters (6,500 patients) in DuckDB with nested {FIXED}/{INCLUDE} Tableau LODs, exposing repeat-visit HbA1c bias and sizing care-coordinator outreach ROI.',
    decision:
      'Separated patient-level risk from encounter volume by nesting {INCLUDE [Patient_ID]} inside {FIXED [Payer_Name]} LODs so high-frequency repeat visits do not distort clinical control metrics.',
    lineage: ['Synthea EHR CSVs', 'DuckDB Clinical Spine', 'Nested {FIXED} LODs', 'Tableau & Outreach Sim'],
    benchmarks: [
      ['Encounter Scale', '60,000 clinical encounters across 6,500 patients'],
      ['Bias Identified', '+18.56 pp repeat-visit HbA1c distortion exposed'],
      ['Projected Impact', '$4.76M savings / 1,705.8 ER visits avoided'],
    ],
    stack: ['Tableau LODs', 'DuckDB', 'Pydantic v2', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://le2dmtj8tfqccgaxxspqcb.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/synthea_care_gap_cockpit/SyntheaCare-GapClinicalCockpit',
      portal: 'https://pritampalit-official.github.io/synthea-care-gap-clinical-cockpit/',
      repo: 'https://github.com/PritamPalit-official/synthea-care-gap-clinical-cockpit',
    },
  },
  {
    id: 'banking',
    pin: '03 · POWER BI PL-300',
    title: 'Banking Treasury NIM, ALM & RLS Cockpit',
    metric: '+59.45 bps Retail Expansion vs -25.93 bps Wholesale Shock',
    summary:
      'Engineered an 80-bank Star Schema synced with model.bim, Tabular Editor calc groups, live 5-quarter FDIC Call Report ingestion, and USERPRINCIPALNAME() RLS at 302.9k rows/s.',
    decision:
      'Modeled distinct Deposit Betas for sticky retail-CASA deposits versus rate-sensitive wholesale funding inside Tabular Editor Calculation Groups, secured via dynamic USERPRINCIPALNAME() roles.',
    lineage: ['FDIC Call Reports', 'Star Schema (model.bim)', 'DAX Calc Groups', 'RLS Treasury Cockpit'],
    benchmarks: [
      ['Asset Coverage', '80 banks across 2,000 FDIC quarterly filings'],
      ['Rate Shock (+200 bps)', '+59.45 bps Retail-CASA vs -25.93 bps Wholesale'],
      ['Engine Velocity', '302.9k rows/s semantic refresh'],
    ],
    stack: ['Power BI TOM', 'DAX Calc Groups', 'Dynamic RLS', 'FDIC API', 'FastAPI'],
    links: {
      streamlit: 'https://cwgwpzcv2mvgmgwyrry85n.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/banking_nim_alm_cockpit/BankingTreasuryNIMALMCockpit',
      portal: 'https://pritampalit-official.github.io/banking-nim-alm-rls-cockpit/',
      repo: 'https://github.com/PritamPalit-official/banking-nim-alm-rls-cockpit',
    },
  },
  {
    id: 'abkit',
    pin: '04 · CAUSAL & UPLIFT ML',
    title: 'A/B Test, CUPED & Uplift Analytics Platform',
    metric: '-48.8% Variance Cut · 187.77 Qini AUC · 44 Pytest (90%)',
    summary:
      'Audited 64,000 real Hillstrom records with Always-Valid mSPRT sequential boundaries, CUPED variance reduction, Holm/BH multiplicity, Two-Part spend, and T/S-Learner uplift scoring (100k rows in 31.6 ms).',
    decision:
      'Replaced naive fixed-horizon p-hacking with Always-Valid mSPRT boundaries + pre-experiment covariate adjustment (CUPED), verified by 44 pytest contracts.',
    lineage: ['Hillstrom 64k Log', 'CUPED Covariate Adj.', 'mSPRT & Uplift ML', 'FastAPI & Streamlit'],
    benchmarks: [
      ['Variance Cut', '-48.8% variance reduction (Hillstrom ρ = 0.70)'],
      ['Targeting Lift', '187.77 Qini AUC across T/S-Learner policies'],
      ['Test Suite', '44 pytest assertions passing (90% coverage)'],
    ],
    stack: ['Python', 'SciPy', 'CUPED / mSPRT', 'Scikit-Learn', 'FastAPI'],
    links: {
      streamlit: 'https://ab-uplift-toolkit-mefrubkacbab6qmllzsltn.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/ab_uplift_cockpit/ABTestmSPRTUpliftCockpit',
      portal: 'https://pritampalit-official.github.io/ab-uplift-toolkit/',
      repo: 'https://github.com/PritamPalit-official/ab-uplift-toolkit',
    },
  },
  {
    id: 'misclose',
    pin: '05 · FINANCE CLOSE API',
    title: 'Automated Monthly MIS Close & Audit API',
    metric: '15,600 Orders · 112 Breaks Flagged · 0.0-Residual PVM Bridge',
    summary:
      'Automated 3-way ERP–Gateway–Bank reconciliation at 214.6k orders/s with exact Price-Volume-Mix margin attribution (-INR 19.35L bridge), DuckDB OPEN->CLEARED audit log, and FastAPI endpoints.',
    decision:
      'Separated exact 3-way key matching from Price-Volume-Mix mathematical decomposition so finance controllers trace every rupee of margin variance with zero unexplained residual.',
    lineage: ['ERP + Gateway + Bank', '3-Way DuckDB Recon', '0.0-Residual PVM Bridge', 'OpenPyXL + FastAPI'],
    benchmarks: [
      ['Reconciliation Speed', '214.6k orders/s across 15,600 transactions'],
      ['Exceptions Isolated', '112 settlement breaks tracked OPEN -> CLEARED'],
      ['Margin Bridge', '-INR 19.35L exact Price-Volume-Mix attribution'],
    ],
    stack: ['DuckDB SQL', 'OpenPyXL', 'Pydantic v2', 'FastAPI', 'Docker'],
    links: {
      streamlit: 'https://automated-mis-reconciliation-engine-ccfkrmycrukztfwptacki6.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/viz/automated_mis_close_cockpit/AutomatedMonthlyMISCloseCockpit',
      portal: 'https://pritampalit-official.github.io/automated-mis-reconciliation-engine/',
      repo: 'https://github.com/PritamPalit-official/automated-mis-reconciliation-engine',
    },
  },
  {
    id: 'pqpack',
    pin: '06 · EXCEL & POWER QUERY',
    title: 'PowerQuery Control-Total MIS Pack',
    metric: '18 Regional Files · Rules R1–R6 · 8-Tab Formula Excel Pack',
    summary:
      "Reconciles UK CSV, SAP EU XLSX & ROW GBP'000 drops across 5 Power Query M modules and an 8-tab OpenPyXL workbook (SUMIFS, INDEX/MATCH, charts) gated against external control totals & unlisted-file checks.",
    decision:
      'Enforced hard ingestion gates (Rules R1–R6) checking currency unit parity, month boundaries, and unlisted folder drops before allowing executive Excel packs to publish.',
    lineage: ['18 Regional Drops', '5 Power Query M Modules', 'Control Gate (R1–R6)', '8-Tab Excel Pack'],
    benchmarks: [
      ['Multi-Layout Feeds', 'UK CSV + SAP EU XLSX + ROW GBP 000 unified'],
      ['Audit Rules', 'Rules R1–R6 covering money diff & unlisted files'],
      ['Deliverable', '8-tab dynamic Excel MIS pack + Tableau Hyper'],
    ],
    stack: ['Power Query M', 'Excel MIS', 'OpenPyXL', 'Tableau Hyper', 'Pytest'],
    links: {
      streamlit: 'https://pritampalit-powerquery-control-total-mis-pack.streamlit.app/',
      tableau: 'https://public.tableau.com/app/profile/pritam.palit/vizzes',
      repo: 'https://github.com/PritamPalit-official/powerquery-control-total-mis-pack',
    },
  },
];

// -------------------------------------------------------------------------
// 1. BESPOKE GLSL LIQUID-SILK FLOW BACKGROUND (SERENE, ZERO VISUAL NOISE)
// -------------------------------------------------------------------------
(function initSilkShader() {
  const canvas = document.getElementById('silk-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;

  const vsSrc = `
    attribute vec2 aPos;
    void main() {
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uLight;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 1.9;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes.xy;
      vec2 st = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      vec2 drift = (uMouse - 0.5) * 0.14;

      float q = fbm(st * 1.35 + vec2(uTime * 0.035, -uTime * 0.025) + drift);
      float r = fbm(st * 1.85 + q * 1.6 + vec2(-uTime * 0.02, uTime * 0.03));
      float silk = smoothstep(0.22, 0.86, r);

      // Obsidian Silk vs Daylight Alabaster Silk
      vec3 darkBase = vec3(0.027, 0.031, 0.043);
      vec3 darkSlate = vec3(0.068, 0.088, 0.118);
      vec3 darkWarm = vec3(0.145, 0.132, 0.105);
      vec3 darkCol = mix(darkBase, darkSlate, silk);
      darkCol = mix(darkCol, darkWarm, smoothstep(0.58, 0.95, q) * 0.42);

      vec3 lightBase = vec3(0.961, 0.949, 0.925);
      vec3 lightSage = vec3(0.885, 0.915, 0.898);
      vec3 lightSand = vec3(0.935, 0.905, 0.858);
      vec3 lightCol = mix(lightBase, lightSage, silk * 0.75);
      lightCol = mix(lightCol, lightSand, smoothstep(0.55, 0.95, q) * 0.55);

      vec3 finalCol = mix(darkCol, lightCol, uLight);
      gl_FragColor = vec4(finalCol, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uLight = gl.getUniformLocation(prog, 'uLight');

  let targetX = 0.5;
  let targetY = 0.5;
  let curX = 0.5;
  let curY = 0.5;
  let targetLight = 0.0;
  let curLight = 0.0;

  window.setSilkTheme = (isLight) => {
    targetLight = isLight ? 1.0 : 0.0;
  };

  window.addEventListener('pointermove', (e) => {
    targetX = e.clientX / Math.max(window.innerWidth, 1);
    targetY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);

  const start = performance.now();
  function render(now) {
    requestAnimationFrame(render);
    curX += (targetX - curX) * 0.04;
    curY += (targetY - curY) * 0.04;
    curLight += (targetLight - curLight) * 0.08;
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.uniform2f(uMouse, curX, curY);
    gl.uniform1f(uLight, curLight);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  requestAnimationFrame(render);
})();

// -------------------------------------------------------------------------
// 2. THEME SWITCHER (OBSIDIAN SILK <-> DAYLIGHT ALABASTER)
// -------------------------------------------------------------------------
const themeBtn = document.getElementById('theme-mode-btn');
const themeLbl = document.getElementById('theme-mode-label');
let isDaylight = false;

themeBtn?.addEventListener('click', () => {
  isDaylight = !isDaylight;
  if (isDaylight) {
    document.body.dataset.mode = 'daylight';
    themeLbl.textContent = 'Obsidian';
  } else {
    delete document.body.dataset.mode;
    themeLbl.textContent = 'Daylight';
  }
  window.setSilkTheme?.(isDaylight);
});

// -------------------------------------------------------------------------
// 3. SCROLL REVEAL & FLAGSHIPS + CASE STUDY DRAWER
// -------------------------------------------------------------------------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const flagshipsGrid = document.getElementById('flagships-grid');
const drawer = document.getElementById('case-drawer');
const drawerBody = document.getElementById('drawer-body');
let activeDrawerItem = null;
let activeDrawerTab = 'overview';

function buildLineageSvg(nodes) {
  const w = 400;
  const h = 196;
  const boxW = 164;
  const boxH = 44;
  const coords = [
    [18, 22],
    [218, 22],
    [218, 126],
    [18, 126],
  ];
  const boxes = nodes
    .map((label, idx) => {
      const [x, y] = coords[idx] || [18, 22];
      return `
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="10" fill="rgba(128,128,128,0.1)" stroke="currentColor" stroke-opacity="0.28" />
        <text x="${x + 12}" y="${y + 17}" fill="currentColor" fill-opacity="0.55" font-size="8.5" font-family="JetBrains Mono, monospace">STAGE 0${idx + 1}</text>
        <text x="${x + 12}" y="${y + 33}" fill="currentColor" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${label}</text>`;
    })
    .join('');

  return `
    <svg class="lineage-svg" viewBox="0 0 ${w} ${h}" aria-label="Architecture Data Lineage">
      <defs>
        <marker id="arrow-head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#86efac" />
        </marker>
      </defs>
      <path d="M182,44 L214,44" stroke="#86efac" stroke-width="1.5" marker-end="url(#arrow-head)" />
      <path d="M300,66 L300,122" stroke="#86efac" stroke-width="1.5" marker-end="url(#arrow-head)" />
      <path d="M218,148 L186,148" stroke="#86efac" stroke-width="1.5" marker-end="url(#arrow-head)" />
      ${boxes}
    </svg>`;
}

const FLAGSHIP_EXTRAS = {
  ga4: {
    roles: ['eng'],
    before: 'Unpartitioned wildcard scans read 100% of raw clickstream rows; nested event_params caused 4x duplicate joins.',
    after: 'Scalar UNNEST() + _TABLE_SUFFIX bounds cut bytes scanned by 92.38% with 16/16 passing dbt contracts.',
    previewTitle: 'Desktop vs. Mobile Checkout Conversion',
    bars: [
      { label: 'Desktop Checkout Conversion', val: '48.92%', pct: 78 },
      { label: 'Mobile Checkout Conversion', val: '9.03%', pct: 18 },
      { label: 'Bytes Pruned via Clustering', val: '92.38%', pct: 92 },
    ],
  },
  synthea: {
    roles: ['mis', 'eng'],
    before: 'Repeat-visit encounters masked uncontrolled HbA1c rates behind encounter-level averages.',
    after: 'Nested {FIXED}/{INCLUDE} LODs isolate patient-level +18.56 pp bias & model $4.76M / 1,705.8 ER avoided.',
    previewTitle: 'Care-Gap Bias & Outreach ROI',
    bars: [
      { label: 'Uncontrolled HbA1c Bias Exposed', val: '+18.56 pp', pct: 64 },
      { label: 'Outreach Cohort Coverage', val: '6,500 pts', pct: 82 },
      { label: 'Simulated Cost Reduction', val: '$4.76M', pct: 88 },
    ],
  },
  banking: {
    roles: ['mis'],
    before: 'Static deposit assumptions hid wholesale funding rate-hike compression across treasury books.',
    after: 'Tabular Editor Calculation Groups + USERPRINCIPALNAME() RLS model +59.45 bps Retail vs -25.93 bps Wholesale.',
    previewTitle: 'Parallel +200 bps NIM Sensitivity',
    bars: [
      { label: 'Retail-CASA Spread Expansion', val: '+59.45 bps', pct: 82 },
      { label: 'Wholesale Deposit Compression', val: '-25.93 bps', pct: 42 },
      { label: 'Semantic Refresh Throughput', val: '302.9k/s', pct: 90 },
    ],
  },
  abkit: {
    roles: ['eng'],
    before: 'Fixed-horizon peeking inflated false positives; uniform targeting wasted campaign spend.',
    after: 'Always-Valid mSPRT + CUPED cut variance by 48.8% with 187.77 Qini AUC across 64k Hillstrom users.',
    previewTitle: 'Hillstrom 64k Causal Lift Summary',
    bars: [
      { label: 'CUPED Variance Cut (rho=0.70)', val: '-48.8%', pct: 74 },
      { label: 'Pytest Suite Coverage', val: '90% (44 tests)', pct: 90 },
      { label: 'Uplift Scoring Speed (100k)', val: '31.6 ms', pct: 86 },
    ],
  },
  misclose: {
    roles: ['mis', 'eng'],
    before: 'Manual 3-way ERP, Gateway & Bank tie-outs left unexplained month-end margin variances.',
    after: 'DuckDB 3-way close logs 112 breaks (OPEN -> CLEARED) and attributes -INR 19.35L with 0.0 residual.',
    previewTitle: '3-Way Close & PVM Margin Attribution',
    bars: [
      { label: 'Orders Reconciled', val: '15,600 (214.6k/s)', pct: 94 },
      { label: 'Settlement Exceptions Flagged', val: '112 breaks', pct: 46 },
      { label: 'Unexplained PVM Residual', val: '0.0 INR', pct: 100 },
    ],
  },
  pqpack: {
    roles: ['mis'],
    before: '18 regional UK CSV, SAP EU XLSX & ROW GBP 000 sheets suffered unit-scale drift and silent file omissions.',
    after: '5 Power Query M modules + Rules R1–R6 gate verify 100% control totals before publishing the 8-tab workbook.',
    previewTitle: 'Control-Total Gate (Rules R1–R6)',
    bars: [
      { label: 'Regional Drops Reconciled', val: '18 / 18 files', pct: 100 },
      { label: 'Excel Workbook Formula Tabs', val: '8 tabs', pct: 80 },
      { label: 'Audit Rules Enforced', val: 'R1–R6 Pass', pct: 96 },
    ],
  },
};

let activeRole = 'all';
let baState = 'after';

function renderDrawerBody() {
  if (!activeDrawerItem || !drawerBody) return;
  const ex = FLAGSHIP_EXTRAS[activeDrawerItem.id] || {};
  if (activeDrawerTab === 'overview') {
    drawerBody.innerHTML = `
      <p>${activeDrawerItem.summary}</p>
      <div class="ba-switch" role="group" aria-label="Before vs After Comparison">
        <button class="ba-btn ${baState === 'after' ? 'active' : ''}" data-ba="after" type="button">After: Governed System</button>
        <button class="ba-btn ${baState === 'before' ? 'active' : ''}" data-ba="before" type="button">Before: Raw Silo</button>
      </div>
      <div class="bench-item">
        <span>${baState === 'after' ? 'GOVERNED ARCHITECTURE IMPACT' : 'BASELINE PAIN POINT'}</span>
        <strong>${baState === 'after' ? ex.after : ex.before}</strong>
      </div>
      <div class="bench-item">
        <span>KEY ARCHITECTURAL DECISION</span>
        <strong>${activeDrawerItem.decision}</strong>
      </div>`;
    drawerBody.querySelectorAll('.ba-btn').forEach((b) => {
      b.addEventListener('click', () => {
        baState = b.dataset.ba;
        renderDrawerBody();
      });
    });
  } else if (activeDrawerTab === 'preview') {
    drawerBody.innerHTML = `
      <div class="preview-box">
        <div class="preview-header">
          <span>${ex.previewTitle || 'EXECUTIVE METRIC PREVIEW'}</span>
          <span>VERIFIED SNAPSHOT</span>
        </div>
        <div class="preview-bars">
          ${(ex.bars || [])
            .map(
              (bar) => `
            <div class="bar-row" style="margin-top:0">
              <div class="bar-meta"><span>${bar.label}</span><strong>${bar.val}</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${bar.pct}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      </div>
      <p style="font-size:0.8rem">Launch the live Streamlit or Tableau Public workbook below for full interactive slicing.</p>`;
  } else if (activeDrawerTab === 'lineage') {
    drawerBody.innerHTML = `
      ${buildLineageSvg(activeDrawerItem.lineage)}
      <p style="font-size:0.82rem">End-to-end deterministic flow from raw ingestion through governance validation to stakeholder delivery.</p>`;
  } else {
    drawerBody.innerHTML = `
      <div class="bench-list">
        ${activeDrawerItem.benchmarks
          .map((b) => `<div class="bench-item"><span>${b[0]}</span><strong>${b[1]}</strong></div>`)
          .join('')}
      </div>`;
  }
}

function updateUrlState(key, val) {
  try {
    const u = new URL(window.location.href);
    if (!val || val === 'all') u.searchParams.delete(key);
    else u.searchParams.set(key, val);
    window.history.replaceState({}, '', u.toString());
  } catch { /* ignore */ }
}

function openDrawer(item) {
  activeDrawerItem = item;
  activeDrawerTab = 'overview';
  baState = 'after';
  updateUrlState('project', item.id);
  document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t.dataset.dtab === 'overview'));
  document.getElementById('drawer-pin').textContent = item.pin;
  document.getElementById('drawer-title').textContent = item.title;
  document.getElementById('drawer-metric').textContent = item.metric;
  renderDrawerBody();
  document.getElementById('drawer-stack').innerHTML = item.stack.map((s) => `<span class="tag">${s}</span>`).join('');
  const links = [];
  if (item.links.streamlit) links.push(`<a class="btn-primary" href="${item.links.streamlit}" target="_blank" rel="noreferrer">Open Live Streamlit App ↗</a>`);
  if (item.links.tableau) links.push(`<a class="btn-outline" href="${item.links.tableau}" target="_blank" rel="noreferrer">Open Tableau Public ↗</a>`);
  if (item.links.portal) links.push(`<a class="btn-outline" href="${item.links.portal}" target="_blank" rel="noreferrer">Open Project Portal ↗</a>`);
  links.push(`<a class="btn-ghost" href="${item.links.repo}" target="_blank" rel="noreferrer">Inspect GitHub Repository ↗</a>`);
  document.getElementById('drawer-links').innerHTML = links.join('');
  drawer.classList.remove('hidden');
}

document.querySelectorAll('.drawer-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeDrawerTab = tab.dataset.dtab;
    document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderDrawerBody();
  });
});

function closeCaseDrawer() {
  drawer.classList.add('hidden');
  updateUrlState('project', null);
}

document.getElementById('close-drawer-btn')?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeCaseDrawer();
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCaseDrawer();
});

function renderFlagships() {
  const ordered = [...FLAGSHIPS].sort((a, b) => {
    if (activeRole === 'all') return 0;
    const am = FLAGSHIP_EXTRAS[a.id]?.roles.includes(activeRole) ? 1 : 0;
    const bm = FLAGSHIP_EXTRAS[b.id]?.roles.includes(activeRole) ? 1 : 0;
    return bm - am;
  });

  flagshipsGrid.innerHTML = ordered
    .map((f) => {
      const isMatch = activeRole !== 'all' && FLAGSHIP_EXTRAS[f.id]?.roles.includes(activeRole);
      return `
      <article class="glass-panel flagship-card" data-id="${f.id}">
        <div class="card-top">
          <span>${f.pin}</span>
          ${isMatch ? '<span class="lens-match-badge">PRIORITY MATCH</span>' : '<span>CASE STUDY →</span>'}
        </div>
        <h3>${f.title}</h3>
        <div class="metric-line">${f.metric}</div>
        <p>${f.summary}</p>
        <div class="tag-row">${f.stack.map((s) => `<span class="tag">${s}</span>`).join('')}</div>
        <div class="card-foot">
          <span>Read Specification</span>
          ${f.links.streamlit ? `<a class="btn-outline btn-sm" href="${f.links.streamlit}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
        </div>
      </article>`;
    })
    .join('');

  flagshipsGrid.querySelectorAll('.flagship-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const item = FLAGSHIPS.find((x) => x.id === card.dataset.id);
      if (item) openDrawer(item);
    });
  });
}
renderFlagships();

document.querySelectorAll('.lens-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeRole = btn.dataset.role || 'all';
    document.querySelectorAll('.lens-btn').forEach((b) => b.classList.toggle('active', b === btn));
    updateUrlState('role', activeRole);
    const notes = {
      all: 'Select a hiring lens to prioritize matching systems, or click any card to inspect specifications.',
      mis: 'Prioritizing Power BI (PL-300), Power Query Control-Total MIS & 3-Way Close systems.',
      eng: 'Prioritizing BigQuery dbt marts, Causal CUPED ML, and DuckDB pipeline systems.',
    };
    const roleNote = document.getElementById('role-note');
    if (roleNote) roleNote.textContent = notes[activeRole] || notes.all;
    renderFlagships();
  });
});

// -------------------------------------------------------------------------
// 4. INTERACTIVE ARCHITECTURE LAB (CALM EXECUTIVE EDITION)
// -------------------------------------------------------------------------
const labStage = document.getElementById('lab-stage');

function buildCupedCurveSvg(rho) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const x = 10 + i * 32;
    const r = (i / 10) * 0.9;
    const rem = 1 - r * r;
    const y = 12 + rem * 84;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  const curX = 10 + (rho / 0.9) * 320;
  const curY = 12 + (1 - rho * rho) * 84;
  return `
    <div class="lab-chart-box">
      <div class="lab-chart-title"><span>CUPED VARIANCE DECAY CURVE</span><span>ρ = ${rho.toFixed(2)}</span></div>
      <svg class="lab-svg" viewBox="0 0 340 110">
        <line x1="10" y1="96" x2="330" y2="96" stroke="currentColor" stroke-opacity="0.16" />
        <polyline fill="none" stroke="#86efac" stroke-width="2" points="${pts.join(' ')}" />
        <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="5" fill="#e7dfd1" />
      </svg>
    </div>`;
}

function buildAlmSvg(bps) {
  const s = bps / 200;
  const retail = Math.max(-70, Math.min(80, 59.45 * s));
  const whole = Math.max(-70, Math.min(80, -25.93 * s));
  const rH = Math.abs(retail) * 0.6;
  const wH = Math.abs(whole) * 0.6;
  const mid = 56;
  const rY = retail >= 0 ? mid - rH : mid;
  const wY = whole >= 0 ? mid - wH : mid;
  return `
    <div class="lab-chart-box">
      <div class="lab-chart-title"><span>NII SENSITIVITY LADDER (BPS)</span><span>${bps >= 0 ? '+' : ''}${bps} bps</span></div>
      <svg class="lab-svg" viewBox="0 0 340 110">
        <line x1="12" y1="${mid}" x2="328" y2="${mid}" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="3 3" />
        <rect x="64" y="${rY.toFixed(1)}" width="64" height="${Math.max(4, rH).toFixed(1)}" rx="5" fill="#86efac" fill-opacity="0.85" />
        <rect x="206" y="${wY.toFixed(1)}" width="64" height="${Math.max(4, wH).toFixed(1)}" rx="5" fill="#fb7185" fill-opacity="0.8" />
        <text x="96" y="104" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Retail-CASA</text>
        <text x="238" y="104" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Wholesale</text>
      </svg>
    </div>`;
}

function renderLab(tab) {
  if (tab === 'cuped') {
    labStage.innerHTML = `
      <div class="lab-grid">
        <div>
          <div class="slider-head"><span>Pre-Experiment Correlation (ρ)</span><strong id="lb-rho">0.70</strong></div>
          <input id="lb-rho-in" class="lab-slider" type="range" min="0" max="0.90" step="0.05" value="0.70" />
          <div class="lab-metrics">
            <div class="lab-stat"><span>Variance Reduction (ρ²)</span><strong id="lb-cut">49.0%</strong></div>
            <div class="lab-stat"><span>Sample Capacity Saved</span><strong id="lb-save">49.0%</strong></div>
          </div>
          <div id="lb-cuped-chart">${buildCupedCurveSvg(0.70)}</div>
        </div>
        <div>
          <div class="bar-row">
            <div class="bar-meta"><span>Standard T-Test Variance</span><span>100.0%</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:100%;opacity:0.35"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-meta"><span>CUPED Adjusted Variance</span><span id="lb-rem-lbl">51.0%</span></div>
            <div class="bar-track"><div id="lb-rem-bar" class="bar-fill" style="width:51%"></div></div>
          </div>
          <p class="section-note" style="margin-top:16px">Hillstrom 64k validation: CUPED reduces variance by 48.8% at ρ = 0.70 paired with mSPRT sequential boundaries &amp; 187.77 Qini AUC.</p>
        </div>
      </div>`;
    document.getElementById('lb-rho-in').addEventListener('input', (e) => {
      const rho = parseFloat(e.target.value);
      const cut = rho * rho * 100;
      const rem = 100 - cut;
      document.getElementById('lb-rho').textContent = rho.toFixed(2);
      document.getElementById('lb-cut').textContent = `${cut.toFixed(1)}%`;
      document.getElementById('lb-save').textContent = `${cut.toFixed(1)}%`;
      document.getElementById('lb-rem-lbl').textContent = `${rem.toFixed(1)}%`;
      document.getElementById('lb-rem-bar').style.width = `${rem}%`;
      document.getElementById('lb-cuped-chart').innerHTML = buildCupedCurveSvg(rho);
    });
  } else if (tab === 'alm') {
    labStage.innerHTML = `
      <div class="lab-grid">
        <div>
          <div class="slider-head"><span>Parallel Yield Curve Shock</span><strong id="lb-bps">+200 bps</strong></div>
          <input id="lb-bps-in" class="lab-slider" type="range" min="-100" max="300" step="25" value="200" />
          <div class="lab-metrics">
            <div class="lab-stat"><span>Retail-CASA Sensitivity</span><strong id="lb-retail">+59.45 bps</strong></div>
            <div class="lab-stat"><span>Wholesale Deposit Shock</span><strong id="lb-whole">-25.93 bps</strong></div>
          </div>
        </div>
        <div>
          <div id="lb-alm-chart">${buildAlmSvg(200)}</div>
          <p class="section-note" style="margin:12px 0 14px">Models Basel III EVE / NII shocks across 80 banks (2,000 FDIC Call Report rows) at 302.9k rows/s with DAX Calculation Groups and Dynamic RLS.</p>
          <a class="btn-outline btn-sm" href="https://cwgwpzcv2mvgmgwyrry85n.streamlit.app/" target="_blank" rel="noreferrer">Launch Banking ALM App ↗</a>
        </div>
      </div>`;
    document.getElementById('lb-bps-in').addEventListener('input', (e) => {
      const bps = parseInt(e.target.value, 10);
      const s = bps / 200;
      document.getElementById('lb-bps').textContent = `${bps >= 0 ? '+' : ''}${bps} bps`;
      document.getElementById('lb-retail').textContent = `${s >= 0 ? '+' : ''}${(59.45 * s).toFixed(2)} bps`;
      document.getElementById('lb-whole').textContent = `${(-25.93 * s) >= 0 ? '+' : ''}${(-25.93 * s).toFixed(2)} bps`;
      document.getElementById('lb-alm-chart').innerHTML = buildAlmSvg(bps);
    });
  } else if (tab === 'mis') {
    const drawGate = (clean) => {
      const rows = clean
        ? [
            ['UK_2010-10.csv', 'Layout A (CSV)', '£0.00', '0', 'PASS', 'pill-pass'],
            ['EU_2010-09.xlsx', 'Layout B (SAP)', '£0.00', '0', 'PASS', 'pill-pass'],
            ['ROW_2010-12.xlsx', 'Layout C (GBP 000)', '+£0.42 (R6)', '0', 'PASS', 'pill-pass'],
          ]
        : [
            ['UK_2010-10.csv', 'Layout A (CSV)', '-£1,420.50', '0', 'FAIL', 'pill-fail'],
            ['EU_2010-09.xlsx', 'Layout B (SAP)', '£0.00', '2 outside mo', 'FAIL', 'pill-fail'],
            ['ROW_2010-12.xlsx', 'Layout C (GBP 000)', 'File omitted', 'n/a', 'MISSING', 'pill-fail'],
          ];
      labStage.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">
            <strong>${clean ? 'Control-Total Gate: 18/18 Regional Files Reconciled' : 'Control-Total Gate: Exceptions Flagged (15 Pass · 2 Fail · 1 Missing)'}</strong>
            <button id="gate-toggle-btn" class="btn-outline btn-sm" type="button">${clean ? 'Simulate Close Defects' : 'Restore Clean Close'}</button>
          </div>
          <table class="gate-table">
            <thead><tr><th>SourceFile</th><th>Ingestion Layout</th><th>Money Variance</th><th>Month Guard</th><th>Status</th></tr></thead>
            <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="pill-status ${r[5]}">${r[4]}</span></td></tr>`).join('')}</tbody>
          </table>
          <div class="lab-chart-box">
            <div class="lab-chart-title"><span>PVM MARGIN BRIDGE WATERFALL</span><span>0.0 RESIDUAL (-INR 19.35L)</span></div>
            <svg class="lab-svg" viewBox="0 0 600 92">
              <rect x="24" y="24" width="110" height="44" rx="5" fill="#e7dfd1" fill-opacity="0.85" />
              <rect x="164" y="34" width="110" height="24" rx="5" fill="#fb7185" fill-opacity="0.75" />
              <rect x="304" y="44" width="110" height="20" rx="5" fill="#fb7185" fill-opacity="0.65" />
              <rect x="444" y="30" width="110" height="38" rx="5" fill="#86efac" fill-opacity="0.85" />
              <text x="79" y="84" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Baseline</text>
              <text x="219" y="84" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Price Δ</text>
              <text x="359" y="84" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Volume/Mix</text>
              <text x="499" y="84" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Realized Net</text>
            </svg>
          </div>
        </div>`;
      document.getElementById('gate-toggle-btn').addEventListener('click', () => drawGate(!clean));
    };
    drawGate(true);
  } else if (tab === 'code') {
    const SNIPPETS = {
      bigquery: {
        label: 'BigQuery Scalar UNNEST & Partition Pruning (GA4)',
        code: `SELECT
  (SELECT value.int_value FROM UNNEST(event_params) WHERE key = 'ga_session_id') AS session_id,
  device.category AS device_category,
  COUNTIF(event_name = 'purchase') AS purchases
FROM \`bigquery-public-data.ga4_obfuscated_sample_ecommerce.events_*\`
WHERE _TABLE_SUFFIX BETWEEN '20201101' AND '20210131'
GROUP BY 1, 2; -- 92.38% bytes pruned vs full scan`,
      },
      dax: {
        label: 'Power BI Deposit Beta NIM Shock & Dynamic RLS (PL-300)',
        code: `NIM Shock Impact (bps) =
VAR ShockBps = SELECTEDVALUE('Scenario'[YieldShockBps], 200)
RETURN
SUMX(
  FactCallReports,
  (FactCallReports[AssetBeta] - FactCallReports[DepositBeta]) * (ShockBps / 100.0)
)

// Dynamic Row-Level Security Role Filter:
[ExecutiveEmail] = USERPRINCIPALNAME()`,
      },
      python: {
        label: 'Python CUPED Variance Reduction Estimator (SciPy / NumPy)',
        code: `def apply_cuped(y: np.ndarray, x_pre: np.ndarray) -> tuple[np.ndarray, float]:
    """Adjust post-metric y using pre-experiment covariate x_pre."""
    cov_xy = np.cov(y, x_pre, ddof=1)[0, 1]
    var_x = np.var(x_pre, ddof=1)
    theta = cov_xy / var_x if var_x > 0 else 0.0
    y_cuped = y - theta * (x_pre - np.mean(x_pre))
    return y_cuped, float(theta)  # Cuts Hillstrom variance by 48.8%`,
      },
    };

    const drawCode = (key) => {
      const s = SNIPPETS[key];
      labStage.innerHTML = `
        <div>
          <div class="code-vault-tabs">
            <button class="btn-outline btn-sm ${key === 'bigquery' ? 'btn-primary' : ''}" data-ck="bigquery" type="button">BigQuery UNNEST</button>
            <button class="btn-outline btn-sm ${key === 'dax' ? 'btn-primary' : ''}" data-ck="dax" type="button">DAX &amp; RLS (PL-300)</button>
            <button class="btn-outline btn-sm ${key === 'python' ? 'btn-primary' : ''}" data-ck="python" type="button">Python CUPED</button>
          </div>
          <div class="lab-chart-title" style="margin-bottom:8px"><span>${s.label}</span><span>PRODUCTION VERIFIED</span></div>
          <div class="code-block-wrap">
            <button id="copy-snippet-btn" class="btn-outline btn-sm copy-code-btn" type="button">Copy</button>
            <pre><code></code></pre>
          </div>
        </div>`;
      labStage.querySelector('code').textContent = s.code;
      labStage.querySelectorAll('[data-ck]').forEach((b) => b.addEventListener('click', () => drawCode(b.dataset.ck)));
      document.getElementById('copy-snippet-btn').addEventListener('click', (e) => {
        navigator.clipboard?.writeText(s.code);
        e.target.textContent = 'Copied ✓';
        setTimeout(() => (e.target.textContent = 'Copy'), 1800);
      });
    };
    drawCode('bigquery');
  }
}

document.querySelectorAll('.lab-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lab-tab').forEach((b) => b.classList.toggle('active', b === btn));
    renderLab(btn.dataset.tab);
  });
});
renderLab('cuped');

// -------------------------------------------------------------------------
// 5. 64-APP ARCHIVE INDEX
// -------------------------------------------------------------------------
const archiveGrid = document.getElementById('archive-grid');
const archiveSearch = document.getElementById('archive-search');
const archiveCount = document.getElementById('archive-count');
const toggleArchiveBtn = document.getElementById('toggle-archive-btn');
const FLAGSHIP_REPOS = new Set(FLAGSHIPS.map((f) => f.links.repo.split('/').pop()));

let allRepos = [];
let activeCat = 'all';
let expandedAll = false;

function classifyRepo(name) {
  if (FLAGSHIP_REPOS.has(name)) return 'flagship';
  const n = name.toLowerCase();
  if (n.includes('warehouse') || n.includes('monitor') || n.includes('data-quality') || n.includes('delivery-sla')) return 'warehouse';
  if (n.includes('cockpit') || n.includes('powerquery') || n.includes('elasticity') || n.includes('shrinkage') || n.includes('revops') || n.includes('board-model') || n.includes('evm') || n.includes('reconciler') || n.includes('ebitda') || n.includes('westgard')) return 'bi';
  if (n.includes('causal') || n.includes('credit') || n.includes('fraud') || n.includes('complaint') || n.includes('thompson') || n.includes('persistency') || n.includes('restatement') || n.includes('dispatch') || n.includes('geo-lift') || n.includes('markdown') || n.includes('maintenance')) return 'causal';
  return 'ml';
}

function renderArchive() {
  const q = archiveSearch.value.trim().toLowerCase();
  const filtered = allRepos.filter((r) => {
    if (activeCat !== 'all' && classifyRepo(r.name) !== activeCat) return false;
    if (!q) return true;
    return r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
  });
  const showFull = q.length > 0 || activeCat !== 'all' || expandedAll;
  const items = showFull ? filtered : filtered.slice(0, 12);

  archiveCount.textContent = showFull
    ? `Showing ${items.length} of ${allRepos.length} applications`
    : `Showing 12 of ${allRepos.length} applications`;
  toggleArchiveBtn.style.display = q || activeCat !== 'all' ? 'none' : 'inline-flex';
  toggleArchiveBtn.textContent = expandedAll ? 'Collapse to 12' : `View All ${allRepos.length}`;

  archiveGrid.innerHTML = items
    .map(
      (r) => `
      <article class="glass-panel repo-card">
        <h4>${r.name}</h4>
        <p>${r.description || 'Deployed analytics and BI repository.'}</p>
        <div class="repo-links">
          ${r.homepageUrl ? `<a class="btn-outline btn-sm" href="${r.homepageUrl}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
          <a class="btn-ghost btn-sm" href="${r.url}" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </article>`
    )
    .join('');
}

fetch('./data/repos_catalog.json')
  .then((r) => r.json())
  .then((data) => {
    allRepos = data;
    renderArchive();
  })
  .catch((err) => console.warn('Could not load repos_catalog.json:', err));

archiveSearch.addEventListener('input', renderArchive);
toggleArchiveBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  expandedAll = !expandedAll;
  renderArchive();
});

document.querySelectorAll('.arch-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.cat;
    document.querySelectorAll('.arch-chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderArchive();
  });
});

// -------------------------------------------------------------------------
// 6. CONTACT FORM & EMAIL COPY
// -------------------------------------------------------------------------
const copyBtn = document.getElementById('copy-email-btn');
copyBtn?.addEventListener('click', () => {
  navigator.clipboard?.writeText('pritampalit02@gmail.com');
  copyBtn.textContent = 'Copied pritampalit02@gmail.com ✓';
  setTimeout(() => (copyBtn.textContent = 'Copy pritampalit02@gmail.com'), 2400);
});

const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById('contact-submit');
  submitBtn.disabled = true;
  contactStatus.textContent = 'Sending inquiry...';
  const fd = new FormData(contactForm);
  fd.append('_subject', 'Portfolio 2.0 Inquiry from pritampalit-official.github.io/portfolio-2.0');
  fd.append('_captcha', 'false');
  try {
    const resp = await fetch('https://formsubmit.co/ajax/pritampalit02@gmail.com', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    });
    if (!resp.ok) throw new Error('Submission failed');
    contactStatus.textContent = 'Sent! Check pritampalit02@gmail.com.';
    contactForm.reset();
  } catch {
    contactStatus.textContent = 'Please use "Mail App ↗" or copy pritampalit02@gmail.com.';
  } finally {
    submitBtn.disabled = false;
  }
});


// -------------------------------------------------------------------------
// 7. SKILL-TO-PROOF CROSS FILTER & MINIMALIST ⌘K SPOTLIGHT
// -------------------------------------------------------------------------
document.querySelectorAll('.skill-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const alreadyActive = pill.classList.contains('active');
    document.querySelectorAll('.skill-pill').forEach((p) => p.classList.remove('active'));
    if (alreadyActive) {
      archiveSearch.value = '';
    } else {
      pill.classList.add('active');
      archiveSearch.value = pill.dataset.query || '';
    }
    activeCat = 'all';
    document.querySelectorAll('.arch-chip').forEach((c) => c.classList.toggle('active', c.dataset.cat === 'all'));
    renderArchive();
  });
});

const cmdkBackdrop = document.getElementById('cmdk-backdrop');
const cmdkInput = document.getElementById('cmdk-input');
const cmdkResults = document.getElementById('cmdk-results');
let cmdkIndex = 0;
let cmdkEntries = [];

function openCmdk() {
  if (!cmdkBackdrop) return;
  cmdkBackdrop.classList.remove('hidden');
  cmdkInput.value = '';
  renderCmdk('');
  setTimeout(() => cmdkInput?.focus(), 40);
}

function closeCmdk() {
  cmdkBackdrop?.classList.add('hidden');
}

function buildCmdkItems(q) {
  const query = q.trim().toLowerCase();
  const baseActions = [
    { label: 'Toggle Obsidian / Daylight Silk Theme', tag: 'ACTION', run: () => themeBtn?.click() },
    { label: 'Download Resume PDF', tag: 'PDF', run: () => window.open('./assets/Pritam_Palit_Resume.pdf', '_blank', 'noopener,noreferrer') },
    { label: 'Copy Email (pritampalit02@gmail.com)', tag: 'CONTACT', run: () => copyBtn?.click() },
    { label: 'Jump to Selected Work (Top 6)', tag: 'SECTION', run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to Interactive Architecture Lab', tag: 'SECTION', run: () => document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Jump to All 64 Repositories', tag: 'SECTION', run: () => document.getElementById('archive')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  const flagshipItems = FLAGSHIPS.map((f) => ({
    label: `Case Study: ${f.title}`,
    tag: 'FLAGSHIP',
    run: () => openDrawer(f),
  }));

  const repoItems = allRepos.map((r) => ({
    label: r.name,
    tag: r.homepageUrl ? 'LIVE APP' : 'GITHUB',
    run: () => window.open(r.homepageUrl || r.url, '_blank', 'noopener,noreferrer'),
  }));

  const combined = [...baseActions, ...flagshipItems, ...repoItems];
  return (query ? combined.filter((x) => `${x.label} ${x.tag}`.toLowerCase().includes(query)) : combined).slice(0, 10);
}

function renderCmdk(q) {
  cmdkEntries = buildCmdkItems(q);
  cmdkIndex = 0;
  cmdkResults.innerHTML = cmdkEntries.length
    ? cmdkEntries
        .map(
          (item, i) => `
          <button class="cmdk-item ${i === 0 ? 'selected' : ''}" data-idx="${i}" type="button">
            <span>${item.label}</span>
            <span>${item.tag}</span>
          </button>`
        )
        .join('')
    : '<div class="cmdk-item" style="cursor:default;opacity:0.6"><span>No matching commands or repositories.</span><span>—</span></div>';

  cmdkResults.querySelectorAll('.cmdk-item[data-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      closeCmdk();
      cmdkEntries[idx]?.run();
    });
  });
}

document.getElementById('open-cmdk-btn')?.addEventListener('click', openCmdk);
document.getElementById('close-cmdk-btn')?.addEventListener('click', closeCmdk);
cmdkBackdrop?.addEventListener('click', (e) => {
  if (e.target === cmdkBackdrop) closeCmdk();
});
cmdkInput?.addEventListener('input', (e) => renderCmdk(e.target.value));

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdkBackdrop?.classList.contains('hidden')) openCmdk();
    else closeCmdk();
    return;
  }
  if (!cmdkBackdrop || cmdkBackdrop.classList.contains('hidden')) return;
  if (e.key === 'Escape') {
    closeCmdk();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    cmdkIndex = Math.min(cmdkEntries.length - 1, cmdkIndex + 1);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    cmdkIndex = Math.max(0, cmdkIndex - 1);
  } else if (e.key === 'Enter' && cmdkEntries[cmdkIndex]) {
    e.preventDefault();
    const target = cmdkEntries[cmdkIndex];
    closeCmdk();
    target.run();
    return;
  } else {
    return;
  }
  cmdkResults.querySelectorAll('.cmdk-item[data-idx]').forEach((el, i) => {
    el.classList.toggle('selected', i === cmdkIndex);
  });
});


// -------------------------------------------------------------------------
// 8. SCROLL PROGRESS, SCROLL-SPY, SPECULAR SHEEN, IST CLOCK & DEEP-LINKING
// -------------------------------------------------------------------------
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener(
  'scroll',
  () => {
    if (!scrollBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollBar.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(2)}%`;
  },
  { passive: true }
);

const navAnchors = document.querySelectorAll('.nav-links a');
const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    });
  },
  { threshold: 0.32 }
);
document.querySelectorAll('section[id]').forEach((s) => spyObserver.observe(s));

document.addEventListener('pointermove', (e) => {
  const card = e.target.closest?.('.flagship-card, .exp-item');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--cmx', `${(e.clientX - r.left).toFixed(1)}px`);
  card.style.setProperty('--cmy', `${(e.clientY - r.top).toFixed(1)}px`);
});

function updateIstClock() {
  const el = document.getElementById('ist-clock');
  if (!el) return;
  try {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    el.textContent = `Bengaluru (IST) ${fmt}`;
  } catch {
    el.textContent = 'Bengaluru (IST) Online';
  }
}
updateIstClock();
setInterval(updateIstClock, 30000);

const copyBundleBtn = document.getElementById('copy-bundle-btn');
copyBundleBtn?.addEventListener('click', () => {
  const bundle = [
    'Pritam Palit — Data Analyst | Analytics Engineer | Microsoft PL-300',
    'Portfolio 2.0: https://pritampalit-official.github.io/portfolio-2.0/',
    'Resume PDF: https://pritampalit-official.github.io/portfolio-2.0/assets/Pritam_Palit_Resume.pdf',
    'Tableau Public: https://public.tableau.com/app/profile/pritam.palit/vizzes',
    'GitHub (64 Live Apps): https://github.com/PritamPalit-official',
    'Email: pritampalit02@gmail.com',
  ].join('\n');
  navigator.clipboard?.writeText(bundle);
  copyBundleBtn.textContent = 'Bundle Copied ✓';
  setTimeout(() => (copyBundleBtn.textContent = 'Copy Recruiter Bundle'), 2200);
});

// Hydrate ?role= and ?project= URL deep-links on initial load
(function hydrateUrlState() {
  try {
    const params = new URLSearchParams(window.location.search);
    const roleParam = params.get('role');
    if (roleParam && ['all', 'mis', 'eng'].includes(roleParam)) {
      document.querySelector(`.lens-btn[data-role="${roleParam}"]`)?.click();
    }
    const projParam = params.get('project');
    if (projParam) {
      const target = FLAGSHIPS.find((f) => f.id === projParam);
      if (target) openDrawer(target);
    }
  } catch { /* ignore */ }
})();
