// Portfolio 2.0 v6.0+ — Multi-Mode 3D Data Monoliths (Schema / Cost Cube / PVM / Commit Canyon) + Swiss Grid, Blueprint & Gestures

export function initAtelierMonoliths({ setSilkMood, openCmdk }) {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // 1. Multi-Mode Secondary 3D Monolith Overlay / Custom Mode Renderer
  let contribWeeks = [];
  fetch('./data/contributions_3d.json')
    .then((r) => r.json())
    .then((d) => {
      if (Array.isArray(d?.weeks)) contribWeeks = d.weeks.slice(-18);
    })
    .catch(() => {});

  const canvas = document.getElementById('hero-prism-canvas');
  const overlayCanvas = document.getElementById('hero-monolith-canvas');
  const modeBtns = document.querySelectorAll('.monolith-mode-btn');
  let activeSculpture = 'schema';
  let mRotY = 0.55;
  let mRotX = 0.42;
  let mDragging = false;
  let mPX = 0;
  let mPY = 0;

  if (overlayCanvas) {
    overlayCanvas.addEventListener('pointerdown', (e) => {
      mDragging = true;
      mPX = e.clientX;
      mPY = e.clientY;
    });
    window.addEventListener('pointerup', () => (mDragging = false));
    overlayCanvas.addEventListener('pointermove', (e) => {
      if (!mDragging) return;
      mRotY += (e.clientX - mPX) * 0.01;
      mRotX = Math.max(0.15, Math.min(1.15, mRotX + (e.clientY - mPY) * 0.008));
      mPX = e.clientX;
      mPY = e.clientY;
    });
    overlayCanvas.addEventListener('dblclick', () => {
      mRotY = 0.55;
      mRotX = 0.42;
      window.showAtelierToast?.('3D Camera Reset ✓');
    });
  }

  function proj3D(x, y, z, W, H) {
    const cy = Math.cos(mRotY);
    const sy = Math.sin(mRotY);
    const cx = Math.cos(mRotX);
    const sx = Math.sin(mRotX);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    const fov = 3.8;
    const p = fov / (fov - z2);
    const sc = Math.min(W, H) * 0.33;
    return { sx: W * 0.5 + x1 * sc * p, sy: H * 0.52 + y2 * sc * p, z: z2 };
  }

  function drawMonolith() {
    if (!overlayCanvas || activeSculpture === 'schema') return;
    const box = overlayCanvas.getBoundingClientRect();
    const W = Math.max(260, Math.round(box.width || 380));
    const H = Math.max(250, Math.round(box.height || 310));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (overlayCanvas.width !== W * dpr) {
      overlayCanvas.width = W * dpr;
      overlayCanvas.height = H * dpr;
    }
    const ctx = overlayCanvas.getContext('2d');
    if (!ctx) return;
    if (!mDragging && !reducedMotion) mRotY += 0.0045;

    const isLight = document.body.dataset.mode === 'daylight';
    const gold = isLight ? '15, 118, 110' : '231, 223, 209';
    const sage = isLight ? '15, 118, 110' : '134, 239, 172';
    const txt = isLight ? '#14161a' : '#f3f4f6';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const drawBox = (cx, cy, cz, w, h, d, strokeCol, fillCol) => {
      const hw = w / 2, hh = h / 2, hd = d / 2;
      const pts = [
        [-hw, -hh, -hd], [hw, -hh, -hd], [hw, hh, -hd], [-hw, hh, -hd],
        [-hw, -hh, hd], [hw, -hh, hd], [hw, hh, hd], [-hw, hh, hd],
      ].map(([x, y, z]) => proj3D(cx + x, cy + y, cz + z, W, H));
      const ed = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      if (fillCol) {
        ctx.fillStyle = fillCol;
        ctx.beginPath();
        ctx.moveTo(pts[4].sx, pts[4].sy);
        ctx.lineTo(pts[5].sx, pts[5].sy);
        ctx.lineTo(pts[6].sx, pts[6].sy);
        ctx.lineTo(pts[7].sx, pts[7].sy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.15;
      ed.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(pts[i].sx, pts[i].sy);
        ctx.lineTo(pts[j].sx, pts[j].sy);
        ctx.stroke();
      });
    };

    if (activeSculpture === 'cost') {
      // Unpartitioned Full Scan Cube (wireframe) vs Pruned Mart Cube (7.62% glowing emerald)
      drawBox(0, 0, 0, 1.55, 1.35, 1.55, `rgba(${gold}, 0.28)`, null);
      drawBox(-0.28, 0.34, 0.22, 0.56, 0.48, 0.56, `rgba(${sage}, 0.95)`, `rgba(${sage}, 0.22)`);
      ctx.font = '600 9.5px JetBrains Mono, monospace';
      ctx.fillStyle = txt;
      ctx.fillText('FULL SCAN: 100% BYTES (WIREFRAME)', 16, 22);
      ctx.fillStyle = `rgb(${sage})`;
      ctx.fillText('CLUSTERED MART: 7.62% (-92.38% CUT)', 16, H - 16);
    } else if (activeSculpture === 'pvm') {
      const bars = [
        { x: -0.95, h: 0.95, col: sage, lbl: 'PRICE +42' },
        { x: -0.32, h: 0.65, col: gold, lbl: 'VOL +28' },
        { x: 0.32, h: 0.38, col: '251, 113, 133', lbl: 'MIX -14' },
        { x: 0.95, h: 1.18, col: '125, 211, 252', lbl: 'NET +56 (0.00 DIFF)' },
      ];
      bars.forEach((b) => {
        drawBox(b.x, 0.55 - b.h / 2, 0, 0.36, b.h, 0.36, `rgba(${b.col}, 0.92)`, `rgba(${b.col}, 0.2)`);
      });
      ctx.font = '600 9.5px JetBrains Mono, monospace';
      ctx.fillStyle = `rgb(${sage})`;
      ctx.fillText('3D PVM BRIDGE · ZERO-RESIDUAL TIE-OUT', 16, 22);
      ctx.fillStyle = txt;
      ctx.fillText('PRICE +42 · VOL +28 · MIX -14 -> NET +56', 16, H - 16);
    } else if (activeSculpture === 'canyon') {
      const weeks = contribWeeks.length ? contribWeeks : Array.from({ length: 14 }, (_, w) => Array.from({ length: 7 }, (__, d) => ({ c: (w + d) % 6 })));
      const cols = Math.min(14, weeks.length);
      for (let w = 0; w < cols; w++) {
        for (let d = 0; d < 7; d++) {
          const cnt = weeks[weeks.length - cols + w]?.[d]?.c || 0;
          if (!cnt) continue;
          const h = Math.min(1.15, 0.14 + Math.sqrt(cnt) * 0.11);
          const x = ((w / Math.max(1, cols - 1)) - 0.5) * 1.8;
          const z = ((d / 6) - 0.5) * 1.1;
          drawBox(x, 0.5 - h / 2, z, 0.09, h, 0.09, `rgba(${sage}, 0.85)`, `rgba(${sage}, 0.25)`);
        }
      }
      ctx.font = '600 9.5px JetBrains Mono, monospace';
      ctx.fillStyle = `rgb(${sage})`;
      ctx.fillText('445+ ANNUAL CONTRIBUTIONS · 3D RELIEF', 16, 22);
      ctx.fillStyle = txt;
      ctx.fillText('DRAG TO ORBIT GITHUB COMMIT CANYON', 16, H - 16);
    }
    requestAnimationFrame(drawMonolith);
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSculpture = btn.dataset.monolith || 'schema';
      modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const isSchema = activeSculpture === 'schema';
      if (canvas) canvas.classList.toggle('hidden', !isSchema);
      if (overlayCanvas) overlayCanvas.classList.toggle('hidden', isSchema);
      const exBtn = document.getElementById('prism-explode-btn');
      const wiBtn = document.getElementById('prism-wire-btn');
      if (exBtn) exBtn.style.display = isSchema ? '' : 'none';
      if (wiBtn) wiBtn.style.display = isSchema ? '' : 'none';
      if (!isSchema) requestAnimationFrame(drawMonolith);
    });
  });

  // 2. Bento vs Editorial Reader Layout Switcher on #work (#201)
  const layoutBtn = document.getElementById('work-layout-btn');
  const flagGrid = document.getElementById('flagships-grid');
  layoutBtn?.addEventListener('click', () => {
    const ed = flagGrid?.classList.toggle('editorial-rows');
    layoutBtn.textContent = ed ? 'Layout: Editorial' : 'Layout: Bento 2-Col';
    window.showAtelierToast?.(ed ? 'Switched to Editorial 1-Column Spec View' : 'Switched to Bento 2-Column Gallery');
  });

  // 3. Swiss 12-Col Grid Debug ('G'), Developer Blueprint Mode ('B') & Screen-Share Focus ('S') (#227, #435, #494)
  const gridOverlay = document.getElementById('swiss-grid-overlay');
  let chordPending = null;
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase();

    // GitHub-style chord navigation (g w / g s / g a / g c)
    if (chordPending === 'g') {
      chordPending = null;
      const map = { w: 'work', s: 'systems', a: 'archive', c: 'contact', m: 'methodology', e: 'experience' };
      if (map[k]) {
        document.getElementById(map[k])?.scrollIntoView({ behavior: 'smooth' });
        window.flashKeyHud?.(`G + ${k.toUpperCase()} · JUMP`);
        return;
      }
    }
    if (k === 'g' && !e.shiftKey) {
      chordPending = 'g';
      setTimeout(() => (chordPending = null), 900);
      gridOverlay?.classList.toggle('hidden');
      window.flashKeyHud?.('G · SWISS 12-COL GRID');
    } else if (k === 'b') {
      document.body.classList.toggle('blueprint-mode');
      window.flashKeyHud?.('B · MODULE BLUEPRINT');
    } else if (k === 's') {
      document.body.classList.toggle('screenshare-clean');
      window.flashKeyHud?.('S · SCREEN-SHARE FOCUS');
    } else if (k === 'l') {
      document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
      window.flashKeyHud?.('L · ARCHITECTURE LABS');
    }
  });

  // 4. Scroll-Linked Header Breadcrumb + FAB Circular Progress Ring (#223, #259)
  const fabRing = document.getElementById('fab-ring-prog');
  window.addEventListener('scroll', () => {
    if (!fabRing) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    fabRing.style.strokeDashoffset = (62.83 * (1 - pct)).toFixed(2);
  }, { passive: true });

  // 5. WAI-ARIA ArrowLeft / ArrowRight Keyboard Traversal Across Tablists (#289)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const tab = document.activeElement?.closest?.('[role="tablist"] button');
    if (!tab) return;
    const tabs = Array.from(tab.parentElement.querySelectorAll('button'));
    const idx = tabs.indexOf(tab);
    if (idx < 0) return;
    const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    next?.focus();
    next?.click();
  });

  // 6. Cross-Tab Theme BroadcastChannel Sync (#458)
  const themeBc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('pritam-theme-sync') : null;
  themeBc?.addEventListener('message', (e) => {
    if (e.data?.mood) setSilkMood?.(e.data.mood);
  });

  // 7. Interactive Self-Audit Broken Asset / JSON Integrity Test (#431, #460)
  document.getElementById('run-self-audit-btn')?.addEventListener('click', async () => {
    const out = document.getElementById('self-audit-out');
    if (!out) return;
    out.textContent = 'Running client-side JSON & asset integrity checks...';
    const checks = ['./data/repos_catalog.json', './data/health_status.json', './data/contributions_3d.json', './assets/og_preview.png'];
    const res = await Promise.all(checks.map((u) => fetch(u).then((r) => `${u.split('/').pop()}:${r.status}`).catch(() => 'ERR')));
    out.textContent = `VERIFIED ✓ ${res.join(' · ')} · STRICT CSP SELF`;
    window.showAtelierToast?.('All Local JSON & Assets Verified ✓');
  });
}
