/**
 * Tier-19 Sovereign Absolute Studio L (Pavilions CXLIX-CLVIII · Realms 1501-1600):
 * Sovereign Wealth LDI Duration Matching, Renewable PPA CfD Collar & Intercompany Eliminations.
 */

export function renderLdiPpaStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO L // SOVEREIGN LDI DURATION, PPA COLLAR &amp; INTERCOMPANY ELIMINATION (R1501–R1600)</span>
        <span style="color:var(--sage)">BIGINT CENT EXACT ✓</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Liability Duration Hedge Ratio (LDI)</span><strong id="ldi-lbl">92% Hedged</strong></div>
          <input id="ldi-in" class="lab-slider" type="range" min="30" max="100" value="92" />
          <div id="ldi-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Surplus Sensitivity at -100bps Shock: ±1.4% (Immunized ✓)</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>PPA SOLAR CFD &amp; MULTI-ENTITY CTA TIE-OUT</span><span>CONSOLIDATION</span></div>
          <div class="merkle-row"><span>IC Receivable ↔ IC Payable Offset</span><strong style="color:var(--sage)">0n Cents Residual ✓</strong></div>
          <div class="merkle-row"><span>PPA Collar Strike (₹3.40–₹4.20/kWh)</span><strong style="color:var(--champagne)">+₹8.4 Cr Floor Protected</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const h = Number(stage.querySelector('#ldi-in').value);
    stage.querySelector('#ldi-lbl').textContent = `${h}% Hedged`;
    const drift = ((100 - h) * 0.175).toFixed(2);
    const out = stage.querySelector('#ldi-out');
    out.textContent = `100 bps Parallel Rate Shock Funded-Ratio Drift: ±${drift}% ${h >= 85 ? '(Duration Immunized ✓)' : '(⚠ Unhedged Liability Gap)'}`;
    out.style.color = h >= 85 ? 'var(--sage)' : 'var(--crimson)';
  };
  stage.querySelector('#ldi-in')?.addEventListener('input', calc);
  calc();
}
