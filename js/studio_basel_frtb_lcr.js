/**
 * Tier-17 Sovereign Infinite Studio G (Pavilions XCIX-CVIII · Realms 1001-1100):
 * Basel III Liquidity Coverage Ratio (LCR), NSFR & FRTB Market Sensitivity Capital.
 */

export function renderBaselFrtbLcrStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO G // BASEL III LCR/NSFR &amp; FRTB CAPITAL CHARGE (R1001–R1100)</span>
        <span style="color:var(--sage)">REGULATORY AUDIT ✓</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>30-Day Institutional Deposit Run-Off Stress</span><strong id="bsl-run-lbl">22%</strong></div>
          <input id="bsl-run-in" class="lab-slider" type="range" min="10" max="45" value="22" />
          <div id="bsl-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">LCR Ratio = 142% (&gt; 100% Basel III HQLA Cushion Safe ✓)</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>FRTB &amp; SWAP ZERO-CURVE RISK</span><span>TREASURY</span></div>
          <div class="merkle-row"><span>FRTB Sensitivity Delta + Curvature</span><strong style="color:var(--champagne)">₹42.6 Cr RWA</strong></div>
          <div class="merkle-row"><span>NSFR Available/Required Stable Funding</span><strong style="color:var(--sage)">118.4% (Compliant ✓)</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const run = Number(stage.querySelector('#bsl-run-in').value);
    stage.querySelector('#bsl-run-lbl').textContent = `${run}%`;
    const hqla = 31.2;
    const outflow = (run / 100) * 100;
    const lcr = Math.round((hqla / Math.max(1, outflow)) * 100);
    const out = stage.querySelector('#bsl-out');
    out.textContent = `LCR = ${lcr}% ${lcr >= 100 ? '(>= 100% Basel III Compliant ✓)' : '(⚠ HQLA SHORTFALL BREACH!)'}`;
    out.style.color = lcr >= 100 ? 'var(--sage)' : 'var(--crimson)';
  };
  stage.querySelector('#bsl-run-in')?.addEventListener('input', calc);
  calc();
}
