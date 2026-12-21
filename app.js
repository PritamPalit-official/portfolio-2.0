const FLAGSHIPS = [
  {
    id: 'ga4',
    pin: '01 · DATA ENGINEERING',
    title: 'GA4 Clickstream & Funnel Warehouse',
    metric: '92.38% Pruning Savings · 16/16 dbt Tests · $0.00 Diff',
    summary:
      'Modeled 60,000 nested GA4 events across 90 daily shards using scalar UNNEST(event_params) and incremental dbt marts, isolating a 39.89 pp Mobile vs. Desktop checkout gap at 236,304 events/s.',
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

function openDrawer(item) {
  document.getElementById('drawer-pin').textContent = item.pin;
  document.getElementById('drawer-title').textContent = item.title;
  document.getElementById('drawer-metric').textContent = item.metric;
  document.getElementById('drawer-summary').textContent = item.summary;
  document.getElementById('drawer-stack').innerHTML = item.stack.map((s) => `<span class="tag">${s}</span>`).join('');
  const links = [];
  if (item.links.streamlit) links.push(`<a class="btn-primary" href="${item.links.streamlit}" target="_blank" rel="noreferrer">Open Live Streamlit App ↗</a>`);
  if (item.links.tableau) links.push(`<a class="btn-outline" href="${item.links.tableau}" target="_blank" rel="noreferrer">Open Tableau Public ↗</a>`);
  if (item.links.portal) links.push(`<a class="btn-outline" href="${item.links.portal}" target="_blank" rel="noreferrer">Open Project Portal ↗</a>`);
  links.push(`<a class="btn-ghost" href="${item.links.repo}" target="_blank" rel="noreferrer">Inspect GitHub Repository ↗</a>`);
  document.getElementById('drawer-links').innerHTML = links.join('');
  drawer.classList.remove('hidden');
}

document.getElementById('close-drawer-btn')?.addEventListener('click', (e) => {
  e.stopPropagation();
  drawer.classList.add('hidden');
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') drawer.classList.add('hidden');
});

flagshipsGrid.innerHTML = FLAGSHIPS.map(
  (f) => `
  <article class="glass-panel flagship-card" data-id="${f.id}">
    <div class="card-top">
      <span>${f.pin}</span>
      <span>CASE STUDY →</span>
    </div>
    <h3>${f.title}</h3>
    <div class="metric-line">${f.metric}</div>
    <p>${f.summary}</p>
    <div class="tag-row">${f.stack.map((s) => `<span class="tag">${s}</span>`).join('')}</div>
    <div class="card-foot">
      <span>Read Specification</span>
      ${f.links.streamlit ? `<a class="btn-outline btn-sm" href="${f.links.streamlit}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
    </div>
  </article>`
).join('');

flagshipsGrid.querySelectorAll('.flagship-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const item = FLAGSHIPS.find((x) => x.id === card.dataset.id);
    if (item) openDrawer(item);
  });
});

// -------------------------------------------------------------------------
// 4. INTERACTIVE ARCHITECTURE LAB (CALM EXECUTIVE EDITION)
// -------------------------------------------------------------------------
const labStage = document.getElementById('lab-stage');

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
          <p class="section-note" style="margin-bottom:14px">Models Basel III EVE / NII shocks across 80 banks (2,000 FDIC Call Report rows) at 302.9k rows/s with DAX Calculation Groups and Dynamic RLS.</p>
          <a class="btn-outline btn-sm" href="https://cwgwpzcv2mvgmgwyrry85n.streamlit.app/" target="_blank" rel="noreferrer">Launch Banking ALM App ↗</a>
        </div>
      </div>`;
    document.getElementById('lb-bps-in').addEventListener('input', (e) => {
      const bps = parseInt(e.target.value, 10);
      const s = bps / 200;
      document.getElementById('lb-bps').textContent = `${bps >= 0 ? '+' : ''}${bps} bps`;
      document.getElementById('lb-retail').textContent = `${s >= 0 ? '+' : ''}${(59.45 * s).toFixed(2)} bps`;
      document.getElementById('lb-whole').textContent = `${(-25.93 * s) >= 0 ? '+' : ''}${(-25.93 * s).toFixed(2)} bps`;
    });
  } else {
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
        </div>`;
      document.getElementById('gate-toggle-btn').addEventListener('click', () => drawGate(!clean));
    };
    drawGate(true);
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
