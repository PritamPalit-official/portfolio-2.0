/**
 * Tier-15 Sovereign Eternity Studio B (Pavilions LI-LXII · Realms 521-640):
 * Switchback Experiment Cluster Variance & Clinical DRG / Pension PBO Funded-Ratio.
 */

export function renderSwitchbackClinicalStudio(stage) {
  let sub = 'switch';

  const draw = () => {
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>STUDIOS B // SWITCHBACK CAUSAL &amp; CLINICAL DRG / PENSION BI (R521–R640)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${sub === 'switch' ? 'btn-primary' : 'btn-outline'} btn-sm sb-sub" data-s="switch">Switchback &amp; SynDiD</button>
            <button type="button" class="${sub === 'drg' ? 'btn-primary' : 'btn-outline'} btn-sm sb-sub" data-s="drg">DRG &amp; Pension PBO</button>
          </div>
        </div>
        <div id="sb-body"></div>
      </div>`;

    const body = stage.querySelector('#sb-body');
    if (sub === 'switch') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Switchback Temporal Autocorrelation ρ_t</span><strong id="sw-rho-lbl">0.45</strong></div>
            <input id="sw-rho-in" class="lab-slider" type="range" min="0" max="85" value="45" />
            <div id="sw-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">HAC Variance Inflation Factor: 2.64× · Optimal Block Window ≥ 2× Carryover Lag ✓</div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>SYNTHETIC DiD ARKHANGELSKY BALANCE</span><span>ZERO SPILLOVER</span></div>
            <div class="merkle-row"><span>Pre-Treatment Unit Weights ω*</span><strong style="color:var(--sage)">RMSE = 0.012</strong></div>
            <div class="merkle-row"><span>Time Weights λ* Parallel Fit</span><strong style="color:var(--sage)">ATE = +3.85 pp (p=0.008)</strong></div>
          </div>
        </div>`;

      body.querySelector('#sw-rho-in')?.addEventListener('input', (e) => {
        const rho = Number(e.target.value) / 100;
        const vif = (1 + rho) / Math.max(0.1, 1 - rho);
        body.querySelector('#sw-rho-lbl').textContent = rho.toFixed(2);
        body.querySelector('#sw-out').textContent = `Newey-West Variance Inflation: ${vif.toFixed(2)}× · Required Switch Blocks Adjusted Cleanly ✓`;
      });
    } else {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Hospital DRG Case-Mix Index (CMI)</span><strong id="cmi-lbl">1.42</strong></div>
            <input id="cmi-in" class="lab-slider" type="range" min="90" max="220" value="142" />
            <div id="cmi-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">Acuity-Adjusted Base Reimbursement: $9,656 / discharge</div>
          </div>
          <div class="sub-box">
            <div class="slider-head"><span>Pension Discount Rate vs PBO</span><strong id="pbo-lbl">4.8% (104% Funded)</strong></div>
            <input id="pbo-in" class="lab-slider" type="range" min="30" max="70" value="48" />
            <div id="pbo-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Positive Surplus Cushion (+4% Overfunded) · Duration Matched ✓</div>
          </div>
        </div>`;
      body.querySelector('#cmi-in')?.addEventListener('input', (e) => {
        const cmi = Number(e.target.value) / 100;
        body.querySelector('#cmi-lbl').textContent = cmi.toFixed(2);
        body.querySelector('#cmi-out').textContent = `Acuity-Adjusted Reimbursement: $${Math.round(cmi * 6800).toLocaleString()} / discharge`;
      });
      body.querySelector('#pbo-in')?.addEventListener('input', (e) => {
        const r = Number(e.target.value) / 10;
        const funded = Math.round(78 + (r - 3) * 14.5);
        body.querySelector('#pbo-lbl').textContent = `${r.toFixed(1)}% (${funded}% Funded)`;
        const out = body.querySelector('#pbo-out');
        out.textContent = funded >= 100 ? `Surplus Cushion (+${funded - 100}% Overfunded) ✓` : `⚠ Underfunded Deficit (-${100 - funded}%)`;
        out.style.color = funded >= 100 ? 'var(--sage)' : 'var(--crimson)';
      });
    }

    stage.querySelectorAll('.sb-sub').forEach((b) =>
      b.addEventListener('click', () => {
        sub = b.dataset.s;
        draw();
      })
    );
  };
  draw();
}
