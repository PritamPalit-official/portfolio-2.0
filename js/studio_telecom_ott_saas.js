/**
 * Tier-17 Sovereign Infinite Studio I (Pavilions CXIX-CXXVIII · Realms 1201-1300):
 * OTT Rebuffer QoE Abandonment Curve, Spectrum Erlang-B & Usage-Overage Elasticity.
 */

export function renderTelecomOttSaasStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO I // OTT REBUFFER QOE &amp; ERLANG-B SPECTRUM CAPACITY (R1201–R1300)</span>
        <span style="color:var(--sage)">PRODUCT BI ✓</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Streaming Rebuffer Ratio (%)</span><strong id="ot-buf-lbl">0.8%</strong></div>
          <input id="ot-buf-in" class="lab-slider" type="range" min="0" max="50" step="2" value="8" />
          <div id="ot-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Viewer 15-Min Retention: 91.6% · Ad Completion: 96% ✓</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>CELL ERLANG-B &amp; SUPPORT DEFLECTION</span><span>TELECOM SLA</span></div>
          <div class="merkle-row"><span>Traffic Load A=18 Erlang, N=26 Channels</span><strong style="color:var(--sage)">Block P_b = 1.1% ✓</strong></div>
          <div class="merkle-row"><span>FAQ/AI Ticket Deflection Lift</span><strong style="color:var(--champagne)">-31% Cost / Resolution</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const buf = Number(stage.querySelector('#ot-buf-in').value) / 10;
    const ret = Math.max(42, 96.8 * Math.exp(-0.07 * buf));
    stage.querySelector('#ot-buf-lbl').textContent = `${buf.toFixed(1)}%`;
    const out = stage.querySelector('#ot-out');
    out.textContent = `Predicted 15-Min Playback Survival: ${ret.toFixed(1)}% ${buf > 2.0 ? '(⚠ HIGH REBUFFER ABANDONMENT)' : '(Healthy Stream QoE ✓)'}`;
    out.style.color = buf > 2.0 ? 'var(--crimson)' : 'var(--sage)';
  };
  stage.querySelector('#ot-buf-in')?.addEventListener('input', calc);
  calc();
}
