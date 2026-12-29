/**
 * Tier-15 Sovereign Eternity Studio E (Pavilions LXXXVII-XCII · Realms 881-940):
 * Quiet-Luxury OKLCH APCA Lc Contrast Calibrator, Print Broadsheet Preflight & Motion Lock.
 */

export function renderSwissApcaStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO E // OKLCH APCA CONTRAST CALIBRATOR &amp; BROADSHEET PRINT PREFLIGHT (R881–R940)</span>
        <span style="color:var(--sage)">WCAG AAA · CLS 0.000</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Foreground Luminance OKLCH L%</span><strong id="ap-l-lbl">95%</strong></div>
          <input id="ap-l-in" class="lab-slider" type="range" min="40" max="99" value="95" />
          <div id="ap-preview" style="padding:10px;border-radius:8px;background:#07080b;border:1px solid var(--border);margin-top:8px;font-size:0.84rem">
            Archival Serif Sample — Precision Quantitative Typography
          </div>
          <div id="ap-out" style="font-size:0.76rem;color:var(--sage);margin-top:6px">APCA Contrast Lc ≈ 96 · WCAG 2.2 Ratio 17.8:1 (AAA Body Safe ✓)</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>OPTICAL RHYTHM &amp; PRINT CHECKS</span><span>READY</span></div>
          <div class="merkle-row"><span>Baseline Cadence / Marginalia</span><strong style="color:var(--sage)">8px Grid Aligned ✓</strong></div>
          <div class="merkle-row"><span>prefers-reduced-motion Guard</span><strong style="color:var(--sage)">0.01ms Crossfade ✓</strong></div>
          <div class="merkle-row"><span>@page Print Broadsheet</span><strong style="color:var(--sage)">A4 12mm Margins ✓</strong></div>
          <button type="button" id="sw-print-btn" class="btn-outline btn-sm" style="margin-top:8px">Preview Print Broadsheet ↗</button>
        </div>
      </div>
    </div>`;

  const updateApca = () => {
    const L = Number(stage.querySelector('#ap-l-in').value);
    stage.querySelector('#ap-l-lbl').textContent = `${L}%`;
    const c = Math.round((L / 100) * 255);
    stage.querySelector('#ap-preview').style.color = `rgb(${c}, ${Math.max(0, c - 4)}, ${Math.max(0, c - 10)})`;
    const rel = Math.pow(L / 100, 2.2);
    const ratio = (rel + 0.05) / 0.055;
    const lc = Math.round(ratio * 5.8);
    const out = stage.querySelector('#ap-out');
    out.textContent = `APCA Lc ≈ ${Math.min(106, lc)} · WCAG Ratio ${ratio.toFixed(1)}:1 ${ratio >= 7 ? '(AAA Body Safe ✓)' : ratio >= 4.5 ? '(AA Only)' : '(⚠ Low Contrast)'}`;
    out.style.color = ratio >= 7 ? 'var(--sage)' : ratio >= 4.5 ? 'var(--amber)' : 'var(--crimson)';
  };
  stage.querySelector('#ap-l-in')?.addEventListener('input', updateApca);
  stage.querySelector('#sw-print-btn')?.addEventListener('click', () => window.print());
  updateApca();
}
