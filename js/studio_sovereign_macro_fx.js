/**
 * Tier-30 Sovereign Infinite Studio Q (Pavilions CXCIX-CCXLVIII · Realms 2001-2500):
 * IMF r-g Debt Sustainability, Covered Interest Parity (CIP) Basis & Sovereign CDS Hazard.
 */

export function renderSovereignMacroStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO Q // SOVEREIGN r-g DEBT &amp; CIP FX ARBITRAGE (R2001–R2500)</span>
        <span style="color:var(--sage)">MACRO TREASURY</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Real Interest − GDP Growth Spread (r − g)</span><strong id="mac-rg-lbl">+1.20%</strong></div>
          <input id="mac-rg-in" class="lab-slider" type="range" min="-200" max="450" value="120" />
          <div class="slider-head" style="margin-top:8px"><span>Initial Debt / GDP (%)</span><strong id="mac-d0-lbl">85%</strong></div>
          <input id="mac-d0-in" class="lab-slider" type="range" min="30" max="160" value="85" />
          <div id="mac-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Required Primary Surplus s* = +1.02% GDP · CIP Basis: -14.2 bps</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>COVERED INTEREST PARITY &amp; CDS SPREAD</span><span>IMF DSA</span></div>
          <div class="merkle-row"><span>INR / USD 1Y Forward Basis</span><strong id="mac-cip-val">-14.2 bps (USD Scarcity)</strong></div>
          <div class="merkle-row"><span>5Y Sovereign CDS Hazard Rate λ</span><strong id="mac-cds-val" style="color:var(--sage)">1.68% p.a. (Investment Grade)</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const rg = Number(stage.querySelector('#mac-rg-in').value) / 100;
    const d0 = Number(stage.querySelector('#mac-d0-in').value);
    const reqSurplus = ((rg / 100) * d0) / (1 + Math.max(-0.05, rg / 100 - 0.015));
    const sPct = (reqSurplus * 100).toFixed(2);
    const cipBps = (-8.5 - Math.max(0, rg) * 4.75).toFixed(1);
    const cdsPct = Math.max(0.45, 0.85 + Math.max(0, rg) * 0.42 + (d0 - 60) * 0.011).toFixed(2);
    stage.querySelector('#mac-rg-lbl').textContent = `${rg >= 0 ? '+' : ''}${rg.toFixed(2)}%`;
    stage.querySelector('#mac-d0-lbl').textContent = `${d0}%`;
    stage.querySelector('#mac-out').textContent = `Debt-Stabilizing Primary Surplus s* = ${Number(sPct) >= 0 ? '+' : ''}${sPct}% GDP · Snowball Δd = ${(rg * d0 / 100).toFixed(2)} pts/yr`;
    stage.querySelector('#mac-cip-val').textContent = `${cipBps} bps Cross-Ccy Basis`;
    const cdsEl = stage.querySelector('#mac-cds-val');
    cdsEl.textContent = `${cdsPct}% p.a. Hazard (${Number(cdsPct) < 2.1 ? 'Stable IG' : 'Watchlist'})`;
    cdsEl.style.color = Number(cdsPct) < 2.1 ? 'var(--sage)' : '#fbbf24';
  };
  ['#mac-rg-in', '#mac-d0-in'].forEach((s) => stage.querySelector(s)?.addEventListener('input', calc));
  calc();
}
