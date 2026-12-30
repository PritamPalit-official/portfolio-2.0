/**
 * Tier-30 Sovereign Infinite Studio S (Pavilions CCXCIX-CCCXLVIII · Realms 3001-3500):
 * ZSTD Dictionary Bit-Pack Compression, Iceberg Z-Order Pruning & Hash Spill Estimator.
 */

export function renderLakehouseZstdStudio(stage) {
  stage.innerHTML = `
    <div class="sub-box tabular">
      <div class="lab-chart-title">
        <span>STUDIO S // ZSTD DICTIONARY, AQE &amp; RAY SPILL ENGINE (R3001–R3500)</span>
        <span style="color:var(--sage)">LAKEHOUSE I/O</span>
      </div>
      <div class="lab-grid">
        <div class="sub-box">
          <div class="slider-head"><span>Raw Event Payload Volume (TB)</span><strong id="zst-tb-lbl">40 TB</strong></div>
          <input id="zst-tb-in" class="lab-slider" type="range" min="1" max="250" value="40" />
          <div class="slider-head" style="margin-top:8px"><span>Z-Order Clustering Columns (1–4)</span><strong id="zst-z-lbl">3 Keys (Hilbert)</strong></div>
          <input id="zst-z-in" class="lab-slider" type="range" min="1" max="4" value="3" />
          <div id="zst-out" style="font-size:0.78rem;color:var(--champagne);margin-top:8px">ZSTD+Dict Footprint: 6.45 TB (6.2x) · Bytes Skipped via Min-Max: 84.2%</div>
        </div>
        <div class="sub-box">
          <div class="lab-chart-title"><span>AQE BROADCAST &amp; SPILL GUARD</span><span>ZERO-OOM</span></div>
          <div class="merkle-row"><span>Radix Hash Memory / Executor</span><strong id="zst-ram">3.2 GB · 0 B Disk Spill</strong></div>
          <div class="merkle-row"><span>Estimated Annual S3 + Egress Cost</span><strong id="zst-cost" style="color:var(--sage)">$1,780/yr (-83% vs CSV) ✓</strong></div>
        </div>
      </div>
    </div>`;

  const calc = () => {
    const tb = Number(stage.querySelector('#zst-tb-in').value);
    const zKeys = Number(stage.querySelector('#zst-z-in').value);
    const ratio = (5.1 + zKeys * 0.42).toFixed(2);
    const compTb = (tb / Number(ratio)).toFixed(2);
    const skipPct = Math.min(94.5, 58 + zKeys * 9.2).toFixed(1);
    const annualUsd = Math.round(Number(compTb) * 23 * 12);
    stage.querySelector('#zst-tb-lbl').textContent = `${tb} TB`;
    stage.querySelector('#zst-z-lbl').textContent = `${zKeys} Key${zKeys > 1 ? 's' : ''} (${zKeys >= 3 ? 'Hilbert Curve' : 'Lexical'})`;
    stage.querySelector('#zst-out').textContent = `ZSTD+Dict Footprint: ${compTb} TB (${ratio}x) · Row-Group Pruned: ${skipPct}%`;
    stage.querySelector('#zst-ram').textContent = `${(0.8 + tb * 0.045).toFixed(1)} GB · Spill: ${tb > 190 ? 'Adaptive Partition' : '0 B (In-Memory)'}`;
    stage.querySelector('#zst-cost').textContent = `$${annualUsd.toLocaleString('en-US')}/yr Storage (-${Math.round((1 - 1 / Number(ratio)) * 100)}%) ✓`;
  };
  ['#zst-tb-in', '#zst-z-in'].forEach((s) => stage.querySelector(s)?.addEventListener('input', calc));
  calc();
}
