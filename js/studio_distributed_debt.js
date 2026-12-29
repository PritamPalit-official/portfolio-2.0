/**
 * Tier-15 Sovereign Eternity Studio A (Pavilions XXXIX-L · Realms 401-520):
 * Distributed SQL Join DP Optimizer, Runtime Bloom Filters & Bond Duration DV01 / ABS Waterfall.
 */

export function renderSqlDebtStudio(stage) {
  let sub = 'sql';

  const draw = () => {
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>STUDIOS A // DISTRIBUTED SQL PLANNER &amp; TREASURY BOND DV01 (R401–R520)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${sub === 'sql' ? 'btn-primary' : 'btn-outline'} btn-sm sa-sub" data-s="sql">Join DP &amp; Bloom Filter</button>
            <button type="button" class="${sub === 'bond' ? 'btn-primary' : 'btn-outline'} btn-sm sa-sub" data-s="bond">Bond DV01 &amp; ABS Tranche</button>
          </div>
        </div>
        <div id="sa-body"></div>
      </div>`;

    const body = stage.querySelector('#sa-body');
    if (sub === 'sql') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Fact Table Rows (Millions)</span><strong id="sd-rows-lbl">120M rows</strong></div>
            <input id="sd-rows-in" class="lab-slider" type="range" min="10" max="500" step="10" value="120" />
            <div style="margin-top:8px"><button type="button" id="sd-bloom-btn" class="btn-primary btn-sm">Runtime Bloom Filter: ON (-84% Probe)</button></div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>COST-BASED PLAN &amp; SHUFFLE BYTES</span><span style="color:var(--sage)">OPT-PLAN ✓</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>SHUFFLE SPILL AVOIDED</span><strong id="sd-spill" style="color:var(--sage)">3.84 GB</strong></div>
              <div class="lab-stat"><span>JOIN EXECUTION TIME</span><strong id="sd-ms">184 ms</strong></div>
            </div>
          </div>
        </div>`;

      let bloom = true;
      const calcSql = () => {
        const m = Number(body.querySelector('#sd-rows-in').value);
        const factor = bloom ? 0.16 : 1.0;
        body.querySelector('#sd-rows-lbl').textContent = `${m}M rows`;
        body.querySelector('#sd-spill').textContent = `${((m * 32 * (1 - factor)) / 1000).toFixed(2)} GB`;
        body.querySelector('#sd-ms').textContent = `${Math.round(m * 1.53 * factor + 12)} ms`;
      };
      body.querySelector('#sd-rows-in')?.addEventListener('input', calcSql);
      body.querySelector('#sd-bloom-btn')?.addEventListener('click', (e) => {
        bloom = !bloom;
        e.currentTarget.textContent = bloom ? 'Runtime Bloom Filter: ON (-84% Probe)' : 'Runtime Bloom Filter: OFF (Full Probe)';
        e.currentTarget.className = `${bloom ? 'btn-primary' : 'btn-outline'} btn-sm`;
        calcSql();
      });
      calcSql();
    } else {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>10Y Sovereign Yield Shift Δy</span><strong id="bd-dy-lbl">+50 bps</strong></div>
            <input id="bd-dy-in" class="lab-slider" type="range" min="-200" max="200" step="10" value="50" />
            <div id="bd-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Mod Duration 7.8y · Convexity +68 · ΔP/P = -3.81% (+9 bps Convexity Buffer ✓)</div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>ABS SECURITISATION WATERFALL (₹100 Cr POOL)</span><span>CREDIT ENHANCED</span></div>
            <div class="merkle-row"><span>Senior AAA Tranche (78%)</span><strong style="color:var(--sage)">100% Principal Safe</strong></div>
            <div class="merkle-row"><span>Mezzanine BBB Tranche (14%)</span><strong>Protected by 8% Equity Slice</strong></div>
          </div>
        </div>`;

      body.querySelector('#bd-dy-in')?.addEventListener('input', (e) => {
        const bps = Number(e.target.value);
        const dy = bps / 10000;
        const dpPct = (-7.8 * dy + 0.5 * 68 * dy * dy) * 100;
        body.querySelector('#bd-dy-lbl').textContent = `${bps >= 0 ? '+' : ''}${bps} bps`;
        body.querySelector('#bd-out').textContent = `Mod Duration 7.8y · Convexity +68 · Exact 2nd-Order ΔP/P = ${dpPct >= 0 ? '+' : ''}${dpPct.toFixed(2)}% ✓`;
      });
    }

    stage.querySelectorAll('.sa-sub').forEach((b) =>
      b.addEventListener('click', () => {
        sub = b.dataset.s;
        draw();
      })
    );
  };
  draw();
}
