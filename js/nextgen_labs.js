// Monte Carlo Fan-Chart (#103), EBITDA Tornado Chart (#110), 5-Min SQL/DAX Challenge (#116), Parquet Inspector (#102)

export function renderMonteCarloAndTornado(stage) {
  stage.innerHTML = `
    <div class="lab-grid">
      <div class="sub-box">
        <div class="lab-chart-title"><span>MONTE CARLO 12M ARR FAN-CHART (300 PATHS)</span><strong id="mc-p50-lbl">Median: INR 142L</strong></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
          <label style="font-family:var(--mono);font-size:0.68rem;color:var(--muted)">Churn (<span id="mc-ch-val">2.0%</span>)
            <input id="mc-ch-in" class="lab-slider" type="range" min="0.5" max="6.0" step="0.5" value="2.0" />
          </label>
          <label style="font-family:var(--mono);font-size:0.68rem;color:var(--muted)">Volatility (<span id="mc-vol-val">4.5%</span>)
            <input id="mc-vol-in" class="lab-slider" type="range" min="1.0" max="9.0" step="0.5" value="4.5" />
          </label>
        </div>
        <canvas id="mc-canvas" width="420" height="170" style="width:100%;height:170px;border-radius:10px;border:1px solid var(--border);background:rgba(6,8,12,0.55)"></canvas>
        <p id="mc-band-lbl" class="section-note" style="font-size:0.76rem;margin-top:6px">P10–P90 Confidence Cone computed across 300 geometric paths.</p>
      </div>
      <div class="sub-box">
        <div class="lab-chart-title"><span>EBITDA MARGIN SENSITIVITY TORNADO (+1% LEVER)</span><span>ELASTICITY</span></div>
        <svg class="lab-svg" style="height:170px" viewBox="0 0 410 170">
          <line x1="226" y1="12" x2="226" y2="156" stroke="currentColor" stroke-opacity="0.25" />
          <text x="4" y="34" fill="currentColor" font-size="10" font-family="JetBrains Mono, monospace">Unit Price +1%</text>
          <rect x="226" y="22" width="128" height="16" rx="4" fill="#86efac" fill-opacity="0.88" />
          <text x="360" y="34" fill="currentColor" font-size="9.5" font-family="JetBrains Mono, monospace">+6.4%</text>

          <text x="4" y="68" fill="currentColor" font-size="10" font-family="JetBrains Mono, monospace">Cohort Retention +1%</text>
          <rect x="226" y="56" width="98" height="16" rx="4" fill="#86efac" fill-opacity="0.72" />
          <text x="330" y="68" fill="currentColor" font-size="9.5" font-family="JetBrains Mono, monospace">+4.8%</text>

          <text x="4" y="102" fill="currentColor" font-size="10" font-family="JetBrains Mono, monospace">Mobile Conv +1%</text>
          <rect x="226" y="90" width="76" height="16" rx="4" fill="#e7dfd1" fill-opacity="0.82" />
          <text x="308" y="102" fill="currentColor" font-size="9.5" font-family="JetBrains Mono, monospace">+3.7%</text>

          <text x="4" y="136" fill="currentColor" font-size="10" font-family="JetBrains Mono, monospace">Wholesale Beta +1%</text>
          <text x="168" y="136" text-anchor="end" fill="#fb7185" font-size="9.5" font-family="JetBrains Mono, monospace">-2.9%</text>
          <rect x="174" y="124" width="52" height="16" rx="4" fill="#fb7185" fill-opacity="0.8" />
        </svg>
        <p class="section-note" style="font-size:0.78rem">Ranks P&amp;L leverage across Pricing, Cohort Retention, GA4 Funnel &amp; Treasury Funding Betas.</p>
      </div>
    </div>`;

  const runMc = () => {
    const churn = parseFloat(document.getElementById('mc-ch-in').value) / 100;
    const vol = parseFloat(document.getElementById('mc-vol-in').value) / 100;
    document.getElementById('mc-ch-val').textContent = `${(churn * 100).toFixed(1)}%`;
    document.getElementById('mc-vol-val').textContent = `${(vol * 100).toFixed(1)}%`;

    const c = document.getElementById('mc-canvas');
    const ctx = c.getContext('2d');
    const months = 12;
    const paths = 300;
    const matrix = Array.from({ length: months + 1 }, () => []);

    // Deterministic LCG PRNG for smooth, reproducible curves
    let seed = 1337;
    const randn = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const u1 = Math.max(1e-6, (seed & 0xffff) / 65536);
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const u2 = (seed & 0xffff) / 65536;
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    };

    const drift = 0.052 - churn;
    for (let p = 0; p < paths; p++) {
      let arr = 100;
      matrix[0].push(arr);
      for (let m = 1; m <= months; m++) {
        arr = Math.max(40, arr * (1 + drift + randn() * vol));
        matrix[m].push(arr);
      }
    }

    const p10 = [];
    const p50 = [];
    const p90 = [];
    for (let m = 0; m <= months; m++) {
      const sorted = matrix[m].slice().sort((a, b) => a - b);
      p10.push(sorted[Math.floor(paths * 0.1)]);
      p50.push(sorted[Math.floor(paths * 0.5)]);
      p90.push(sorted[Math.floor(paths * 0.9)]);
    }

    const maxV = Math.max(170, ...p90);
    const minV = Math.min(60, ...p10);
    const toX = (m) => 16 + (m / months) * (c.width - 32);
    const toY = (v) => c.height - 16 - ((v - minV) / (maxV - minV)) * (c.height - 32);

    ctx.clearRect(0, 0, c.width, c.height);
    // Shaded P10-P90 fan
    ctx.fillStyle = 'rgba(134, 239, 172, 0.16)';
    ctx.beginPath();
    p90.forEach((v, m) => (m === 0 ? ctx.moveTo(toX(m), toY(v)) : ctx.lineTo(toX(m), toY(v))));
    for (let m = months; m >= 0; m--) ctx.lineTo(toX(m), toY(p10[m]));
    ctx.closePath();
    ctx.fill();

    // P50 median stroke
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    p50.forEach((v, m) => (m === 0 ? ctx.moveTo(toX(m), toY(v)) : ctx.lineTo(toX(m), toY(v))));
    ctx.stroke();

    document.getElementById('mc-p50-lbl').textContent = `M12 Median: INR ${p50[months].toFixed(0)}L`;
    document.getElementById('mc-band-lbl').textContent = `M12 P10: INR ${p10[months].toFixed(0)}L · P50: INR ${p50[months].toFixed(0)}L · P90: INR ${p90[months].toFixed(0)}L (300 paths)`;
  };

  document.getElementById('mc-ch-in').addEventListener('input', runMc);
  document.getElementById('mc-vol-in').addEventListener('input', runMc);
  runMc();
}

