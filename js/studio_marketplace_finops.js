/**
 * Tier-15 Sovereign Eternity Studio D (Pavilions LXXV-LXXXVI · Realms 761-880):
 * Two-Sided Marketplace Take-Rate Elasticity, Viral K-Factor & dbt Slim CI FinOps.
 */

export function renderMarketplaceFinopsStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIOS D // MARKETPLACE LIQUIDITY TAKE-RATE &amp; DBT SLIM CI FINOPS (R761–R880)</span>
        <span style="color:var(--sage)">FINOPS VERIFIED</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Marketplace Take-Rate (%)</span><strong id="mk-tr-lbl">14.0%</strong></div>
          <input id="mk-tr-in" class="lab-slider" type="range" min="5" max="28" step="0.5" value="14" />
          <div id="mk-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Optimal Peak Net Revenue: ₹11.8 Cr/mo · Seller Retention Elasticity Healthy ✓</div>
        </div>
        <div class="sub-box">
          <div class="slider-head"><span>PR Touches Modified dbt Models (of 142 Models)</span><strong id="ci-mod-lbl">6 models</strong></div>
          <input id="ci-mod-in" class="lab-slider" type="range" min="1" max="40" value="6" />
          <div id="ci-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">dbt --select state:modified+ · Skips 136 unchanged models (-95.8% CI Snowflake/BQ cost ✓)</div>
        </div>
      </div>
    </div>`;

  const calcMkt = () => {
    const tr = Number(stage.querySelector('#mk-tr-in').value);
    const gmv = 100 * Math.exp(-0.045 * Math.max(0, tr - 10));
    const netRev = (gmv * tr) / 100;
    stage.querySelector('#mk-tr-lbl').textContent = `${tr.toFixed(1)}%`;
    const out = stage.querySelector('#mk-out');
    out.textContent = `GMV ₹${gmv.toFixed(1)}Cr × ${tr.toFixed(1)}% = Net Take Rev ₹${netRev.toFixed(2)}Cr ${tr > 21 ? '(⚠ Excess Leakage!)' : '(Optimal Range ✓)'}`;
    out.style.color = tr > 21 ? 'var(--crimson)' : 'var(--sage)';
  };
  stage.querySelector('#mk-tr-in')?.addEventListener('input', calcMkt);
  calcMkt();

  stage.querySelector('#ci-mod-in')?.addEventListener('input', (e) => {
    const m = Number(e.target.value);
    const saved = ((142 - m) / 142) * 100;
    stage.querySelector('#ci-mod-lbl').textContent = `${m} models`;
    stage.querySelector('#ci-out').textContent = `dbt state:modified+ skips ${142 - m}/142 untouched models (${saved.toFixed(1)}% CI Compute Saved ✓)`;
  });
}
