import { FLAGSHIPS } from './js/catalog_data.js';
import { initExecutiveModules } from './js/executive_modules.js?v=16';
import { renderLabSuite } from './js/labs_suite.js?v=16';
import { initRecruiterTools } from './js/recruiter_tools.js?v=16';
import { initFrontierShowcase } from './js/frontier_showcase.js?v=16';
import { initKineticAtelier } from './js/kinetic_atelier.js?v=16';
import { initAtelierContinuum } from './js/atelier_continuum.js?v=16';
import { initRecruiterSuiteV5 } from './js/recruiter_suite_v5.js?v=16';
import { initAtelierMonoliths } from './js/atelier_monoliths_v6.js?v=16';
import { initShortlistCompare } from './js/mis_theater_pro.js?v=16';
import { initAudioAndRecruiterStudio } from './js/audio_recruiter_studio_v8.js?v=16';

const srLive = document.getElementById('sr-live');
function announce(msg) {
  if (srLive) srLive.textContent = msg;
}

// Register PWA Service Worker cleanly
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// -------------------------------------------------------------------------
// 1. BESPOKE GLSL LIQUID-SILK FLOW BACKGROUND (3 MOODS + SCROLL IMPULSE)
// -------------------------------------------------------------------------
let currentMood = 'obsidian';

