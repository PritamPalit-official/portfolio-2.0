// Portfolio 2.0 v3.0 — Atelier Kinetic & 3D Architectural Sculpture Engine

export function initKineticAtelier({ openDeck, openWhiteboard, openCmdk, cycleMood }) {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia?.('(pointer: fine)').matches;

  // 1. Interactive 3D Star-Schema Polyhedron Sculpture (#hero-prism-canvas)
  (function initStarSchemaPrism() {
    const canvas = document.getElementById('hero-prism-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nodes = [
      { id: 'GA4_92%', x: 0, y: -1.18, z: 0, accent: true },
      { id: 'DIM_COHORT', x: 1.08, y: -0.32, z: 0.48 },
      { id: 'CUPED', x: 0.66, y: -0.32, z: -0.96 },
      { id: 'DBT_16', x: -0.78, y: -0.32, z: -0.86 },
      { id: 'PL_300', x: -1.08, y: -0.32, z: 0.52, accent: true },
      { id: 'RLS_80', x: 0.86, y: 0.56, z: -0.58 },
      { id: 'DIM_BANK', x: -0.82, y: 0.56, z: 0.62 },
      { id: 'PVM_0', x: 0, y: 1.18, z: 0, accent: true },
      { id: 'STAR_FACT', x: 0, y: 0, z: 0, core: true },
    ];

    const edges = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
      [1, 5], [2, 5], [3, 6], [4, 6],
      [5, 6], [5, 7], [6, 7], [1, 7], [4, 7],
      [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8],
    ];

    const facets = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
      [7, 5, 1], [7, 6, 4], [7, 5, 6],
    ];

    const packets = [
      { edge: 0, t: 0.1, speed: 0.008 },
      { edge: 4, t: 0.5, speed: 0.011 },
      { edge: 9, t: 0.25, speed: 0.009 },
      { edge: 14, t: 0.7, speed: 0.01 },
      { edge: 18, t: 0.4, speed: 0.013 },
    ];

    let rotY = 0.45;
    let rotX = 0.26;
    let velY = 0.0036;
    let velX = 0.0007;
    let dragging = false;
    let lastPX = 0;
    let lastPY = 0;
    let hoverIdx = -1;
    let projected = [];
    let dpr = 1;
    let W = 380;
    let H = 360;

    function resize() {
      const box = canvas.getBoundingClientRect();
      W = Math.max(260, Math.round(box.width || 380));
      H = Math.max(260, Math.round(box.height || 360));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }
    resize();
    window.addEventListener('resize', resize);

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      canvas.style.cursor = 'grabbing';
    });
    window.addEventListener('pointerup', () => {
      dragging = false;
      canvas.style.cursor = 'grab';
    });
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;
      if (dragging) {
        const dx = e.clientX - lastPX;
        const dy = e.clientY - lastPY;
        rotY += dx * 0.009;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.009));
        velY = dx * 0.0014;
        velX = dy * 0.001;
        lastPX = e.clientX;
        lastPY = e.clientY;
      }
      hoverIdx = -1;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        if (Math.hypot(p.sx - mx, p.sy - my) < 18) {
          hoverIdx = i;
          break;
        }
      }
      if (hoverIdx >= 0 && nodes[hoverIdx]) {
        const lbl = document.getElementById('hero-node-readout');
        if (lbl) lbl.textContent = `NODE: ${nodes[hoverIdx].id}`;
      }
    });

    let prismExploded = false;
    let prismWireframe = false;
    let explodeFactor = 1.0;
    window.setPrismOptions = ({ exploded, wireframe } = {}) => {
      if (typeof exploded === 'boolean') prismExploded = exploded;
      if (typeof wireframe === 'boolean') prismWireframe = wireframe;
    };

    function project(n) {
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);

      const ex = n.core ? 1.0 : explodeFactor;
      const nx = n.x * ex;
      const ny = n.y * ex;
      const nz = n.z * ex;

      const x1 = nx * cy - nz * sy;
      const z1 = nx * sy + nz * cy;
      const y2 = ny * cx - z1 * sx;
      const z2 = ny * sx + z1 * cx;

      const scale = Math.min(W, H) * 0.34;
      const fov = 3.4;
      const p = fov / (fov - z2);
      return {
        sx: W * 0.5 + x1 * scale * p,
        sy: H * 0.5 + y2 * scale * p,
        z: z2,
        p,
        node: n,
      };
    }

    function drawFrame() {
      const isLight = document.body.dataset.mode === 'daylight';
      const isSlate = document.body.dataset.mood === 'slate';
      const gold = isLight ? '15, 118, 110' : isSlate ? '125, 211, 252' : '231, 223, 209';
      const sage = isLight ? '15, 118, 110' : '134, 239, 172';
      const txtCol = isLight ? '#14161a' : '#f3f4f6';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Subtle orbital reference rings
      ctx.save();
      ctx.strokeStyle = `rgba(${gold}, 0.11)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H * 0.5, W * 0.36, H * 0.14, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H * 0.5, W * 0.39, H * 0.16, 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      projected = nodes.map(project);

      // Translucent architectural glass facets
      if (!prismWireframe) {
        facets.forEach((f) => {
          const a = projected[f[0]];
          const b = projected[f[1]];
          const c = projected[f[2]];
          const avgZ = (a.z + b.z + c.z) / 3;
          const alpha = Math.max(0.015, Math.min(0.08, 0.045 + avgZ * 0.03));
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.lineTo(c.sx, c.sy);
          ctx.closePath();
          ctx.fillStyle = `rgba(${gold}, ${alpha.toFixed(3)})`;
          ctx.fill();
        });
      }

      // Depth-sorted edges
      const sortedEdges = edges
        .map(([i, j], idx) => ({
          i, j, idx,
          z: (projected[i].z + projected[j].z) * 0.5,
        }))
        .sort((a, b) => a.z - b.z);

      sortedEdges.forEach(({ i, j, z }) => {
        const a = projected[i];
        const b = projected[j];
        const isCore = nodes[i].core || nodes[j].core;
        const alpha = Math.max(0.08, Math.min(0.55, 0.24 + z * 0.18));
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = isCore ? `rgba(${sage}, ${alpha * 0.72})` : `rgba(${gold}, ${alpha})`;
        ctx.lineWidth = isCore ? 0.9 : 1.15;
        ctx.stroke();
      });

      // Live streaming data packets along edges
      if (!reducedMotion) {
        packets.forEach((pk) => {
          pk.t = (pk.t + pk.speed) % 1;
          const [i, j] = edges[pk.edge];
          const a = projected[i];
          const b = projected[j];
          const px = a.sx + (b.sx - a.sx) * pk.t;
          const py = a.sy + (b.sy - a.sy) * pk.t;
          ctx.beginPath();
          ctx.arc(px, py, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${sage}, 0.95)`;
          ctx.fill();
        });
      }

      // Depth-sorted vertices + mono labels
      const order = projected.map((p, idx) => ({ p, idx })).sort((a, b) => a.p.z - b.p.z);
      order.forEach(({ p, idx }) => {
        const isHot = idx === hoverIdx;
        const r = p.node.core ? 6.5 : isHot ? 6 : 4 * p.p;
        const depthAlpha = Math.max(0.35, Math.min(1, 0.72 + p.z * 0.28));

        // Soft halo on core/accent vertices
        if (p.node.core || p.node.accent || isHot) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = p.node.core ? `rgba(${sage}, 0.22)` : `rgba(${gold}, 0.16)`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = p.node.core || p.node.accent ? `rgba(${sage}, ${depthAlpha})` : `rgba(${gold}, ${depthAlpha})`;
        ctx.fill();

        ctx.font = `${p.node.core ? '600 9.5px' : '500 9px'} JetBrains Mono, monospace`;
        ctx.fillStyle = txtCol;
        ctx.globalAlpha = Math.max(0.42, depthAlpha);
        ctx.fillText(p.node.id, p.sx + r + 6, p.sy + 3);
        ctx.globalAlpha = 1;
      });
    }

    function tick() {
      explodeFactor += ((prismExploded ? 1.38 : 1.0) - explodeFactor) * 0.1;
      if (!dragging && !reducedMotion) {
        rotY += velY;
        rotX += velX;
        velY += (0.0036 - velY) * 0.025;
        velX += (0.0005 * Math.sin(performance.now() * 0.0006) - velX) * 0.03;
      }
      drawFrame();
      if (!reducedMotion) requestAnimationFrame(tick);
    }
    tick();
  })();

  // 2. Odometer Rolling Hero KPI Counters
  (function initKpiCounters() {
    const nums = document.querySelectorAll('.kpi-num[data-target]');
    if (!nums.length || reducedMotion) return;
    let ran = false;
    const animateNums = () => {
      if (ran) return;
      ran = true;
      nums.forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.dec || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const dur = 1150;
        const step = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const ease = 1 - Math.pow(1 - t, 3);
          const val = (target * ease).toFixed(decimals);
          el.textContent = `${prefix}${decimals ? val : Math.round(target * ease)}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    const strip = document.querySelector('.kpi-strip');
    if (strip) {
      const io = new IntersectionObserver((ents) => {
        if (ents.some((e) => e.isIntersecting)) {
          animateNums();
          io.disconnect();
        }
      }, { threshold: 0.25 });
      io.observe(strip);
    }
  })();

  // 3. Monospace Glyph-Scramble Reveal on Section Kickers
  (function initScrambleKickers() {
    if (reducedMotion) return;
    const chars = '0123456789ABCDEF·/';
    const kickers = document.querySelectorAll('.section-kicker');
    kickers.forEach((k) => {
      const original = k.textContent.trim();
      k.dataset.orig = original;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.decoded) return;
        entry.target.dataset.decoded = '1';
        const orig = entry.target.dataset.orig || entry.target.textContent;
        let frame = 0;
        const total = 14;
        const timer = setInterval(() => {
          frame++;
          const lockIdx = Math.floor((frame / total) * orig.length);
          entry.target.textContent = orig
            .split('')
            .map((ch, i) => (ch === ' ' || i < lockIdx ? ch : chars[(i + frame) % chars.length]))
            .join('');
          if (frame >= total) {
            entry.target.textContent = orig;
            clearInterval(timer);
          }
        }, 28);
      });
    }, { threshold: 0.4 });
    kickers.forEach((k) => io.observe(k));
  })();

  // 4. Sliding Magnetic Navigation Pill Indicator
  const navLinks = document.querySelector('.nav-links');
  let navIndicator = null;
  function moveNavIndicator(target) {
    if (!navLinks || !navIndicator || !target) return;
    const parentRect = navLinks.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    if (!rect.width) return;
    navIndicator.style.opacity = '1';
    navIndicator.style.width = `${rect.width + 16}px`;
    navIndicator.style.transform = `translateX(${rect.left - parentRect.left - 8}px)`;
  }
  if (navLinks) {
    navIndicator = document.createElement('span');
    navIndicator.className = 'nav-indicator';
    navLinks.prepend(navIndicator);
    const anchors = navLinks.querySelectorAll('a');
    anchors.forEach((a) => {
      a.addEventListener('mouseenter', () => moveNavIndicator(a));
    });
    navLinks.addEventListener('mouseleave', () => {
      const active = navLinks.querySelector('a.active') || anchors[0];
      moveNavIndicator(active);
    });
    window.addEventListener('resize', () => moveNavIndicator(navLinks.querySelector('a.active') || anchors[0]));
    setTimeout(() => moveNavIndicator(navLinks.querySelector('a.active') || anchors[0]), 120);
  }
  window.syncNavIndicator = () => {
    const active = navLinks?.querySelector('a.active') || navLinks?.querySelector('a');
    moveNavIndicator(active);
  };

  // 5. Magnetic Buttons, 3D Damped Card Tilt & Soft Radial Cursor Halo
  if (finePointer && !reducedMotion) {
    const halo = document.getElementById('cursor-halo');
    const core = document.getElementById('cursor-core');
    const tag = document.getElementById('cursor-tag');
    if (core) core.style.display = 'none';
    let hx = -100, hy = -100, tx = -100, ty = -100;
    let cursorIdleTimer = null;

    const hideCursorChrome = () => {
      if (halo) halo.style.opacity = '0';
      if (tag) tag.style.opacity = '0';
    };
    document.addEventListener('mouseleave', hideCursorChrome);

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      clearTimeout(cursorIdleTimer);
      cursorIdleTimer = setTimeout(hideCursorChrome, 1400);

      // 3D damped card tilt
      const card = e.target.closest?.('.flagship-card, .spotlight-tile, .credential-card');
      if (card) {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
        card.style.setProperty('--rx', `${(-ny * 6.5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(nx * 6.5).toFixed(2)}deg`);
        card.style.setProperty('--cmx', `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty('--cmy', `${(e.clientY - r.top).toFixed(1)}px`);
      }

      // Magnetic button pull
      const mag = e.target.closest?.('.hero-cta .btn-primary, .hero-cta .btn-outline, #atelier-fab-toggle');
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        mag.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }

      // Soft radial cursor halo + contextual pill label
      const cursorTarget = e.target.closest?.('[data-cursor], .flagship-card, button, a, canvas');
      if (halo) {
        halo.style.opacity = '1';
        halo.classList.toggle('halo-snap', Boolean(cursorTarget));
      }
      if (tag) {
        const lbl = e.target.closest?.('[data-cursor]')?.dataset?.cursor
          || (e.target.closest?.('.flagship-card') ? 'INSPECT' : '');
        tag.textContent = lbl;
        tag.style.opacity = lbl ? '1' : '0';
        tag.style.transform = `translate(${tx + 16}px, ${ty - 10}px)`;
      }
    });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest?.('.flagship-card, .spotlight-tile, .credential-card');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
      const mag = e.target.closest?.('.hero-cta .btn-primary, .hero-cta .btn-outline, #atelier-fab-toggle');
      if (mag && !mag.contains(e.relatedTarget)) mag.style.transform = '';
    });

    (function loopCursor() {
      hx += (tx - hx) * 0.24;
      hy += (ty - hy) * 0.24;
      if (halo) halo.style.transform = `translate(${hx - 14}px, ${hy - 14}px)`;
      requestAnimationFrame(loopCursor);
    })();
  }

  // 6. Click Ripple Feedback on Primary Interactive Controls
  document.addEventListener('pointerdown', (e) => {
    if (reducedMotion) return;
    const btn = e.target.closest?.('.btn-primary, .lab-tab, .arch-chip, .spotlight-tile');
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'btn-ripple';
    ripple.style.left = `${e.clientX - r.left}px`;
    ripple.style.top = `${e.clientY - r.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 550);
  });

  // 7. Scroll Header Compression, Velocity Skew & Right Chapter Rail
  const header = document.querySelector('.site-header');
  const chapterBtns = document.querySelectorAll('.chapter-dot');
  let lastY = window.scrollY;
  let velDecayTimer = null;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 40);
    const vel = Math.max(-1.2, Math.min(1.2, (y - lastY) * 0.045));
    lastY = y;
    document.documentElement.style.setProperty('--scroll-vel', `${vel.toFixed(2)}deg`);
    clearTimeout(velDecayTimer);
    velDecayTimer = setTimeout(() => {
      document.documentElement.style.setProperty('--scroll-vel', '0deg');
    }, 110);
  }, { passive: true });

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  window.syncChapterRail = (activeId) => {
    chapterBtns.forEach((b) => b.classList.toggle('active', b.dataset.target === activeId));
  };

  // 8. Visual Showcase Deck Strip Bindings
  document.getElementById('spot-deck-btn')?.addEventListener('click', () => openDeck?.(0));
  document.getElementById('spot-wb-btn')?.addEventListener('click', () => openWhiteboard?.());
  document.getElementById('spot-chal-btn')?.addEventListener('click', () => {
    document.querySelector('.lab-tab[data-tab="challenge"]')?.click();
    document.getElementById('lab-stage')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.getElementById('spot-priv-btn')?.addEventListener('click', () => {
    document.getElementById('open-privacy-btn')?.click();
  });

  // 9. Floating Bottom-Left Atelier Quick Dock
  const fabWrap = document.getElementById('atelier-fab');
  const fabToggle = document.getElementById('atelier-fab-toggle');
  fabToggle?.addEventListener('click', () => {
    const open = fabWrap?.classList.toggle('open');
    fabToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });
  document.getElementById('fab-mood')?.addEventListener('click', () => cycleMood?.());
  document.getElementById('fab-deck')?.addEventListener('click', () => openDeck?.(0));
  document.getElementById('fab-wb')?.addEventListener('click', () => openWhiteboard?.());
  document.getElementById('fab-cmdk')?.addEventListener('click', () => openCmdk?.());
  document.getElementById('fab-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 10. Mood Shockwave Ripple + Hero Mood Label Sync
  const MOOD_NAMES = {
    obsidian: 'OBSIDIAN GOLD',
    daylight: 'DAYLIGHT SAGE',
    slate: 'MIDNIGHT SLATE',
    oled: 'OLED TRUE BLACK',
  };
  window.triggerMoodVisual = (mood, sourceEl) => {
    const lbl = document.getElementById('hero-mood-label');
    if (lbl) lbl.textContent = MOOD_NAMES[mood] || mood.toUpperCase();
    if (reducedMotion) return;
    const ripple = document.createElement('div');
    ripple.className = 'mood-ripple';
    if (sourceEl) {
      const r = sourceEl.getBoundingClientRect();
      ripple.style.setProperty('--mx', `${r.left + r.width / 2}px`);
      ripple.style.setProperty('--my', `${r.top + r.height / 2}px`);
    }
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  };

  // 11. v4.0 Interactive Methodology Pipeline Simulator & Deep-Link Jumpers
  (function initMethodologyPipeline() {
    const cards = Array.from(document.querySelectorAll('.method-card[data-stage]'));
    const steps = Array.from(document.querySelectorAll('.mp-step[data-step]'));
    const fill = document.getElementById('method-progress-fill');
    const readout = document.getElementById('method-live-readout');
    const simBtn = document.getElementById('method-sim-btn');
    if (!cards.length) return;

    const STAGE_LABELS = {
      1: 'STAGE 01 · GRAIN & NULL AUDIT PASS (< 2ms)',
      2: 'STAGE 02 · BIGQUERY PRUNED -92.38% SCAN',
      3: 'STAGE 03 · 44 PYTEST + 16 DBT CONTRACTS OK',
      4: 'STAGE 04 · PL-300 RLS & ZERO-RESIDUAL PVM',
    };

    function activateStage(stageNum) {
      cards.forEach((c) => c.classList.toggle('stage-active', Number(c.dataset.stage) === stageNum));
      steps.forEach((s) => s.classList.toggle('active', Number(s.dataset.step) <= stageNum));
      if (fill) fill.style.width = `${stageNum * 25}%`;
      if (readout) readout.textContent = STAGE_LABELS[stageNum] || 'PIPELINE ACTIVE';
    }

    cards.forEach((c) => {
      c.addEventListener('mouseenter', () => activateStage(Number(c.dataset.stage)));
    });
    steps.forEach((s) => {
      s.addEventListener('click', () => activateStage(Number(s.dataset.step)));
    });

    let simTimer = null;
    simBtn?.addEventListener('click', () => {
      clearInterval(simTimer);
      let s = 1;
      activateStage(s);
      simBtn.textContent = 'Running Stages...';
      simTimer = setInterval(() => {
        s++;
        if (s > 4) {
          clearInterval(simTimer);
          simBtn.textContent = 'Replay Pipeline ▶';
          return;
        }
        activateStage(s);
      }, 650);
    });

    document.querySelectorAll('.method-jump[data-lab]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelector(`.lab-tab[data-tab="${btn.dataset.lab}"]`)?.click();
        document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.querySelectorAll('.method-jump[data-govjump]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelector(`.gov-tab[data-gov="${btn.dataset.govjump}"]`)?.click();
        document.getElementById('governance')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  })();

  // 12. Expanded 3D Pointer Tilt & Global Ambient Lighting Field
  if (finePointer && !reducedMotion) {
    const TILT_SEL = '.method-card, .exp-item, .repo-card, .timeline-col, .trust-ring-card, .contact-info, .contact-form';
    window.addEventListener('pointermove', (e) => {
      document.documentElement.style.setProperty('--gx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--gy', `${e.clientY}px`);
      const el = e.target.closest?.(TILT_SEL);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
      const ny = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
      el.style.setProperty('--rx', `${(-ny * 4.5).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(nx * 4.5).toFixed(2)}deg`);
      el.style.setProperty('--cmx', `${(e.clientX - r.left).toFixed(1)}px`);
      el.style.setProperty('--cmy', `${(e.clientY - r.top).toFixed(1)}px`);
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const el = e.target.closest?.(TILT_SEL);
      if (el && !el.contains(e.relatedTarget)) {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      }
    });
  }

  // 13. Scroll-Lit Experience Timeline Spine
  (function initExpSpine() {
    const timeline = document.getElementById('exp-timeline');
    const spine = document.getElementById('exp-spine-fill');
    if (!timeline || !spine) return;
    const updateSpine = () => {
      const r = timeline.getBoundingClientRect();
      const prog = Math.max(0.08, Math.min(1, (window.innerHeight * 0.65 - r.top) / Math.max(r.height, 1)));
      spine.style.transform = `scaleY(${prog.toFixed(3)})`;
    };
    window.addEventListener('scroll', updateSpine, { passive: true });
    updateSpine();
  })();

  // 14. Global Toast Notification + Footer Back-to-Top
  let toastTimer = null;
  window.showAtelierToast = (msg) => {
    const t = document.getElementById('atelier-toast');
    if (!t || !msg) return;
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
  };

  document.getElementById('footer-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
