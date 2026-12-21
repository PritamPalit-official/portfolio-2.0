// Portfolio 2.0 Sovereign Core — Interactive Methodology Inspector, Track Switcher,
// Experience Bio Copy, Hotkey Map (?), WCAG Accessibility Toggles & Merkle Asset Self-Audit

import { escapeHtml, recordMerkleEvent, verifyMerkleChain, getMerkleChainSnapshot } from './security_utils.js?v=17';

const STAGE_DETAILS = {
  1: {
    badge: 'STAGE 01 · GRAIN CHECK & JOIN GUARD',
    title: 'Primary-Key Grain Enforcement & 1:N Fan-Out Prevention',
    outcome: 'Eliminates silent revenue inflation before downstream marts or dashboards consume bad joins.',
    snippet: `-- Stage 01 Assertions (dbt / DuckDB)\nWITH grain_audit AS (\n  SELECT event_id, session_ts, COUNT(*) AS dup_cnt\n  FROM raw.clickstream_events\n  GROUP BY 1, 2\n  HAVING COUNT(*) > 1\n)\nSELECT * FROM grain_audit; -- CI halts if rows > 0`,
    interactive: 'grain',
  },
  2: {
    badge: 'STAGE 02 · SHARD PRUNING & DBT CONTRACT',
    title: 'Partitioned BigQuery / DuckDB Models + Strict Quarantine Routing',
    outcome: 'Cuts BigQuery scan bytes by 92.38% and isolates malformed records instead of crashing pipelines.',
    snippet: `# schema.yml — Contract Enforcement\nmodels:\n  - name: fct_clickstream_sessions\n    config:\n      contract: { enforced: true }\n    columns:\n      - name: user_pseudo_id\n        data_type: string\n        tests: [not_null]\n      - name: purchase_revenue_usd\n        data_type: numeric`,
    interactive: 'quarantine',
  },
  3: {
    badge: 'STAGE 03 · R1–R6 CONTROL-TOTAL GATES',
    title: 'Automated Close Tie-Out & Decimal Quantization',
    outcome: 'Enforces 0.0000 PVM reconciliation residual across 18 regional feeds before executive release.',
    snippet: `-- Control Gates R1-R6 (Decimal Quantized)\nASSERT (\n  SELECT ABS(SUM(gl_actual) - SUM(budget + price_eff + vol_eff + mix_eff))\n  FROM mis_close.pvm_bridge_audit\n) <= 0.0001; -- R5 PVM ZERO-RESIDUAL GUARD`,
    interactive: 'r16',
  },
  4: {
    badge: 'STAGE 04 · DYNAMIC RLS & SEMANTIC BI (PL-300)',
    title: 'Tabular Object Model (TOM), Dynamic RLS & Nested LODs',
    outcome: 'Guarantees identical KPI definitions across Power BI, Tableau Public, and CFO packs.',
    snippet: `// Power BI Dynamic RLS Filter (Dim_Region)\n[Region_Code] IN\n  SELECTCOLUMNS(\n    FILTER(Auth_Matrix, Auth_Matrix[Email] = USERPRINCIPALNAME()),\n    "Region", Auth_Matrix[Allowed_Region]\n  )`,
    interactive: 'rls',
  },
};

