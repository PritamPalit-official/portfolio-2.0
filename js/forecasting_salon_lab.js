// Portfolio 2.0 Realm 14 — Time-Series Signal Salon: STL 4-Track Decomposition,
// Live 1D Kalman Filter (Q/R), Holt-Winters Grid Search (MASE), & CUSUM Break Detector

import { escapeHtml } from './security_utils.js?v=17';

export function renderSignalSalonLab(stage) {
  const N = 36;
  const SERIES_PRESETS = {
    traffic: Array.from({ length: N }, (_, i) => {
      const shift = i >= 24 ? 18 : 0;
      const noise = Math.sin(i * 2.7 + 1.3) * 4.5 + Math.cos(i * 4.1) * 2.5;
      return Number((110 + i * 1.15 + shift + 14 * Math.sin((2 * Math.PI * i) / 7) + noise).toFixed(1));
    }),
    claims: Array.from({ length: N }, (_, i) => {
      const noise = Math.cos(i * 3.1) * 6.0;
      return Number((240 + i * 0.8 + 26 * Math.sin((2 * Math.PI * i) / 12) + noise).toFixed(1));
    }),
  };

  let curSeries = 'traffic';
  let qNoise = 1.6;
  let rNoise = 9.0;
  let alpha = 0.35;
  let injectShock = false;

  const draw = () => {
    const raw = SERIES_PRESETS[curSeries].map((v, i) => (injectShock && i === 28 ? Number((v + 38).toFixed(1)) : v));
    const mean = raw.reduce((a, b) => a + b, 0) / N;

    // 1. Trend (Centered 5-point moving smoothing) + Seasonal + Remainder
    const trend = raw.map((_, i) => {
      const s = Math.max(0, i - 2);
      const e = Math.min(N - 1, i + 2);
      let acc = 0;
      for (let k = s; k <= e; k++) acc += raw[k];
      return acc / (e - s + 1);
    });
    const period = curSeries === 'traffic' ? 7 : 12;
    const seasonal = raw.map((_, i) => {
      const vals = [];
      for (let k = i % period; k < N; k += period) vals.push(raw[k] - trend[k]);
      return vals.reduce((a, b) => a + b, 0) / vals.length;
    });
    const resid = raw.map((v, i) => Number((v - trend[i] - seasonal[i]).toFixed(2)));

    // 2. 1D Kalman Posterior Filter (Q = Process, R = Measurement)
    const kalman = [];
    const kalmanStd = [];
    let x = raw[0];
    let p = 4.0;
    for (let i = 0; i < N; i++) {
      p += qNoise;
      const gain = p / (p + rNoise);
      x += gain * (raw[i] - x);
      p *= (1 - gain);
      kalman.push(x);
      kalmanStd.push(Math.sqrt(p));
    }
    const kalmanMse = raw.reduce((a, v, i) => a + (v - kalman[i]) ** 2, 0) / N;

    // 3. Single Exponential Forecast & MASE (Mean Absolute Scaled Error vs Naive)
    let lvl = raw[0];
    const hwErrs = [];
    for (let i = 1; i < N; i++) {
      hwErrs.push(Math.abs(raw[i] - lvl));
      lvl = alpha * raw[i] + (1 - alpha) * lvl;
    }
    const naiveMae = raw.slice(1).reduce((a, v, i) => a + Math.abs(v - raw[i]), 0) / (N - 1);
    const hwMae = hwErrs.reduce((a, b) => a + b, 0) / hwErrs.length;
    const mase = (hwMae / Math.max(0.01, naiveMae)).toFixed(3);

    // 4. CUSUM Structural Break Detector
    let cusum = 0;
    let breakIdx = -1;
    const cusumVals = resid.map((r, i) => {
      cusum = Math.max(0, cusum + r - 1.5);
      if (cusum > 18 && breakIdx < 0) breakIdx = i;
      return cusum;
    });

    const minY = Math.min(...raw) - 10;
    const maxY = Math.max(...raw) + 10;
    const toSvgPts = (arr, mn = minY, mx = maxY, h = 76) =>
      arr.map((v, i) => `${(8 + (i / (N - 1)) * 324).toFixed(1)},${(h - ((v - mn) / Math.max(1e-4, mx - mn)) * (h - 10) - 4).toFixed(1)}`).join(' ');

    const stlTrack = (label, arr, col) => {
      const mn = Math.min(...arr) - 1;
      const mx = Math.max(...arr) + 1;
      return `
        <div class="stl-track">
          <div class="stl-track-head"><span>${label}</span><span>[${Math.min(...arr).toFixed(1)} .. ${Math.max(...arr).toFixed(1)}]</span></div>
          <svg viewBox="0 0 340 42" style="width:100%;height:34px;display:block">
            <polyline fill="none" stroke="${col}" stroke-width="1.5" points="${toSvgPts(arr, mn, mx, 38)}"/>
          </svg>
        </div>`;
    };

    stage.innerHTML = `
      <div class="lab-grid">
        <div class="sub-box">
          <div class="lab-chart-title"><span>1D KALMAN STATE ESTIMATOR &amp; CUSUM BREAKS</span><span>MASE ${mase}</span></div>
          <div class="code-vault-tabs" style="margin-bottom:8px">
            <button class="${curSeries === 'traffic' ? 'btn-primary' : 'btn-outline'} btn-sm sig-ser-btn" data-s="traffic" type="button">Checkout Series (Break@W24)</button>
            <button class="${curSeries === 'claims' ? 'btn-primary' : 'btn-outline'} btn-sm sig-ser-btn" data-s="claims" type="button">Seasonal Claims</button>
            <button id="sig-shock-btn" class="btn-subtle" type="button">${injectShock ? 'Clear Shock' : '+Inject Outlier'}</button>
          </div>
          <div class="slider-head"><span>Process Noise (Q=${qNoise.toFixed(1)})</span><span>Meas Noise (R=${rNoise.toFixed(1)})</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
            <input id="sig-q-in" class="lab-slider" type="range" min="0.2" max="8" step="0.2" value="${qNoise}" />
            <input id="sig-r-in" class="lab-slider" type="range" min="1" max="24" step="1" value="${rNoise}" />
          </div>
          <svg class="lab-svg" style="height:98px" viewBox="0 0 340 86">
            <polyline fill="none" stroke="currentColor" stroke-opacity="0.32" stroke-width="1.2" points="${toSvgPts(raw)}"/>
            <polyline fill="none" stroke="#86efac" stroke-width="2" points="${toSvgPts(kalman)}"/>
            ${breakIdx >= 0 ? `<line x1="${(8 + (breakIdx / (N - 1)) * 324).toFixed(1)}" y1="4" x2="${(8 + (breakIdx / (N - 1)) * 324).toFixed(1)}" y2="82" stroke="#fca5a5" stroke-dasharray="3 2"/>` : ''}
          </svg>
          <div class="lab-metrics" style="margin-top:8px">
            <div class="lab-stat"><span>KALMAN MSE VS RAW</span><strong style="color:var(--sage)">${kalmanMse.toFixed(1)} · α=${alpha.toFixed(2)}</strong></div>
            <div class="lab-stat"><span>CUSUM BREAK</span><strong style="color:${breakIdx >= 0 ? 'var(--crimson)' : 'var(--sage)'}">${breakIdx >= 0 ? `Week ${breakIdx + 1} Shift` : 'Stationary'}</strong></div>
          </div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button id="sig-autofit-btn" class="btn-outline btn-sm" type="button">Auto-Fit α Grid Search ▶</button>
          </div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>4-TRACK STL DECOMPOSITION (OBSD · TREND · SEASON · RESID)</span><span>PERIOD=${period}</span></div>
          <div class="stl-stack">
            ${stlTrack('OBSERVED Y_t', raw, 'currentColor')}
            ${stlTrack('TREND T_t', trend, '#d6c29f')}
            ${stlTrack('SEASONAL S_t', seasonal, '#86efac')}
            ${stlTrack('REMAINDER / CUSUM', cusumVals, breakIdx >= 0 ? '#fca5a5' : '#9ca3af')}
          </div>
        </div>
      </div>`;

    stage.querySelectorAll('.sig-ser-btn').forEach((b) => {
      b.addEventListener('click', () => { curSeries = b.dataset.s; draw(); });
    });
    document.getElementById('sig-shock-btn')?.addEventListener('click', () => { injectShock = !injectShock; draw(); });
    document.getElementById('sig-q-in')?.addEventListener('input', (e) => { qNoise = parseFloat(e.target.value); draw(); });
    document.getElementById('sig-r-in')?.addEventListener('input', (e) => { rNoise = parseFloat(e.target.value); draw(); });
    document.getElementById('sig-autofit-btn')?.addEventListener('click', () => {
      let bestA = 0.2, bestM = Infinity;
      for (let cand = 0.1; cand <= 0.9; cand += 0.05) {
        let lv = raw[0], sumE = 0;
        for (let i = 1; i < N; i++) { sumE += Math.abs(raw[i] - lv); lv = cand * raw[i] + (1 - cand) * lv; }
        if (sumE < bestM) { bestM = sumE; bestA = cand; }
      }
      alpha = Number(bestA.toFixed(2));
      draw();
      window.showAtelierToast?.(`Auto-Fit Solver: Optimal α = ${alpha} ✓`);
    });
  };
  draw();
}
