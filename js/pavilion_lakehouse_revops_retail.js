/**
 * Pavilions XXI-XXIV (Realms 226-265 · Points 22,501-26,500):
 * Iceberg Small-Files & Z-Order Compaction, SaaS RevOps Rule-of-40 / NDR,
 * Retail Safety Stock & OTB Markdown, and MLOps PSI Drift Telemetry.
 */

export function renderLakehouseRevopsPavilion(stage) {
  let sub = 'iceberg';

  const draw = () => {
    stage.innerHTML = `
      <div class="sub-box tabular">
        <div class="lab-chart-title">
          <span>PAVILIONS XXI–XXIV // LAKEHOUSE COMPACTION, REVOPS NDR, RETAIL &amp; MLOPS PSI</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="${sub === 'iceberg' ? 'btn-primary' : 'btn-outline'} btn-sm lh-sub" data-s="iceberg">Iceberg Z-Order</button>
            <button type="button" class="${sub === 'revops' ? 'btn-primary' : 'btn-outline'} btn-sm lh-sub" data-s="revops">RevOps NDR &amp; Rule40</button>
            <button type="button" class="${sub === 'psi' ? 'btn-primary' : 'btn-outline'} btn-sm lh-sub" data-s="psi">Retail (s,Q) &amp; PSI Drift</button>
          </div>
        </div>
        <div id="lh-body"></div>
      </div>`;

    const body = stage.querySelector('#lh-body');

    if (sub === 'iceberg') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Uncompacted Small Parquet Files</span><strong id="ice-files-lbl">840 files (4.2 MB avg)</strong></div>
            <input id="ice-files-in" class="lab-slider" type="range" min="20" max="2000" step="20" value="840" />
            <label style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:0.76rem">
              <span>Z-Order Co-Location Clustering:</span>
              <button type="button" id="ice-z-btn" class="btn-primary btn-sm">Z-Order ON (user_id, event_date)</button>
            </label>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>COMPACTION &amp; PARQUET PRUNING TELEMETRY</span><span style="color:var(--sage)">WAP BRANCH SAFE</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>COMPACTED TARGET (256MB)</span><strong id="ice-target" style="color:var(--sage)">14 files</strong></div>
              <div class="lab-stat"><span>METADATA / SCAN CUT</span><strong id="ice-cut">94.8% faster</strong></div>
            </div>
          </div>
        </div>`;

      let zOrder = true;
      const calcIce = () => {
        const n = Number(body.querySelector('#ice-files-in').value);
        const totalMb = n * 4.2;
        const compacted = Math.max(1, Math.ceil(totalMb / 256));
        const pruneBonus = zOrder ? 18.5 : 0;
        const cut = Math.min(98.9, (1 - compacted / n) * 80 + pruneBonus).toFixed(1);
        body.querySelector('#ice-files-lbl').textContent = `${n} files (4.2 MB avg)`;
        body.querySelector('#ice-target').textContent = `${compacted} files (${(totalMb / 1024).toFixed(2)} GB)`;
        body.querySelector('#ice-cut').textContent = `${cut}% scan cut ✓`;
      };
      body.querySelector('#ice-files-in')?.addEventListener('input', calcIce);
      body.querySelector('#ice-z-btn')?.addEventListener('click', (e) => {
        zOrder = !zOrder;
        e.currentTarget.textContent = zOrder ? 'Z-Order ON (user_id, event_date)' : 'Z-Order OFF (Chronological Only)';
        e.currentTarget.className = `${zOrder ? 'btn-primary' : 'btn-outline'} btn-sm`;
        calcIce();
      });
      calcIce();
    } else if (sub === 'revops') {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Annual Expansion Rate (%)</span><strong id="ndr-exp-lbl">+34%</strong></div>
            <input id="ndr-exp-in" class="lab-slider" type="range" min="5" max="60" value="34" />
            <div class="slider-head" style="margin-top:8px"><span>Gross Logo + Contraction Churn (%)</span><strong id="ndr-chk-lbl">-11%</strong></div>
            <input id="ndr-chk-in" class="lab-slider" type="range" min="2" max="35" value="11" />
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>SAAS REVOPS &amp; EFFICIENCY SIGNALS</span><span id="ndr-badge" style="color:var(--sage)">TOP QUARTILE</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>NET DOLLAR RETENTION</span><strong id="ndr-val" style="color:var(--sage)">123%</strong></div>
              <div class="lab-stat"><span>RULE OF 40 (GROWTH + FCF)</span><strong id="r40-val">48% ✓</strong></div>
            </div>
          </div>
        </div>`;

      const calcRev = () => {
        const exp = Number(body.querySelector('#ndr-exp-in').value);
        const chk = Number(body.querySelector('#ndr-chk-in').value);
        const ndr = 100 + exp - chk;
        const r40 = Math.round((ndr - 100) * 1.4 + 16);
        body.querySelector('#ndr-exp-lbl').textContent = `+${exp}%`;
        body.querySelector('#ndr-chk-lbl').textContent = `-${chk}%`;
        body.querySelector('#ndr-val').textContent = `${ndr}%`;
        body.querySelector('#r40-val').textContent = `${r40}% ${r40 >= 40 ? '✓' : '⚠'}`;
        const badge = body.querySelector('#ndr-badge');
        badge.textContent = ndr >= 115 ? 'TOP QUARTILE' : ndr >= 100 ? 'HEALTHY' : 'CONTRACTION RISK';
        badge.style.color = ndr >= 115 ? 'var(--sage)' : ndr >= 100 ? 'var(--champagne)' : 'var(--crimson)';
      };
      body.querySelector('#ndr-exp-in')?.addEventListener('input', calcRev);
      body.querySelector('#ndr-chk-in')?.addEventListener('input', calcRev);
      calcRev();
    } else {
      body.innerHTML = `
        <div class="lab-grid">
          <div class="sub-box">
            <div class="slider-head"><span>Production Distribution Shift (Mean +Δσ)</span><strong id="psi-shift-lbl">+0.35σ</strong></div>
            <input id="psi-shift-in" class="lab-slider" type="range" min="0" max="120" value="35" />
            <div id="psi-msg" style="font-size:0.78rem;margin-top:8px;color:var(--sage)">PSI = 0.082 (&lt; 0.10 Stable Model Features · Zero Retrain Needed ✓)</div>
          </div>
          <div class="sub-box">
            <div class="lab-chart-title"><span>RETAIL MULTI-ECHELON (s, Q) SAFETY STOCK</span><span>98.5% OTIF SLA</span></div>
            <div class="lab-metrics">
              <div class="lab-stat"><span>SAFETY STOCK (z=2.17)</span><strong>184 units</strong></div>
              <div class="lab-stat"><span>REORDER POINT (s)</span><strong style="color:var(--champagne)">464 units</strong></div>
            </div>
          </div>
        </div>`;
      body.querySelector('#psi-shift-in')?.addEventListener('input', (e) => {
        const sig = Number(e.target.value) / 100;
        body.querySelector('#psi-shift-lbl').textContent = `+${sig.toFixed(2)}σ`;
        // Analytical normal-shift KL symmetric divergence approximation ~ sig^2 * 0.68
        const psi = sig * sig * 0.68;
        const msg = body.querySelector('#psi-msg');
        msg.textContent = `PSI = ${psi.toFixed(3)} ${psi >= 0.25 ? '(>= 0.25 SIGNIFICANT DRIFT — RETRAIN TRIGGER!)' : psi >= 0.10 ? '(0.10–0.25 Moderate Monitor)' : '(< 0.10 Stable ✓)'}`;
        msg.style.color = psi >= 0.25 ? 'var(--crimson)' : psi >= 0.10 ? 'var(--amber)' : 'var(--sage)';
      });
    }

    stage.querySelectorAll('.lh-sub').forEach((b) =>
      b.addEventListener('click', () => {
        sub = b.dataset.s;
        draw();
      })
    );
  };

  draw();
}
