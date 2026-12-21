import { downloadLiveMisXlsx, renderFuzzyAndEtlLab, renderLiveSqlLab } from './frontier_labs.js';
import { inspectParquetMetadata, renderChallengeLab, renderMonteCarloAndTornado } from './nextgen_labs.js?v=15';
import { renderBiTheaterLab, renderMsprtAndParquetLab } from './bi_simulator_lab.js?v=16';
import { renderSqlOsLab } from './sql_os_sandbox.js?v=16';
import { renderMisProLab } from './mis_theater_pro.js?v=16';

function buildCupedCurveSvg(rho) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const x = 10 + i * 32;
    const r = (i / 10) * 0.9;
    const y = 12 + (1 - r * r) * 84;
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

export function renderLabSuite(labStage, tab, formatMoneyFn) {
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
          <div class="sub-box">
            <div class="lab-chart-title"><span>SAMPLE-SIZE &amp; STATISTICAL POWER PLANNER (80% POWER, α=0.05)</span></div>
            <div class="planner-inputs">
              <label>Baseline Conv % <input id="pwr-base" type="number" min="1" max="50" step="0.5" value="5.0" /></label>
              <label>MDE Rel Lift % <input id="pwr-mde" type="number" min="2" max="50" step="1" value="10" /></label>
            </div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>Standard N / Arm</span><strong id="pwr-std-n">31,342</strong></div>
              <div class="lab-stat"><span>CUPED N / Arm</span><strong id="pwr-cuped-n" style="color:var(--sage)">15,984</strong></div>
            </div>
            <p id="pwr-days-note" class="section-note" style="margin-top:10px;font-size:0.8rem">At 4,000 daily visitors, CUPED cuts experiment duration from <strong>15.7 days</strong> to <strong>8.0 days</strong>.</p>
          </div>
          <div class="bar-row" style="margin-top:14px">
            <div class="bar-meta"><span>CUPED Remaining Variance</span><span id="lb-rem-lbl">51.0%</span></div>
            <div class="bar-track"><div id="lb-rem-bar" class="bar-fill" style="width:51%"></div></div>
          </div>
        </div>
      </div>`;

    const recalcPower = () => {
      const rho = parseFloat(document.getElementById('lb-rho-in').value);
      const p1 = Math.max(0.005, (parseFloat(document.getElementById('pwr-base').value) || 5) / 100);
      const rel = Math.max(0.01, (parseFloat(document.getElementById('pwr-mde').value) || 10) / 100);
      const p2 = Math.min(0.99, p1 * (1 + rel));
      const d = p2 - p1;
      const pBar = (p1 + p2) / 2;
      const stdN = Math.round((15.69 * pBar * (1 - pBar)) / Math.max(1e-6, d * d));
      const cupedN = Math.round(stdN * (1 - rho * rho));
      const cut = rho * rho * 100;
      const rem = 100 - cut;
      document.getElementById('lb-rho').textContent = rho.toFixed(2);
      document.getElementById('lb-cut').textContent = `${cut.toFixed(1)}%`;
      document.getElementById('lb-save').textContent = `${cut.toFixed(1)}%`;
      document.getElementById('lb-rem-lbl').textContent = `${rem.toFixed(1)}%`;
      document.getElementById('lb-rem-bar').style.width = `${rem}%`;
      document.getElementById('lb-cuped-chart').innerHTML = buildCupedCurveSvg(rho);
      document.getElementById('pwr-std-n').textContent = stdN.toLocaleString();
      document.getElementById('pwr-cuped-n').textContent = cupedN.toLocaleString();
      document.getElementById('pwr-days-note').innerHTML = `At 4,000 daily visitors, CUPED cuts runtime from <strong>${((stdN * 2) / 4000).toFixed(1)} days</strong> to <strong>${((cupedN * 2) / 4000).toFixed(1)} days</strong>.`;
    };
    ['lb-rho-in', 'pwr-base', 'pwr-mde'].forEach((id) => document.getElementById(id).addEventListener('input', recalcPower));
    recalcPower();
  } else if (tab === 'alm') {
    const daxModes = {
      default: { label: 'Standard Filter Context (Region = West, Tier = CASA)', val: '+59.45 bps', note: 'Evaluates only the active slicer slice across 80 FDIC banks.' },
      all: { label: 'CALCULATE(..., ALL(DimRegion))', val: '+18.20 bps (All-Bank Avg)', note: 'Removes region filter to compute benchmark share of total portfolio NIM.' },
      allexcept: { label: 'CALCULATE(..., ALLEXCEPT(DimBank, DimBank[Tier]))', val: '+34.10 bps (Tier Peer)', note: 'Preserves Tier filter while clearing Bank ID for peer-cohort benchmarking.' },
      keepfilters: { label: 'CALCULATE(..., KEEPFILTERS(DimQuarter[Q]=Q4))', val: '+41.80 bps (Intersect)', note: 'Intersects existing quarter slicers instead of overwriting active page filters.' },
    };
    labStage.innerHTML = `
      <div class="lab-grid">
        <div>
          <div class="slider-head"><span>Parallel Yield Curve Shock</span><strong id="lb-bps">+200 bps</strong></div>
          <input id="lb-bps-in" class="lab-slider" type="range" min="-100" max="300" step="25" value="200" />
          <div class="lab-metrics">
            <div class="lab-stat"><span>Retail-CASA Sensitivity</span><strong id="lb-retail">+59.45 bps</strong></div>
            <div class="lab-stat"><span>Wholesale Deposit Shock</span><strong id="lb-whole">-25.93 bps</strong></div>
          </div>
          <div id="lb-alm-chart">${buildAlmSvg(200)}</div>
        </div>
        <div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>DAX CALCULATE() FILTER-CONTEXT DEBUGGER</span><span>PL-300</span></div>
            <div class="code-vault-tabs" style="margin-bottom:10px">
              <button class="btn-primary btn-sm dax-ctx-btn" data-ctx="default" type="button">Filter Context</button>
              <button class="btn-outline btn-sm dax-ctx-btn" data-ctx="all" type="button">ALL()</button>
              <button class="btn-outline btn-sm dax-ctx-btn" data-ctx="allexcept" type="button">ALLEXCEPT()</button>
              <button class="btn-outline btn-sm dax-ctx-btn" data-ctx="keepfilters" type="button">KEEPFILTERS()</button>
            </div>
            <div class="bench-item">
              <span id="dax-ctx-lbl">${daxModes.default.label}</span>
              <strong id="dax-ctx-val">${daxModes.default.val}</strong>
            </div>
            <p id="dax-ctx-note" class="section-note" style="margin-top:8px;font-size:0.8rem">${daxModes.default.note}</p>
          </div>
          <a class="btn-outline btn-sm" style="margin-top:14px" href="https://cwgwpzcv2mvgmgwyrry85n.streamlit.app/" target="_blank" rel="noreferrer">Launch Banking ALM App ↗</a>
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
    labStage.querySelectorAll('.dax-ctx-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        labStage.querySelectorAll('.dax-ctx-btn').forEach((b) => {
          b.className = `${b === btn ? 'btn-primary' : 'btn-outline'} btn-sm dax-ctx-btn`;
        });
        const m = daxModes[btn.dataset.ctx];
        document.getElementById('dax-ctx-lbl').textContent = m.label;
        document.getElementById('dax-ctx-val').textContent = m.val;
        document.getElementById('dax-ctx-note').textContent = m.note;
      });
    });
  } else if (tab === 'sql') {
    let cteBefore = true;
    const drawSqlLab = (mode) => {
      const fanSafe = mode === 'safe';
      labStage.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>BIGQUERY EXECUTION PLAN &amp; CTE REORDER</span><button id="cte-order-btn" class="btn-subtle" type="button">${cteBefore ? 'WHERE Before UNNEST ✓' : 'WHERE After UNNEST (Slow)'}</button></div>
            <div class="slider-head"><span>Monthly Query Volume (TB Unpartitioned)</span><strong id="bq-tb-lbl">12 TB / mo</strong></div>
            <input id="bq-tb-in" class="lab-slider" type="range" min="1" max="50" step="1" value="12" />
            <div class="bar-row">
              <div class="bar-meta"><span>Full Shard Scan (100%)</span><strong id="bq-cost-raw">$75.00 / mo</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:100%;opacity:0.35"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-meta"><span>${cteBefore ? 'Pruned + Pushed Filter (7.62%)' : 'Late Filter Post-Unnest (62.4%)'}</span><strong id="bq-cost-opt" style="color:${cteBefore ? 'var(--sage)' : '#fb7185'}">$${(12 * 6.25 * (cteBefore ? 0.0762 : 0.624)).toFixed(2)} / mo</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${cteBefore ? 7.62 : 62.4}%"></div></div>
            </div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>SQL 1:N JOIN FAN-OUT TRAP SIMULATOR</span><span>GRAIN AUDIT</span></div>
            <div class="code-vault-tabs" style="margin-bottom:10px">
              <button class="${fanSafe ? 'btn-primary' : 'btn-outline'} btn-sm fan-btn" data-fan="safe" type="button">CTE Pre-Aggregated ($0 Diff)</button>
              <button class="${!fanSafe ? 'btn-primary' : 'btn-outline'} btn-sm fan-btn" data-fan="broken" type="button">Direct 1:N Join (Fan-Out Bug)</button>
            </div>
            <table class="gate-table">
              <thead><tr><th>Metric</th><th>Order Items × Payments</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Order Count</td><td>${fanSafe ? '99,441 (Exact)' : '103,812 (+4,371 dupes)'}</td><td><span class="pill-status ${fanSafe ? 'pill-pass' : 'pill-fail'}">${fanSafe ? 'MATCH' : 'INFLATED'}</span></td></tr>
                <tr><td>Realized GMV</td><td>${fanSafe ? formatMoneyFn(15843553, 'usd') : formatMoneyFn(28910420, 'usd') + ' (1.82x)'}</td><td><span class="pill-status ${fanSafe ? 'pill-pass' : 'pill-fail'}">${fanSafe ? 'VERIFIED' : 'DRIFT'}</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>`;
      document.getElementById('bq-tb-in').addEventListener('input', (e) => {
        const tb = parseInt(e.target.value, 10);
        document.getElementById('bq-tb-lbl').textContent = `${tb} TB / mo`;
        document.getElementById('bq-cost-raw').textContent = `$${(tb * 6.25).toFixed(2)} / mo`;
        document.getElementById('bq-cost-opt').textContent = `$${(tb * 6.25 * (cteBefore ? 0.0762 : 0.624)).toFixed(2)} / mo`;
      });
      document.getElementById('cte-order-btn').addEventListener('click', () => {
        cteBefore = !cteBefore;
        drawSqlLab(mode);
      });
      labStage.querySelectorAll('.fan-btn').forEach((b) => b.addEventListener('click', () => drawSqlLab(b.dataset.fan)));
    };
    drawSqlLab('safe');
  } else if (tab === 'mis') {
    const cohorts = [
      ['M0 (Jan)', 100, 92, 86, 82, 79],
      ['M1 (Feb)', 100, 89, 84, 80, null],
      ['M2 (Mar)', 100, 94, 88, null, null],
      ['M3 (Apr)', 100, 91, null, null, null],
    ];
    let qcDrift = false;
    const drawMis = (clean) => {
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
      const qcPts = qcDrift ? [0.2, 0.5, 1.1, 1.9, 2.3, 2.6, 3.2] : [0.2, -0.4, 0.6, -0.3, 0.8, -0.2, 0.4];
      const poly = qcPts.map((v, i) => `${20 + i * 48},${55 - v * 12}`).join(' ');
      labStage.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:18px">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">
              <strong>${clean ? 'Control-Total Gate: 18/18 Regional Files Reconciled' : 'Control-Total Gate: Exceptions Flagged (15 Pass · 2 Fail · 1 Missing)'}</strong>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button id="export-xlsx-btn" class="btn-primary btn-sm" type="button">Export Live .xlsx ↓</button>
                <button id="gate-toggle-btn" class="btn-outline btn-sm" type="button">${clean ? 'Simulate Close Defects' : 'Restore Clean Close'}</button>
              </div>
            </div>
            <table class="gate-table">
              <thead><tr><th>SourceFile</th><th>Ingestion Layout</th><th>Money Variance</th><th>Month Guard</th><th>Status</th></tr></thead>
              <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="pill-status ${r[5]}">${r[4]}</span></td></tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="lab-grid">
            <div class="sub-box">
              <div class="lab-chart-title"><span>LIVE PVM MARGIN BRIDGE CALCULATOR</span><span>0.0 RESIDUAL</span></div>
              <div class="slider-head"><span>Price Δ (<span id="pvm-p-lbl">-4%</span>) · Volume Δ (<span id="pvm-v-lbl">-6%</span>)</span><strong id="pvm-net">-INR 19.60L</strong></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                <input id="pvm-p-in" class="lab-slider" type="range" min="-15" max="15" step="1" value="-4" />
                <input id="pvm-v-in" class="lab-slider" type="range" min="-15" max="15" step="1" value="-6" />
              </div>
              <div class="lab-chart-title" style="margin-top:8px"><span>M0-M4 COHORT RETENTION HEATMAP</span><span>NRR / LOGO</span></div>
              <table class="cohort-table">
                <thead><tr><th>Cohort</th><th>M0</th><th>M1</th><th>M2</th><th>M3</th><th>M4</th></tr></thead>
                <tbody>${cohorts.map((c) => `<tr><td>${c[0]}</td>${c.slice(1).map((v) => v === null ? '<td class="ch-empty">—</td>' : `<td style="background:rgba(134,239,172,${(v / 320).toFixed(2)})">${v}%</td>`).join('')}</tr>`).join('')}</tbody>
              </table>
            </div>
            <div class="sub-box">
              <div class="lab-chart-title"><span>WESTGARD QC &amp; LEVEY-JENNINGS DRIFT MONITOR</span><button id="qc-drift-btn" class="btn-subtle" type="button">${qcDrift ? 'Clear Drift ✓' : 'Inject 1_3s Drift'}</button></div>
              <svg class="lab-svg" viewBox="0 0 340 110">
                <line x1="10" y1="19" x2="330" y2="19" stroke="#fb7185" stroke-dasharray="3 3" stroke-opacity="0.6" />
                <line x1="10" y1="55" x2="330" y2="55" stroke="currentColor" stroke-opacity="0.2" />
                <line x1="10" y1="91" x2="330" y2="91" stroke="#fb7185" stroke-dasharray="3 3" stroke-opacity="0.6" />
                <polyline fill="none" stroke="${qcDrift ? '#fb7185' : '#86efac'}" stroke-width="2" points="${poly}" />
              </svg>
              <p class="section-note" style="font-size:0.78rem">${qcDrift ? 'Westgard 1_3s & 2_2s calibration drift triggered — run halted prior to reporting.' : 'All QC runs within ±2σ analytical tolerance across clinical/data sensors.'}</p>
            </div>
          </div>
        </div>`;
      document.getElementById('export-xlsx-btn').addEventListener('click', () => {
        const pVal = parseFloat(document.getElementById('pvm-p-in')?.value || -4);
        const vVal = parseFloat(document.getElementById('pvm-v-in')?.value || -6);
        downloadLiveMisXlsx(pVal, vVal);
      });
      document.getElementById('gate-toggle-btn').addEventListener('click', () => drawMis(!clean));
      document.getElementById('qc-drift-btn').addEventListener('click', () => {
        qcDrift = !qcDrift;
        drawMis(clean);
      });
      const updatePvm = () => {
        const p = parseFloat(document.getElementById('pvm-p-in').value) / 100;
        const v = parseFloat(document.getElementById('pvm-v-in').value) / 100;
        const net = 200 * ((1 + p) * (1 + v) - 1);
        document.getElementById('pvm-p-lbl').textContent = `${p >= 0 ? '+' : ''}${(p * 100).toFixed(0)}%`;
        document.getElementById('pvm-v-lbl').textContent = `${v >= 0 ? '+' : ''}${(v * 100).toFixed(0)}%`;
        document.getElementById('pvm-net').textContent = `${net >= 0 ? '+' : '-'}INR ${Math.abs(net).toFixed(2)}L`;
      };
      document.getElementById('pvm-p-in').addEventListener('input', updatePvm);
      document.getElementById('pvm-v-in').addEventListener('input', updatePvm);
    };
    drawMis(true);
  } else if (tab === 'csv') {
    const SAMPLES = {
      hdfc: 'policy_id,region,premium_inr,persistency_flag\nPOL-101,East,24500,1\nPOL-102,West,,1\nPOL-103,North,18900,0\nPOL-102,West,18900,1\nPOL-105,South,31200,1',
      olist: 'order_id,customer_state,price_brl,review_score\nORD-901,SP,149.90,5\nORD-902,RJ,89.50,4\nORD-903,MG,,2\nORD-904,SP,210.00,5\nORD-905,BA,64.00,',
    };
    labStage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>CLIENT-SIDE CSV QUALITY AUDITOR (100% LOCAL)</span><span>ZERO UPLOAD</span></div>
          <div id="csv-dropzone" class="csv-dropzone">
            <p>Drop any <code>.csv</code> or <code>.parquet</code> file here or select a sample dataset:</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px">
              <button class="btn-outline btn-sm csv-sample-btn" data-sample="hdfc" type="button">HDFC_Policies.csv</button>
              <button class="btn-outline btn-sm csv-sample-btn" data-sample="olist" type="button">Olist_Orders.csv</button>
              <button id="pq-sample-btn" class="btn-outline btn-sm" type="button">ga4_mart.parquet</button>
              <label class="btn-primary btn-sm" style="cursor:pointer">Browse CSV/Parquet <input id="csv-file-in" type="file" accept=".csv,.parquet" hidden /></label>
            </div>
          </div>
        </div>
        <div id="csv-audit-out" class="sub-box">
          <div class="lab-chart-title"><span>INSTANT SCHEMA &amp; NULL REPORT</span><span>READY</span></div>
          <p class="section-note" style="font-size:0.84rem">Select a sample or drop a CSV file to compute row count, duplicate primary keys, and per-column null percentages.</p>
        </div>
      </div>`;

    const auditCsv = (text, name) => {
      const lines = text.trim().split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map((h) => h.trim());
      const rows = lines.slice(1).map((l) => l.split(','));
      const seenKeys = new Set();
      let dupes = 0;
      rows.forEach((r) => {
        const k = (r[0] || '').trim();
        if (seenKeys.has(k)) dupes++;
        seenKeys.add(k);
      });
      const colStats = headers.map((h, idx) => {
        const nulls = rows.filter((r) => !r[idx] || !r[idx].trim()).length;
        return `<tr><td>${h}</td><td>${nulls} (${((nulls / rows.length) * 100).toFixed(0)}%)</td><td><span class="pill-status ${nulls === 0 ? 'pill-pass' : 'pill-fail'}">${nulls === 0 ? 'CLEAN' : 'NULLS'}</span></td></tr>`;
      });
      document.getElementById('csv-audit-out').innerHTML = `
        <div class="lab-chart-title"><span>AUDIT: ${name}</span><span>${rows.length} ROWS · ${dupes} DUPE PKs</span></div>
        <div class="matrix-table-wrap"><table class="gate-table">
          <thead><tr><th>Column</th><th>Missing</th><th>Status</th></tr></thead>
          <tbody>${colStats.join('')}</tbody>
        </table></div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          <button id="dl-dbt-yaml-btn" class="btn-outline btn-sm" type="button">Download dbt schema.yml ↓</button>
        </div>`;
      document.getElementById('dl-dbt-yaml-btn')?.addEventListener('click', () => {
        const cleanName = name.replace(/[^a-z0-9_]/gi, '_').toLowerCase();
        const yml = [
          'version: 2',
          'models:',
          `  - name: stg_${cleanName}`,
          '    columns:',
          ...headers.map((h, i) => `      - name: ${h.replace(/[^a-z0-9_]/gi, '_').toLowerCase()}\n        tests:${i === 0 ? '\n          - unique' : ''}\n          - not_null`),
        ].join('\n');
        const a = document.createElement('a');
        a.href = `data:text/yaml;charset=utf-8,${encodeURIComponent(yml)}`;
        a.download = `stg_${cleanName}_schema.yml`;
        a.click();
        window.showAtelierToast?.('Generated dbt schema.yml ✓');
      });
    };

    labStage.querySelectorAll('.csv-sample-btn').forEach((b) => {
      b.addEventListener('click', () => auditCsv(SAMPLES[b.dataset.sample], `${b.dataset.sample}.csv`));
    });
    document.getElementById('pq-sample-btn').addEventListener('click', () => {
      document.getElementById('csv-audit-out').innerHTML = `
        <div class="lab-chart-title"><span>PARQUET SCHEMA: ga4_mart.parquet</span><span>ZSTD · 4 ROW GROUPS</span></div>
        <table class="gate-table">
          <thead><tr><th>Column</th><th>Physical Type</th><th>Codec</th></tr></thead>
          <tbody>
            <tr><td>clean_session_id</td><td>BYTE_ARRAY (UTF8)</td><td><span class="pill-status pill-pass">ZSTD</span></td></tr>
            <tr><td>device_category</td><td>BYTE_ARRAY (UTF8)</td><td><span class="pill-status pill-pass">ZSTD</span></td></tr>
            <tr><td>reached_purchase</td><td>INT64</td><td><span class="pill-status pill-pass">RLE_DICT</span></td></tr>
          </tbody>
        </table>`;
    });
    document.getElementById('csv-file-in').addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.name.toLowerCase().endsWith('.parquet')) {
        f.arrayBuffer().then((buf) => {
          const info = inspectParquetMetadata(buf, f.name);
          document.getElementById('csv-audit-out').innerHTML = `<div class="bench-item"><span>PARQUET HEADER INSPECTOR (${info.sizeKb} KB)</span><strong>Magic PAR1: ${info.validMagic ? 'VALID ✓' : 'UNVERIFIED'} · Footer: ${info.footerBytes} bytes</strong></div>`;
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = () => auditCsv(String(reader.result || ''), f.name);
      reader.readAsText(f);
    });
    const dz = document.getElementById('csv-dropzone');
    dz.addEventListener('dragover', (e) => e.preventDefault());
    dz.addEventListener('drop', (e) => {
      e.preventDefault();
      const f = e.dataTransfer?.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => auditCsv(String(reader.result || ''), f.name);
      reader.readAsText(f);
    });
    auditCsv(SAMPLES.hdfc, 'HDFC_Policies.csv');
  } else if (tab === 'livesql') {
    renderLiveSqlLab(labStage);
  } else if (tab === 'etl') {
    renderFuzzyAndEtlLab(labStage);
  } else if (tab === 'sim') {
    renderMonteCarloAndTornado(labStage);
  } else if (tab === 'challenge') {
    renderChallengeLab(labStage);
  } else if (tab === 'bitheater') {
    renderBiTheaterLab(labStage);
  } else if (tab === 'msprt') {
    renderMsprtAndParquetLab(labStage);
  } else if (tab === 'sqlos') {
    renderSqlOsLab(labStage);
  } else if (tab === 'mispro') {
    renderMisProLab(labStage);
  } else {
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
    const ERDS = {
      DimBank: '1:* -> FactCallReports[BankKey] · Isolates Tier, AssetClass & PeerGroup via Dynamic RLS.',
      DimQuarter: '1:* -> FactCallReports[QuarterKey] · Powers Calculation Group QoQ & YoY time intelligence.',
      DimSecurityMap: '1:* -> DimBank[ManagerEmail] · Filters semantic model via USERPRINCIPALNAME().',
    };

    const drawSchemaAndCode = (key, dim = 'DimBank') => {
      const s = SNIPPETS[key];
      labStage.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>STAR SCHEMA ERD INSPECTOR (BANKING ALM)</span><span>1:* SINGLE</span></div>
            <div class="erd-grid">
              <button class="${dim === 'DimBank' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimBank" type="button">DimBank</button>
              <button class="${dim === 'DimQuarter' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimQuarter" type="button">DimQuarter</button>
              <button class="${dim === 'DimSecurityMap' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimSecurityMap" type="button">DimSecurityMap</button>
            </div>
            <div class="bench-item" style="margin-top:12px">
              <span>${dim} -> FactCallReports</span>
              <strong>${ERDS[dim]}</strong>
            </div>
          </div>
          <div>
            <div class="code-vault-tabs">
              <button class="${key === 'bigquery' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ck="bigquery" type="button">BigQuery UNNEST</button>
              <button class="${key === 'dax' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ck="dax" type="button">DAX &amp; RLS (PL-300)</button>
              <button class="${key === 'python' ? 'btn-primary' : 'btn-outline'} btn-sm" data-ck="python" type="button">Python CUPED</button>
            </div>
            <div class="lab-chart-title" style="margin-bottom:8px"><span>${s.label}</span><span>PRODUCTION VERIFIED</span></div>
            <div class="code-block-wrap">
              <button id="copy-snippet-btn" class="btn-outline btn-sm copy-code-btn" type="button">Copy</button>
              <pre><code></code></pre>
            </div>
          </div>
        </div>`;
      labStage.querySelector('code').textContent = s.code;
      labStage.querySelectorAll('[data-ck]').forEach((b) => b.addEventListener('click', () => drawSchemaAndCode(b.dataset.ck, dim)));
      labStage.querySelectorAll('.erd-dim-btn').forEach((b) => b.addEventListener('click', () => drawSchemaAndCode(key, b.dataset.dim)));
      document.getElementById('copy-snippet-btn').addEventListener('click', (e) => {
        navigator.clipboard?.writeText(s.code);
        e.target.textContent = 'Copied ✓';
        setTimeout(() => (e.target.textContent = 'Copy'), 1800);
      });
    };
    drawSchemaAndCode('bigquery');
  }
}
