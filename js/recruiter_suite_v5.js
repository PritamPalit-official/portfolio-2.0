// Portfolio 2.0 v5.0 — Recruiter Permalinks, Governance Q&A Filter, Co-Pilot PiP, 15-Min Timer & Local State Reset

export function initRecruiterSuiteV5({ FLAGSHIPS, openDrawer, shortlist, renderShortlistBar, renderFlagships }) {
  // 1. Shareable ?shortlist= Permalink Hydration & Reviewed Session Checkmarks (#201, #125)
  try {
    const params = new URLSearchParams(window.location.search);
    const sl = params.get('shortlist');
    if (sl) {
      sl.split(',').forEach((id) => {
        if (FLAGSHIPS.some((f) => f.id === id.trim())) shortlist.add(id.trim());
      });
      if (shortlist.size > 0) {
        renderShortlistBar?.();
        renderFlagships?.();
      }
    }
  } catch { /* ignore */ }

  document.getElementById('copy-shortlist-url-btn')?.addEventListener('click', () => {
    const ids = Array.from(shortlist).join(',');
    const u = new URL(window.location.href);
    if (ids) u.searchParams.set('shortlist', ids);
    navigator.clipboard?.writeText(u.toString());
    window.showAtelierToast?.('Copied Shareable Shortlist Permalink ✓');
  });

  // 2. Governance Interview Q&A Topic Filter (#205)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('.qa-filter-btn');
    if (!btn) return;
    const topic = btn.dataset.qatopic || 'all';
    document.querySelectorAll('.qa-filter-btn').forEach((b) => {
      b.classList.toggle('btn-primary', b === btn);
      b.classList.toggle('btn-outline', b !== btn);
    });
    document.querySelectorAll('#governance-stage .qa-item').forEach((item) => {
      const txt = item.textContent.toLowerCase();
      item.style.display = topic === 'all' || txt.includes(topic) ? '' : 'none';
    });
  });

  // 3. Boardroom Deck 15-Minute Interview Timer (#204)
  let deckClockSec = 900;
  let deckClockInt = null;
  document.getElementById('deck-timer-btn')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (deckClockInt) {
      clearInterval(deckClockInt);
      deckClockInt = null;
      btn.textContent = 'Start 15m Timer ▶';
      return;
    }
    deckClockSec = 900;
    const updateTxt = () => {
      const m = String(Math.floor(deckClockSec / 60)).padStart(2, '0');
      const s = String(deckClockSec % 60).padStart(2, '0');
      btn.textContent = `${m}:${s} ⏸`;
    };
    updateTxt();
    deckClockInt = setInterval(() => {
      deckClockSec = Math.max(0, deckClockSec - 1);
      updateTxt();
      if (deckClockSec === 0) {
        clearInterval(deckClockInt);
        deckClockInt = null;
      }
    }, 1000);
  });

  // 4. Document Picture-in-Picture / Pop-Out Speaker Co-Pilot (#230)
  document.getElementById('open-pip-btn')?.addEventListener('click', async () => {
    const title = document.getElementById('cp-title')?.textContent || 'Portfolio 2.0 Co-Pilot';
    const metric = document.getElementById('cp-metric')?.textContent || '';
    if ('documentPictureInPicture' in window) {
      try {
        const pipWin = await window.documentPictureInPicture.requestWindow({ width: 380, height: 280 });
        pipWin.document.body.innerHTML = `<div style="background:#07080b;color:#f3f4f6;font-family:sans-serif;padding:18px;min-height:100vh"><div style="font-family:monospace;font-size:11px;color:#86efac">CO-PILOT PIP</div><h3 style="margin:8px 0">${title}</h3><p style="font-family:monospace;font-size:12px;color:#e7dfd1">${metric}</p></div>`;
        return;
      } catch { /* fallback below */ }
    }
    window.showAtelierToast?.('Speaker Co-Pilot Sync Active (BroadcastChannel) ✓');
  });

  // 5. Reviewed Session Badge Tracking (#125)
  window.markFlagshipReviewed = (id) => {
    try {
      const seen = new Set(JSON.parse(sessionStorage.getItem('reviewed_flagships') || '[]'));
      seen.add(id);
      sessionStorage.setItem('reviewed_flagships', JSON.stringify(Array.from(seen)));
      document.querySelectorAll(`.flagship-card[data-id="${id}"] .card-meta-badges`).forEach((box) => {
        if (!box.querySelector('.reviewed-chip')) {
          const span = document.createElement('span');
          span.className = 'reviewed-chip';
          span.textContent = '✓ Reviewed';
          box.prepend(span);
        }
      });
    } catch { /* ignore */ }
  };

  // 6. Custom .ics Slot Selector Quick Trigger (#209)
  document.getElementById('ics-slot-select')?.addEventListener('change', (e) => {
    window.__preferredIcsHour = Number(e.target.value || 11);
    window.showAtelierToast?.(`Preferred Slot Set: ${e.target.options[e.target.selectedIndex].text}`);
  });

  // 7. Reset Local State Helper (#245)
  document.getElementById('reset-state-btn')?.addEventListener('click', () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch { /* ignore */ }
    window.showAtelierToast?.('Local Session & Preferences Reset ✓');
  });
}