export function renderChallengeLab(stage) {
  const CHALLENGES = {
    fanout: {
      title: '1. Prevent SQL 1:N Join Fan-Out',
      prompt: 'Pre-aggregate order_payments inside a CTE by order_id before joining to orders so SUM(payment_value) matches exact grain.',
      starter: `WITH pay_agg AS (\n  SELECT order_id, SUM(payment_value) AS total_paid\n  FROM order_payments\n  GROUP BY order_id\n)\nSELECT o.order_id, p.total_paid\nFROM orders o LEFT JOIN pay_agg p ON o.order_id = p.order_id;`,
      check: (sql) => /with\s+/i.test(sql) && /group\s+by\s+order_id/i.test(sql) && /sum\s*\(/i.test(sql),
      passMsg: 'PASS · CTE groups child payments to order_id grain before join ($0.00 inflation).',
      failMsg: 'HINT · Include a WITH CTE containing SUM(...) and GROUP BY order_id before joining.',
    },
    rolling: {
      title: '2. Rolling 7-Day Moving Window',
      prompt: 'Compute a rolling 7-day revenue average partitioned by region ordered by order_date.',
      starter: `SELECT region, order_date,\n  AVG(revenue) OVER (\n    PARTITION BY region ORDER BY order_date\n    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n  ) AS ma_7d\nFROM daily_sales;`,
      check: (sql) => /over\s*\(/i.test(sql) && /partition\s+by/i.test(sql) && /6\s+preceding/i.test(sql),
      passMsg: 'PASS · Window frame uses PARTITION BY + ROWS BETWEEN 6 PRECEDING AND CURRENT ROW.',
      failMsg: 'HINT · Include OVER (PARTITION BY ... ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
    },
    dax: {
      title: '3. PL-300 All-Region Benchmark Share',
      prompt: 'Override the DimRegion slicer using CALCULATE() + ALL(DimRegion) to compute share of total bank NIM.',
      starter: `Share of Total NIM =\nDIVIDE(\n  [Net Interest Income],\n  CALCULATE([Net Interest Income], ALL(DimRegion))\n)`,
      check: (sql) => /calculate\s*\(/i.test(sql) && /all\s*\(\s*dimregion\s*\)/i.test(sql) && /divide\s*\(/i.test(sql),
      passMsg: 'PASS · Uses safe DIVIDE() against CALCULATE(..., ALL(DimRegion)).',
      failMsg: 'HINT · Combine DIVIDE() with CALCULATE(..., ALL(DimRegion)).',
    },
  };

  let cur = 'fanout';
  const draw = () => {
    const ch = CHALLENGES[cur];
    stage.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="code-vault-tabs" style="margin-bottom:0">
          ${Object.entries(CHALLENGES)
            .map(([k, v]) => `<button class="${cur === k ? 'btn-primary' : 'btn-outline'} btn-sm ch-pick" data-ch="${k}" type="button">${v.title}</button>`)
            .join('')}
        </div>
        <p class="section-note" style="font-size:0.84rem">${ch.prompt}</p>
        <textarea id="ch-editor" class="sql-box">${ch.starter}</textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <button id="ch-run-btn" class="btn-primary btn-sm" type="button">Run Test Assertions ▶</button>
          <span id="ch-result" class="pill-status pill-pass">Ready to assert</span>
        </div>
      </div>`;
    stage.querySelectorAll('.ch-pick').forEach((b) => b.addEventListener('click', () => { cur = b.dataset.ch; draw(); }));
    const verify = () => {
      const ok = ch.check(document.getElementById('ch-editor').value);
      const res = document.getElementById('ch-result');
      res.className = `pill-status ${ok ? 'pill-pass' : 'pill-fail'}`;
      res.textContent = ok ? ch.passMsg : ch.failMsg;
    };
    document.getElementById('ch-run-btn').addEventListener('click', verify);
    verify();
  };
  draw();
}

export function inspectParquetMetadata(arrayBuffer, fileName) {
  const bytes = new Uint8Array(arrayBuffer);
  const head = bytes.length >= 4 ? String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) : '';
  const tail = bytes.length >= 4 ? String.fromCharCode(bytes[bytes.length - 4], bytes[bytes.length - 3], bytes[bytes.length - 2], bytes[bytes.length - 1]) : '';
  const validMagic = head === 'PAR1' && tail === 'PAR1';
  const footerLen = bytes.length >= 8 ? new DataView(arrayBuffer, bytes.length - 8, 4).getUint32(0, true) : 0;
  return {
    name: fileName,
    validMagic,
    sizeKb: (bytes.length / 1024).toFixed(1),
    footerBytes: footerLen,
  };
}
