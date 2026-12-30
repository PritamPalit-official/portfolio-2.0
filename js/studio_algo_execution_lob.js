/**
 * Tier-19 Sovereign Absolute Studio O (Pavilions CLXXIX-CLXXXVIII · Realms 1801-1900):
 * Institutional Almgren-Chriss Optimal Execution Trajectory & VWAP Schedule.
 */

export function renderAlgoExecutionStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO O // ALMGREN-CHRISS OPTIMAL EXECUTION &amp; VWAP IMPACT (R1801–R1900)</span>
        <span style="color:var(--sage)">BEST EXECUTION</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Risk Aversion Parameter λ (Front-Load)</span><strong id="vw-l-lbl">0.40 (Balanced)</strong></div>
          <input id="vw-l-in" class="lab-slider" type="range" min="1" max="100" value="40" />
          <div id="vw-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Expected Implementation Shortfall: 14.8 bps · Timing Risk: 9.2 bps ✓</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>MIFID II RTS-28 VENUE BREAKDOWN</span><span>ARRIVAL BENCH</span></div>
          <div class="merkle-row"><span>Lit Exchange Participation Limit</span><strong>&lt; 12% ADV Safe</strong></div>
          <div class="merkle-row"><span>Midpoint Dark-Pool Adverse Selection</span><strong style="color:var(--sage)">-3.1 bps Saved ✓</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const lam = Number(stage.querySelector('#vw-l-in').value) / 100;
    const isBps = (11.2 + lam * 9.0).toFixed(1);
    const volBps = Math.max(2.5, 16.0 * Math.exp(-1.35 * lam)).toFixed(1);
    stage.querySelector('#vw-l-lbl').textContent = `${lam.toFixed(2)} (${lam > 0.65 ? 'Aggressive' : lam < 0.25 ? 'TWAP Passive' : 'Balanced'})`;
    stage.querySelector('#vw-out').textContent = `Implementation Shortfall E[IS] = ${isBps} bps · Variance σ = ${volBps} bps ✓`;
  };
  stage.querySelector('#vw-l-in')?.addEventListener('input', calc);
  calc();
}
