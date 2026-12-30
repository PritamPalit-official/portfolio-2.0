/**
 * Tier-30 Sovereign Infinite Studio R (Pavilions CCXLIX-CCXCVIII · Realms 2501-3000):
 * Bilateral CVA / DVA / FVA Counterparty Valuation & Copula Mezzanine Tranche Loss.
 */

export function renderQuantCreditXvaStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO R // BILATERAL CVA/FVA &amp; TRANCHE COPULA (R2501–R3000)</span>
        <span style="color:var(--sage)">XVA DESK</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Wrong-Way Asset Correlation ρ</span><strong id="xva-rho-lbl">0.35</strong></div>
          <input id="xva-rho-in" class="lab-slider" type="range" min="0" max="85" value="35" />
          <div class="slider-head" style="margin-top:8px"><span>CSA Collateral Threshold (₹ Cr)</span><strong id="xva-th-lbl">₹25 Cr</strong></div>
          <input id="xva-th-in" class="lab-slider" type="range" min="0" max="100" value="25" />
          <div id="xva-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Unilateral CVA: ₹3.42 Cr · DVA Benefit: ₹1.18 Cr · Net XVA: ₹2.84 Cr</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>3%–7% MEZZANINE TRANCHE EXPECTED LOSS</span><span>1-FACTOR COPULA</span></div>
          <div class="merkle-row"><span>SA-CCR PFE (95% Margin Period of Risk)</span><strong id="xva-pfe">₹41.5 Cr</strong></div>
          <div class="merkle-row"><span>Tranche Seniority EL / KVA Hurdle</span><strong id="xva-tr" style="color:var(--sage)">4.85% EL · 11.4% ROE ✓</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const rho = Number(stage.querySelector('#xva-rho-in').value) / 100;
    const thr = Number(stage.querySelector('#xva-th-in').value);
    const epe = 18.0 + thr * 0.65;
    const cva = (epe * 0.042 * (1 + rho * 0.92)).toFixed(2);
    const dva = (epe * 0.015 * (1 + rho * 0.25)).toFixed(2);
    const fva = (epe * 0.014).toFixed(2);
    const netXva = (Number(cva) - Number(dva) + Number(fva)).toFixed(2);
    const trancheEl = (2.1 + rho * 8.4).toFixed(2);
    stage.querySelector('#xva-rho-lbl').textContent = rho.toFixed(2);
    stage.querySelector('#xva-th-lbl').textContent = `₹${thr} Cr`;
    stage.querySelector('#xva-out').textContent = `CVA: ₹${cva} Cr · DVA: ₹${dva} Cr · FVA: ₹${fva} Cr · Net XVA: ₹${netXva} Cr`;
    stage.querySelector('#xva-pfe').textContent = `₹${(epe * 1.48).toFixed(1)} Cr`;
    stage.querySelector('#xva-tr').textContent = `${trancheEl}% Tranche EL · ${(12.4 - rho * 3.1).toFixed(1)}% KVA ROE`;
  };
  ['#xva-rho-in', '#xva-th-in'].forEach((s) => stage.querySelector(s)?.addEventListener('input', calc));
  calc();
}
