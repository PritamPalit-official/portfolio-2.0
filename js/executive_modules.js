import {
  CHANGELOG_ITEMS,
  DATASET_PROVENANCE,
  FLAGSHIPS,
  GLOSSARY,
  INTERVIEW_QA,
  KPI_DICTIONARY,
} from './catalog_data.js';

export function initExecutiveModules({ openDrawer, setSilkMood, announce }) {
  // 1. Governance & Trust Hub Tabs
  const govStage = document.getElementById('governance-stage');
  function renderGov(tab) {
    if (!govStage) return;
    if (tab === 'notebook') {
      govStage.innerHTML = `
        <div class="matrix-table-wrap"><table class="gate-table gov-diff-table">
          <thead><tr><th>Dimension</th><th>Typical Fresher Notebook</th><th>Portfolio 2.0 Production System</th></tr></thead>
          <tbody>
            <tr><td>Data Schema</td><td>Untyped CSV + manual column fixes</td><td>Pydantic v2 contracts &amp; dbt schema tests</td></tr>
            <tr><td>Validation</td><td>Zero automated test coverage</td><td>44 pytest assertions (90%) + Rules R1-R6 gates</td></tr>
            <tr><td>Query Cost</td><td>Full table scans &amp; 1:N join fan-out</td><td>92.38% BigQuery shard pruning + CTE grain checks</td></tr>
            <tr><td>Delivery</td><td>Static PNG screenshots</td><td>Live Streamlit, Tableau Public, FastAPI &amp; RLS PBIX</td></tr>
          </tbody>
        </table></div>`;
    } else if (tab === 'topology') {
      govStage.innerHTML = `
        <div class="topo-grid">
          <div class="bench-item topo-node"><span>01 · PORTFOLIO SHELL (₹0/yr)</span><strong>GitHub Pages + WebGL Silk + PWA Service Worker</strong></div>
          <div class="bench-item topo-node"><span>02 · INTERACTIVE APPS (64/64)</span><strong>Streamlit Community Cloud + FastAPI + Docker</strong></div>
          <div class="bench-item topo-node"><span>03 · WAREHOUSES &amp; ETL</span><strong>BigQuery Sandbox + DuckDB + dbt-core + Power Query M</strong></div>
          <div class="bench-item topo-node"><span>04 · ENTERPRISE BI</span><strong>Microsoft Power BI (PL-300 / RLS) + Tableau Public LODs</strong></div>
        </div>`;
    } else if (tab === 'provenance') {
      govStage.innerHTML = `
        <div class="matrix-table-wrap"><table class="gate-table">
          <thead><tr><th>Source Authority</th><th>Dataset</th><th>Verified Scale</th></tr></thead>
          <tbody>${DATASET_PROVENANCE.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><strong>${r[2]}</strong></td></tr>`).join('')}</tbody>
        </table></div>`;
    } else if (tab === 'kpi') {
      govStage.innerHTML = `
        <div class="matrix-table-wrap"><table class="gate-table">
          <thead><tr><th>Semantic KPI</th><th>Canonical Formula</th><th>Governance Guard</th></tr></thead>
          <tbody>${KPI_DICTIONARY.map((r) => `<tr><td><strong>${r[0]}</strong></td><td><code>${r[1]}</code></td><td><span class="pill-status pill-pass">${r[2]}</span></td></tr>`).join('')}</tbody>
        </table></div>`;
    } else if (tab === 'redflag') {
      govStage.innerHTML = `
        <div class="matrix-table-wrap"><table class="gate-table gov-diff-table">
          <thead><tr><th>Common Fresher Red Flag</th><th>How Portfolio 2.0 Solves It</th><th>Proof</th></tr></thead>
          <tbody>
            <tr><td>Hardcoded Local File Paths</td><td>Pydantic config schemas + Docker + Streamlit Cloud</td><td><span class="pill-status pill-pass">SOLVED</span></td></tr>
            <tr><td>Unchecked 1:N SQL Join Fan-Out</td><td>Pre-aggregated CTE grain + exact row-count assertions</td><td><span class="pill-status pill-pass">SOLVED</span></td></tr>
            <tr><td>A/B Test P-Value Peeking</td><td>Always-Valid mSPRT sequential boundaries + CUPED</td><td><span class="pill-status pill-pass">SOLVED</span></td></tr>
            <tr><td>Untested Notebook Code</td><td>44 pytest unit tests (90%) + 16/16 dbt schema tests</td><td><span class="pill-status pill-pass">SOLVED</span></td></tr>
          </tbody>
        </table></div>`;
    } else if (tab === 'quarantine') {
      const baseRows = [
        { id: 'evt_88412', user: 'NULL', rev: 42.0, rule: 'dbt not_null(user_id)', fail: true },
        { id: 'evt_88419', user: 'u_9021', rev: -12.40, rule: 'Singular SQL rev >= 0', fail: true },
        { id: 'evt_88425', user: 'u_4410', rev: 118.50, rule: 'All 16 dbt Contracts Pass', fail: false },
      ];
      const renderQuar = (rows) => {
        govStage.innerHTML = `
          <div class="sub-box">
            <div class="lab-chart-title"><span>DBT SCHEMA CONTRACT QUARANTINE ROUTER (GA4 STAGING)</span><span>16/16 TESTS</span></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
              <button id="q-inject-bad-btn" class="btn-outline btn-sm" type="button">+ Inject Malformed Payload</button>
              <button id="q-backfill-btn" class="btn-primary btn-sm" type="button">Backfill &amp; Re-Promote Quarantined ✓</button>
            </div>
            <div class="matrix-table-wrap"><table class="gate-table">
              <thead><tr><th>Batch Row</th><th>Check Evaluated</th><th>Routing Action</th></tr></thead>
              <tbody>
                ${rows.map((r) => `
                  <tr class="${r.fail ? 'row-fail' : 'row-pass'}">
                    <td><code>${r.id} · user=${r.user} · rev=${r.rev}</code></td>
                    <td>${r.rule}</td>
                    <td><span class="pill-status ${r.fail ? 'pill-fail' : 'pill-pass'}">${r.fail ? 'QUARANTINED' : 'PROMOTED TO MART'}</span></td>
                  </tr>`).join('')}
              </tbody>
            </table></div>
          </div>`;
        document.getElementById('q-inject-bad-btn')?.addEventListener('click', () => {
          rows.unshift({ id: `evt_${Math.floor(88500 + Math.random() * 400)}`, user: 'u_771', rev: -99.9, rule: 'Singular SQL rev >= 0', fail: true });
          renderQuar(rows);
        });
        document.getElementById('q-backfill-btn')?.addEventListener('click', () => {
          rows.forEach((r) => { r.fail = false; r.user = r.user === 'NULL' ? 'backfill_id' : r.user; r.rev = Math.abs(r.rev); r.rule = 'Backfilled · All 16 Contracts Pass'; });
          renderQuar(rows);
          window.showAtelierToast?.('Re-Promoted Quarantined Records cleanly to Gold Mart ✓');
        });
      };
      renderQuar(baseRows);
    } else {
      govStage.innerHTML = `
        <div class="code-vault-tabs" style="margin-bottom:12px">
          <button class="btn-primary btn-sm qa-filter-btn" data-qatopic="all" type="button">All (6)</button>
          <button class="btn-outline btn-sm qa-filter-btn" data-qatopic="sql" type="button">SQL</button>
          <button class="btn-outline btn-sm qa-filter-btn" data-qatopic="dax" type="button">DAX / RLS</button>
          <button class="btn-outline btn-sm qa-filter-btn" data-qatopic="dbt" type="button">dbt</button>
          <button class="btn-outline btn-sm qa-filter-btn" data-qatopic="cuped" type="button">CUPED / Stats</button>
          <button class="btn-outline btn-sm qa-filter-btn" data-qatopic="mis" type="button">MIS</button>
          <button id="qa-random-btn" class="btn-subtle" type="button">Random Drill ↻</button>
        </div>
        <div class="qa-list">
          ${INTERVIEW_QA.map(
            (item, idx) => `
            <details class="qa-item" ${idx === 0 ? 'open' : ''}>
              <summary>${item.q}</summary>
              <p>${item.a}</p>
            </details>`
          ).join('')}
        </div>`;
    }
  }

  document.querySelectorAll('.gov-tab').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.gov-tab').forEach((x) => x.classList.toggle('active', x === b));
      renderGov(b.dataset.gov);
    });
  });
  renderGov('notebook');

  // 2. Glossary Tooltip Popovers
  const glossTip = document.getElementById('glossary-tip');
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest?.('[data-term]');
    if (!el || !glossTip) return;
    const def = GLOSSARY[el.dataset.term];
    if (!def) return;
    glossTip.innerHTML = `<strong>${el.dataset.term}:</strong> ${def}`;
    const r = el.getBoundingClientRect();
    glossTip.style.left = `${Math.min(window.innerWidth - 300, Math.max(12, r.left))}px`;
    glossTip.style.top = `${r.bottom + 8}px`;
    glossTip.classList.remove('hidden');
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest?.('[data-term]')) glossTip?.classList.add('hidden');
  });

  // 4. 60-Second Guided Recruiter Tour
  const tourStops = [
    { sel: '#experience', title: 'Step 1/4 · Industry Pedigree', body: 'Ex-HDFC Life (-30% reporting TAT, 10k+ SQL segmentation) & Ex-Coding Ninjas (+20% engagement, A/B experimentation).' },
    { sel: '#work', title: 'Step 2/4 · Top 6 Governed Systems', body: 'Every flagship ships Data Lineage, Before/After architecture, ADRs, and live Streamlit + Tableau Public links.' },
    { sel: '#systems', title: 'Step 3/4 · Interactive Engineering Lab', body: 'Stress-test CUPED Sample Size, DAX Filter Context, SQL Fan-Out traps, Cohort Heatmaps & drop your own CSV.' },
    { sel: '#contact', title: 'Step 4/4 · Resume & Direct Dispatch', body: 'Download the Resume PDF, copy the Recruiter Bundle, or dispatch an interview inquiry directly.' },
  ];
  const tourBar = document.getElementById('tour-bar');
  let tourIdx = 0;

  function showTourStep(idx) {
    if (!tourBar) return;
    tourIdx = idx;
    const stop = tourStops[idx];
    const targetSec = document.querySelector(stop.sel);
    targetSec?.classList.add('visible');
    targetSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('tour-title').textContent = stop.title;
    document.getElementById('tour-body').textContent = stop.body;
    document.getElementById('tour-next-btn').textContent = idx === tourStops.length - 1 ? 'Finish Tour ✓' : 'Next Stop →';
    tourBar.classList.remove('hidden');
    tourBar.setAttribute('aria-hidden', 'false');
    announce?.(`Guided Tour ${stop.title}`);
  }

  function closeTourBar() {
    if (!tourBar) return;
    tourBar.classList.add('hidden');
    tourBar.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest?.('#start-tour-btn')) {
      e.stopPropagation();
      showTourStep(0);
    } else if (e.target.closest?.('#tour-next-btn')) {
      e.stopPropagation();
      if (tourIdx < tourStops.length - 1) showTourStep(tourIdx + 1);
      else closeTourBar();
    } else if (e.target.closest?.('#tour-exit-btn')) {
      e.stopPropagation();
      closeTourBar();
    }
  });

  // 5. Generic Editorial Modal Helper (Interactive CV / Credentials Vault / Changelog)
  const infoModal = document.getElementById('info-modal');
  const infoTitle = document.getElementById('info-modal-title');
  const infoKicker = document.getElementById('info-modal-kicker');
  const infoBody = document.getElementById('info-modal-body');

  function openInfoModal(kicker, title, html) {
    if (!infoModal) return;
    infoKicker.textContent = kicker;
    infoTitle.textContent = title;
    infoBody.innerHTML = html;
    infoModal.classList.remove('hidden');
    document.body.classList.add('zen-dim');
  }

  function closeInfoModal() {
    infoModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  }

  document.getElementById('close-info-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeInfoModal();
  });
  infoModal?.addEventListener('click', (e) => {
    if (e.target === infoModal || e.target.closest?.('#close-info-btn')) closeInfoModal();
  });

  document.getElementById('open-cv-btn')?.addEventListener('click', () => {
    openInfoModal(
      'TAILORED 1-PAGE RESUME BUILDER',
      'Pritam Palit — Data, Business & MIS Analyst',
      `
      <div class="cv-builder-checks">
        <label><input type="checkbox" class="cv-sec-chk" data-sec="hdfc" checked /> Include HDFC Life (-30% TAT)</label>
        <label><input type="checkbox" class="cv-sec-chk" data-sec="cn" checked /> Include Coding Ninjas (A/B Uplift)</label>
        <label><input type="checkbox" class="cv-sec-chk" data-sec="ga4" checked /> Include GA4 BigQuery &amp; dbt</label>
        <label><input type="checkbox" class="cv-sec-chk" data-sec="alm" checked /> Include Banking ALM (PL-300)</label>
      </div>
      <div id="cv-live-preview">
        <div class="bench-item" data-cvsec="hdfc"><span>EXPERIENCE · JAN 2024 – OCT 2024</span><strong>Sales &amp; Data Analyst — HDFC Life</strong><p>Cut weekly MIS TAT by 30% (5+ hrs/wk), segmented 10k+ records in SQL (+12% qualification), built self-service KPI views (-40% ad-hoc asks).</p></div>
        <div class="bench-item" data-cvsec="cn"><span>INTERNSHIP · JUN 2022 – DEC 2022</span><strong>Social Media &amp; Data Analyst — Coding Ninjas</strong><p>Ran A/B experiments across 12+ growth campaigns (+20% engagement, +15% CTR, -10% CPA).</p></div>
        <div class="bench-item" data-cvsec="ga4"><span>FLAGSHIP · ANALYTICS ENG</span><strong>GA4 Clickstream Warehouse (92.38% BigQuery cut · 16/16 dbt tests)</strong></div>
        <div class="bench-item" data-cvsec="alm"><span>FLAGSHIP · ENTERPRISE BI</span><strong>Banking Treasury NIM &amp; Dynamic RLS Cockpit (PL-300 · 302.9k rows/s)</strong></div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
        <button id="cv-print-btn" class="btn-primary btn-sm" type="button">Print Tailored PDF</button>
        <a class="btn-outline btn-sm" href="./assets/Pritam_Palit_Resume.pdf" download="Pritam_Palit_Resume.pdf">Original PDF ↓</a>
        <button id="cv-jump-ga4" class="btn-subtle" type="button">Inspect GA4 Warehouse →</button>
      </div>`
    );
    document.querySelectorAll('.cv-sec-chk').forEach((chk) => {
      chk.addEventListener('change', () => {
        const block = document.querySelector(`[data-cvsec="${chk.dataset.sec}"]`);
        if (block) block.style.display = chk.checked ? '' : 'none';
      });
    });
    document.getElementById('cv-print-btn')?.addEventListener('click', () => window.print());
    document.getElementById('cv-jump-ga4')?.addEventListener('click', () => {
      closeInfoModal();
      openDrawer(FLAGSHIPS[0]);
    });
  });

  document.getElementById('open-creds-btn')?.addEventListener('click', () => {
    openInfoModal(
      'VERIFIABLE CREDENTIALS VAULT',
      'Industry Certifications & PL-300 Exam Breakdown',
      `
      <div class="sub-box" style="margin-bottom:12px">
        <div class="lab-chart-title"><span>PL-300 POWER BI COMPETENCY SPECTRUM</span><span style="color:var(--sage)">VERIFIED</span></div>
        <div class="bar-row"><div class="bar-meta"><span>Prepare &amp; Clean Data (Power Query M)</span><span>25–30%</span></div><div class="bar-track"><div class="bar-fill" style="width:94%"></div></div></div>
        <div class="bar-row"><div class="bar-meta"><span>Model Data (Star Schemas, DAX, TOM, RLS)</span><span>25–30%</span></div><div class="bar-track"><div class="bar-fill" style="width:96%"></div></div></div>
        <div class="bar-row"><div class="bar-meta"><span>Visualize &amp; Deploy Governance</span><span>40–45%</span></div><div class="bar-track"><div class="bar-fill" style="width:92%"></div></div></div>
      </div>
      <div class="bench-list">
        <div class="bench-item"><span>MICROSOFT CERTIFIED · PL-300</span><strong>Power BI Data Analyst Associate</strong><p>Semantic Star Schemas, Calculation Groups, TOM, Dynamic RLS &amp; Power Query M.</p></div>
        <div class="bench-item"><span>GOOGLE / COURSERA</span><strong>Google Data Analytics Professional Certificate</strong><p>End-to-end SQL cleaning, Tableau visualization &amp; R/Spreadsheet analysis.</p></div>
        <div class="bench-item"><span>SCALER · SKILL MASTERY</span><strong>SQL, Python Libraries &amp; EDA Mastery</strong><p>Relational window functions, vectorized NumPy/Pandas &amp; statistical diagnostics.</p></div>
        <div class="bench-item"><span>DATACAMP &amp; UDEMY</span><strong>SQL for Data Science &amp; Excel for Data Analysis</strong></div>
      </div>`
    );
  });

  document.getElementById('open-changelog-btn')?.addEventListener('click', () => {
    openInfoModal(
      'PORTFOLIO SOFTWARE RELEASES',
      'Portfolio 2.0 Engineering Changelog',
      `<div class="bench-list">${CHANGELOG_ITEMS.map((c) => `<div class="bench-item"><span>${c[0]}</span><strong>${c[1]}</strong></div>`).join('')}</div>`
    );
  });

  // 6. Copy ATS Plain-Text Summary + Smart Inquiry Presets
  document.getElementById('copy-ats-btn')?.addEventListener('click', (e) => {
    const ats = [
      'PRITAM PALIT | Data Analyst, Business Analyst & Analytics Engineer (Microsoft PL-300)',
      'Experience: Sales & Data Analyst at HDFC Life (-30% MIS TAT, 10k+ SQL segmentation) | Coding Ninjas Intern (12+ A/B campaigns, +20% engagement)',
      'Top Systems: GA4 dbt Warehouse (92.38% BigQuery cut), Synthea Clinical LODs ($4.76M ROI), Banking NIM ALM (302.9k rows/s RLS), CUPED Uplift (48.8% var cut), 3-Way MIS Close (214.6k/s), PowerQuery Control Gate (18 files, Rules R1-R6)',
      'Portfolio 2.0: https://pritampalit-official.github.io/portfolio-2.0/ | Email: pritampalit02@gmail.com',
    ].join('\n');
    navigator.clipboard?.writeText(ats);
    e.target.textContent = 'ATS Summary Copied ✓';
    window.showAtelierToast?.('Copied ATS Plain-Text Summary ✓');
    setTimeout(() => (e.target.textContent = 'Copy ATS Plain-Text'), 2200);
  });

  document.querySelectorAll('.preset-msg-btn').forEach((b) => {
    b.addEventListener('click', () => {
      const ta = document.querySelector('#contact-form textarea[name="message"]');
      if (ta) {
        ta.value = b.dataset.msg || '';
        ta.focus();
      }
    });
  });

  // 7. Silk Mood Switcher Sync
  document.querySelectorAll('.mood-btn').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach((x) => x.classList.toggle('active', x === b));
      setSilkMood?.(b.dataset.mood);
    });
  });

  return { closeInfoModal, closeTourBar };
}
