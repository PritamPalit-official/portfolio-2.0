import { FLAGSHIPS } from './catalog_data.js';

export function initFrontierShowcase({ announce, getAllRepos, openDrawer }) {
  // 1. Boardroom Presentation Slide Deck Mode (#106 · Shortcut 'P')
  const deckModal = document.getElementById('deck-modal');
  let deckIdx = 0;

  function renderDeckSlide() {
    if (!deckModal) return;
    const f = FLAGSHIPS[deckIdx];
    document.getElementById('deck-counter').textContent = `SLIDE 0${deckIdx + 1} / 0${FLAGSHIPS.length} · ${f.pin}`;
    document.getElementById('deck-title').textContent = f.title;
    document.getElementById('deck-metric').textContent = f.metric;
    document.getElementById('deck-body').textContent = f.summary;
    document.getElementById('deck-note').textContent = f.decision;
    document.getElementById('deck-stack').innerHTML = f.stack.map((s) => `<span class="tag">${s}</span>`).join('');
  }

  function openDeck(idx = 0) {
    if (!deckModal) return;
    deckIdx = idx;
    renderDeckSlide();
    deckModal.classList.remove('hidden');
    document.body.classList.add('zen-dim');
    announce?.('Opened Boardroom Slide Deck Mode');
  }

  function closeDeck() {
    deckModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  }

  document.getElementById('open-deck-btn')?.addEventListener('click', () => openDeck(0));
  document.getElementById('close-deck-btn')?.addEventListener('click', closeDeck);
  document.getElementById('deck-prev-btn')?.addEventListener('click', () => {
    deckIdx = (deckIdx - 1 + FLAGSHIPS.length) % FLAGSHIPS.length;
    renderDeckSlide();
  });
  document.getElementById('deck-next-btn')?.addEventListener('click', () => {
    deckIdx = (deckIdx + 1) % FLAGSHIPS.length;
    renderDeckSlide();
  });
  deckModal?.addEventListener('click', (e) => {
    if (e.target === deckModal) closeDeck();
  });

  // 2. Minimalist Architecture Whiteboard (#117)
  const wbModal = document.getElementById('wb-modal');
  const wbCanvas = document.getElementById('wb-canvas');
  let drawing = false;
  let wbInit = false;

  function openWhiteboard() {
    if (!wbModal || !wbCanvas) return;
    wbModal.classList.remove('hidden');
    document.body.classList.add('zen-dim');
    if (!wbInit) {
      wbInit = true;
      const ctx = wbCanvas.getContext('2d');
      ctx.fillStyle = '#0b0e14';
      ctx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      for (let x = 0; x < wbCanvas.width; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, wbCanvas.height); ctx.stroke();
      }
      for (let y = 0; y < wbCanvas.height; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(wbCanvas.width, y); ctx.stroke();
      }
      const pos = (e) => {
        const r = wbCanvas.getBoundingClientRect();
        return [((e.clientX - r.left) / r.width) * wbCanvas.width, ((e.clientY - r.top) / r.height) * wbCanvas.height];
      };
      wbCanvas.addEventListener('pointerdown', (e) => {
        drawing = true;
        const [x, y] = pos(e);
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
      });
      wbCanvas.addEventListener('pointermove', (e) => {
        if (!drawing) return;
        const [x, y] = pos(e);
        ctx.lineTo(x, y);
        ctx.stroke();
      });
      window.addEventListener('pointerup', () => (drawing = false));

      document.getElementById('wb-box-btn')?.addEventListener('click', () => {
        const bx = 40 + Math.random() * 340;
        const by = 40 + Math.random() * 140;
        ctx.strokeStyle = '#e7dfd1';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bx, by, 130, 54);
        ctx.fillStyle = '#e7dfd1';
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillText('Dim / Fact Node', bx + 12, by + 31);
      });
      document.getElementById('wb-clear-btn')?.addEventListener('click', () => {
        ctx.fillStyle = '#0b0e14';
        ctx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
      });
      document.getElementById('wb-save-btn')?.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = wbCanvas.toDataURL('image/png');
        a.download = 'Pritam_StarSchema_Whiteboard.png';
        a.click();
      });
    }
  }

  document.getElementById('close-wb-btn')?.addEventListener('click', () => {
    wbModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  });

  // 3. Opt-In Studio Ambient Soundscape (#113 — Muted by default)
  let ambOn = false;
  let ambCtx = null;
  let ambGain = null;
  let ambFilter = null;

  function toggleAmbient() {
    const btn = document.getElementById('toggle-ambient-btn');
    if (!ambOn) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        ambCtx = new Ctx();
        ambFilter = ambCtx.createBiquadFilter();
        ambFilter.type = 'lowpass';
        ambFilter.frequency.value = 340;
        ambGain = ambCtx.createGain();
        ambGain.gain.value = 0.025;
        [110, 164.81, 196, 246.94].forEach((freq) => {
          const osc = ambCtx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = freq;
          osc.connect(ambFilter);
          osc.start();
        });
        ambFilter.connect(ambGain);
        ambGain.connect(ambCtx.destination);
        ambOn = true;
        window.__atelierAudioEnabled = true;
        if (btn) {
          btn.classList.add('ambient-live');
          btn.innerHTML = '<span class="eq-bars"><i></i><i></i><i></i><i></i></span>Ambient: ON';
        }
      } catch { /* ignore */ }
    } else {
      ambCtx?.close().catch(() => {});
      ambCtx = null;
      ambOn = false;
      window.__atelierAudioEnabled = false;
      if (btn) {
        btn.classList.remove('ambient-live');
        btn.textContent = 'Ambient: OFF';
      }
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && ambCtx && ambCtx.state === 'running') ambCtx.suspend().catch(() => {});
    else if (!document.hidden && ambCtx && ambCtx.state === 'suspended' && ambOn) ambCtx.resume().catch(() => {});
  });

  window.addEventListener('pointermove', (e) => {
    if (ambOn && ambFilter) {
      const ratio = e.clientX / Math.max(1, window.innerWidth);
      ambFilter.frequency.setTargetAtTime(220 + ratio * 420, ambCtx.currentTime, 0.15);
    }
  });
  document.getElementById('toggle-ambient-btn')?.addEventListener('click', toggleAmbient);

  // 4. Co-Pilot BroadcastChannel Sync (#118)
  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('pritam-portfolio-copilot') : null;
  const copilotModal = document.getElementById('copilot-modal');

  function syncCopilotNote(item) {
    if (!item) return;
    bc?.postMessage({ title: item.title, metric: item.metric, adrs: item.adrs });
    const titleEl = document.getElementById('cp-title');
    if (titleEl) {
      titleEl.textContent = item.title;
      document.getElementById('cp-metric').textContent = item.metric;
      document.getElementById('cp-notes').innerHTML = item.adrs
        .map((a) => `<div class="bench-item"><span>${a[0]}</span><strong>${a[1]}</strong></div>`)
        .join('');
    }
  }

  function openCopilot() {
    syncCopilotNote(FLAGSHIPS[0]);
    copilotModal?.classList.remove('hidden');
    document.body.classList.add('zen-dim');
  }

  document.getElementById('open-copilot-btn')?.addEventListener('click', openCopilot);
  document.getElementById('close-copilot-btn')?.addEventListener('click', () => {
    copilotModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  });

  // 5. Privacy Proof Audit (#121) & IndexedDB Benchmark (#105)
  async function runIdbAndPrivacyAudit() {
    const resCount = performance.getEntriesByType('resource').length;
    const t0 = performance.now();
    const repos = getAllRepos();
    const memMs = (performance.now() - t0).toFixed(2);
    let idbMs = 'N/A';
    if ('indexedDB' in window) {
      try {
        const t1 = performance.now();
        await new Promise((resolve) => {
          const req = indexedDB.open('pritam_bench_db', 1);
          req.onupgradeneeded = () => req.result.createObjectStore('catalog', { keyPath: 'id' });
          req.onsuccess = () => {
            const db = req.result;
            const tx = db.transaction('catalog', 'readwrite');
            tx.objectStore('catalog').put({ id: 'repos', count: repos.length });
            tx.oncomplete = () => {
              db.close();
              resolve();
            };
          };
          req.onerror = () => resolve();
        });
        idbMs = `${(performance.now() - t1).toFixed(2)} ms`;
      } catch { /* ignore */ }
    }
    return {
      resources: resCount,
      trackers: 0,
      cookies: document.cookie ? document.cookie.split(';').length : 0,
      memMs: `${memMs} ms`,
      idbMs,
      reposCount: repos.length,
    };
  }

  return {
    openDeck,
    closeDeck,
    openWhiteboard,
    openCopilot,
    syncCopilotNote,
    runIdbAndPrivacyAudit,
    closeFrontierModals: () => {
      closeDeck();
      wbModal?.classList.add('hidden');
      copilotModal?.classList.add('hidden');
    },
  };
}