(function initSilkShader() {
  const canvas = document.getElementById('silk-canvas');
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;

  const vsSrc = `
    attribute vec2 aPos;
    void main() {
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uLight;
    uniform float uSlate;
    uniform float uImpulse;
    uniform float uScroll;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 1.9;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes.xy;
      vec2 st = (uv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
      vec2 drift = (uMouse - 0.5) * 0.14 + vec2(uScroll * 0.16, -uScroll * 0.22);
      float ripple = sin(length(st) * 7.0 - uTime * 2.5) * uImpulse * 0.06;

      float q = fbm(st * 1.35 + vec2(uTime * 0.055, -uTime * 0.038) + drift + ripple);
      float r = fbm(st * 1.95 + q * 1.85 + vec2(-uTime * 0.03, uTime * 0.042));
      float silk = smoothstep(0.18, 0.88, r);
      float crest = pow(silk, 2.4) * smoothstep(0.42, 0.95, q);

      vec3 darkBase = vec3(0.024, 0.028, 0.040);
      vec3 darkSlate = vec3(0.075, 0.112, 0.162);
      vec3 darkWarm = vec3(0.240, 0.212, 0.158);
      vec3 darkSage = vec3(0.085, 0.220, 0.165);
      vec3 darkCol = mix(darkBase, darkSlate, silk * 0.92);
      darkCol = mix(darkCol, darkWarm, smoothstep(0.48, 0.94, q) * 0.56);
      darkCol += darkSage * crest * 0.55;

      vec3 slateBase = vec3(0.025, 0.042, 0.082);
      vec3 slateMid = vec3(0.085, 0.160, 0.275);
      vec3 slateGlow = vec3(0.180, 0.290, 0.440);
      vec3 slateCol = mix(slateBase, slateMid, silk * 0.95);
      slateCol = mix(slateCol, slateGlow, smoothstep(0.48, 0.94, q) * 0.54);

      vec3 lightBase = vec3(0.962, 0.950, 0.925);
      vec3 lightSage = vec3(0.840, 0.905, 0.875);
      vec3 lightSand = vec3(0.935, 0.885, 0.815);
      vec3 lightCol = mix(lightBase, lightSage, silk * 0.88);
      lightCol = mix(lightCol, lightSand, smoothstep(0.48, 0.94, q) * 0.68);

      vec3 moodDark = mix(darkCol, slateCol, uSlate);
      vec3 finalCol = mix(moodDark, lightCol, uLight);
      gl_FragColor = vec4(finalCol, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uLight = gl.getUniformLocation(prog, 'uLight');
  const uSlate = gl.getUniformLocation(prog, 'uSlate');
  const uImpulse = gl.getUniformLocation(prog, 'uImpulse');
  const uScroll = gl.getUniformLocation(prog, 'uScroll');

  let targetX = 0.5;
  let targetY = 0.5;
  let curX = 0.5;
  let curY = 0.5;
  let targetLight = 0.0;
  let curLight = 0.0;
  let targetSlate = 0.0;
  let curSlate = 0.0;
  let impulse = 0.0;

  window.triggerSilkWave = () => {
    impulse = 1.0;
  };

  window.setSilkMoodUniforms = (mood) => {
    targetLight = mood === 'daylight' ? 1.0 : 0.0;
    targetSlate = mood === 'slate' ? 1.0 : 0.0;
  };

  window.addEventListener('pointermove', (e) => {
    targetX = e.clientX / Math.max(window.innerWidth, 1);
    targetY = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener('resize', resize);

  const start = performance.now();
  function render(now) {
    requestAnimationFrame(render);
    if (document.hidden) return;
    curX += (targetX - curX) * 0.04;
    curY += (targetY - curY) * 0.04;
    curLight += (targetLight - curLight) * 0.08;
    curSlate += (targetSlate - curSlate) * 0.08;
    impulse = Math.max(0, impulse - 0.015);
    gl.uniform1f(uTime, (now - start) * 0.001);
    gl.uniform2f(uMouse, curX, curY);
    gl.uniform1f(uLight, curLight);
    gl.uniform1f(uSlate, curSlate);
    gl.uniform1f(uImpulse, impulse);
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    gl.uniform1f(uScroll, window.scrollY / maxS);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  requestAnimationFrame(render);
})();

function setSilkMood(mood, sourceEl) {
  currentMood = mood;
  delete document.body.dataset.mode;
  delete document.body.dataset.mood;
  if (mood === 'daylight') document.body.dataset.mode = 'daylight';
  if (mood === 'slate' || mood === 'oled') document.body.dataset.mood = mood;
  document.querySelectorAll('.mood-btn').forEach((b) => b.classList.toggle('active', b.dataset.mood === mood));
  window.setSilkMoodUniforms?.(mood);
  window.triggerMoodVisual?.(mood, sourceEl || document.querySelector(`.mood-btn[data-mood="${mood}"]`));
  window.syncFaviconMood?.(mood);
  try {
    localStorage.setItem('atelier_mood', mood);
    new BroadcastChannel('pritam-theme-sync').postMessage({ mood });
  } catch { /* ignore */ }
  announce(`Switched theme to ${mood}`);
}

// -------------------------------------------------------------------------
// 2. CURRENCY CONVERSION & HEALTH STATUS
// -------------------------------------------------------------------------
let activeCurrency = 'usd';
function formatMoney(amount, from = 'usd') {
  const toUsd = from === 'inr' ? amount / 84 : from === 'gbp' ? amount * 1.27 : amount;
  if (activeCurrency === 'inr') {
    const inr = toUsd * 84;
    return inr >= 100000 ? `INR ${(inr / 100000).toFixed(2)}L` : `INR ${Math.round(inr).toLocaleString()}`;
  }
  if (activeCurrency === 'gbp') {
    const gbp = toUsd / 1.27;
    return gbp >= 1000000 ? `£${(gbp / 1000000).toFixed(2)}M` : `£${Math.round(gbp).toLocaleString()}`;
  }
  return toUsd >= 1000000 ? `$${(toUsd / 1000000).toFixed(2)}M` : `$${Math.round(toUsd).toLocaleString()}`;
}

function getMetricLine(f) {
  if (f.id === 'synthea') return `+18.56 pp Bias Exposed · ${formatMoney(4760000, 'usd')} / 1,705.8 ER Avoided`;
  if (f.id === 'misclose') return `15,600 Orders · 112 Breaks · -${formatMoney(1935000, 'inr')} PVM Bridge`;
  return f.metric;
}

let healthEndpoints = {};
fetch('./data/health_status.json')
  .then((r) => r.json())
  .then((d) => {
    healthEndpoints = d.endpoints || {};
    renderFlagships();
  })
  .catch(() => {});

// -------------------------------------------------------------------------
// 3. SCROLL REVEAL, FLAGSHIPS, ROLE/DOMAIN LENS, SHORTLIST & CASE DRAWER
// -------------------------------------------------------------------------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  },
  { threshold: 0.02 }
);
document.querySelectorAll('.reveal').forEach((el) => {
  if (el.getBoundingClientRect().top < window.innerHeight + 120) el.classList.add('visible');
  observer.observe(el);
});

const flagshipsGrid = document.getElementById('flagships-grid');
const drawer = document.getElementById('case-drawer');
const drawerBody = document.getElementById('drawer-body');
let activeDrawerItem = null;
let activeDrawerTab = 'overview';
let activeRole = 'all';
let activeDomain = 'all';
let baState = 'after';
const shortlist = new Set();

function updateUrlState(key, val) {
  try {
    const u = new URL(window.location.href);
    if (!val || val === 'all') u.searchParams.delete(key);
    else u.searchParams.set(key, val);
    window.history.replaceState({}, '', u.toString());
  } catch { /* ignore */ }
}

function buildLineageSvg(nodes, activeStage = -1) {
  const boxW = 164;
  const boxH = 44;
  const coords = [
    [18, 22],
    [218, 22],
    [218, 126],
    [18, 126],
  ];
  const boxes = nodes
    .map((label, idx) => {
      const [x, y] = coords[idx] || [18, 22];
      const cls = idx === activeStage ? 'class="lineage-step-active"' : '';
      return `
        <rect ${cls} x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="10" fill="rgba(128,128,128,0.1)" stroke="currentColor" stroke-opacity="0.28" />
        <text x="${x + 12}" y="${y + 17}" fill="currentColor" fill-opacity="0.55" font-size="8.5" font-family="JetBrains Mono, monospace">STAGE 0${idx + 1}</text>
        <text x="${x + 12}" y="${y + 33}" fill="currentColor" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${label}</text>`;
    })
    .join('');

  return `
    <svg class="lineage-svg" viewBox="0 0 400 196" aria-label="Architecture Data Lineage">
      <defs>
        <marker id="arrow-head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#86efac" />
        </marker>
      </defs>
      <path class="lineage-flow-pipe" d="M182,44 L214,44" stroke="#86efac" stroke-width="1.6" marker-end="url(#arrow-head)" />
      <path class="lineage-flow-pipe" d="M300,66 L300,122" stroke="#86efac" stroke-width="1.6" marker-end="url(#arrow-head)" />
      <path class="lineage-flow-pipe" d="M218,148 L186,148" stroke="#86efac" stroke-width="1.6" marker-end="url(#arrow-head)" />
      ${boxes}
    </svg>`;
}

let drawerLens = 'exec';
let lineageTimer = null;

function renderDrawerBody() {
  if (!activeDrawerItem || !drawerBody) return;
  clearInterval(lineageTimer);
  if (activeDrawerTab === 'overview') {
    drawerBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div class="ba-switch" role="group" aria-label="Before vs After Comparison">
          <button class="ba-btn ${baState === 'after' ? 'active' : ''}" data-ba="after" type="button">After: Governed</button>
          <button class="ba-btn ${baState === 'before' ? 'active' : ''}" data-ba="before" type="button">Before: Raw Silo</button>
        </div>
        <div class="ba-switch" role="group" aria-label="Story Lens">
          <button class="ba-btn lens-mode-btn ${drawerLens === 'exec' ? 'active' : ''}" data-dl="exec" type="button">Business</button>
          <button class="ba-btn lens-mode-btn ${drawerLens === 'tech' ? 'active' : ''}" data-dl="tech" type="button">Technical</button>
        </div>
      </div>
      <p>${drawerLens === 'exec' ? activeDrawerItem.summary : activeDrawerItem.decision}</p>
      <div class="bench-item">
        <span>${baState === 'after' ? 'GOVERNED ARCHITECTURE IMPACT' : 'BASELINE PAIN POINT'}</span>
        <strong>${baState === 'after' ? activeDrawerItem.after : activeDrawerItem.before}</strong>
      </div>
      <div class="sub-box" style="margin-top:4px">
        <div class="lab-chart-title"><span>ARCHITECTURE TIME-TRAVEL SCRUBBER</span><span id="tt-stage-lbl">STAGE 4 / GOVERNED</span></div>
        <input id="tt-scrubber" class="lab-slider" type="range" min="1" max="4" step="1" value="4" style="margin-bottom:6px" />
        <p id="tt-stage-desc" style="font-size:0.78rem;margin:0">${activeDrawerItem.lineage[3] || 'Executive Cockpit'}: Zero-residual verified output live.</p>
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;margin-top:4px">
        <button id="drawer-prev-btn" class="btn-subtle" type="button">← Prev Flagship</button>
        <button id="drawer-next-btn" class="btn-subtle" type="button">Next Flagship →</button>
      </div>`;
    const ttEl = document.getElementById('tt-scrubber');
    ttEl?.addEventListener('input', (e) => {
      const idx = Number(e.target.value) - 1;
      const stageNames = ['DAY 1 RAW SILO', 'STAGE 2 / STAGING', 'STAGE 3 / MART & TESTS', 'STAGE 4 / GOVERNED'];
      document.getElementById('tt-stage-lbl').textContent = stageNames[idx];
      document.getElementById('tt-stage-desc').textContent =
        idx === 0
          ? activeDrawerItem.before
          : `${activeDrawerItem.lineage[idx] || 'Governed Stage'} — Deterministic validation active.`;
    });
    document.getElementById('drawer-prev-btn')?.addEventListener('click', () => {
      const curIdx = FLAGSHIPS.findIndex((f) => f.id === activeDrawerItem.id);
      openDrawer(FLAGSHIPS[(curIdx - 1 + FLAGSHIPS.length) % FLAGSHIPS.length]);
    });
    document.getElementById('drawer-next-btn')?.addEventListener('click', () => {
      const curIdx = FLAGSHIPS.findIndex((f) => f.id === activeDrawerItem.id);
      openDrawer(FLAGSHIPS[(curIdx + 1) % FLAGSHIPS.length]);
    });
    drawerBody.querySelectorAll('.ba-btn[data-ba]').forEach((b) => {
      b.addEventListener('click', () => {
        baState = b.dataset.ba;
        renderDrawerBody();
      });
    });
    drawerBody.querySelectorAll('.lens-mode-btn').forEach((b) => {
      b.addEventListener('click', () => {
        drawerLens = b.dataset.dl;
        renderDrawerBody();
      });
    });
  } else if (activeDrawerTab === 'preview') {
    drawerBody.innerHTML = `
      <div class="preview-box">
        <div class="preview-header">
          <span>BEFORE / AFTER WIPE COMPARISON</span>
          <span id="curtain-pct">50%</span>
        </div>
        <div class="curtain-box">
          <div class="curtain-pane curtain-after">
            <span style="font-family:var(--mono);font-size:0.65rem;color:var(--sage)">AFTER · GOVERNED SYSTEM</span>
            <strong>${activeDrawerItem.after}</strong>
          </div>
          <div class="curtain-pane curtain-before" id="curtain-before-pane">
            <span style="font-family:var(--mono);font-size:0.65rem;color:#fb7185">BEFORE · RAW SILO</span>
            <strong>${activeDrawerItem.before}</strong>
          </div>
          <div class="curtain-divider" id="curtain-div"></div>
        </div>
        <input id="curtain-range" class="curtain-slider" type="range" min="10" max="90" value="50" aria-label="Compare Before vs After" />
      </div>
      <div class="preview-box">
        <div class="preview-header">
          <span>${activeDrawerItem.previewTitle}</span>
          <span>VERIFIED SNAPSHOT</span>
        </div>
        <div class="preview-bars">
          ${activeDrawerItem.bars
            .map(
              (bar) => `
            <div class="bar-row" style="margin-top:0">
              <div class="bar-meta"><span>${bar.label}</span><strong>${bar.val}</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${bar.pct}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
    const cRange = document.getElementById('curtain-range');
    cRange?.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10);
      document.getElementById('curtain-pct').textContent = `${v}%`;
      document.getElementById('curtain-before-pane').style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      document.getElementById('curtain-div').style.left = `${v}%`;
    });
  } else if (activeDrawerTab === 'lineage') {
    let stage = 0;
    const drawLin = () => {
      drawerBody.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-family:var(--mono);font-size:0.7rem;color:var(--sage)">STAGE 0${stage + 1}: ${activeDrawerItem.lineage[stage]}</span>
          <button id="play-lineage-btn" class="btn-outline btn-sm" type="button">Play Flow ▶</button>
        </div>
        ${buildLineageSvg(activeDrawerItem.lineage, stage)}
        <p style="font-size:0.82rem">End-to-end deterministic flow from raw ingestion through governance validation to stakeholder delivery.</p>`;
      document.getElementById('play-lineage-btn')?.addEventListener('click', () => {
        clearInterval(lineageTimer);
        stage = 0;
        drawLin();
        lineageTimer = setInterval(() => {
          stage = (stage + 1) % activeDrawerItem.lineage.length;
          if (activeDrawerTab !== 'lineage') {
            clearInterval(lineageTimer);
            return;
          }
          drawLin();
        }, 900);
      });
    };
    drawLin();
  } else {
    drawerBody.innerHTML = `
      <div class="bench-list">
        ${activeDrawerItem.adrs
          .map((a) => `<div class="bench-item"><span>${a[0]}</span><strong>${a[1]}</strong></div>`)
          .join('')}
        ${activeDrawerItem.benchmarks
          .map((b) => `<div class="bench-item"><span>BENCHMARK · ${b[0]}</span><strong>${b[1]}</strong></div>`)
          .join('')}
      </div>`;
  }
}

function openDrawer(item) {
  activeDrawerItem = item;
  activeDrawerTab = 'overview';
  baState = 'after';
  updateUrlState('project', item.id);
  document.title = `${item.title} · Pritam Palit 2.0`;
  document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t.dataset.dtab === 'overview'));
  document.getElementById('drawer-pin').textContent = `${item.pin} · ${item.readTime}`;
  document.getElementById('drawer-title').textContent = item.title;
  document.getElementById('drawer-metric').textContent = getMetricLine(item);
  renderDrawerBody();
  document.getElementById('drawer-stack').innerHTML = item.stack.map((s) => `<span class="tag">${s}</span>`).join('');
  const links = [];
  if (item.links.streamlit) links.push(`<a class="btn-primary" href="${item.links.streamlit}" target="_blank" rel="noreferrer">Open Live Streamlit App ↗</a>`);
  if (item.links.tableau) links.push(`<a class="btn-outline" href="${item.links.tableau}" target="_blank" rel="noreferrer">Open Tableau Public ↗</a>`);
  if (item.links.portal) links.push(`<a class="btn-outline" href="${item.links.portal}" target="_blank" rel="noreferrer">Open Project Portal ↗</a>`);
  links.push(`<a class="btn-ghost" href="${item.links.repo}" target="_blank" rel="noreferrer">Inspect GitHub Repository ↗</a>`);
  document.getElementById('drawer-links').innerHTML = links.join('');
  drawer.classList.remove('hidden');
  document.body.classList.add('zen-dim');
  window.markFlagshipReviewed?.(item.id);
  if (typeof syncCopilotNote === 'function') syncCopilotNote(item);
  announce(`Opened case study: ${item.title}`);
}

function closeCaseDrawer() {
  clearInterval(lineageTimer);
  drawer.classList.add('hidden');
  document.body.classList.remove('zen-dim');
  document.title = 'Pritam Palit · Portfolio 2.0 — Data & BI Architect';
  updateUrlState('project', null);
}

document.querySelectorAll('.drawer-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    activeDrawerTab = tab.dataset.dtab;
    document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderDrawerBody();
  });
});

document.getElementById('close-drawer-btn')?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeCaseDrawer();
});

document.getElementById('drawer-share-btn')?.addEventListener('click', (e) => {
  navigator.clipboard?.writeText(window.location.href);
  e.target.textContent = 'Copied ✓';
  setTimeout(() => (e.target.textContent = 'Copy Link'), 1800);
});

document.getElementById('drawer-print-btn')?.addEventListener('click', () => {
  window.print();
});

function renderShortlistBar() {
  const bar = document.getElementById('shortlist-bar');
  const sum = document.getElementById('shortlist-summary');
  if (!bar || !sum) return;
  if (shortlist.size === 0) {
    bar.classList.add('hidden');
  } else {
    bar.classList.remove('hidden');
    const names = FLAGSHIPS.filter((f) => shortlist.has(f.id)).map((f) => f.title);
    sum.textContent = `${shortlist.size} shortlisted: ${names.join(' · ')}`;
  }
}

document.getElementById('copy-shortlist-btn')?.addEventListener('click', (e) => {
  const selected = FLAGSHIPS.filter((f) => shortlist.has(f.id))
    .map((f) => `• ${f.title} (${getMetricLine(f)}) -> ${f.links.streamlit || f.links.repo}`)
    .join('\n');
  navigator.clipboard?.writeText(`Pritam Palit — Shortlisted Portfolio Systems:\n${selected}`);
  e.target.textContent = 'Shortlist Copied ✓';
  setTimeout(() => (e.target.textContent = 'Copy Shortlist Summary'), 2000);
});

document.getElementById('clear-shortlist-btn')?.addEventListener('click', () => {
  shortlist.clear();
  renderShortlistBar();
  renderFlagships();
});

const CARD_SPARKS = {
  ga4: { glyph: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="11" y="3" width="6" height="6" rx="1.5"/><path d="M6 9v4h8V9M10 13v4"/>', pts: '0,24 22,22 44,17 66,18 88,11 110,8 132,4', label: 'SCAN PRUNING -92.38%' },
  synthea: { glyph: '<path d="M2 10h4l2-5 3 10 2-5h5"/>', pts: '0,22 22,20 44,14 66,15 88,9 110,6 132,5', label: 'GAP RECOVERY +18.56PP' },
  banking: { glyph: '<path d="M3 16h14M4 13V8M8 13V6M12 13V9M16 13V5"/>', pts: '0,20 22,17 44,19 66,12 88,10 110,7 132,4', label: 'EVE / NIM RLS SYNC' },
  abkit: { glyph: '<path d="M2 16C6 16 7 4 10 4s4 12 8 12"/>', pts: '0,24 22,23 44,19 66,14 88,10 110,6 132,3', label: 'VARIANCE CUT -48.8%' },
  misclose: { glyph: '<circle cx="10" cy="10" r="6"/><path d="M7.5 10l1.8 1.8L13 8"/>', pts: '0,20 22,16 44,13 66,9 88,7 110,5 132,5', label: 'CLOSE TAT -30% · 0 ERR' },
  pqpack: { glyph: '<path d="M4 5h12v10H4zM4 9h12M9 5v10"/>', pts: '0,23 22,18 44,15 66,11 88,9 110,6 132,4', label: 'RULES R1–R6 · 0.0 PVM' },
};

function renderFlagships() {
  const filtered = FLAGSHIPS.filter((f) => activeDomain === 'all' || f.domain === activeDomain);
  const ordered = [...filtered].sort((a, b) => {
    if (activeRole === 'all') return 0;
    return (b.roles.includes(activeRole) ? 1 : 0) - (a.roles.includes(activeRole) ? 1 : 0);
  });

  flagshipsGrid.innerHTML = ordered
    .map((f, idx) => {
      const isMatch = activeRole !== 'all' && f.roles.includes(activeRole);
      const isStar = shortlist.has(f.id);
      const health = healthEndpoints[f.id]?.status || '200 OK';
      const viz = CARD_SPARKS[f.id] || CARD_SPARKS.ga4;
      return `
      <article class="glass-panel flagship-card reticle-corners" data-id="${f.id}" data-cursor="INSPECT" style="--stagger:${idx * 65}ms">
        <span class="card-laser" aria-hidden="true"></span>
        <div class="card-top">
          <span class="card-pin-wrap"><svg class="card-sigil" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4">${viz.glyph}</svg>${f.pin}</span>
          <div class="card-meta-badges">
            <span>${f.readTime}</span>
            ${isMatch ? '<span class="lens-match-badge">PRIORITY MATCH</span>' : ''}
            <button class="star-btn ${isStar ? 'starred' : ''}" data-star="${f.id}" type="button" title="Shortlist for interview">${isStar ? '★ Saved' : '☆ Save'}</button>
          </div>
        </div>
        <h3>${f.title}</h3>
        <div class="metric-line tabular">${getMetricLine(f)}</div>
        <div class="card-telemetry" aria-hidden="true">
          <svg class="card-spark-svg" viewBox="0 0 132 28" preserveAspectRatio="none">
            <polyline fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" points="${viz.pts}" />
          </svg>
          <span>${viz.label}</span>
        </div>
        <p>${f.summary}</p>
        <div class="tag-row">
          <span class="tag"><span class="health-dot"></span> ${health}</span>
          <span class="tag">${f.ciBadge}</span>
          ${f.stack.slice(0, 3).map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
        <div class="card-foot">
          <span class="inspect-cta">Inspect Architecture <i class="cta-arrow">→</i></span>
          ${f.links.streamlit ? `<a class="btn-outline btn-sm" href="${itemLink(f)}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
        </div>
      </article>`;
    })
    .join('');

  flagshipsGrid.querySelectorAll('.flagship-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, .star-btn')) return;
      const item = FLAGSHIPS.find((x) => x.id === card.dataset.id);
      if (item) openDrawer(item);
    });
  });

  flagshipsGrid.querySelectorAll('.star-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.star;
      if (shortlist.has(id)) shortlist.delete(id);
      else shortlist.add(id);
      renderShortlistBar();
      renderFlagships();
      announce(`Updated shortlist: ${shortlist.size} items`);
    });
  });
}

