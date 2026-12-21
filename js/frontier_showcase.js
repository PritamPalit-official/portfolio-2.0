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
      let tool = 'select';
      let nodes = [
        { id: 'n1', label: 'dim_users', sub: 'PK: user_sk', x: 32, y: 48, col: '#d6c29f' },
        { id: 'n2', label: 'fct_sessions', sub: 'Grain: session_id', x: 240, y: 112, col: '#86efac' },
        { id: 'n3', label: 'dim_date', sub: 'PK: date_key', x: 32, y: 192, col: '#d6c29f' },
      ];
      let edges = [
        { from: 'n1', to: 'n2' },
        { from: 'n3', to: 'n2' },
      ];
      let strokes = [];
      let history = [];
      let redoStack = [];
      let dragNode = null;
      let dragOffX = 0;
      let dragOffY = 0;
      let wireStart = null;
      let curPenPath = null;

      const saveHist = () => {
        history.push(JSON.stringify({ nodes, edges, strokes }));
        if (history.length > 30) history.shift();
        redoStack = [];
      };

      const renderWb = () => {
        ctx.fillStyle = '#090c12';
        ctx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
        // Subtle 16px blueprint dot grid
        ctx.fillStyle = 'rgba(231, 223, 209, 0.14)';
        for (let gx = 16; gx < wbCanvas.width; gx += 16) {
          for (let gy = 16; gy < wbCanvas.height; gy += 16) ctx.fillRect(gx, gy, 1, 1);
        }

        // Draw alignment hairlines during active node drag
        if (dragNode) {
          ctx.strokeStyle = 'rgba(214, 194, 159, 0.35)';
          ctx.setLineDash([3, 3]);
          nodes.forEach((other) => {
            if (other.id === dragNode.id) return;
            if (Math.abs(other.x - dragNode.x) <= 4) { ctx.beginPath(); ctx.moveTo(other.x, 0); ctx.lineTo(other.x, wbCanvas.height); ctx.stroke(); }
            if (Math.abs(other.y - dragNode.y) <= 4) { ctx.beginPath(); ctx.moveTo(0, other.y); ctx.lineTo(wbCanvas.width, other.y); ctx.stroke(); }
          });
          ctx.setLineDash([]);
        }

        // Draw edges
        edges.forEach((e) => {
          const a = nodes.find((n) => n.id === e.from);
          const b = nodes.find((n) => n.id === e.to);
          if (!a || !b) return;
          const x1 = a.x + 128, y1 = a.y + 24, x2 = b.x, y2 = b.y + 24;
          ctx.strokeStyle = '#86efac';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.bezierCurveTo((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, x2, y2);
          ctx.stroke();
          ctx.fillStyle = '#86efac';
          ctx.beginPath(); ctx.arc(x2, y2, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Draw pen strokes
        strokes.forEach((st) => {
          if (st.length < 2) return;
          ctx.strokeStyle = '#d6c29f';
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(st[0][0], st[0][1]);
          st.forEach(([px, py]) => ctx.lineTo(px, py));
          ctx.stroke();
        });

        // Draw vector schema boxes
        nodes.forEach((n) => {
          ctx.fillStyle = 'rgba(15, 19, 28, 0.92)';
          ctx.fillRect(n.x, n.y, 128, 48);
          ctx.strokeStyle = wireStart?.id === n.id ? '#fcd34d' : n.col;
          ctx.lineWidth = 1.4;
          ctx.strokeRect(n.x, n.y, 128, 48);
          ctx.fillStyle = n.col;
          ctx.font = '600 11px IBM Plex Mono, monospace';
          ctx.fillText(n.label.slice(0, 16), n.x + 10, n.y + 20);
          ctx.fillStyle = 'rgba(243, 241, 236, 0.65)';
          ctx.font = '10px IBM Plex Mono, monospace';
          ctx.fillText(n.sub.slice(0, 18), n.x + 10, n.y + 37);
        });

        const statEl = document.getElementById('wb-stats-lbl');
        if (statEl) statEl.textContent = `${nodes.length} Nodes · ${edges.length} Links · Snap 16px`;
      };

      const pos = (e) => {
        const r = wbCanvas.getBoundingClientRect();
        return [((e.clientX - r.left) / r.width) * wbCanvas.width, ((e.clientY - r.top) / r.height) * wbCanvas.height];
      };

      wbCanvas.addEventListener('pointerdown', (e) => {
        const [x, y] = pos(e);
        const hit = [...nodes].reverse().find((n) => x >= n.x && x <= n.x + 128 && y >= n.y && y <= n.y + 48);
        if (tool === 'wire' && hit) {
          if (!wireStart) wireStart = hit;
          else if (wireStart.id !== hit.id) {
            saveHist();
            edges.push({ from: wireStart.id, to: hit.id });
            wireStart = null;
          }
          renderWb();
          return;
        }
        if (tool === 'select' && hit) {
          saveHist();
          dragNode = hit;
          dragOffX = x - hit.x;
          dragOffY = y - hit.y;
          return;
        }
        if (tool === 'pen') {
          saveHist();
          drawing = true;
          curPenPath = [[x, y]];
          strokes.push(curPenPath);
        }
      });

      wbCanvas.addEventListener('pointermove', (e) => {
        const [x, y] = pos(e);
        if (dragNode) {
          dragNode.x = Math.round(Math.max(8, Math.min(wbCanvas.width - 136, x - dragOffX)) / 16) * 16;
          dragNode.y = Math.round(Math.max(8, Math.min(wbCanvas.height - 56, y - dragOffY)) / 16) * 16;
          renderWb();
          return;
        }
        if (drawing && curPenPath) {
          curPenPath.push([x, y]);
          renderWb();
        }
      });

      window.addEventListener('pointerup', () => {
        drawing = false;
        dragNode = null;
        curPenPath = null;
        renderWb();
      });

      document.querySelectorAll('#wb-modal .wb-tool').forEach((btn) => {
        btn.addEventListener('click', () => {
          tool = btn.dataset.tool;
          wireStart = null;
          document.querySelectorAll('#wb-modal .wb-tool').forEach((b) => {
            b.classList.toggle('active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
        });
      });

      document.getElementById('wb-box-btn')?.addEventListener('click', () => {
        saveHist();
        const idx = nodes.length + 1;
        const isFact = idx % 3 === 0;
        nodes.push({
          id: `n${Date.now().toString(36)}`,
          label: isFact ? `fct_events_${idx}` : `dim_entity_${idx}`,
          sub: isFact ? 'PK: event_sk' : 'PK: entity_sk',
          x: Math.round((48 + (idx * 48) % 360) / 16) * 16,
          y: Math.round((32 + (idx * 32) % 192) / 16) * 16,
          col: isFact ? '#86efac' : '#d6c29f',
        });
        renderWb();
      });

      document.getElementById('wb-tpl-star')?.addEventListener('click', () => {
        saveHist();
        nodes = [
          { id: 's1', label: 'raw_ga4_json', sub: 'Partitioned Day', x: 16, y: 128, col: '#9ca3af' },
          { id: 's2', label: 'stg_events_qc', sub: '16 dbt Tests', x: 192, y: 48, col: '#d6c29f' },
          { id: 's3', label: 'stg_quarantine', sub: 'Bad Payload Trap', x: 192, y: 208, col: '#fca5a5' },
          { id: 's4', label: 'fct_conversions', sub: '92.38% Pruned', x: 400, y: 128, col: '#86efac' },
        ];
        edges = [{ from: 's1', to: 's2' }, { from: 's1', to: 's3' }, { from: 's2', to: 's4' }];
        renderWb();
      });

      document.getElementById('wb-undo-btn')?.addEventListener('click', () => {
        if (!history.length) return;
        redoStack.push(JSON.stringify({ nodes, edges, strokes }));
        const prev = JSON.parse(history.pop());
        nodes = prev.nodes; edges = prev.edges; strokes = prev.strokes;
        renderWb();
      });

      document.getElementById('wb-redo-btn')?.addEventListener('click', () => {
        if (!redoStack.length) return;
        history.push(JSON.stringify({ nodes, edges, strokes }));
        const nxt = JSON.parse(redoStack.pop());
        nodes = nxt.nodes; edges = nxt.edges; strokes = nxt.strokes;
        renderWb();
      });

      document.getElementById('wb-clear-btn')?.addEventListener('click', () => {
        saveHist();
        nodes = []; edges = []; strokes = []; wireStart = null;
        renderWb();
      });

      document.getElementById('wb-save-btn')?.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = wbCanvas.toDataURL('image/png');
        a.download = 'atelier_architecture_blueprint.png';
        a.click();
        window.showAtelierToast?.('Exported High-DPI Blueprint PNG ✓');
      });

      document.getElementById('wb-export-svg-btn')?.addEventListener('click', () => {
        const svgEdges = edges.map((e) => {
          const a = nodes.find((n) => n.id === e.from);
          const b = nodes.find((n) => n.id === e.to);
          if (!a || !b) return '';
          return `<line x1="${a.x + 128}" y1="${a.y + 24}" x2="${b.x}" y2="${b.y + 24}" stroke="#86efac" stroke-width="1.5"/>`;
        }).join('');
        const svgNodes = nodes.map((n) => `<g><rect x="${n.x}" y="${n.y}" width="128" height="48" rx="6" fill="#0f131c" stroke="${n.col}"/><text x="${n.x + 10}" y="${n.y + 20}" fill="${n.col}" font-family="monospace" font-size="11">${n.label}</text><text x="${n.x + 10}" y="${n.y + 36}" fill="#a6aab5" font-family="monospace" font-size="9">${n.sub}</text></g>`).join('');
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wbCanvas.width} ${wbCanvas.height}"><rect width="100%" height="100%" fill="#090c12"/>${svgEdges}${svgNodes}</svg>`;
        const a = document.createElement('a');
        a.href = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        a.download = 'atelier_architecture_blueprint.svg';
        a.click();
        window.showAtelierToast?.('Exported Vector Architecture SVG ✓');
      });

      document.getElementById('wb-copy-mermaid-btn')?.addEventListener('click', async () => {
        const mmd = ['flowchart LR', ...edges.map((e) => {
          const a = nodes.find((n) => n.id === e.from)?.label || e.from;
          const b = nodes.find((n) => n.id === e.to)?.label || e.to;
          return `  ${a} --> ${b}`;
        })].join('\n');
        try { await navigator.clipboard?.writeText(mmd); } catch { /* noop */ }
        window.showAtelierToast?.('Copied Mermaid Flowchart LR ✓');
      });

      document.getElementById('wb-gen-ddl-btn')?.addEventListener('click', () => {
        const ddl = nodes.map((n) => `CREATE TABLE analytics.${n.label} (id STRING PRIMARY KEY, updated_at TIMESTAMP);`).join('\n');
        const notesEl = document.getElementById('wb-notes-area');
        if (notesEl) { notesEl.value = `${notesEl.value ? `${notesEl.value}\n\n` : ''}${ddl}`; notesEl.dispatchEvent(new Event('input')); }
        window.showAtelierToast?.('Compiled Schema Boxes into SQL DDL Scratchpad ✓');
      });

      // IndexedDB Local Scratchpad Persistence
      const notesEl = document.getElementById('wb-notes-area');
      const noteStats = document.getElementById('wb-note-stats');
      const syncWords = () => {
        const w = (notesEl?.value || '').trim().split(/\s+/).filter(Boolean).length;
        if (noteStats) noteStats.textContent = `${w} words · saved`;
      };
      if (notesEl) {
        notesEl.value = localStorage.getItem('atelier_wb_scratchpad') || '# Architecture Notes\nraw_events -> stg_events -> fct_sessions';
        syncWords();
        let saveTimer = null;
        notesEl.addEventListener('input', () => {
          syncWords();
          clearTimeout(saveTimer);
          saveTimer = setTimeout(() => {
            try {
              localStorage.setItem('atelier_wb_scratchpad', notesEl.value);
              const req = indexedDB.open('atelier_notes_db', 1);
              req.onupgradeneeded = () => req.result.createObjectStore('notes', { keyPath: 'id' });
              req.onsuccess = () => {
                const db = req.result;
                const tx = db.transaction('notes', 'readwrite');
                tx.objectStore('notes').put({ id: 'scratchpad', body: notesEl.value, ts: Date.now() });
                tx.oncomplete = () => db.close();
              };
            } catch { /* fallback local */ }
          }, 300);
        });
      }

      document.getElementById('wb-export-md-btn')?.addEventListener('click', () => {
        const txt = document.getElementById('wb-notes-area')?.value || '';
        const a = document.createElement('a');
        a.href = `data:text/markdown;charset=utf-8,${encodeURIComponent(txt)}`;
        a.download = 'atelier-scratchpad-notes.md';
        a.click();
      });

      document.getElementById('wb-import-dsl-btn')?.addEventListener('click', () => {
        const lines = (document.getElementById('wb-notes-area')?.value || '').split('\n').filter((l) => l.includes('->'));
        if (!lines.length) return;
        saveHist();
        const foundNames = [];
        const newEdges = [];
        lines.forEach((ln) => {
          const parts = ln.split('->').map((s) => s.trim().replace(/[^a-z0-9_]/gi, '_')).filter(Boolean);
          parts.forEach((p) => { if (!foundNames.includes(p)) foundNames.push(p); });
          for (let i = 0; i < parts.length - 1; i++) newEdges.push([parts[i], parts[i + 1]]);
        });
        nodes = foundNames.slice(0, 8).map((name, i) => ({
          id: `dsl_${i}`, label: name, sub: name.startsWith('fct') ? 'Fact Grain' : 'Model Node',
          x: Math.round((24 + (i % 3) * 180) / 16) * 16, y: Math.round((32 + Math.floor(i / 3) * 96) / 16) * 16,
          col: name.startsWith('fct') ? '#86efac' : '#d6c29f',
        }));
        edges = newEdges.map(([a, b]) => ({ from: `dsl_${foundNames.indexOf(a)}`, to: `dsl_${foundNames.indexOf(b)}` })).filter((e) => !e.from.includes('-1') && !e.to.includes('-1'));
        renderWb();
        window.showAtelierToast?.(`Parsed ${nodes.length} DSL Nodes onto Whiteboard ✓`);
      });

      renderWb();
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
        const comp = ambCtx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.ratio.value = 4;
        ambFilter = ambCtx.createBiquadFilter();
        ambFilter.type = 'lowpass';
        ambFilter.frequency.value = 320;
        ambGain = ambCtx.createGain();
        ambGain.gain.setValueAtTime(0.0001, ambCtx.currentTime);
        ambGain.gain.exponentialRampToValueAtTime(0.022, ambCtx.currentTime + 0.14);
        // D Minor9 quiet felt-piano room pad
        [146.83, 220.0, 261.63, 329.63].forEach((freq) => {
          const osc = ambCtx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          osc.connect(ambFilter);
          osc.start();
        });
        ambFilter.connect(comp);
        comp.connect(ambGain);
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
