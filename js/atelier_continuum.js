// Portfolio 2.0 v5.0 — Atelier Continuum: Live Telemetry HUD, Dynamic Favicon, Audio Mixer, Context Menu & Keyboard HUD

export function initAtelierContinuum({ openCmdk, cycleMood, openDeck, openWhiteboard }) {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia?.('(pointer: fine)').matches;

  // 1. Dynamic SVG Favicon Mood & Status Sync (#229)
  const MOOD_COLORS = {
    obsidian: { bg: '#07080b', ring: '#e7dfd1', dot: '#86efac' },
    daylight: { bg: '#f5f2ec', ring: '#14161a', dot: '#0f766e' },
    slate: { bg: '#070b14', ring: '#7dd3fc', dot: '#86efac' },
    oled: { bg: '#000000', ring: '#f3f4f6', dot: '#86efac' },
  };
  window.syncFaviconMood = (mood) => {
    const c = MOOD_COLORS[mood] || MOOD_COLORS.obsidian;
    const link = document.querySelector('link[rel="icon"]');
    if (!link) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${c.bg}"/><circle cx="16" cy="16" r="10" fill="none" stroke="${c.ring}" stroke-width="1.6"/><circle cx="24" cy="8" r="3" fill="${c.dot}"/></svg>`;
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };

  // 2. Hero 3D Sculpture Interactive Controls (Explode Layers / Wireframe / Node Readout) (#26, #27, #38)
  const explodeBtn = document.getElementById('prism-explode-btn');
  const wireBtn = document.getElementById('prism-wire-btn');
  explodeBtn?.addEventListener('click', () => {
    const on = explodeBtn.classList.toggle('active');
    explodeBtn.textContent = on ? 'Collapse' : 'Explode 3D';
    window.setPrismOptions?.({ exploded: on });
    window.showAtelierToast?.(on ? 'Star Schema Layers Exploded' : 'Star Schema Compacted');
  });
  wireBtn?.addEventListener('click', () => {
    const on = wireBtn.classList.toggle('active');
    wireBtn.textContent = on ? 'Glass Fill' : 'CAD Wire';
    window.setPrismOptions?.({ wireframe: on });
  });

  // 3. Live Telemetry & Performance HUD ('Press V' / Fab) (#232)
  const perfHud = document.getElementById('perf-hud');
  let perfTimer = null;
  let fpsCount = 0;
  let lastFpsTs = performance.now();

  function trackFps(now) {
    fpsCount++;
    if (now - lastFpsTs >= 1000) {
      const fpsEl = document.getElementById('hud-fps');
      const domEl = document.getElementById('hud-dom');
      const latEl = document.getElementById('hud-lat');
      if (fpsEl) fpsEl.textContent = `${fpsCount} FPS`;
      if (domEl) domEl.textContent = `${document.querySelectorAll('*').length} NODES`;
      if (latEl) latEl.textContent = `${Math.max(1, Math.round(performance.now()))}ms READY`;
      fpsCount = 0;
      lastFpsTs = now;
    }
    if (perfHud && !perfHud.classList.contains('hidden')) {
      perfTimer = requestAnimationFrame(trackFps);
    }
  }

  function togglePerfHud() {
    if (!perfHud) return;
    const hide = perfHud.classList.toggle('hidden');
    if (!hide) {
      fpsCount = 0;
      lastFpsTs = performance.now();
      perfTimer = requestAnimationFrame(trackFps);
    } else {
      cancelAnimationFrame(perfTimer);
    }
  }
  document.getElementById('fab-perf')?.addEventListener('click', togglePerfHud);
  document.getElementById('close-perf-btn')?.addEventListener('click', () => {
    perfHud?.classList.add('hidden');
    cancelAnimationFrame(perfTimer);
  });

  // 4. Transient Keyboard Shortcut HUD Badge (#88)
  const keyHud = document.getElementById('key-hud');
  let keyHudTimer = null;
  window.flashKeyHud = (label) => {
    if (!keyHud || !label) return;
    keyHud.textContent = label;
    keyHud.classList.remove('hidden');
    clearTimeout(keyHudTimer);
    keyHudTimer = setTimeout(() => keyHud.classList.add('hidden'), 1100);
  };

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = e.key.toLowerCase();
    if (k === 'v' && !e.ctrlKey && !e.metaKey) {
      togglePerfHud();
      window.flashKeyHud('V · TELEMETRY HUD');
    } else if (k === 'm' && !e.ctrlKey && !e.metaKey) {
      document.getElementById('toggle-ambient-btn')?.click();
      window.flashKeyHud('M · AUDIO TOGGLE');
    } else if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
      window.flashKeyHud('SHORTCUTS: P DECK · T THEME · V HUD · M AUDIO · 1–6 PROJECTS');
    } else if (['p', 't', 'j', 'k', '1', '2', '3', '4', '5', '6'].includes(k) && !e.ctrlKey && !e.metaKey) {
      window.flashKeyHud(`KEY · ${e.key.toUpperCase()}`);
    }
  });

  // 5. Custom Right-Click Architectural Context Menu (#81)
  const ctxMenu = document.getElementById('atelier-ctx-menu');
  if (ctxMenu && finePointer) {
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest?.('input, textarea, a, canvas') || e.shiftKey) return;
      e.preventDefault();
      ctxMenu.style.left = `${Math.min(window.innerWidth - 210, e.clientX)}px`;
      ctxMenu.style.top = `${Math.min(window.innerHeight - 220, e.clientY)}px`;
      ctxMenu.classList.remove('hidden');
    });
    document.addEventListener('click', () => ctxMenu.classList.add('hidden'));
    document.getElementById('ctx-cmdk')?.addEventListener('click', () => openCmdk?.());
    document.getElementById('ctx-mood')?.addEventListener('click', () => cycleMood?.());
    document.getElementById('ctx-deck')?.addEventListener('click', () => openDeck?.(0));
    document.getElementById('ctx-wb')?.addEventListener('click', () => openWhiteboard?.());
    document.getElementById('ctx-hud')?.addEventListener('click', togglePerfHud);
    document.getElementById('ctx-copy-url')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(window.location.href);
      window.showAtelierToast?.('Copied Page URL ✓');
    });
  }

  // 6. Idle Hero CTA Micro-Pulse + Return-to-Position Floating Pill (#90, #96)
  let savedScrollY = 0;
  const backJumpPill = document.getElementById('return-scroll-pill');
  const footerTop = document.getElementById('footer-top-btn');
  const fabTop = document.getElementById('fab-top');
  const recordAndJumpTop = () => {
    savedScrollY = window.scrollY;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (savedScrollY > 800 && backJumpPill) {
      backJumpPill.classList.remove('hidden');
      setTimeout(() => backJumpPill.classList.add('hidden'), 6500);
    }
  };
  footerTop?.addEventListener('click', recordAndJumpTop);
  fabTop?.addEventListener('click', recordAndJumpTop);
  backJumpPill?.addEventListener('click', () => {
    window.scrollTo({ top: savedScrollY, behavior: 'smooth' });
    backJumpPill.classList.add('hidden');
  });

  // 7. Double-Click Any Formula/KPI/Email to Copy Cleanly (#93)
  document.addEventListener('dblclick', (e) => {
    const codeEl = e.target.closest?.('.gate-table code, .metric-line, .drawer-metric');
    if (!codeEl) return;
    const txt = codeEl.textContent?.trim();
    if (!txt) return;
    navigator.clipboard?.writeText(txt);
    window.showAtelierToast?.(`Copied: ${txt.slice(0, 42)}${txt.length > 42 ? '…' : ''} ✓`);
  });

  // 8. Live Matrix Row Hover Crosshair -> Highlights Matching Flagship Cards (#91)
  document.querySelectorAll('#stack-matrix tbody tr').forEach((tr) => {
    tr.addEventListener('mouseenter', () => {
      const txt = tr.textContent.toLowerCase();
      document.querySelectorAll('.flagship-card').forEach((card) => {
        const match =
          (txt.includes('ga4') && card.dataset.id === 'ga4') ||
          (txt.includes('banking') && card.dataset.id === 'banking') ||
          (txt.includes('synthea') && card.dataset.id === 'synthea') ||
          (txt.includes('uplift') && card.dataset.id === 'abkit') ||
          (txt.includes('powerquery') && card.dataset.id === 'pqpack');
        card.classList.toggle('matrix-crosshair', match);
      });
    });
    tr.addEventListener('mouseleave', () => {
      document.querySelectorAll('.flagship-card').forEach((c) => c.classList.remove('matrix-crosshair'));
    });
  });

  // 9. Soundscape Preset Cycle & Subtle Chime Helper (#176-#200)
  window.playAtelierChime = (freq = 587.33) => {
    if (!window.__atelierAudioEnabled || reducedMotion) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.018, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
      setTimeout(() => ctx.close().catch(() => {}), 260);
    } catch { /* ignore */ }
  };

  // 10. Circadian Welcome Auto-Hint Toast (Once per Session, Non-Blocking) (#217)
  if (!sessionStorage.getItem('atelier_v5_hint')) {
    sessionStorage.setItem('atelier_v5_hint', '1');
    setTimeout(() => {
      window.showAtelierToast?.('Tip: Press ⌘K Spotlight · P Boardroom Deck · V Telemetry HUD');
    }, 2200);
  }
}