function itemLink(f) {
  return f.links.streamlit || f.links.portal || f.links.repo;
}
renderFlagships();

document.querySelectorAll('.lens-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeRole = btn.dataset.role || 'all';
    document.querySelectorAll('.lens-btn').forEach((b) => b.classList.toggle('active', b === btn));
    updateUrlState('role', activeRole);
    renderFlagships();
    announce(`Role lens set to ${btn.textContent}`);
  });
});

document.querySelectorAll('.dom-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeDomain = btn.dataset.dom || 'all';
    document.querySelectorAll('.dom-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderFlagships();
    announce(`Domain filter set to ${btn.textContent}`);
  });
});

document.querySelectorAll('.curr-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCurrency = btn.dataset.curr || 'usd';
    document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderFlagships();
    if (activeDrawerItem) {
      document.getElementById('drawer-metric').textContent = getMetricLine(activeDrawerItem);
    }
    announce(`Currency switched to ${activeCurrency.toUpperCase()}`);
  });
});

// -------------------------------------------------------------------------
// 4. INTERACTIVE ARCHITECTURE LAB (6 MODULAR SUITES)
// -------------------------------------------------------------------------
const labStage = document.getElementById('lab-stage');
let activeLabTab = 'cuped';

document.querySelectorAll('.lab-tab[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeLabTab = btn.dataset.tab;
    document.querySelectorAll('.lab-tab[data-tab]').forEach((b) => b.classList.toggle('active', b === btn));
    const badge = document.getElementById('lab-active-badge');
    if (badge) badge.textContent = `ACTIVE MODULE: ${btn.textContent.toUpperCase()}`;
    const runSwitch = () => renderLabSuite(labStage, activeLabTab, formatMoney);
    if (document.startViewTransition) document.startViewTransition(runSwitch);
    else runSwitch();
    window.triggerSilkWave?.();
  });
});
renderLabSuite(labStage, 'cuped', formatMoney);

