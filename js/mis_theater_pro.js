// Portfolio 2.0 v7.0 — Power BI VertiPaq RAM Optimizer, Benford's Law Anomaly Auditor & Shortlist Diff Compare

export function renderMisProLab(stage) {
  const BENFORD = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
  const SAMPLES = {
    clean: [29.4, 18.1, 12.2, 9.9, 8.2, 6.5, 5.9, 5.1, 4.7],
    fraud: [18.0, 14.2, 11.1, 10.4, 9.8, 12.5, 8.0, 8.2, 7.8],
  };

  let splitDate = true;
  let dropIdText = true;
  let benMode = 'clean';

  const draw = () => {
    const baseMb = 420;
    const savedMb = (splitDate ? 185 : 0) + (dropIdText ? 92 : 0);
    const finalMb = baseMb - savedMb;
    const pctSaved = ((savedMb / baseMb) * 100).toFixed(0);
    const obs = SAMPLES[benMode];

    const barsSvg = obs
      .map((v, i) => {
        const x = 14 + i * 35;
        const hObs = Math.round((v / 35) * 86);
        const hExp = Math.round((BENFORD[i] / 35) * 86);
        const dev = Math.abs(v - BENFORD[i]);
        const col = dev > 4.5 ? '#fb7185' : '#86efac';
        return `
          <rect x="${x}" y="${96 - hObs}" width="16" height="${hObs}" rx="3" fill="${col}" fill-opacity="0.82"/>
          <line x1="${x - 2}" y1="${96 - hExp}" x2="${x + 18}" y2="${96 - hExp}" stroke="#e7dfd1" stroke-width="1.8"/>
          <text x="${x + 8}" y="110" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="JetBrains Mono, monospace">${i + 1}</text>`;
      })
      .join('');

    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>POWER BI VERTIPAQ MEMORY OPTIMIZER</span><span>-${pctSaved}% RAM</span></div>
          <div class="cv-builder-checks" style="margin-bottom:12px">
            <label><input id="vp-split-dt" type="checkbox" ${splitDate ? 'checked' : ''} /> Split DateTime into Date + Time Keys (-185 MB)</label>
            <label><input id="vp-drop-txt" type="checkbox" ${dropIdText ? 'checked' : ''} /> Remove High-Cardinality Audit Strings (-92 MB)</label>
          </div>
          <div class="lab-metrics" style="margin-bottom:10px">
            <div class="lab-stat"><span>RAW PBIX MEMORY</span><strong>${baseMb} MB</strong></div>
            <div class="lab-stat"><span>OPTIMIZED VERTIPAQ</span><strong style="color:var(--sage)">${finalMb} MB</strong></div>
          </div>
          <div class="bar-row">
            <div class="bar-meta"><span>Columnar Dictionary Footprint</span><strong>${finalMb} / ${baseMb} MB</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((finalMb / baseMb) * 100)}%"></div></div>
          </div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>BENFORD'S LAW EXPENSE LEDGER AUDITOR</span><span>${benMode === 'fraud' ? 'ANOMALY FLAGGED' : 'NATURAL DIST ✓'}</span></div>
          <div class="code-vault-tabs" style="margin-bottom:8px">
            <button class="${benMode === 'clean' ? 'btn-primary' : 'btn-outline'} btn-sm ben-btn" data-bm="clean" type="button">Clean ERP Batch</button>
            <button class="${benMode === 'fraud' ? 'btn-primary' : 'btn-outline'} btn-sm ben-btn" data-bm="fraud" type="button">Injected Round-Dollar Skew</button>
          </div>
          <svg class="lab-svg" style="height:118px" viewBox="0 0 340 118">
            <line x1="10" y1="96" x2="330" y2="96" stroke="currentColor" stroke-opacity="0.22"/>
            ${barsSvg}
          </svg>
          <p class="section-note" style="font-size:0.75rem;margin-top:6px">Gold ticks show theoretical Benford expected frequencies (d=1: 30.1%); coral bars expose synthetic ledger manipulation.</p>
        </div>
      </div>`;

    document.getElementById('vp-split-dt')?.addEventListener('change', (e) => {
      splitDate = e.target.checked;
      draw();
    });
    document.getElementById('vp-drop-txt')?.addEventListener('change', (e) => {
      dropIdText = e.target.checked;
      draw();
    });
    stage.querySelectorAll('.ben-btn').forEach((b) => {
      b.addEventListener('click', () => {
        benMode = b.dataset.bm;
        window.playAtelierChime?.(benMode === 'fraud' ? 280 : 620);
        draw();
      });
    });
  };
  draw();
}

export function initShortlistCompare({ FLAGSHIPS, shortlist, openInfoModal }) {
  document.getElementById('compare-shortlist-btn')?.addEventListener('click', () => {
    const picked = FLAGSHIPS.filter((f) => shortlist.has(f.id));
    const list = picked.length >= 2 ? picked.slice(0, 2) : [FLAGSHIPS[0], FLAGSHIPS[2]];
    const [a, b] = list;
    openInfoModal(
      'SIDE-BY-SIDE ARCHITECTURE COMPARISON',
      `${a.title} vs ${b.title}`,
      `
      <div class="matrix-table-wrap">
        <table class="gate-table">
          <thead><tr><th>Dimension</th><th>${a.pin}</th><th>${b.pin}</th></tr></thead>
          <tbody>
            <tr><td>System</td><td><strong>${a.title}</strong></td><td><strong>${b.title}</strong></td></tr>
            <tr><td>Headline Metric</td><td style="color:var(--sage)">${a.metric}</td><td style="color:var(--sage)">${b.metric}</td></tr>
            <tr><td>Stack</td><td>${a.stack.join(' · ')}</td><td>${b.stack.join(' · ')}</td></tr>
            <tr><td>Key ADR</td><td>${a.adrs[0]?.[1] || ''}</td><td>${b.adrs[0]?.[1] || ''}</td></tr>
          </tbody>
        </table>
      </div>`
    );
  });
}
