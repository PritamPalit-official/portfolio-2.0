// Portfolio 2.0 v17.0 — Power BI VertiPaq Profiler, Benford's Law Chi-Square + MAD Auditor & Shortlist Diff Compare

import { escapeHtml } from './security_utils.js?v=17';

export function renderMisProLab(stage) {
  const BENFORD_1 = [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6];
  const BENFORD_2 = [12.0, 11.4, 10.9, 10.4, 10.0, 9.7, 9.3, 9.0, 8.8, 8.5];
  const SAMPLES = {
    clean: { d1: [29.4, 18.1, 12.2, 9.9, 8.2, 6.5, 5.9, 5.1, 4.7], d2: [12.3, 11.0, 11.2, 10.1, 9.8, 9.9, 9.2, 9.0, 8.9, 8.6], roundPct: '1.2%', structHits: 0 },
    fraud: { d1: [18.0, 14.2, 11.1, 10.4, 9.8, 12.5, 8.0, 8.2, 7.8], d2: [24.2, 8.1, 7.4, 7.2, 8.9, 18.4, 6.3, 6.5, 6.4, 6.6], roundPct: '24.6%', structHits: 19 },
  };

  let splitDate = true;
  let dropIdText = true;
  let benMode = 'clean';
  let digitOrder = 1;

  const draw = () => {
    const baseMb = 420;
    const savedMb = (splitDate ? 185 : 0) + (dropIdText ? 92 : 0);
    const finalMb = baseMb - savedMb;
    const pctSaved = ((savedMb / baseMb) * 100).toFixed(0);
    const sample = SAMPLES[benMode];
    const exp = digitOrder === 1 ? BENFORD_1 : BENFORD_2;
    const obs = digitOrder === 1 ? sample.d1 : sample.d2;

    // Mean Absolute Deviation (MAD) & Chi-Square over 500 nominal ledger lines
    const N = 500;
    const mad = obs.reduce((a, v, i) => a + Math.abs(v - exp[i]) / 100, 0) / obs.length;
    const chi2 = obs.reduce((a, v, i) => {
      const o = (v / 100) * N;
      const e = (exp[i] / 100) * N;
      return a + ((o - e) ** 2) / e;
    }, 0);
    const verdict = mad <= 0.008 ? 'CLOSE CONFORMITY ✓' : mad <= 0.015 ? 'ACCEPTABLE' : 'NONCONFORMITY ALERT';
    const stepX = digitOrder === 1 ? 35 : 31;

    const barsSvg = obs
      .map((v, i) => {
        const x = 14 + i * stepX;
        const hObs = Math.round((v / 35) * 86);
        const hExp = Math.round((exp[i] / 35) * 86);
        const dev = Math.abs(v - exp[i]);
        const col = dev > 4.2 ? '#fca5a5' : '#86efac';
        const lbl = digitOrder === 1 ? i + 1 : i;
        return `
          <rect x="${x}" y="${96 - hObs}" width="15" height="${hObs}" rx="3" fill="${col}" fill-opacity="0.82"/>
          <line x1="${x - 2}" y1="${96 - hExp}" x2="${x + 17}" y2="${96 - hExp}" stroke="#d6c29f" stroke-width="1.8"/>
          <text x="${x + 7.5}" y="110" text-anchor="middle" fill="currentColor" font-size="8.5" font-family="IBM Plex Mono, monospace">${lbl}</text>`;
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
          <div class="lab-chart-title"><span>BENFORD'S LAW FORENSIC AUDITOR</span><span style="color:${mad > 0.015 ? 'var(--crimson)' : 'var(--sage)'}">${verdict}</span></div>
          <div class="code-vault-tabs" style="margin-bottom:8px">
            <button class="${benMode === 'clean' ? 'btn-primary' : 'btn-outline'} btn-sm ben-btn" data-bm="clean" type="button">Clean ERP Batch</button>
            <button class="${benMode === 'fraud' ? 'btn-primary' : 'btn-outline'} btn-sm ben-btn" data-bm="fraud" type="button">Manipulated Claims</button>
            <button id="ben-order-btn" class="btn-subtle" type="button">Digit: ${digitOrder === 1 ? '1st (1–9)' : '2nd (0–9)'}</button>
          </div>
          <svg class="lab-svg" style="height:118px" viewBox="0 0 340 118">
            <line x1="10" y1="96" x2="330" y2="96" stroke="currentColor" stroke-opacity="0.22"/>
            ${barsSvg}
          </svg>
          <div class="lab-metrics" style="margin-top:6px">
            <div class="lab-stat"><span>MAD · CHI-SQUARE</span><strong>${mad.toFixed(4)} · χ²=${chi2.toFixed(1)}</strong></div>
            <div class="lab-stat"><span>ROUND / &lt;₹50k STRUCTURING</span><strong style="color:${sample.structHits ? 'var(--crimson)' : 'var(--sage)'}">${sample.roundPct} · ${sample.structHits} Hits</strong></div>
          </div>
        </div>
      </div>`;

    document.getElementById('vp-split-dt')?.addEventListener('change', (e) => { splitDate = e.target.checked; draw(); });
    document.getElementById('vp-drop-txt')?.addEventListener('change', (e) => { dropIdText = e.target.checked; draw(); });
    document.getElementById('ben-order-btn')?.addEventListener('click', () => { digitOrder = digitOrder === 1 ? 2 : 1; draw(); });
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
          <thead><tr><th>Dimension</th><th>${escapeHtml(a.pin)}</th><th>${escapeHtml(b.pin)}</th></tr></thead>
          <tbody>
            <tr><td>System</td><td><strong>${escapeHtml(a.title)}</strong></td><td><strong>${escapeHtml(b.title)}</strong></td></tr>
            <tr><td>Headline Metric</td><td style="color:var(--sage)">${escapeHtml(a.metric)}</td><td style="color:var(--sage)">${escapeHtml(b.metric)}</td></tr>
            <tr><td>Stack</td><td>${escapeHtml(a.stack.join(' · '))}</td><td>${escapeHtml(b.stack.join(' · '))}</td></tr>
            <tr><td>Key ADR</td><td>${escapeHtml(a.decision)}</td><td>${escapeHtml(b.decision)}</td></tr>
          </tbody>
        </table>
      </div>`
    );
  });
}
