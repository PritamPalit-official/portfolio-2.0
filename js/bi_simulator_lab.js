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
            <text x="51" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="IBM Plex Mono, monospace">PRICE +${r.pvm.price}</text>
            <rect x="104" y="${88 - r.pvm.vol}" width="54" height="${r.pvm.vol}" rx="4" fill="#e7dfd1"/>
            <text x="131" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="IBM Plex Mono, monospace">VOL +${r.pvm.vol}</text>
            <rect x="184" y="${88 - Math.abs(r.pvm.mix) * 2}" width="54" height="${Math.abs(r.pvm.mix) * 2}" rx="4" fill="#fb7185"/>
            <text x="211" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="IBM Plex Mono, monospace">MIX ${r.pvm.mix}</text>
            <rect x="264" y="${88 - r.pvm.net}" width="54" height="${r.pvm.net}" rx="4" fill="#7dd3fc"/>
            <text x="291" y="102" text-anchor="middle" fill="currentColor" font-size="9" font-family="IBM Plex Mono, monospace">NET +${r.pvm.net}</text>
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
            <text x="128" y="34" fill="currentColor" font-size="9.5" font-family="IBM Plex Mono, monospace">OUTER: {FIXED [Payer_Name]}</text>
            <text x="128" y="55" fill="#86efac" font-size="9.5" font-family="IBM Plex Mono, monospace">INNER: {INCLUDE [Patient_ID]}</text>
            <text x="128" y="76" fill="currentColor" fill-opacity="0.7" font-size="9" font-family="IBM Plex Mono, monospace">Exposes +18.56 pp repeat-visit bias</text>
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
      ctx.font = '11px IBM Plex Mono, monospace';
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
      // Real 500-trial Gaussian random-walk sequential peaking race (20 daily looks)
      let fixedFp = 0;
      let msprtFp = 0;
      const tauSq = 0.08;
      for (let t = 0; t < 500; t++) {
        let sumZ = 0;
        let hitFixed = false;
        let hitMsprt = false;
        for (let look = 1; look <= 20; look++) {
          const u1 = Math.max(1e-6, Math.random());
          const u2 = Math.random();
          const zStep = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          sumZ += zStep;
          const zCum = Math.abs(sumZ) / Math.sqrt(look);
          if (zCum > 1.96) hitFixed = true;
          const pSeq = Math.sqrt((look * tauSq + 1)) * Math.exp((-0.5 * (sumZ * sumZ) * tauSq) / (look * (look * tauSq + 1)));
          if (pSeq >= 20) hitMsprt = true;
        }
        if (hitFixed) fixedFp++;
        if (hitMsprt) msprtFp++;
      }
      drawRace(Math.round(fixedFp / 10), Math.round(msprtFp / 10));
      const c2 = document.getElementById('msprt-race-canvas');
      if (c2) {
        const ctx2 = c2.getContext('2d');
        ctx2.clearRect(0, 0, c2.width, c2.height);
        ctx2.font = '11px IBM Plex Mono, monospace';
        ctx2.fillStyle = '#fda4af';
        ctx2.fillText(`Naive Fixed Peeking (500 Null A/A): ${fixedFp}/500 (${((fixedFp / 500) * 100).toFixed(1)}% FP!)`, 14, 34);
        ctx2.fillRect(14, 44, Math.min(390, (fixedFp / 200) * 390), 18);
        ctx2.fillStyle = '#86efac';
        ctx2.fillText(`Always-Valid mSPRT (500 Null A/A): ${msprtFp}/500 (${((msprtFp / 500) * 100).toFixed(1)}% Safe ✓)`, 14, 96);
        ctx2.fillRect(14, 106, Math.min(390, Math.max(12, (msprtFp / 200) * 390)), 18);
      }
      const lbl = document.getElementById('race-res-lbl');
      if (lbl) lbl.textContent = `500/500 SIMULATED · mSPRT ${((msprtFp / 500) * 100).toFixed(1)}% ✓`;
      window.playAtelierChime?.(740);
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


