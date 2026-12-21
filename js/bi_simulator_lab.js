// Portfolio 2.0 v5.0 — Interactive BI Theater (Dynamic RLS, PVM Waterfall, M Time-Machine) & Causal mSPRT / Parquet Labs

export function renderBiTheaterLab(stage) {
  const RLS_ROLES = {
    cfo: {
      name: 'CFO Global (80 Banks)',
      user: 'cfo.treasury@fdic-demo.org',
      nim: '+59.45 bps Retail / -25.93 bps Wholesale',
      banks: '80 / 80 Institutions',
      assets: '$412.8B',
      pvm: { price: 42, vol: 28, mix: -14, net: 56 },
    },
    west: {
      name: 'West Region VP (22 Banks)',
      user: 'vp.west@fdic-demo.org',
      nim: '+48.10 bps Retail / -19.40 bps Wholesale',
      banks: '22 / 80 Institutions',
      assets: '$129.4B',
      pvm: { price: 24, vol: 19, mix: -8, net: 35 },
    },
    branch: {
      name: 'Branch Analyst (4 Banks)',
      user: 'analyst.b04@fdic-demo.org',
      nim: '+31.20 bps Retail / -11.05 bps Wholesale',
      banks: '4 / 80 Institutions',
      assets: '$18.6B',
      pvm: { price: 11, vol: 8, mix: -3, net: 16 },
    },
  };

  const PQ_STEPS = [
    { step: '01 Source', rows: '18 Monthly Drops (Raw)', cols: '42 Mixed Cols', status: 'INBOUND', note: 'Folder.Files ingesting heterogeneous regional Excel schemas.' },
    { step: '02 Clean & Unpivot', rows: '15,600 Line Items', cols: '9 Typed Cols', status: 'NORMALIZED', note: 'Table.TransformColumnTypes + Culture-safe Date/INR parsing.' },
    { step: '03 Rules R1–R6', rows: '112 Breaks Flagged', cols: '0 Silent Drops', status: 'AUDITED', note: 'Header equality, SKU sign, Duplicate PK & Control-Total hash gates.' },
    { step: '04 Mart Output', rows: '15,600 Balanced', cols: '0.00 Residual', status: 'PUBLISHED', note: 'Loaded to Power BI Star Schema + PVM Executive Close Pack.' },
  ];

  let roleKey = 'cfo';
  let pqIdx = 3;

  const draw = () => {
    const r = RLS_ROLES[roleKey];
    const pq = PQ_STEPS[pqIdx];
    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>POWER BI DYNAMIC RLS ROLE SIMULATOR (PL-300)</span><span>USERPRINCIPALNAME()</span></div>
          <div class="code-vault-tabs" style="margin-bottom:12px">
            <button class="${roleKey === 'cfo' ? 'btn-primary' : 'btn-outline'} btn-sm rls-role-btn" data-rls="cfo" type="button">CFO Global</button>
            <button class="${roleKey === 'west' ? 'btn-primary' : 'btn-outline'} btn-sm rls-role-btn" data-rls="west" type="button">West VP</button>
            <button class="${roleKey === 'branch' ? 'btn-primary' : 'btn-outline'} btn-sm rls-role-btn" data-rls="branch" type="button">Branch Analyst</button>
          </div>
          <div class="lab-metrics" style="margin-bottom:12px">
            <div class="lab-stat"><span>AUTHENTICATED PRINCIPAL</span><strong style="font-size:0.86rem;color:var(--sage)">${r.user}</strong></div>
            <div class="lab-stat"><span>ROW-LEVEL SCOPE</span><strong style="font-size:0.95rem">${r.banks}</strong></div>
          </div>
          <div class="bench-item" style="margin-bottom:10px"><span>ASSET EXPOSURE · RATE SENSITIVITY</span><strong>${r.assets} · ${r.nim}</strong></div>
          <div class="lab-chart-title"><span>PVM WATERFALL BRIDGE (ZERO-RESIDUAL)</span><span>0.00 DIFF</span></div>
          <svg class="lab-svg" style="height:110px" viewBox="0 0 340 110">
            <line x1="12" y1="88" x2="328" y2="88" stroke="currentColor" stroke-opacity="0.22"/>
            <rect x="24" y="${88 - r.pvm.price}" width="54" height="${r.pvm.price}" rx="4" fill="#86efac"/>
            <text x="51" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="JetBrains Mono, monospace">PRICE +${r.pvm.price}</text>
            <rect x="104" y="${88 - r.pvm.vol}" width="54" height="${r.pvm.vol}" rx="4" fill="#e7dfd1"/>
            <text x="131" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="JetBrains Mono, monospace">VOL +${r.pvm.vol}</text>
            <rect x="184" y="${88 - Math.abs(r.pvm.mix) * 2}" width="54" height="${Math.abs(r.pvm.mix) * 2}" rx="4" fill="#fb7185"/>
            <text x="211" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="JetBrains Mono, monospace">MIX ${r.pvm.mix}</text>
            <rect x="264" y="${88 - r.pvm.net}" width="54" height="${r.pvm.net}" rx="4" fill="#7dd3fc"/>
            <text x="291" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="JetBrains Mono, monospace">NET +${r.pvm.net}</text>
          </svg>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>POWER QUERY M STEP TIME-MACHINE</span><span>${pq.status}</span></div>
          <div class="code-vault-tabs" style="margin-bottom:12px">
            ${PQ_STEPS.map((st, i) => `<button class="${i === pqIdx ? 'btn-primary' : 'btn-outline'} btn-sm pq-step-btn" data-pq="${i}" type="button">${st.step}</button>`).join('')}
          </div>
          <div class="lab-metrics" style="margin-bottom:12px">
            <div class="lab-stat"><span>ROW GRAIN STATE</span><strong style="font-size:0.95rem">${pq.rows}</strong></div>
            <div class="lab-stat"><span>SCHEMA WIDTH</span><strong style="font-size:0.95rem">${pq.cols}</strong></div>
          </div>
          <div class="bench-item" style="margin-bottom:12px"><span>TRANSFORMATION TRACE</span><strong>${pq.note}</strong></div>
          <div class="lab-chart-title"><span>TABLEAU NESTED LOD GRANULARITY RINGS</span><span>{FIXED {INCLUDE}}</span></div>
          <svg class="lab-svg" style="height:104px" viewBox="0 0 340 104">
            <circle cx="70" cy="52" r="40" fill="rgba(231,223,209,0.06)" stroke="#e7dfd1" stroke-opacity="0.5"/>
            <circle cx="70" cy="52" r="26" fill="rgba(134,239,172,0.10)" stroke="#86efac" stroke-opacity="0.7"/>
            <circle cx="70" cy="52" r="11" fill="#86efac" fill-opacity="0.85"/>
            <text x="128" y="34" fill="currentColor" font-size="9.5" font-family="JetBrains Mono, monospace">OUTER: {FIXED [Payer_Name]}</text>
            <text x="128" y="55" fill="#86efac" font-size="9.5" font-family="JetBrains Mono, monospace">INNER: {INCLUDE [Patient_ID]}</text>
            <text x="128" y="76" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="JetBrains Mono, monospace">Exposes +18.56 pp repeat-visit bias</text>
          </svg>
        </div>
      </div>`;

    stage.querySelectorAll('.rls-role-btn').forEach((b) => {
      b.addEventListener('click', () => {
        roleKey = b.dataset.rls;
        window.playAtelierChime?.(640);
        draw();
      });
    });
    stage.querySelectorAll('.pq-step-btn').forEach((b) => {
      b.addEventListener('click', () => {
        pqIdx = Number(b.dataset.pq);
        window.playAtelierChime?.(520 + pqIdx * 55);
        draw();
      });
    });
  };
  draw();
}

export function renderMsprtAndParquetLab(stage) {
  let colPct = 11;
  let winRow = 2;
  const ROWS = [
    { day: 'Nov 01', rev: 120 },
    { day: 'Nov 02', rev: 150 },
    { day: 'Nov 03', rev: 180 },
    { day: 'Nov 04', rev: 210 },
    { day: 'Nov 05', rev: 240 },
  ];

  const draw = () => {
    const start = Math.max(0, winRow - 2);
    const slice = ROWS.slice(start, winRow + 1);
    const avg = (slice.reduce((a, b) => a + b.rev, 0) / slice.length).toFixed(1);

    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>A/B PEEKING VS ALWAYS-VALID mSPRT RACE</span><span id="race-res-lbl">CLICK RUN</span></div>
          <canvas id="msprt-race-canvas" width="420" height="148" style="width:100%;height:148px;border-radius:10px;border:1px solid var(--border);background:rgba(6,8,12,0.58);margin-bottom:10px"></canvas>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <button id="run-msprt-race-btn" class="btn-primary btn-sm" type="button">Run 50 Peeked AA Tests ▶</button>
            <span style="font-family:var(--mono);font-size:0.68rem;color:var(--muted)">Fixed Peeking ~24% FP vs mSPRT &le; 5%</span>
          </div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>PARQUET COLUMNAR PRUNING &amp; WINDOW FRAME</span><span>ZSTD IO CUT</span></div>
          <div class="slider-head"><span>Selected Columns (of 18)</span><strong id="pq-col-lbl">${colPct === 11 ? '2 / 18 Cols (-89% IO)' : '18 / 18 Full Row Scan'}</strong></div>
          <div class="code-vault-tabs" style="margin-bottom:10px">
            <button class="${colPct === 11 ? 'btn-primary' : 'btn-outline'} btn-sm pq-scan-btn" data-pct="11" type="button">Select 2 Cols (Parquet)</button>
            <button class="${colPct === 100 ? 'btn-primary' : 'btn-outline'} btn-sm pq-scan-btn" data-pct="100" type="button">Select * (CSV Scan)</button>
          </div>
          <div class="bar-row" style="margin-bottom:12px">
            <div class="bar-meta"><span>Bytes Read from Storage</span><strong>${colPct}%</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width:${colPct}%"></div></div>
          </div>
          <div class="lab-chart-title"><span>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</span><span>MA = $${avg}</span></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
            ${ROWS.map((r, idx) => `<button class="${idx >= start && idx <= winRow ? 'btn-primary' : 'btn-subtle'} btn-sm win-row-btn" data-wr="${idx}" type="button">${r.day}: $${r.rev}</button>`).join('')}
          </div>
        </div>
      </div>`;

    const c = document.getElementById('msprt-race-canvas');
    const drawRace = (fixedFp = 12, msprtFp = 2) => {
      if (!c) return;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillStyle = '#fda4af';
      ctx.fillText(`Fixed-Horizon Peeking False Positives: ${fixedFp}/50 (${fixedFp * 2}%)`, 14, 34);
      ctx.fillStyle = 'rgba(251,113,133,0.75)';
      ctx.fillRect(14, 44, Math.min(390, (fixedFp / 20) * 390), 18);

      ctx.fillStyle = '#86efac';
      ctx.fillText(`Always-Valid mSPRT False Positives: ${msprtFp}/50 (${msprtFp * 2}%)`, 14, 96);
      ctx.fillStyle = 'rgba(134,239,172,0.85)';
      ctx.fillRect(14, 106, Math.min(390, Math.max(12, (msprtFp / 20) * 390)), 18);
    };
    drawRace(12, 2);

    document.getElementById('run-msprt-race-btn')?.addEventListener('click', () => {
      let step = 0;
      const t = setInterval(() => {
        step++;
        const f = Math.min(13, Math.round(step * 1.3 + Math.random()));
        const m = Math.min(2, step > 6 ? 2 : 1);
        drawRace(f, m);
        const lbl = document.getElementById('race-res-lbl');
        if (lbl) lbl.textContent = `${step * 5}/50 SIMULATED`;
        if (step >= 10) {
          clearInterval(t);
          if (lbl) lbl.textContent = 'mSPRT SAFE ✓';
          window.playAtelierChime?.(740);
        }
      }, 85);
    });

    stage.querySelectorAll('.pq-scan-btn').forEach((b) => {
      b.addEventListener('click', () => {
        colPct = Number(b.dataset.pct);
        draw();
      });
    });
    stage.querySelectorAll('.win-row-btn').forEach((b) => {
      b.addEventListener('click', () => {
        winRow = Number(b.dataset.wr);
        draw();
      });
    });
  };
  draw();
}
