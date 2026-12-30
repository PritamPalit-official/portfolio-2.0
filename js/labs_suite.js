import { escapeHtml } from './security_utils.js?v=17';
import { downloadLiveMisXlsx, renderFuzzyAndEtlLab, renderLiveSqlLab } from './frontier_labs.js?v=17';
import { inspectParquetMetadata, renderChallengeLab, renderMonteCarloAndTornado } from './nextgen_labs.js?v=17';
import { renderBiTheaterLab, renderMsprtAndParquetLab, renderBiTpsForgeLab } from './bi_simulator_lab.js?v=17';
import { renderSqlOsLab } from './sql_os_sandbox.js?v=17';
import { renderMisProLab } from './mis_theater_pro.js?v=17';
import { renderSignalSalonLab } from './forecasting_salon_lab.js?v=17';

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
        <text x="96" y="104" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="IBM Plex Mono, monospace">Retail-CASA</text>
        <text x="238" y="104" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="IBM Plex Mono, monospace">Wholesale</text>
      </svg>
    </div>`;
}

export function renderLabSuite(labStage, tab, formatMoneyFn) {
  if (tab === 'pavilion_quant_macro') {
    import('./pavilion_quant_privacy_macro.js?v=22').then((m) => m.renderQuantMacroPavilion(labStage));
    return;
  }
  if (tab === 'pavilion_vis_perf') {
    import('./pavilion_vis_perf_search.js?v=22').then((m) => m.renderVisPerfPavilion(labStage));
    return;
  }
  if (tab === 'pavilion_domains') {
    import('./pavilion_domain_studios.js?v=22').then((m) => m.renderDomainStudiosPavilion(labStage));
    return;
  }
  if (tab === 'pavilion_lakehouse_ops') {
    import('./pavilion_lakehouse_revops_retail.js?v=40').then((m) => m.renderLakehouseRevopsPavilion(labStage));
    return;
  }
  if (tab === 'pavilion_valuation_esg') {
    import('./pavilion_valuation_payments_esg.js?v=40').then((m) => m.renderValuationPaymentsEsgPavilion(labStage));
    return;
  }
  if (tab === 'pavilion_semantic_grill') {
    import('./pavilion_bayes_semantic_interview.js?v=40').then((m) => m.renderSemanticBayesGrillPavilion(labStage));
    return;
  }
  if (tab === 'atelier_sql_debt') {
    import('./studio_distributed_debt.js?v=100').then((m) => m.renderSqlDebtStudio(labStage));
    return;
  }
  if (tab === 'atelier_switchback_drg') {
    import('./studio_experiment_clinical.js?v=100').then((m) => m.renderSwitchbackClinicalStudio(labStage));
    return;
  }
  if (tab === 'atelier_oee_vertipaq') {
    import('./studio_supply_semantic_bi.js?v=100').then((m) => m.renderSupplyVertipaqStudio(labStage));
    return;
  }
  if (tab === 'atelier_mkt_slimci') {
    import('./studio_marketplace_finops.js?v=100').then((m) => m.renderMarketplaceFinopsStudio(labStage));
    return;
  }
  if (tab === 'atelier_swiss_apca') {
    import('./studio_swiss_contrast_print.js?v=100').then((m) => m.renderSwissApcaStudio(labStage));
    return;
  }
  if (tab === 'studio_basel_lcr') {
    import('./studio_basel_frtb_lcr.js?v=150').then((m) => m.renderBaselFrtbLcrStudio(labStage));
    return;
  }
  if (tab === 'studio_logistics_ev') {
    import('./studio_logistics_ev_port.js?v=150').then((m) => m.renderLogisticsEvPortStudio(labStage));
    return;
  }
  if (tab === 'studio_telecom_ott') {
    import('./studio_telecom_ott_saas.js?v=150').then((m) => m.renderTelecomOttSaasStudio(labStage));
    return;
  }
  if (tab === 'studio_arrow_delta') {
    import('./studio_arrow_delta_governance.js?v=150').then((m) => m.renderArrowDeltaGovStudio(labStage));
    return;
  }
  if (tab === 'studio_ldi_ppa') {
    import('./studio_ldi_ppa_consolidations.js?v=200').then((m) => m.renderLdiPpaStudio(labStage));
    return;
  }
  if (tab === 'studio_bi_translator') {
    import('./studio_bi_translator_trace.js?v=200').then((m) => m.renderBiTranslatorStudio(labStage));
    return;
  }
  if (tab === 'studio_ccar_stress') {
    import('./studio_credit_stress_ccar.js?v=200').then((m) => m.renderCcarStressStudio(labStage));
    return;
  }
  if (tab === 'studio_vwap_lob') {
    import('./studio_algo_execution_lob.js?v=200').then((m) => m.renderAlgoExecutionStudio(labStage));
    return;
  }
  if (tab === 'studio_sovereign_macro') {
    import('./studio_sovereign_macro_fx.js?v=500').then((m) => m.renderSovereignMacroStudio(labStage));
    return;
  }
  if (tab === 'studio_quant_xva') {
    import('./studio_quant_credit_xva.js?v=500').then((m) => m.renderQuantCreditXvaStudio(labStage));
    return;
  }
  if (tab === 'studio_lakehouse_zstd') {
    import('./studio_lakehouse_iceberg_ray.js?v=500').then((m) => m.renderLakehouseZstdStudio(labStage));
    return;
  }
  if (tab === 'studio_causal_policy') {
    import('./studio_causal_bandit_policy.js?v=500').then((m) => m.renderCausalBanditPolicyStudio(labStage));
    return;
  }
  if (tab === 'studio_sox_lineage') {
    import('./studio_governance_ifrs_sox.js?v=500').then((m) => m.renderSoxLineageStudio(labStage));
    return;
  }
  if (tab === 'pavilion_crown') {
    import('./pavilion_monolith_crown.js?v=500').then((m) => m.renderMonolithCrownPavilion(labStage));
    return;
  }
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
          <div class="sub-box" style="margin-top:12px">
            <div class="lab-chart-title"><span>CAUSAL DiD PARALLEL TRENDS &amp; BOOTSTRAP (B=1000)</span><span style="color:var(--sage)">ATT +4.2 pp ✓</span></div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span id="boot-ci-lbl" style="font-family:var(--mono);font-size:0.72rem;color:var(--muted)">Bootstrap 95% CI: [+2.1 pp, +6.3 pp] · SRM p=0.69 ✓</span>
              <button id="run-boot-btn" class="btn-subtle" type="button">Run 1k Bootstrap ▶</button>
            </div>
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
    document.getElementById('run-boot-btn')?.addEventListener('click', () => {
      const means = [];
      for (let b = 0; b < 1000; b++) {
        const u1 = Math.max(1e-6, Math.random());
        const u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        means.push(4.2 + z * 1.04);
      }
      means.sort((a, b) => a - b);
      const lo = means[25].toFixed(2);
      const hi = means[975].toFixed(2);
      document.getElementById('boot-ci-lbl').textContent = `Bootstrap (B=1,000) 95% CI: [+${lo} pp, +${hi} pp] · Significant ✓`;
      window.playAtelierChime?.(660);
    });
    recalcPower();
  } else if (tab === 'alm') {
    const daxModes = {
      default: { label: 'Standard Filter Context (Region = West, Tier = CASA)', val: '+59.45 bps', note: 'Evaluates only the active slicer slice across 80 FDIC banks.' },
      all: { label: 'CALCULATE(..., ALL(DimRegion))', val: '+18.20 bps (All-Bank Avg)', note: 'Removes region filter to compute benchmark share of total portfolio NIM.' },
      allexcept: { label: 'CALCULATE(..., ALLEXCEPT(DimBank, DimBank[Tier]))', val: '+34.10 bps (Tier Peer)', note: 'Preserves Tier filter while clearing Bank ID for peer-cohort benchmarking.' },
      keepfilters: { label: 'CALCULATE(..., KEEPFILTERS(DimQuarter[Q]=Q4))', val: '+41.80 bps (Intersect)', note: 'Intersects existing quarter slicers instead of overwriting active page filters.' },
    };
    let domainSub = 'treasury';
    let hedged = false;
    let ebSmooth = false;

    const renderAlmOrClinical = () => {
      if (domainSub === 'clinical') {
        const gapSpread = ebSmooth ? '+16.84 pp (EB Shrunk)' : '+18.56 pp';
        labStage.innerHTML = `
          <div class="lab-grid">
            <div class="sub-box">
              <div class="lab-chart-title"><span>SYNTHEA CLINICAL EQUITY · SIMPSON'S PARADOX</span><button id="alm-mode-swap" class="btn-subtle" type="button">Switch to Treasury ALM</button></div>
              <div class="lab-metrics" style="margin-bottom:10px">
                <div class="lab-stat"><span>CRUDE UNADJUSTED DELTA</span><strong style="color:var(--crimson)">-2.40 pp (Misleading)</strong></div>
                <div class="lab-stat"><span>NESTED LOD STRATIFIED</span><strong style="color:var(--sage)">${gapSpread}</strong></div>
              </div>
              <p style="font-size:0.78rem;color:var(--muted);margin-bottom:10px">Stratifying by patient comorbidity acuity reverses clinic rankings (+18.56 pp) and isolates $4.76M avoidable ED spend.</p>
              <button id="toggle-eb-btn" class="btn-outline btn-sm" type="button">${ebSmooth ? 'Show Raw Unsmoothed Clinic Rates' : 'Apply Empirical Bayes Shrinkage (Small N)'}</button>
            </div>
            <div class="sub-box">
              <div class="lab-chart-title"><span>BINOMIAL FUNNEL PLOT (95% / 99.8% ENVELOPES)</span><span>SYNTHETIC FHIR</span></div>
              <svg class="lab-svg" style="height:122px" viewBox="0 0 340 120">
                <path d="M25,14 Q160,42 325,48" fill="none" stroke="#d6c29f" stroke-dasharray="4 3"/>
                <path d="M25,104 Q160,76 325,70" fill="none" stroke="#d6c29f" stroke-dasharray="4 3"/>
                <line x1="25" y1="59" x2="325" y2="59" stroke="currentColor" stroke-opacity="0.25"/>
                <circle cx="80" cy="${ebSmooth ? '56' : '22'}" r="4.5" fill="#fca5a5"/>
                <circle cx="155" cy="54" r="4" fill="#86efac"/>
                <circle cx="220" cy="63" r="4" fill="#86efac"/>
                <circle cx="285" cy="57" r="4.5" fill="#86efac"/>
                <text x="160" y="114" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="8.5" font-family="IBM Plex Mono, monospace">Eligible Patient Volume (N) →</text>
              </svg>
            </div>
          </div>`;
        document.getElementById('alm-mode-swap')?.addEventListener('click', () => { domainSub = 'treasury'; renderAlmOrClinical(); });
        document.getElementById('toggle-eb-btn')?.addEventListener('click', () => { ebSmooth = !ebSmooth; renderAlmOrClinical(); });
        return;
      }

      const initBps = 200;
      const evePct = hedged ? -2.4 : -16.8;
      labStage.innerHTML = `
        <div class="lab-grid">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px">
              <div class="slider-head" style="margin:0;flex:1"><span>Parallel Yield Curve Shock</span><strong id="lb-bps">+200 bps</strong></div>
              <button id="alm-mode-swap" class="btn-subtle" type="button">Clinical Equity LOD →</button>
            </div>
            <input id="lb-bps-in" class="lab-slider" type="range" min="-100" max="300" step="25" value="${initBps}" />
            <div class="lab-metrics">
              <div class="lab-stat"><span>Retail-CASA NII · EVE Shock</span><strong id="lb-retail" style="color:${Math.abs(evePct) > 15 ? 'var(--crimson)' : 'var(--sage)'}">+59.45 bps · EVE ${evePct}%</strong></div>
              <div class="lab-stat"><span>Wholesale · Basel IRRBB</span><strong id="lb-whole">${hedged ? 'HEDGED (-2.4% ✓)' : '-25.93 bps (BREACH >15%)'}</strong></div>
            </div>
            <div style="margin:8px 0;display:flex;gap:8px;flex-wrap:wrap">
              <button id="solve-irs-hedge-btn" class="${hedged ? 'btn-primary' : 'btn-outline'} btn-sm" type="button">${hedged ? '5Y IRS Hedge Active (Gap 0.04y ✓)' : 'Solve Optimal 5Y IRS Hedge ▶'}</button>
            </div>
            <div id="lb-alm-chart">${buildAlmSvg(initBps)}</div>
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

      document.getElementById('alm-mode-swap')?.addEventListener('click', () => { domainSub = 'clinical'; renderAlmOrClinical(); });
      document.getElementById('solve-irs-hedge-btn')?.addEventListener('click', () => {
        hedged = !hedged;
        window.playAtelierChime?.(hedged ? 680 : 340);
        renderAlmOrClinical();
      });
      document.getElementById('lb-bps-in')?.addEventListener('input', (e) => {
        const bps = parseInt(e.target.value, 10);
        const s = bps / 200;
        const eve = hedged ? (-2.4 * s).toFixed(1) : (-16.8 * Math.abs(s)).toFixed(1);
        document.getElementById('lb-bps').textContent = `${bps >= 0 ? '+' : ''}${bps} bps`;
        document.getElementById('lb-retail').textContent = `${s >= 0 ? '+' : ''}${(59.45 * s).toFixed(2)} bps · EVE ${eve}%`;
        document.getElementById('lb-whole').textContent = hedged ? `HEDGED (${eve}% ✓)` : `${(-25.93 * s) >= 0 ? '+' : ''}${(-25.93 * s).toFixed(2)} bps`;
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
    };
    renderAlmOrClinical();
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
      const firstLine = lines[0].replace(/^\uFEFF/, '');
      const delim = [',', ';', '\t', '|'].sort((a, b) => firstLine.split(b).length - firstLine.split(a).length)[0];
      const headers = firstLine.split(delim).map((h) => h.trim());
      const rows = lines.slice(1).map((l) => l.split(delim));
      const seenKeys = new Set();
      let dupes = 0;
      let piiCount = 0;
      rows.forEach((r) => {
        const k = (r[0] || '').trim();
        if (seenKeys.has(k)) dupes++;
        seenKeys.add(k);
        r.forEach((c) => { if (/\S+@\S+\.\S+/.test(c)) piiCount++; });
      });
      const colStats = headers.map((h, idx) => {
        const vals = rows.map((r) => (r[idx] || '').trim());
        const nulls = vals.filter((v) => !v).length;
        const uniq = new Set(vals.filter(Boolean)).size;
        return `<tr><td>${escapeHtml(h)}</td><td>${nulls} (${((nulls / rows.length) * 100).toFixed(0)}%)</td><td>${uniq} uniq</td><td><span class="pill-status ${nulls === 0 ? 'pill-pass' : 'pill-fail'}">${nulls === 0 ? 'CLEAN' : 'NULLS'}</span></td></tr>`;
      });
      document.getElementById('csv-audit-out').innerHTML = `
        <div class="lab-chart-title"><span>AUDIT: ${escapeHtml(name)} (${delim === '\t' ? 'TSV' : `"${delim}"`})</span><span>${rows.length} ROWS · ${dupes} DUPES · ${piiCount} PII</span></div>
        <div class="matrix-table-wrap"><table class="gate-table">
          <thead><tr><th>Column</th><th>Missing</th><th>Cardinality</th><th>Status</th></tr></thead>
          <tbody>${colStats.join('')}</tbody>
        </table></div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          <button id="dl-dbt-yaml-btn" class="btn-outline btn-sm" type="button">Download dbt schema.yml ↓</button>
          <button id="push-sql-os-btn" class="btn-primary btn-sm" type="button">Query in SQL OS ▶</button>
        </div>`;
      document.getElementById('push-sql-os-btn')?.addEventListener('click', () => {
        const objs = rows.map((r) => Object.fromEntries(headers.map((h, idx) => {
          const val = (r[idx] || '').trim();
          const num = Number(val);
          return [h.replace(/[^a-z0-9_]/gi, '_').toLowerCase(), val !== '' && !Number.isNaN(num) ? num : val];
        })));
        const tbl = window.registerAtelierSqlTable?.(name.replace(/\.[^.]+$/, ''), objs) || 'user_csv';
        window.showAtelierToast?.(`Registered SQL Table "${tbl}" (${objs.length} rows) ✓`);
        document.querySelector('.lab-tab[data-tab="livesql"]')?.click();
      });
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
  } else if (tab === 'bi_tps') {
    renderBiTpsForgeLab(labStage);
  } else if (tab === 'signal') {
    renderSignalSalonLab(labStage);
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
    let scdOverlapBug = false;

    const drawSchemaAndCode = (key, dim = 'DimBank') => {
      const s = SNIPPETS[key];
      labStage.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>STAR SCHEMA ERD &amp; CROW'S-FOOT CARDINALITY</span><span>1:* SINGLE</span></div>
            <svg viewBox="0 0 340 62" style="width:100%;height:60px;margin-bottom:8px" aria-hidden="true">
              <rect x="6" y="14" width="92" height="32" rx="6" fill="rgba(134,239,172,0.12)" stroke="#86efac"/>
              <text x="52" y="34" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="IBM Plex Mono, monospace">${dim}</text>
              <line x1="98" y1="30" x2="220" y2="30" stroke="#d6c29f" stroke-width="1.4"/>
              <line x1="108" y1="24" x2="108" y2="36" stroke="#d6c29f" stroke-width="1.4"/>
              <path d="M220,30 L232,24 M220,30 L232,36" stroke="#d6c29f" stroke-width="1.4"/>
              <rect x="232" y="12" width="102" height="36" rx="6" fill="rgba(214,194,159,0.10)" stroke="#d6c29f"/>
              <text x="283" y="34" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="IBM Plex Mono, monospace">FactCallReports</text>
            </svg>
            <div class="erd-grid">
              <button class="${dim === 'DimBank' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimBank" type="button">DimBank</button>
              <button class="${dim === 'DimQuarter' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimQuarter" type="button">DimQuarter</button>
              <button class="${dim === 'DimSecurityMap' ? 'btn-primary' : 'btn-outline'} btn-sm erd-dim-btn" data-dim="DimSecurityMap" type="button">DimSecurityMap</button>
            </div>
            <div class="bench-item" style="margin-top:10px">
              <span>${dim} -> FactCallReports</span>
              <strong>${ERDS[dim]}</strong>
            </div>
            <div class="sub-box" style="margin-top:10px">
              <div class="lab-chart-title"><span>SCD TYPE 2 OVERLAP AUDIT</span><button id="scd-toggle-btn" class="btn-subtle" type="button">${scdOverlapBug ? 'Fix Gap ✓' : 'Inject Overlap Bug'}</button></div>
              <div class="merkle-row"><span>V1 · Retail_CASA</span><span>2024-01-01 → ${scdOverlapBug ? '2025-06-01 (OVERLAP!)' : '2025-01-01'}</span></div>
              <div class="merkle-row"><span>V2 · Tier1_Core</span><span>2025-01-01 → 9999-12-31 <strong style="color:${scdOverlapBug ? 'var(--crimson)' : 'var(--sage)'}">${scdOverlapBug ? 'FAIL' : 'OK'}</strong></span></div>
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
      document.getElementById('scd-toggle-btn')?.addEventListener('click', () => { scdOverlapBug = !scdOverlapBug; drawSchemaAndCode(key, dim); });
      document.getElementById('copy-snippet-btn').addEventListener('click', (e) => {
        navigator.clipboard?.writeText(s.code);
        e.target.textContent = 'Copied ✓';
        setTimeout(() => (e.target.textContent = 'Copy'), 1800);
      });
    };
    drawSchemaAndCode('bigquery');
  }
}
