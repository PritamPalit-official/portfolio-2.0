/**
 * Tier-19 Sovereign Absolute Studio N (Pavilions CLXIX-CLXXVIII · Realms 1701-1800):
 * Fed CCAR Severe Adverse CET1 Capital Waterfall & Climate NGFS Carbon Transition.
 */

export function renderCcarStressStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO N // FED CCAR SEVERE ADVERSE CET1 CAPITAL &amp; CRE LTV STRESS (R1701–R1800)</span>
        <span style="color:var(--sage)">ICAAP GATE ✓</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Macro Unemployment Shock Peak (%)</span><strong id="cc-un-lbl">10.0%</strong></div>
          <input id="cc-un-in" class="lab-slider" type="range" min="5" max="15" step="0.5" value="10.0" />
          <div id="cc-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Post-Stress Trough CET1 Ratio = 9.4% (&gt; 4.5% Basel Min + SCB ✓)</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>9-QUARTER WATERFALL DRIVERS</span><span>FED CCAR</span></div>
          <div class="merkle-row"><span>Baseline CET1 → PPNR Cushion</span><strong style="color:var(--sage)">13.2% → +2.1%</strong></div>
          <div class="merkle-row"><span>CRE + C&amp;I Cumulative Losses</span><strong style="color:var(--crimson)">-5.9% Net Impact</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const u = Number(stage.querySelector('#cc-un-in').value);
    stage.querySelector('#cc-un-lbl').textContent = `${u.toFixed(1)}%`;
    const cet1 = Math.max(3.5, 13.4 - (u - 4.0) * 0.67);
    const out = stage.querySelector('#cc-out');
    out.textContent = `9Q Stressed Trough CET1 = ${cet1.toFixed(2)}% ${cet1 >= 7.0 ? '(Passes 4.5% Min + 2.5% CCB ✓)' : '(⚠ CAPITAL BUFFER BREACH!)'}`;
    out.style.color = cet1 >= 7.0 ? 'var(--sage)' : 'var(--crimson)';
  };
  stage.querySelector('#cc-un-in')?.addEventListener('input', calc);
  calc();
}