// -------------------------------------------------------------------------
// 5. 64-APP ARCHIVE INDEX & SKILL FILTER
// -------------------------------------------------------------------------
const archiveGrid = document.getElementById('archive-grid');
const archiveSearch = document.getElementById('archive-search');
const archiveCount = document.getElementById('archive-count');
const toggleArchiveBtn = document.getElementById('toggle-archive-btn');
const FLAGSHIP_REPOS = new Set(FLAGSHIPS.map((f) => f.links.repo.split('/').pop()));

let allRepos = [];
let activeCat = 'all';
let expandedAll = false;

function classifyRepo(name) {
  if (FLAGSHIP_REPOS.has(name)) return 'flagship';
  const n = name.toLowerCase();
  if (n.includes('warehouse') || n.includes('monitor') || n.includes('data-quality') || n.includes('delivery-sla')) return 'warehouse';
  if (n.includes('cockpit') || n.includes('powerquery') || n.includes('elasticity') || n.includes('shrinkage') || n.includes('revops') || n.includes('board-model') || n.includes('evm') || n.includes('reconciler') || n.includes('ebitda') || n.includes('westgard')) return 'bi';
  if (n.includes('causal') || n.includes('credit') || n.includes('fraud') || n.includes('complaint') || n.includes('thompson') || n.includes('persistency') || n.includes('restatement') || n.includes('dispatch') || n.includes('geo-lift') || n.includes('markdown') || n.includes('maintenance')) return 'causal';
  return 'ml';
}

