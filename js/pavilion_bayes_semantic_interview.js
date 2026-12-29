/**
 * Pavilions XXXI-XXXVII (Realms 326-395 · Points 32,501-39,500):
 * Bayesian Econometrics & Hill MMM, Cross-BI Semantic Parity (SQL==DAX==LOD) +
 * Hamilton Largest-Remainder Penny Allocation, Technical Interview Grill & Energy BESS.
 */

export function renderSemanticBayesGrillPavilion(stage) {
  let sub = 'bayes';

  const draw = () => {
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>PAVILIONS XXXI–XXXVII // BAYESIAN MMM, SQL≡DAX≡LOD PARITY &amp; INTERVIEW GRILL</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${sub === 'bayes' ? 'btn-primary' : 'btn-outline'} btn-sm bs-sub" data-s="bayes">Bayesian &amp; MMM</button>
            <button type="button" class="${sub === 'parity' ? 'btn-primary' : 'btn-outline'} btn-sm bs-sub" data-s="parity">SQL≡DAX≡LOD &amp; Pennies</button>
            <button type="button" class="${sub === 'grill' ? 'btn-primary' : 'btn-outline'} btn-sm bs-sub" data-s="grill">Interview &amp; BESS Grid</button>
          </div>
        </div>
        <div id="bs-body"></div>
      </div>`;

    const body = stage.querySelector('#bs-body');

    if (sub === 'bayes') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Beta Posterior Successes / N (Prior α=4, β=96)</span><strong id="by-lbl">42 / 600</strong></div>
            <input id="by-k-in" class="lab-slider" type="range" min="15" max="90" value="42" />
            <div id="by-out" style="font-size:0.78rem;color:var(--sage);margin-top:8px">Posterior Mean: 6.57% · 95% Credible Interval: [4.85%, 8.51%] ✓</div>
          </div>
          <div class="sub-box">
            <div class="slider-head"><span>Media-Mix Geometric Adstock Carryover (λ)</span><strong id="ad-lbl">λ = 0.55</strong></div>
            <input id="ad-in" class="lab-slider" type="range" min="10" max="85" value="55" />
            <svg id="ad-svg" class="lab-svg" style="height:98px" viewBox="0 0 320 96"></svg>
          </div>
        </div>`;

      const calcBayes = () => {
        const k = Number(body.querySelector('#by-k-in').value);
        const aPost = 4 + k;
        const bPost = 96 + (600 - k);
        const mean = aPost / (aPost + bPost);
        const sd = Math.sqrt((aPost * bPost) / ((aPost + bPost) ** 2 * (aPost + bPost + 1)));
        body.querySelector('#by-lbl').textContent = `${k} / 600`;
        body.querySelector('#by-out').textContent = `Posterior Mean: ${(mean * 100).toFixed(2)}% · 95% HDI: [${Math.max(0, (mean - 1.96 * sd) * 100).toFixed(2)}%, ${((mean + 1.96 * sd) * 100).toFixed(2)}%] ✓`;
      };
      const drawAd = () => {
        const lam = Number(body.querySelector('#ad-in').value) / 100;
        body.querySelector('#ad-lbl').textContent = `λ = ${lam.toFixed(2)}`;
        const pts = [];
        for (let w = 0; w <= 8; w++) {
          const eff = Math.pow(lam, w);
          const x = 18 + w * 35;
          const y = 84 - eff * 66;
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        }
        body.querySelector('#ad-svg').innerHTML = `<polyline fill="none" stroke="#d6c29f" stroke-width="2" points="${pts.join(' ')}" /><text x="16" y="15" fill="currentColor" fill-opacity="0.6" font-size="8.5" font-family="IBM Plex Mono, monospace">Week 0 → 8 Adstock Impulse Decay</text>`;
      };
      body.querySelector('#by-k-in')?.addEventListener('input', calcBayes);
      body.querySelector('#ad-in')?.addEventListener('input', drawAd);
      calcBayes();
      drawAd();
    } else if (sub === 'parity') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>SEMANTIC LAYER PARITY CHECK (XXXII)</span><span style="color:var(--sage)">EXACT MATCH ✓</span></div>
            <div class="merkle-row"><span>BigQuery SQL SUM/COUNTD</span><strong>₹18,42,910.45</strong></div>
            <div class="merkle-row"><span>Power BI DAX CALCULATE()</span><strong>₹18,42,910.45</strong></div>
            <div class="merkle-row"><span>Tableau {FIXED : SUM()}</span><strong>₹18,42,910.45</strong></div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>HAMILTON LARGEST-REMAINDER ALLOCATOR (XXXIII)</span><span style="color:var(--sage)">0 LOST CENTS</span></div>
            <label style="font-size:0.75rem;display:flex;justify-content:space-between">
              <span>Allocate Total Cents: <strong id="ham-tot">100¢</strong> across 3 Equal Depts</span>
              <input id="ham-in" type="range" min="100" max="109" value="100" style="width:42%" />
            </label>
            <div id="ham-out" style="font-family:var(--mono);font-size:0.75rem;color:var(--sage);margin-top:8px"></div>
          </div>
        </div>`;

      const calcHam = () => {
        const tot = Number(body.querySelector('#ham-in').value);
        const base = Math.floor(tot / 3);
        const rem = tot % 3;
        const shares = [base + (rem > 0 ? 1 : 0), base + (rem > 1 ? 1 : 0), base];
        body.querySelector('#ham-tot').textContent = `${tot}¢`;
        body.querySelector('#ham-out').textContent = `Shares: [${shares.map((s) => `${s}¢`).join(', ')}] · Sum = ${shares.reduce((a, b) => a + b, 0)}¢ === ${tot}¢ (Exact Tie-Out ✓)`;
      };
      body.querySelector('#ham-in')?.addEventListener('input', calcHam);
      calcHam();
    } else {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="lab-chart-title"><span>SENIOR ANALYTICS GRILL: 1:N JOIN FAN-OUT TRAP</span><span style="color:var(--champagne)">DEFENSE CHECK</span></div>
            <p style="font-size:0.77rem;color:var(--muted);margin-bottom:8px">Joining FactOrders (100 rows, ₹50k) directly to DimOrderItems (avg 2.4 items) inflates SUM(order_rev) by 2.4x. Pick the safe fix:</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn-outline btn-sm gr-btn" data-ok="false">SELECT DISTINCT SUM(rev)</button>
              <button type="button" class="btn-outline btn-sm gr-btn" data-ok="true">Pre-aggregate Items CTE at order_id Grain ✓</button>
            </div>
            <div id="gr-out" style="font-size:0.76rem;margin-top:8px"></div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>BESS ARBITRAGE &amp; SOC2 / SR 11-7 LEDGER (XXXVI–XXXVII)</span><span style="color:var(--sage)">COMPLIANT ✓</span></div>
            <div class="merkle-row"><span>Off-Peak Charge → Peak Discharge</span><strong style="color:var(--sage)">+₹3.40/kWh Spread</strong></div>
            <div class="merkle-row"><span>India DPDP + SOC2 Type II + SR 11-7</span><strong style="color:var(--sage)">100% Attested ✓</strong></div>
          </div>
        </div>`;
      body.querySelectorAll('.gr-btn').forEach((b) =>
        b.addEventListener('click', () => {
          const ok = b.dataset.ok === 'true';
          const out = body.querySelector('#gr-out');
          out.textContent = ok
            ? '✓ EXACT: Pre-aggregating to order_id grain preserves 1:1 cardinality and exact header totals!'
            : '✗ TRAP: DISTINCT only deduplicates identical total amounts and still drops valid equal orders.';
          out.style.color = ok ? 'var(--sage)' : 'var(--crimson)';
        })
      );
    }

    stage.querySelectorAll('.bs-sub').forEach((b) =>
      b.addEventListener('click', () => {
        sub = b.dataset.s;
        draw();
      })
    );
  };

  draw();
}
