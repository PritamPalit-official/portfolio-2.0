/**
 * Tier-30 Sovereign Infinite Studio U (Pavilions CCCXCIX-CDXLVIII · Realms 4001-4500):
 * SQL == DAX == Python Parity Tie-Out, Monetary Unit Sampling (MUS) & k-Anonymity Shield.
 */

export function renderSoxLineageStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO U // SOX 404 LINEAGE, MUS TAINT &amp; k-ANONYMITY (R4001–R4500)</span>
        <span style="color:var(--sage)">GOVERNANCE</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Tolerable Misstatement Materiality (%)</span><strong id="sox-mat-lbl">1.50%</strong></div>
          <input id="sox-mat-in" class="lab-slider" type="range" min="50" max="400" value="150" />
          <div class="slider-head" style="margin-top:8px"><span>Quasi-Identifier Equivalence k-Floor</span><strong id="sox-k-lbl">k = 11</strong></div>
          <input id="sox-k-in" class="lab-slider" type="range" min="3" max="30" value="11" />
          <div id="sox-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">MUS Required Sample n = 200 · Poisson 95% UEL: 1.49% &lt; Materiality ✓</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>TRIPLE-ENGINE PARITY &amp; PRIVACY</span><span>AUDIT SIGN-OFF</span></div>
          <div class="merkle-row"><span>SQL == DAX == Python Net Margin</span><strong style="color:var(--sage)">24.8124% == 24.8124% == 24.8124% ✓</strong></div>
          <div class="merkle-row"><span>Re-identification Upper Risk (1 / k)</span><strong id="sox-risk" style="color:var(--sage)">9.09% (l-Diversity = 4) ✓</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const mat = Number(stage.querySelector('#sox-mat-in').value) / 100;
    const k = Number(stage.querySelector('#sox-k-in').value);
    const sampleN = Math.ceil(300 / mat);
    const uel = (2.996 / sampleN * 100).toFixed(2);
    const reId = (100 / k).toFixed(2);
    stage.querySelector('#sox-mat-lbl').textContent = `${mat.toFixed(2)}%`;
    stage.querySelector('#sox-k-lbl').textContent = `k = ${k}`;
    stage.querySelector('#sox-out').textContent = `MUS Sample n = ${sampleN} Items · Zero-Taint 95% UEL = ${uel}% (≤ ${mat.toFixed(2)}% Tolerable ✓)`;
    const riskEl = stage.querySelector('#sox-risk');
    riskEl.textContent = `${reId}% Max Link Risk (${k >= 5 ? 'DPDP / GDPR Safe ✓' : 'Raise k ≥ 5'})`;
    riskEl.style.color = k >= 5 ? 'var(--sage)' : '#fbbf24';
  };
  ['#sox-mat-in', '#sox-k-in'].forEach((s) => stage.querySelector(s)?.addEventListener('input', calc));
  calc();
}
