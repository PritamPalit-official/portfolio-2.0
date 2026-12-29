/**
 * Pavilion XVII: All 10 Executive Micro-Simulations & Domain Case Studios (R186-R195).
 * BFSI CECL, E-Com, Quick-Com, SaaS, Healthcare ED, Telecom, AdTech MMM, FinTech, EdTech, FinOps.
 */
import { escapeHtml } from './security_utils.js?v=17';

const STUDIOS = [
  { id: 'cecl', name: '01 · BFSI CECL', slider: 'Default Shock Multiplier', min: 50, max: 200, val: 100, unit: '%', calc: (v) => [`Provision: ₹${(4.2 * v / 100).toFixed(2)} Cr`, `Coverage: ${(1.85 * 100 / v * 1.1).toFixed(2)}x`], note: 'Vintage Cohort PD × LGD × EAD ECL Lifetime Matrix.' },
  { id: 'ecom', name: '02 · E-Com Margin', slider: 'Free-Ship Threshold (₹)', min: 299, max: 1499, val: 699, unit: '', calc: (v) => [`Contribution: ${(14.2 + (v - 699) * 0.008).toFixed(1)}%`, `Net AOV: ₹${Math.round(740 + (v - 699) * 0.35)}`], note: 'Balances Free-Shipping Cart-Lift vs Fulfillment Freight Drag.' },
  { id: 'qcom', name: '03 · Quick-Com 10m', slider: 'Dark-Store Utilization', min: 40, max: 98, val: 78, unit: '%', calc: (v) => [`Order Profit: ₹${(-12 + v * 0.48).toFixed(1)}`, `Cost/Order: ₹${(68 - v * 0.35).toFixed(1)}`], note: '10-Minute Dispatch Dark-Store Unit Economics & Rider Density.' },
  { id: 'saas', name: '04 · B2B SaaS Tiers', slider: 'Monthly Seat Price ($)', min: 15, max: 95, val: 45, unit: '$', calc: (v) => [`NRR: ${Math.round(124 - Math.max(0, v - 45) * 0.28)}%`, `Gross Margin: ${(84 - 120 / v).toFixed(1)}%`], note: 'Hybrid Seat + Usage Metering LTV/CAC Optimization.' },
  { id: 'health', name: '05 · Hospital ED M/M/c', slider: 'Triage Staffing (MDs)', min: 3, max: 12, val: 6, unit: ' MDs', calc: (v) => [`Mean Wait: ${Math.max(8, Math.round(92 / (v - 1.8)))} min`, `Util ρ: ${Math.round((4.1 / v) * 100)}%`], note: 'Erlang-C Multi-Server Triage Queueing & LWBS Reduction.' },
  { id: 'telco', name: '06 · Telecom Churn', slider: 'Retention Promo Credit', min: 5, max: 30, val: 15, unit: '%', calc: (v) => [`Expected Save: +₹${(210 - v * 3.1).toFixed(0)}/sub`, `30D Retain: ${(81 + v * 0.42).toFixed(1)}%`], note: 'Target Decile CATE Uplift Minus Promo Margin Dilution.' },
  { id: 'adtech', name: '07 · AdTech MMM', slider: 'Weekly Paid Spend (₹L)', min: 5, max: 60, val: 22, unit: 'L', calc: (v) => [`Marginal ROAS: ${(3.8 * Math.pow(22 / v, 0.45)).toFixed(2)}x`, `Inc Rev: ₹${(v * 2.9 / (1 + v * 0.018)).toFixed(1)}L`], note: 'Hill Diminishing-Returns Saturation & Adstock Carryover.' },
  { id: 'fintech', name: '08 · FinTech Routing', slider: 'Smart-Failover Share', min: 10, max: 95, val: 75, unit: '%', calc: (v) => [`Auth Success: ${(94.1 + v * 0.052).toFixed(2)}%`, `MDR Saved: ${(v * 0.14).toFixed(1)} bps`], note: 'Multi-PSP Cost-Latency Routing & Chargeback Guard.' },
  { id: 'edtech', name: '09 · EdTech Mastery', slider: 'Adaptive Practice Dose', min: 1, max: 10, val: 5, unit: 'x', calc: (v) => [`Mastery P(L): ${Math.min(98, Math.round(62 + v * 4.1))}%`, `Drop Risk: ${Math.max(4, Math.round(28 - v * 2.1))}%`], note: 'Bayesian Knowledge Tracing (BKT) Prerequisite Mastery Curve.' },
  { id: 'finops', name: '10 · Cloud FinOps', slider: 'Spot + Committed Mix', min: 10, max: 85, val: 60, unit: '%', calc: (v) => [`Monthly Save: ${Math.round(v * 0.62)}%`, `$/1M Events: $${(1.4 - v * 0.008).toFixed(2)}`], note: 'Warehouse Slot Reservations, Z-Order & Partition Cost Modeling.' }
];

export function renderDomainStudiosPavilion(stage) {
  let activeIdx = 0;

  const draw = () => {
    const s = STUDIOS[activeIdx];
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>PAVILION XVII // 10 EXECUTIVE MICRO-SIMULATIONS (R186–R195)</span>
          <span style="color:var(--sage)">DETERMINISTIC SCENARIOS</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
          ${STUDIOS.map((st, idx) => `<button type="button" class="${idx === activeIdx ? 'btn-primary' : 'btn-outline'} btn-sm dom-btn" data-idx="${idx}">${escapeHtml(st.name)}</button>`).join('')}
        </div>
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>${escapeHtml(s.slider)}</span><strong id="dom-val">${s.val}${s.unit}</strong></div>
            <input id="dom-in" class="lab-slider" type="range" min="${s.min}" max="${s.max}" value="${s.val}" />
            <p style="font-size:0.78rem;color:var(--muted);margin-top:8px">${escapeHtml(s.note)}</p>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>LIVE EXECUTIVE KPI OUTPUT</span><span>P&amp;L RECONCILED</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>PRIMARY METRIC</span><strong id="dom-k1" style="color:var(--sage)"></strong></div>
              <div class="lab-stat"><span>GUARDRAIL / UNIT</span><strong id="dom-k2"></strong></div>
            </div>
          </div>
        </div>
      </div>`;

    const recalc = (v) => {
      const [k1, k2] = s.calc(v);
      stage.querySelector('#dom-val').textContent = `${v}${s.unit}`;
      stage.querySelector('#dom-k1').textContent = k1;
      stage.querySelector('#dom-k2').textContent = k2;
    };
    recalc(s.val);
    stage.querySelector('#dom-in')?.addEventListener('input', (e) => recalc(Number(e.target.value)));
    stage.querySelectorAll('.dom-btn').forEach((b) =>
      b.addEventListener('click', () => {
        activeIdx = Number(b.dataset.idx);
        draw();
      })
    );
  };

  draw();
}