// Portfolio 2.0 Realm 15 — Tableau Preferences.tps ASCII Sanitizer & Forge + Power BI Theme JSON & TMDL
export function renderBiTpsForgeLab(stage) {
  const PRESET_PALETTES = {
    sovereign: { name: 'Sovereign Atelier Categorical', type: 'regular', colors: ['#d6c29f', '#86efac', '#7dd3fc', '#fca5a5', '#cbd5e1', '#fcd34d'] },
    clinical: { name: 'Clinical Equity Blind-Safe', type: 'regular', colors: ['#0072b2', '#e69f00', '#009e73', '#cc79a7', '#56b4e9', '#d55e00'] },
    diverging: { name: 'Treasury ALM Diverging', type: 'ordered-diverging', colors: ['#fca5a5', '#e7dfd1', '#86efac'] },
  };
  let activeKey = 'sovereign';
  let cvdMode = 'normal';

  const sanitizeTpsXml = (raw) => {
    // Strip UTF-8 BOM & smart curly quotes that break Tableau Preferences.tps XML parser
    let fixed = String(raw || '')
      .replace(/^\uFEFF/, '')
      .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
      .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
      .replace(/&(?!(amp|lt|gt|quot|apos);)/g, '&amp;');
    return fixed;
  };

  const buildValidTps = (p) => `<?xml version='1.0'?>\n<workbook>\n  <preferences>\n    <color-palette name="${p.name}" type="${p.type}">\n${p.colors.map((c) => `      <color>${c}</color>`).join('\n')}\n    </color-palette>\n  </preferences>\n</workbook>\n`;

  const validateXmlStrict = (xmlStr) => {
    try {
      const doc = new DOMParser().parseFromString(xmlStr, 'text/xml');
      const err = doc.querySelector('parsererror');
      return err ? { ok: false, msg: err.textContent.slice(0, 120) } : { ok: true, msg: 'Valid UTF-8 ASCII Preferences.tps XML ✓' };
    } catch {
      return { ok: false, msg: 'XML validation unsupported' };
    }
  };

  const simulateCvd = (hex) => {
    if (cvdMode === 'normal') return hex;
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (cvdMode === 'mono') {
      const l = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      r = g = b = l;
    } else if (cvdMode === 'deut') {
      const nr = Math.round(0.625 * r + 0.375 * g);
      const ng = Math.round(0.7 * r + 0.3 * g);
      r = nr; g = ng;
    }
    return `#${[r, g, b].map((v) => Math.min(255, Math.max(0, v)).toString(16).padStart(2, '0')).join('')}`;
  };

  const draw = () => {
    const pal = PRESET_PALETTES[activeKey];
    const cleanXml = buildValidTps(pal);

    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>TABLEAU PREFERENCES.TPS FORGE (ZERO SMART-QUOTES)</span><span>DOMPARSER CHECKED</span></div>
          <div class="code-vault-tabs" style="margin-bottom:8px">
            <button class="${activeKey === 'sovereign' ? 'btn-primary' : 'btn-outline'} btn-sm tps-p-btn" data-p="sovereign" type="button">Sovereign</button>
            <button class="${activeKey === 'clinical' ? 'btn-primary' : 'btn-outline'} btn-sm tps-p-btn" data-p="clinical" type="button">Okabe-Ito Safe</button>
            <button class="${activeKey === 'diverging' ? 'btn-primary' : 'btn-outline'} btn-sm tps-p-btn" data-p="diverging" type="button">ALM Diverging</button>
            <select id="cvd-select" class="slot-select" aria-label="Color Vision Filter">
              <option value="normal" ${cvdMode === 'normal' ? 'selected' : ''}>Vision: Normal</option>
              <option value="deut" ${cvdMode === 'deut' ? 'selected' : ''}>Deuteranopia</option>
              <option value="mono" ${cvdMode === 'mono' ? 'selected' : ''}>Monochrome</option>
            </select>
          </div>
          <div class="tps-swatch-row">
            ${pal.colors.map((c) => `<button class="tps-swatch" data-hex="${c}" type="button" title="Copy Hex"><i style="background:${simulateCvd(c)}"></i>${c}</button>`).join('')}
          </div>
          <pre class="method-code-pre" id="tps-out-pre"></pre>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
            <button id="dl-tps-btn" class="btn-primary btn-sm" type="button">Download Preferences.tps ↓</button>
            <button id="dl-pbi-theme-btn" class="btn-outline btn-sm" type="button">Export Power BI Theme .json ↓</button>
          </div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>PREFERENCES.TPS SANITIZER &amp; XML VALIDATOR</span><span id="tps-val-badge" style="color:var(--sage)">READY</span></div>
          <p style="font-size:0.78rem;color:var(--muted);margin-bottom:8px">Paste broken Tableau <code>Preferences.tps</code> (curly quotes “ ”, UTF-8 BOM, unescaped &amp;) to auto-repair:</p>
          <textarea id="tps-repair-in" class="sql-box" rows="5">&lt;?xml version='1.0'?&gt;
&lt;workbook&gt;&lt;preferences&gt;&lt;color-palette name=“Broken &amp; Quotes” type=“regular”&gt;&lt;color&gt;#86efac&lt;/color&gt;&lt;/color-palette&gt;&lt;/preferences&gt;&lt;/workbook&gt;</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center">
            <button id="tps-scrub-btn" class="btn-outline btn-sm" type="button">Auto-Scrub Quotes &amp; Validate ▶</button>
            <span id="tps-repair-msg" style="font-family:var(--mono);font-size:0.7rem;color:var(--sage)">Click Scrub to sanitize &amp; test XML DOM</span>
          </div>
        </div>
      </div>`;

    const pre = document.getElementById('tps-out-pre');
    if (pre) pre.textContent = cleanXml;

    stage.querySelectorAll('.tps-p-btn').forEach((b) => b.addEventListener('click', () => { activeKey = b.dataset.p; draw(); }));
    document.getElementById('cvd-select')?.addEventListener('change', (e) => { cvdMode = e.target.value; draw(); });
    stage.querySelectorAll('.tps-swatch').forEach((sw) => {
      sw.addEventListener('click', () => {
        navigator.clipboard?.writeText(sw.dataset.hex);
        window.showAtelierToast?.(`Copied Hex ${sw.dataset.hex} ✓`);
      });
    });

    document.getElementById('dl-tps-btn')?.addEventListener('click', () => {
      const check = validateXmlStrict(cleanXml);
      if (!check.ok) return;
      const a = document.createElement('a');
      a.href = `data:application/xml;charset=utf-8,${encodeURIComponent(cleanXml)}`;
      a.download = 'Preferences.tps';
      a.click();
      window.showAtelierToast?.('Downloaded Clean UTF-8 Preferences.tps (My Tableau Repository safe) ✓');
    });

    document.getElementById('dl-pbi-theme-btn')?.addEventListener('click', () => {
      const theme = JSON.stringify({
        name: pal.name,
        dataColors: pal.colors,
        background: '#07080b',
        foreground: '#f3f1ec',
        tableAccent: '#86efac',
      }, null, 2);
      const a = document.createElement('a');
      a.href = `data:application/json;charset=utf-8,${encodeURIComponent(theme)}`;
      a.download = 'Atelier_Sovereign_PowerBI_Theme.json';
      a.click();
      window.showAtelierToast?.('Exported Power BI Theme .json ✓');
    });

    document.getElementById('tps-scrub-btn')?.addEventListener('click', () => {
      const ta = document.getElementById('tps-repair-in');
      const scrubbed = sanitizeTpsXml(ta.value);
      ta.value = scrubbed;
      const res = validateXmlStrict(scrubbed);
      const badge = document.getElementById('tps-val-badge');
      const msg = document.getElementById('tps-repair-msg');
      if (badge) { badge.textContent = res.ok ? 'VALID XML ✓' : 'ERROR'; badge.style.color = res.ok ? 'var(--sage)' : 'var(--crimson)'; }
      if (msg) { msg.textContent = res.msg; msg.style.color = res.ok ? 'var(--sage)' : 'var(--crimson)'; }
      window.playAtelierChime?.(res.ok ? 680 : 280);
    });
  };
  draw();
}