let timelineMode = false;
let skillGraphMode = false;
const timelineBtn = document.getElementById('toggle-timeline-btn');
const skillGraphBtn = document.getElementById('toggle-skillgraph-btn');

timelineBtn?.addEventListener('click', () => {
  skillGraphMode = false;
  if (skillGraphBtn) skillGraphBtn.textContent = 'Skill Graph';
  timelineMode = !timelineMode;
  timelineBtn.textContent = timelineMode ? 'Grid View' : 'Timeline View';
  renderArchive();
});

skillGraphBtn?.addEventListener('click', () => {
  timelineMode = false;
  if (timelineBtn) timelineBtn.textContent = 'Timeline View';
  skillGraphMode = !skillGraphMode;
  skillGraphBtn.textContent = skillGraphMode ? 'Grid View' : 'Skill Graph';
  renderArchive();
});

function renderSkillGraph() {
  archiveGrid.className = '';
  archiveCount.textContent = 'Interactive Skill Proximity Network (Drag any node)';
  toggleArchiveBtn.style.display = 'none';
  const nodes = [
    { id: 'SQL', x: 360, y: 145, r: 24 },
    { id: 'BigQuery', x: 210, y: 75, r: 20 },
    { id: 'dbt-core', x: 210, y: 215, r: 20 },
    { id: 'DuckDB', x: 360, y: 55, r: 19 },
    { id: 'Power BI', x: 525, y: 80, r: 22 },
    { id: 'DAX / RLS', x: 640, y: 145, r: 20 },
    { id: 'Tableau LOD', x: 525, y: 220, r: 20 },
    { id: 'CUPED / ML', x: 105, y: 145, r: 20 },
  ];
  const edges = [
    ['SQL', 'BigQuery'], ['SQL', 'dbt-core'], ['SQL', 'DuckDB'],
    ['SQL', 'Power BI'], ['Power BI', 'DAX / RLS'], ['SQL', 'Tableau LOD'],
    ['BigQuery', 'CUPED / ML'], ['dbt-core', 'DuckDB'],
  ];

  const drawGraph = () => {
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const lines = edges
      .map(([a, b]) => `<line class="lineage-flow-pipe" x1="${byId[a].x}" y1="${byId[a].y}" x2="${byId[b].x}" y2="${byId[b].y}" stroke="#86efac" stroke-opacity="0.34" stroke-width="1.4" />`)
      .join('');
    const circles = nodes
      .map(
        (n, idx) => `
      <g class="sg-node" data-idx="${idx}" style="cursor:grab">
        <circle class="sg-pulse" cx="${n.x}" cy="${n.y}" r="${n.r + 6}" fill="none" stroke="#86efac" stroke-opacity="0.28" />
        <circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="rgba(134,239,172,0.14)" stroke="#86efac" stroke-width="1.3" />
        <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="currentColor" font-size="10.5" font-family="JetBrains Mono, monospace">${n.id}</text>
      </g>`
      )
      .join('');
    archiveGrid.innerHTML = `<svg id="skill-graph-svg" class="skill-graph-svg" viewBox="0 0 740 290">${lines}${circles}</svg>`;

    const svg = document.getElementById('skill-graph-svg');
    let dragIdx = -1;
    svg.addEventListener('pointerdown', (e) => {
      const g = e.target.closest?.('.sg-node');
      if (g) dragIdx = parseInt(g.dataset.idx, 10);
    });
    svg.addEventListener('pointermove', (e) => {
      if (dragIdx < 0) return;
      const r = svg.getBoundingClientRect();
      nodes[dragIdx].x = Math.max(30, Math.min(710, ((e.clientX - r.left) / r.width) * 740));
      nodes[dragIdx].y = Math.max(30, Math.min(260, ((e.clientY - r.top) / r.height) * 290));
      drawGraph();
    });
    window.addEventListener('pointerup', () => (dragIdx = -1));
  };
  drawGraph();
}