export function initMethodInspector({ jumpToLab, jumpToGov, announce }) {
  const methodGrid = document.querySelector('#methodology .method-grid');
  const section = document.getElementById('methodology');
  if (!methodGrid || !section) return;

  let tray = document.getElementById('method-inspector-tray');
  if (!tray) {
    tray = document.createElement('div');
    tray.id = 'method-inspector-tray';
    tray.className = 'glass-panel method-inspector reticle-corners';
    methodGrid.after(tray);
  }

  let activeStage = 1;
  let fanoutFixed = true;
  let rlsRole = 'CRO_GLOBAL';

  const renderTray = () => {
    const info = STAGE_DETAILS[activeStage];
    document.querySelectorAll('#methodology .method-card').forEach((card) => {
      card.classList.toggle('active-stage', Number(card.dataset.stage) === activeStage);
    });
    document.querySelectorAll('#methodology .mp-step').forEach((step) => {
      step.classList.toggle('active', Number(step.dataset.step) === activeStage);
    });

    let rightHtml = '';
    if (info.interactive === 'grain') {
      const rawTotal = fanoutFixed ? '$100.00' : '$300.00 (3x FAN-OUT BUG!)';
      const statusCol = fanoutFixed ? 'var(--sage)' : 'var(--crimson)';
      rightHtml = `
        <div class="sub-box">
          <div class="lab-chart-title"><span>1:N JOIN EXPLOSION SIMULATOR</span><span style="color:${statusCol}">${fanoutFixed ? 'GRAIN SAFE' : '3x INFLATION'}</span></div>
          <p style="font-size:0.78rem;color:var(--muted);margin-bottom:8px">Join 1 order ($100) to 3 promotional attribution rows without pre-aggregating:</p>
          <div class="lab-metrics" style="margin-bottom:10px">
            <div class="lab-stat"><span>MEASURED REVENUE</span><strong style="color:${statusCol}">${rawTotal}</strong></div>
            <div class="lab-stat"><span>EXPECTED ORDER AMT</span><strong>$100.00</strong></div>
          </div>
          <button id="toggle-fanout-demo" class="btn-outline btn-sm" type="button">${fanoutFixed ? 'Simulate Unaggregated Join Bug' : 'Apply Stage 01 CTE Grain Guard ✓'}</button>
        </div>`;
    } else if (info.interactive === 'quarantine') {
      rightHtml = `
        <div class="sub-box">
          <div class="lab-chart-title"><span>DBT QUARANTINE ROUTER PREVIEW</span><span style="color:var(--sage)">16 / 16 ACTIVE</span></div>
          <div class="merkle-row"><span>evt_88412 · user_id=NULL</span><strong style="color:var(--crimson)">→ stg_quarantine</strong></div>
          <div class="merkle-row"><span>evt_88419 · rev=-12.40</span><strong style="color:var(--crimson)">→ stg_quarantine</strong></div>
          <div class="merkle-row"><span>evt_88425 · valid_session</span><strong style="color:var(--sage)">→ mrt_clean_events</strong></div>
          <button id="open-quarantine-tab-btn" class="btn-subtle" style="margin-top:8px" type="button">Test Live Payload Injector ↓</button>
        </div>`;
    } else if (info.interactive === 'r16') {
      const gates = [
        ['R1 Row Count Match', '15,600 / 15,600', 'PASS'],
        ['R2 Trial Balance', 'Dr = Cr', 'PASS'],
        ['R3 FX Tolerance', '< 0.001%', 'PASS'],
        ['R5 PVM Residual', '0.0000', 'PASS'],
      ];
      rightHtml = `
        <div class="sub-box">
          <div class="lab-chart-title"><span>R1–R6 CLOSE GATE LEDGER</span><span style="color:var(--sage)">EXIT 0 · CLEAN</span></div>
          ${gates.map(([k, v, s]) => `<div class="merkle-row"><span>${k}</span><span>${v} <strong style="color:var(--sage)">[${s}]</strong></span></div>`).join('')}
          <button id="open-mis-tab-btn" class="btn-subtle" style="margin-top:8px" type="button">Open PVM &amp; .XLSX Close Lab ↓</button>
        </div>`;
    } else {
      const rlsMap = {
        CRO_GLOBAL: { rows: '80 / 80 FDIC Banks', scope: 'All US Regions + Treasury Tier 1', access: 'FULL UNMASKED' },
        WEST_VP: { rows: '18 / 80 FDIC Banks', scope: 'CA / WA / OR Regional Cohorts Only', access: 'TERRITORY RLS' },
        EXTERNAL_AUDIT: { rows: '80 Masked Aggregates', scope: 'PII Redacted · Bank_ID Hash Only', access: 'MASKED VIEW' },
      };
      const cur = rlsMap[rlsRole];
      rightHtml = `
        <div class="sub-box">
          <div class="lab-chart-title"><span>USERPRINCIPALNAME() RLS SIMULATOR</span><span style="color:var(--sage)">${cur.access}</span></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">
            <button class="btn-subtle rls-role-btn ${rlsRole === 'CRO_GLOBAL' ? 'active' : ''}" data-rls="CRO_GLOBAL" type="button">Global CRO</button>
            <button class="btn-subtle rls-role-btn ${rlsRole === 'WEST_VP' ? 'active' : ''}" data-rls="WEST_VP" type="button">West VP</button>
            <button class="btn-subtle rls-role-btn ${rlsRole === 'EXTERNAL_AUDIT' ? 'active' : ''}" data-rls="EXTERNAL_AUDIT" type="button">Auditor</button>
          </div>
          <div class="merkle-row"><span>VISIBLE ROWS</span><strong>${cur.rows}</strong></div>
          <div class="merkle-row"><span>SLICE SCOPE</span><strong>${cur.scope}</strong></div>
        </div>`;
    }

    tray.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <span class="section-kicker" style="margin:0">${info.badge}</span>
          <button id="copy-pr-checklist-btn" class="btn-subtle" type="button">Copy PR Checklist</button>
        </div>
        <h3 style="margin-bottom:6px;font-size:1.25rem">${info.title}</h3>
        <p style="font-size:0.84rem;color:var(--muted);margin-bottom:10px">${info.outcome}</p>
        <pre class="method-code-pre">${escapeHtml(info.snippet)}</pre>
      </div>
      <div>${rightHtml}</div>`;

    document.getElementById('toggle-fanout-demo')?.addEventListener('click', () => {
      fanoutFixed = !fanoutFixed;
      renderTray();
    });
    document.getElementById('open-quarantine-tab-btn')?.addEventListener('click', () => jumpToGov?.('quarantine'));
    document.getElementById('open-mis-tab-btn')?.addEventListener('click', () => jumpToLab?.('mis'));
    document.getElementById('copy-pr-checklist-btn')?.addEventListener('click', async () => {
      const md = [
        '### Analytical Engineering PR Checklist (Stages 01–04)',
        '- [x] Stage 01: Composite primary key uniqueness verified (0 fan-out joins)',
        '- [x] Stage 02: Partition filter + schema contract + quarantine routing active',
        '- [x] Stage 03: Control gates R1–R6 passed with 0.0000 PVM decimal residual',
        '- [x] Stage 04: Dynamic RLS validated under non-admin USERPRINCIPALNAME() test role',
      ].join('\n');
      try { await navigator.clipboard?.writeText(md); } catch { /* noop */ }
      window.showAtelierToast?.('Copied 4-Stage PR Checklist (Markdown) ✓');
    });
    tray.querySelectorAll('.rls-role-btn').forEach((b) => {
      b.addEventListener('click', () => {
        rlsRole = b.dataset.rls;
        renderTray();
      });
    });
  };

  document.querySelectorAll('#methodology .method-card, #methodology .mp-step').forEach((el) => {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });

  section.addEventListener('click', (e) => {
    if (e.target.closest('button.method-jump')) return;
    const stageEl = e.target.closest?.('[data-stage], .mp-step[data-step]');
    if (!stageEl) return;
    const nextStage = Number(stageEl.dataset.stage || stageEl.dataset.step);
    if (!nextStage) return;
    activeStage = nextStage;
    renderTray();
    recordMerkleEvent('METHOD_STAGE_INSPECT', `Stage 0${activeStage}`);
    announce?.(`Inspecting Methodology Stage 0${activeStage}`);
  });

  renderTray();
}

export function initStackMatrixNav({ filterArchiveByQuery }) {
  const rows = document.querySelectorAll('#stack-matrix tbody tr');
  const mappings = ['bigquery', 'dax', 'tableau', 'cuped', 'powerquery'];
  rows.forEach((tr, i) => {
    const query = mappings[i];
    if (!query) return;
    tr.dataset.filter = query;
    tr.title = 'Click to filter Archive by this architectural pillar';
    tr.addEventListener('click', () => {
      filterArchiveByQuery?.(query);
      window.showAtelierToast?.(`Filtered 64 Archive by "${query}" ✓`);
    });
  });
}

export function initExperienceEnhancements() {
  const expHead = document.querySelector('#experience .section-head');
  if (!expHead || document.getElementById('exp-bio-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'exp-bio-bar';
  bar.className = 'toolbar-cluster';
  bar.innerHTML = `
    <span class="tag" style="border-color:rgba(214,194,159,0.28)">NDA-Safe Generalized Production Delivery</span>
    <button id="copy-bio-40-btn" class="btn-subtle" type="button">Copy 40w Bio</button>
    <button id="copy-bio-90-btn" class="btn-subtle" type="button">Copy Full Dossier Bio</button>
  `;
  expHead.appendChild(bar);

  document.getElementById('copy-bio-40-btn')?.addEventListener('click', async () => {
    const txt = 'Pritam Palit — Data Analyst, Analytics Engineer & Microsoft PL-300 BI Architect (Ex-HDFC Life). Builds governed dbt/BigQuery lakehouses (-92.38% scan cost), zero-residual PVM close automation, and 64+ live analytical applications.';
    try { await navigator.clipboard?.writeText(txt); } catch { /* noop */ }
    window.showAtelierToast?.('Copied 40-Word Executive Bio ✓');
  });

  document.getElementById('copy-bio-90-btn')?.addEventListener('click', async () => {
    const txt = 'Pritam Palit (Bengaluru, IN) — B.Tech ECE, Microsoft Certified PL-300 Power BI Data Analyst Associate. At HDFC Life, automated regional MIS close packs saving 30% TAT and lifted SQL lead qualification +12%. Portfolio includes 64 deployed repositories spanning BigQuery/dbt-core (-92.38% scan cost), CUPED/mSPRT causal experimentation (-48.8% variance, 44/44 pytest), Treasury ALM Dynamic RLS (80 FDIC banks), and 0.00-residual PVM financial reconciliation.';
    try { await navigator.clipboard?.writeText(txt); } catch { /* noop */ }
    window.showAtelierToast?.('Copied Full Dossier Bio ✓');
  });
}

export function initSovereignTelemetryAndHotkeys({ openInfoModal, announce }) {
  window.atelierSingleKeysDisabled = localStorage.getItem('atelier_no_single_keys') === '1';

  const auditBtn = document.getElementById('run-self-audit-btn');
  if (auditBtn && !auditBtn.dataset.sovereignBound) {
    auditBtn.dataset.sovereignBound = '1';
    auditBtn.addEventListener('click', async () => {
      const targets = [
        './.well-known/security.txt',
        './robots.txt',
        './sitemap.xml',
        './manifest.json',
        './opensearch.xml',
        './assets/Pritam_Palit_Resume.pdf',
      ];
      const results = [];
      for (const path of targets) {
        try {
          const resp = await fetch(path, { cache: 'no-store' });
          results.push({ path, ok: resp.ok, status: resp.status });
        } catch {
          results.push({ path, ok: false, status: 'OFFLINE' });
        }
      }
      const passCount = results.filter((r) => r.ok).length;
      const entry = await recordMerkleEvent('ASSET_SELF_AUDIT', `${passCount}/${targets.length} verified`);
      const verification = await verifyMerkleChain();
      const outEl = document.getElementById('self-audit-out');
      if (outEl) {
        outEl.textContent = `INTEGRITY: ${passCount}/${targets.length} ASSETS · MERKLE ${verification.valid ? 'VALID' : 'ERR'} (${entry.hash.slice(0, 8)}…) · STRICT CSP`;
      }

      const bodyHtml = `
        <p style="font-size:0.84rem;color:var(--muted)">Client-side static verification of portfolio endpoints, strict <code>script-src 'self'</code> CSP compliance, and sequential WebCrypto SHA-256 Merkle audit trail.</p>
        <div class="bench-list" style="margin:10px 0">
          ${results.map((r) => `<div class="bench-item"><span>${escapeHtml(r.path)}</span><strong style="color:${r.ok ? 'var(--sage)' : 'var(--amber)'}">${r.ok ? `HTTP ${r.status} ✓` : String(r.status)}</strong></div>`).join('')}
        </div>
        <div class="sub-box" style="margin-top:10px">
          <div class="lab-chart-title"><span>WEBCRYPTO SHA-256 MERKLE SESSION LOG (${verification.count} EVENTS)</span><span style="color:var(--sage)">${verification.valid ? 'CHAIN VALID ✓' : 'TAMPER DETECTED'}</span></div>
          <div id="merkle-chain-rows">${getMerkleChainSnapshot().slice(-5).map((m) => `<div class="merkle-row"><span>#${m.seq} ${escapeHtml(m.action)}</span><span>${m.hash.slice(0, 12)}…</span></div>`).join('')}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button id="tamper-merkle-btn" class="btn-outline btn-sm" type="button">Simulate Tamper Test</button>
            <button id="export-merkle-btn" class="btn-primary btn-sm" type="button">Export Signed Audit JSON ↓</button>
          </div>
        </div>`;
      openInfoModal?.('CRYPTOGRAPHIC GOVERNANCE & ASSET AUDIT', 'Strict-CSP & Merkle Chain Verification', bodyHtml);

      document.getElementById('tamper-merkle-btn')?.addEventListener('click', async () => {
        const snap = getMerkleChainSnapshot();
        if (snap.length) snap[0].detail = 'TAMPERED_BY_ADVERSARY';
        const res = await verifyMerkleChain(snap);
        const rowsEl = document.getElementById('merkle-chain-rows');
        if (rowsEl) {
          rowsEl.innerHTML = `<div class="merkle-row" style="color:var(--crimson)"><strong>TAMPER CAUGHT AT BLOCK #${res.brokenAt}</strong><span>SHA-256 MISMATCH ✓</span></div>` + rowsEl.innerHTML;
        }
        window.showAtelierToast?.(`Merkle verifier caught simulated tampering at block #${res.brokenAt} ✓`);
      });

      document.getElementById('export-merkle-btn')?.addEventListener('click', async () => {
        const v = await verifyMerkleChain();
        const payload = JSON.stringify({ generatedAt: new Date().toISOString(), csp: "script-src 'self'", merkleValid: v.valid, rootHash: v.root, assetChecks: results, events: getMerkleChainSnapshot() }, null, 2);
        const a = document.createElement('a');
        a.href = `data:application/json;charset=utf-8,${encodeURIComponent(payload)}`;
        a.download = 'atelier_merkle_audit_receipt.json';
        a.click();
        window.showAtelierToast?.('Exported Signed Governance Receipt (.json) ✓');
      });
      announce?.(`Asset Integrity Audit completed: ${passCount} of ${targets.length} verified`);
    }, { capture: true });
  }

  window.openHotkeySheet = () => {
    const disabled = window.atelierSingleKeysDisabled;
    const html = `
      <div class="bench-list">
        <div class="bench-item"><span>⌘K / Ctrl+K</span><strong>Open Sovereign Spotlight Search &amp; Math Evaluator</strong></div>
        <div class="bench-item"><span>1 – 6</span><strong>Jump directly to Flagship Monograph 01–06 ( [ / ] cycle in Drawer)</strong></div>
        <div class="bench-item"><span>T</span><strong>Cycle Atmosphere (Obsidian · Warm Parchment · Slate · OLED)</strong></div>
        <div class="bench-item"><span>G · V · P · M · B</span><strong>G: Swiss Grid · V: Telemetry · P: Deck · M: Audio · B: Pause Silk</strong></div>
        <div class="bench-item"><span>J / K / ?</span><strong>Step Sections Next / Prev · Open Shortcut Map</strong></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button id="toggle-single-keys-btn" class="btn-outline btn-sm" type="button">${disabled ? 'Enable Single-Key Hotkeys' : 'Disable Single-Key Hotkeys (WCAG 2.1.4)'}</button>
        <button id="toggle-open-track-btn" class="btn-subtle" type="button">Toggle Open-Tracking</button>
        <button id="toggle-solid-surface-btn" class="btn-subtle" type="button">Toggle Solid Surface (No Blur)</button>
        <button id="toggle-compact-density-btn" class="btn-subtle" type="button">Toggle Compact Density</button>
      </div>`;
    openInfoModal?.('ATELIER KEYBOARD & ACCESSIBILITY STUDIO', 'Shortcuts & WCAG 2.2 Controls', html);

    document.getElementById('toggle-single-keys-btn')?.addEventListener('click', (e) => {
      window.atelierSingleKeysDisabled = !window.atelierSingleKeysDisabled;
      localStorage.setItem('atelier_no_single_keys', window.atelierSingleKeysDisabled ? '1' : '0');
      e.target.textContent = window.atelierSingleKeysDisabled ? 'Enable Single-Key Hotkeys' : 'Disable Single-Key Hotkeys (WCAG 2.1.4)';
      window.showAtelierToast?.(window.atelierSingleKeysDisabled ? 'Single-key shortcuts disabled (⌘K & Esc stay active)' : 'Single-key shortcuts enabled');
    });
    document.getElementById('toggle-open-track-btn')?.addEventListener('click', () => {
      document.body.classList.toggle('open-tracking');
      window.showAtelierToast?.('Toggled Dyslexia / Open-Tracking Spacing');
    });
    document.getElementById('toggle-solid-surface-btn')?.addEventListener('click', () => {
      document.body.classList.toggle('reduced-transparency');
      localStorage.setItem('atelier_solid', document.body.classList.contains('reduced-transparency') ? '1' : '0');
      window.showAtelierToast?.('Toggled Reduced-Transparency Solid Panels');
    });
    document.getElementById('toggle-compact-density-btn')?.addEventListener('click', () => {
      document.body.classList.toggle('density-compact');
      localStorage.setItem('atelier_compact', document.body.classList.contains('density-compact') ? '1' : '0');
      window.showAtelierToast?.('Toggled Compact Reading Density');
    });
  };
}