function renderArchive() {
  if (skillGraphMode) {
    renderSkillGraph();
    return;
  }
  if (timelineMode) {
    archiveGrid.className = 'timeline-list';
    const phases = [
      { yr: '2024 · FOUNDATION & DATA HYGIENE', desc: 'Initial EDA notebooks, Olist e-commerce cleaning, SQL segmentation at HDFC Life, and Excel MIS templates.', count: '18 Projects' },
      { yr: '2025 · BI GOVERNANCE & CLOUD APPS', desc: 'Microsoft PL-300 Star Schemas, DAX Calculation Groups, Dynamic RLS, Tableau nested LODs, and Streamlit deployments.', count: '26 Projects' },
      { yr: '2026 · 21× PRODUCTION BREAKOUT', desc: 'BigQuery dbt-core marts (92.38% cut), CUPED/mSPRT causal engines, FastAPI, Docker & 64/64 cloud portals.', count: '20 Flagship Systems' },
    ];
    archiveCount.textContent = `Chronological Velocity · ${allRepos.length} repositories across 2024–2026`;
    toggleArchiveBtn.style.display = 'none';
    archiveGrid.innerHTML = phases
      .map(
        (p) => `
      <div class="timeline-col">
        <span class="timeline-year">${p.yr}</span>
        <h4>${p.count}</h4>
        <p style="font-size:0.84rem;color:var(--muted);margin-top:8px">${p.desc}</p>
      </div>`
      )
      .join('');
    return;
  }
  archiveGrid.className = 'archive-grid';
  const q = archiveSearch.value.trim().toLowerCase();
  const filtered = allRepos.filter((r) => {
    if (activeCat !== 'all' && classifyRepo(r.name) !== activeCat) return false;
    if (!q) return true;
    return r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
  });
  const showFull = q.length > 0 || activeCat !== 'all' || expandedAll;
  const items = showFull ? filtered : filtered.slice(0, 12);

  archiveCount.textContent = showFull
    ? `Showing ${items.length} of ${allRepos.length} applications`
    : `Showing 12 of ${allRepos.length} applications`;
  toggleArchiveBtn.style.display = q || activeCat !== 'all' ? 'none' : 'inline-flex';
  toggleArchiveBtn.textContent = expandedAll ? 'Collapse to 12' : `View All ${allRepos.length}`;

  archiveGrid.innerHTML = items
    .map(
      (r, idx) => {
        const cat = classifyRepo(r.name).toUpperCase();
        return `
      <article class="glass-panel repo-card reticle-corners" data-cursor="OPEN" style="--stagger:${(idx % 12) * 40}ms">
        <span class="card-laser" aria-hidden="true"></span>
        <div class="repo-meta-top">
          <span class="repo-cat-badge">${cat}</span>
          <span class="repo-live-dot"><i class="health-dot"></i> ${r.homepageUrl ? 'CLOUD LIVE' : 'GITHUB'}</span>
        </div>
        <h4>${r.name}</h4>
        <p>${r.description || 'Deployed analytics and BI repository.'}</p>
        <div class="repo-links">
          ${r.homepageUrl ? `<a class="btn-outline btn-sm" href="${r.homepageUrl}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
          <a class="btn-ghost btn-sm" href="${r.url}" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </article>`;
      }
    )
    .join('');
}

fetch('./data/repos_catalog.json')
  .then((r) => r.json())
  .then((data) => {
    allRepos = data;
    renderArchive();
  })
  .catch((err) => console.warn('Could not load repos_catalog.json:', err));

archiveSearch.addEventListener('input', renderArchive);
toggleArchiveBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  expandedAll = !expandedAll;
  renderArchive();
});

document.querySelectorAll('.arch-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.cat;
    document.querySelectorAll('.arch-chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderArchive();
  });
});

document.querySelectorAll('.skill-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    const alreadyActive = pill.classList.contains('active');
    document.querySelectorAll('.skill-pill').forEach((p) => p.classList.remove('active'));
    if (alreadyActive) {
      archiveSearch.value = '';
    } else {
      pill.classList.add('active');
      archiveSearch.value = pill.dataset.query || '';
    }
    activeCat = 'all';
    document.querySelectorAll('.arch-chip').forEach((c) => c.classList.toggle('active', c.dataset.cat === 'all'));
    renderArchive();
    announce(`Filtered archive by ${pill.textContent}`);
  });
});

// -------------------------------------------------------------------------
// 6. CONTACT FORM, HONEYPOT GUARD, TIMEZONE & COPY ACTIONS
// -------------------------------------------------------------------------
const copyBtn = document.getElementById('copy-email-btn');
copyBtn?.addEventListener('click', () => {
  navigator.clipboard?.writeText('pritampalit02@gmail.com');
  copyBtn.textContent = 'Copied pritampalit02@gmail.com ✓';
  window.showAtelierToast?.('Copied pritampalit02@gmail.com ✓');
  setTimeout(() => (copyBtn.textContent = 'Copy pritampalit02@gmail.com'), 2400);
});

const copyBundleBtn = document.getElementById('copy-bundle-btn');
copyBundleBtn?.addEventListener('click', () => {
  const bundle = [
    'Pritam Palit — Data Analyst | Analytics Engineer | Microsoft PL-300',
    'Portfolio 2.0: https://pritampalit-official.github.io/portfolio-2.0/',
    'Resume PDF: https://pritampalit-official.github.io/portfolio-2.0/assets/Pritam_Palit_Resume.pdf',
    'Tableau Public: https://public.tableau.com/app/profile/pritam.palit/vizzes',
    'GitHub (64 Live Apps): https://github.com/PritamPalit-official',
    'Email: pritampalit02@gmail.com',
  ].join('\n');
  navigator.clipboard?.writeText(bundle);
  copyBundleBtn.textContent = 'Bundle Copied ✓';
  window.showAtelierToast?.('Recruiter Bundle Copied to Clipboard ✓');
  setTimeout(() => (copyBundleBtn.textContent = 'Copy Recruiter Bundle'), 2200);
});

function updateIstClock() {
  const el = document.getElementById('ist-clock');
  if (!el) return;
  try {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
    el.textContent = `Bengaluru (IST) ${fmt}`;
  } catch {
    el.textContent = 'Bengaluru (IST) Online';
  }
}
updateIstClock();
setInterval(updateIstClock, 30000);

const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(contactForm);
  if (fd.get('_gotcha')) return;
  const email = String(fd.get('email') || '').trim();
  const name = String(fd.get('name') || '').trim();
  const msg = String(fd.get('message') || '').trim();
  if (!name || !email.includes('@') || msg.length < 6) {
    contactStatus.textContent = 'Please provide a valid name, email, and short message.';
    return;
  }
  const submitBtn = document.getElementById('contact-submit');
  submitBtn.disabled = true;
  contactStatus.textContent = 'Dispatching encrypted inquiry...';
  fd.append('_subject', 'Portfolio 2.0 Inquiry from pritampalit-official.github.io/portfolio-2.0');
  fd.append('_captcha', 'false');
  const refId = `REF-${Date.now().toString(36).toUpperCase()}`;
  try {
    const resp = await fetch('https://formsubmit.co/ajax/pritampalit02@gmail.com', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    });
    if (!resp.ok) throw new Error('Submission failed');
    contactStatus.textContent = `Dispatched (${refId})! Receipt confirmed to pritampalit02@gmail.com.`;
    contactForm.reset();
  } catch {
    contactStatus.textContent = `Draft ready (${refId}) — click "Mail App ↗" or copy pritampalit02@gmail.com.`;
  } finally {
    submitBtn.disabled = false;
  }
});

// -------------------------------------------------------------------------
// 7. EXECUTIVE MODULES, ⌘K SPOTLIGHT, SCROLL-SPY & KEYBOARD NAVIGATION
// -------------------------------------------------------------------------
const { closeInfoModal, closeTourBar } = initExecutiveModules({ openDrawer, setSilkMood, announce });
const { closeRecruiterModals, openJdModal } = initRecruiterTools({ getAllRepos: () => allRepos, openDrawer });
const { openDeck, openWhiteboard, openCopilot, syncCopilotNote, runIdbAndPrivacyAudit, closeFrontierModals } = initFrontierShowcase({
  announce,
  getAllRepos: () => allRepos,
  openDrawer,
});
initKineticAtelier({
  openDeck,
  openWhiteboard,
  openCmdk: () => openCmdk(),
  cycleMood: () => {
    const order = ['obsidian', 'daylight', 'slate', 'oled'];
    setSilkMood(order[(order.indexOf(currentMood) + 1) % order.length]);
  },
});
initAtelierContinuum({
  openCmdk: () => openCmdk(),
  cycleMood: () => {
    const order = ['obsidian', 'daylight', 'slate', 'oled'];
    setSilkMood(order[(order.indexOf(currentMood) + 1) % order.length]);
  },
  openDeck,
  openWhiteboard,
});
initRecruiterSuiteV5({ FLAGSHIPS, openDrawer, shortlist, renderShortlistBar, renderFlagships });
initAtelierMonoliths({ setSilkMood, openCmdk: () => openCmdk() });
initShortlistCompare({
  FLAGSHIPS,
  shortlist,
  openInfoModal: (kicker, title, html) => {
    const m = document.getElementById('info-modal');
    if (!m) return;
    document.getElementById('info-modal-kicker').textContent = kicker;
    document.getElementById('info-modal-title').textContent = title;
    document.getElementById('info-modal-body').innerHTML = html;
    m.classList.remove('hidden');
    document.body.classList.add('zen-dim');
  },
});
initAudioAndRecruiterStudio({ FLAGSHIPS, getAllRepos: () => allRepos, announce });

document.getElementById('followup-preset-btn')?.addEventListener('click', () => {
  const ta = document.querySelector('#contact-form textarea[name="message"]');
  const picks = shortlist.size
    ? FLAGSHIPS.filter((f) => shortlist.has(f.id)).map((f) => f.title).join(', ')
    : 'GA4 Clickstream Warehouse & Banking Treasury ALM Cockpit';
  if (ta) {
    ta.value = `Hi Pritam — following up on our review of ${picks}. Would love to share next steps for our Data / BI team.`;
    ta.focus();
  }
});

async function openPrivacyOrBenchModal() {
  const stats = await runIdbAndPrivacyAudit();
  const modal = document.getElementById('info-modal');
  if (!modal) return;
  document.getElementById('info-modal-kicker').textContent = 'PRIVACY & EDGE SPEED AUDIT';
  document.getElementById('info-modal-title').textContent = 'Zero-Tracker & IndexedDB Telemetry';
  document.getElementById('info-modal-body').innerHTML = `
    <div class="bench-list">
      <div class="bench-item"><span>ANALYTICS TRACKERS</span><strong>${stats.trackers} Trackers · 100% Local Compute</strong></div>
      <div class="bench-item"><span>THIRD-PARTY COOKIES</span><strong>${stats.cookies} Cookies · Strict CSP Hardened</strong></div>
      <div class="bench-item"><span>INDEXEDDB VS MEMORY BENCHMARK (${stats.reposCount} REPOS)</span><strong>Memory: ${stats.memMs} · IndexedDB Write/Sync: ${stats.idbMs}</strong></div>
      <div class="bench-item"><span>LOADED PAGE RESOURCES</span><strong>${stats.resources} Verified Assets</strong></div>
    </div>`;
  modal.classList.remove('hidden');
  document.body.classList.add('zen-dim');
}
document.getElementById('open-privacy-btn')?.addEventListener('click', openPrivacyOrBenchModal);

const cmdkBackdrop = document.getElementById('cmdk-backdrop');
const cmdkInput = document.getElementById('cmdk-input');
const cmdkResults = document.getElementById('cmdk-results');
let cmdkIndex = 0;
let cmdkEntries = [];

function openCmdk() {
  if (!cmdkBackdrop) return;
  cmdkBackdrop.classList.remove('hidden');
  document.body.classList.add('zen-dim');
  cmdkInput.value = '';
  renderCmdk('');
  setTimeout(() => cmdkInput?.focus(), 40);
}

function closeCmdk() {
  cmdkBackdrop?.classList.add('hidden');
  document.body.classList.remove('zen-dim');
}

function buildCmdkItems(q) {
  const query = q.trim().toLowerCase();
  const baseActions = [
    { label: 'Boardroom Slide Deck Mode (Shortcut: P)', tag: 'DECK', run: () => openDeck(0) },
    { label: 'Architecture Whiteboard Pad (Sketch & Export PNG)', tag: 'SKETCH', run: () => openWhiteboard() },
    { label: 'Speaker Co-Pilot Notes (BroadcastChannel Sync)', tag: 'SYNC', run: () => openCopilot() },
    { label: 'Zero-Tracker Privacy & IndexedDB Speed Audit', tag: 'BENCH', run: () => openPrivacyOrBenchModal() },
    { label: 'Match Any Job Description (JD-to-Portfolio Score)', tag: 'MATCHER', run: () => openJdModal() },
    { label: 'Apply Circadian Time-of-Day Silk Mood', tag: 'MOOD', run: () => {
      const hr = new Date().getHours();
      setSilkMood(hr >= 7 && hr < 17 ? 'daylight' : hr >= 17 && hr < 21 ? 'slate' : 'obsidian');
    }},
    { label: 'Theme: Switch Obsidian / Daylight / Slate / OLED #000', tag: 'MOOD', run: () => {
      const order = ['obsidian', 'daylight', 'slate', 'oled'];
      setSilkMood(order[(order.indexOf(currentMood) + 1) % order.length]);
    }},
    { label: 'Toggle Reading Comfort: Compact vs Editorial Density', tag: 'ACCESSIBILITY', run: () => document.body.classList.toggle('density-compact') },
    { label: 'Toggle High-Contrast Accessibility Borders', tag: 'ACCESSIBILITY', run: () => document.body.classList.toggle('high-contrast') },
    { label: 'Start 60-Second Guided Recruiter Tour', tag: 'TOUR', run: () => document.getElementById('start-tour-btn')?.click() },
    { label: 'Open Interactive Resume Teardown', tag: 'CV', run: () => document.getElementById('open-cv-btn')?.click() },
    { label: 'Download Resume PDF', tag: 'PDF', run: () => window.open('./assets/Pritam_Palit_Resume.pdf', '_blank', 'noopener,noreferrer') },
    { label: 'Copy Email (pritampalit02@gmail.com)', tag: 'CONTACT', run: () => copyBtn?.click() },
    { label: 'Jump to Governance & Interview FAQ', tag: 'SECTION', run: () => document.getElementById('governance')?.scrollIntoView({ behavior: 'smooth' }) },
  ];

  const flagshipItems = FLAGSHIPS.map((f, i) => ({
    label: `[${i + 1}] Case Study: ${f.title}`,
    tag: 'FLAGSHIP',
    run: () => openDrawer(f),
  }));

  const repoItems = allRepos.map((r) => ({
    label: r.name,
    tag: r.homepageUrl ? 'LIVE APP' : 'GITHUB',
    run: () => window.open(r.homepageUrl || r.url, '_blank', 'noopener,noreferrer'),
  }));

  const combined = [...baseActions, ...flagshipItems, ...repoItems];
  return (query ? combined.filter((x) => `${x.label} ${x.tag}`.toLowerCase().includes(query)) : combined).slice(0, 12);
}

function renderCmdk(q) {
  cmdkEntries = buildCmdkItems(q);
  cmdkIndex = 0;
  cmdkResults.innerHTML = cmdkEntries.length
    ? cmdkEntries
        .map(
          (item, i) => `
          <button class="cmdk-item ${i === 0 ? 'selected' : ''}" data-idx="${i}" type="button">
            <span>${item.label}</span>
            <span>${item.tag}</span>
          </button>`
        )
        .join('')
    : '<div class="cmdk-item" style="cursor:default;opacity:0.6"><span>No matching commands or repositories.</span><span>—</span></div>';

  cmdkResults.querySelectorAll('.cmdk-item[data-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      closeCmdk();
      cmdkEntries[idx]?.run();
    });
  });
}

document.getElementById('open-cmdk-btn')?.addEventListener('click', openCmdk);
document.getElementById('mob-cmdk-btn')?.addEventListener('click', openCmdk);
document.getElementById('close-cmdk-btn')?.addEventListener('click', closeCmdk);
cmdkBackdrop?.addEventListener('click', (e) => {
  if (e.target === cmdkBackdrop) closeCmdk();
});
cmdkInput?.addEventListener('input', (e) => renderCmdk(e.target.value));

const SECTIONS = ['hero', 'work', 'experience', 'systems', 'governance', 'archive', 'contact'];
let secCursor = 0;

window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA';

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (cmdkBackdrop?.classList.contains('hidden')) openCmdk();
    else closeCmdk();
    return;
  }

  if (e.key === 'Escape') {
    closeCmdk();
    closeCaseDrawer();
    closeInfoModal();
    closeTourBar();
    closeRecruiterModals();
    closeFrontierModals();
    return;
  }

  if (cmdkBackdrop && !cmdkBackdrop.classList.contains('hidden')) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdkIndex = Math.min(cmdkEntries.length - 1, cmdkIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdkIndex = Math.max(0, cmdkIndex - 1);
    } else if (e.key === 'Enter' && cmdkEntries[cmdkIndex]) {
      e.preventDefault();
      const target = cmdkEntries[cmdkIndex];
      closeCmdk();
      target.run();
      return;
    } else {
      return;
    }
    cmdkResults.querySelectorAll('.cmdk-item[data-idx]').forEach((el, i) => el.classList.toggle('selected', i === cmdkIndex));
    return;
  }

  if (typing) return;
  if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
    const f = FLAGSHIPS[parseInt(e.key, 10) - 1];
    if (f) {
      openDrawer(f);
      syncCopilotNote(f);
    }
  } else if (e.key.toLowerCase() === 'p') {
    openDeck(0);
  } else if (e.key.toLowerCase() === 't') {
    const order = ['obsidian', 'daylight', 'slate', 'oled'];
    setSilkMood(order[(order.indexOf(currentMood) + 1) % order.length]);
  } else if (e.key.toLowerCase() === 'j') {
    secCursor = Math.min(SECTIONS.length - 1, secCursor + 1);
    document.getElementById(SECTIONS[secCursor])?.scrollIntoView({ behavior: 'smooth' });
  } else if (e.key.toLowerCase() === 'k') {
    secCursor = Math.max(0, secCursor - 1);
    document.getElementById(SECTIONS[secCursor])?.scrollIntoView({ behavior: 'smooth' });
  }
});

// Scroll Progress + Scroll-Spy + Specular Card Border Sheen
const scrollBar = document.getElementById('scroll-progress');
window.addEventListener(
  'scroll',
  () => {
    if (!scrollBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollBar.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(2)}%`;
  },
  { passive: true }
);

const navAnchors = document.querySelectorAll('.nav-links a');
const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      const sIdx = SECTIONS.indexOf(id);
      if (sIdx !== -1) secCursor = sIdx;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      const crumb = document.getElementById('nav-crumb');
      if (crumb) crumb.textContent = id.toUpperCase();
      window.syncNavIndicator?.();
      window.syncChapterRail?.(id);
      window.triggerSilkWave?.();
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll('section[id]').forEach((s) => spyObserver.observe(s));

document.addEventListener('pointermove', (e) => {
  const card = e.target.closest?.('.flagship-card, .exp-item');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--cmx', `${(e.clientX - r.left).toFixed(1)}px`);
  card.style.setProperty('--cmy', `${(e.clientY - r.top).toFixed(1)}px`);
});

// Hydrate URL parameters (?role= & ?project=)
(function hydrateUrlState() {
  try {
    const params = new URLSearchParams(window.location.search);
    const moodParam = params.get('mood');
    if (moodParam && ['obsidian', 'daylight', 'slate', 'oled'].includes(moodParam)) setSilkMood(moodParam);
    const savedMood = !moodParam && localStorage.getItem('atelier_mood');
    if (savedMood && ['obsidian', 'daylight', 'slate', 'oled'].includes(savedMood)) setSilkMood(savedMood);
    const roleParam = params.get('role');
    if (roleParam && ['all', 'mis', 'eng'].includes(roleParam)) {
      document.querySelector(`.lens-btn[data-role="${roleParam}"]`)?.click();
    }
    const projParam = params.get('project');
    if (projParam) {
      const target = FLAGSHIPS.find((f) => f.id === projParam);
      if (target) openDrawer(target);
    }
  } catch { /* ignore */ }
})();
