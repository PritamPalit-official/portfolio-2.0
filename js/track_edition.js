// Shared Standalone Specialist Sub-Track Hydrator (./mis/ and ./analytics-engineering/)
import { FLAGSHIPS } from './catalog_data.js?v=17';
import { escapeHtml, sanitizeUrl } from './security_utils.js?v=17';
import { renderBiTpsForgeLab } from './bi_simulator_lab.js?v=17';
import { renderLiveSqlLab } from './frontier_labs.js?v=17';

const track = document.body.dataset.track || 'mis';

function syncTrackMood(mood) {
  document.documentElement.style.backgroundColor = '';
  document.documentElement.style.color = '';
  delete document.body.dataset.mode;
  delete document.body.dataset.mood;
  if (mood === 'daylight') document.body.dataset.mode = 'daylight';
  if (mood === 'slate' || mood === 'oled') document.body.dataset.mood = mood;
  try { localStorage.setItem('atelier_mood', mood); } catch { /* noop */ }
  document.querySelectorAll('.mood-btn').forEach((b) => b.classList.toggle('active', b.dataset.mood === mood));
}

try {
  syncTrackMood(localStorage.getItem('atelier_mood') || 'obsidian');
} catch { /* noop */ }

document.querySelectorAll('.mood-btn').forEach((btn) => {
  btn.addEventListener('click', () => syncTrackMood(btn.dataset.mood));
});

// Toast helper for embedded simulator buttons
window.showAtelierToast = (msg) => {
  const el = document.getElementById('track-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__tTimer);
  window.__tTimer = setTimeout(() => el.classList.add('hidden'), 2600);
};

// Render curated Flagships matching track
const flagEl = document.getElementById('track-flagships');
if (flagEl) {
  const picked = FLAGSHIPS.filter((f) => f.roles.includes(track));
  flagEl.innerHTML = picked
    .map(
      (f) => `
    <article class="glass-panel flagship-card reticle-corners">
      <div class="card-top">
        <span class="card-pin-wrap">${escapeHtml(f.pin)}</span>
        <span class="lens-match-badge">${track.toUpperCase()} MATCH</span>
      </div>
      <h3>${escapeHtml(f.title)}</h3>
      <div class="metric-line tabular">${escapeHtml(f.metric)}</div>
      <p>${escapeHtml(f.summary)}</p>
      <div class="tag-row">${f.stack.slice(0, 4).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
      <div class="card-foot">
        <a class="inspect-cta" href="../?role=${track}&amp;project=${encodeURIComponent(f.id)}">Open Deep Monograph →</a>
        ${f.links.streamlit ? `<a class="btn-outline btn-sm" href="${sanitizeUrl(f.links.streamlit)}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
      </div>
    </article>`
    )
    .join('');
}

// Mount focused inline lab cleanly
const labEl = document.getElementById('track-lab-stage');
if (labEl) {
  if (track === 'mis') renderBiTpsForgeLab(labEl);
  else renderLiveSqlLab(labEl);
}

// Render filtered Repositories Catalog
const reposEl = document.getElementById('track-repos-grid');
if (reposEl) {
  fetch('../data/repos_catalog.json')
    .then((r) => r.json())
    .then((list) => {
      const kw = track === 'mis'
        ? ['cockpit', 'powerquery', 'tableau', 'alm', 'mis', 'reconcil', 'ebitda', 'revops', 'westgard', 'synthea']
        : ['warehouse', 'dbt', 'bigquery', 'duckdb', 'cuped', 'ab-', 'causal', 'etl', 'quality', 'fraud', 'ga4'];
      const filtered = list.filter((r) => {
        const h = `${r.name} ${r.description || ''}`.toLowerCase();
        return kw.some((k) => h.includes(k));
      });
      const shown = filtered.slice(0, 12);
      const cnt = document.getElementById('track-repo-count');
      if (cnt) cnt.textContent = `Showing ${shown.length} curated ${track.toUpperCase()} deployments (of ${filtered.length} track matches / 64 total)`;
      reposEl.innerHTML = shown
        .map(
          (r) => `
        <article class="glass-panel repo-card reticle-corners">
          <div class="repo-meta-top">
            <span class="repo-cat-badge">${track.toUpperCase()}</span>
            <span class="repo-live-dot"><i class="health-dot"></i> ${r.homepageUrl ? 'CLOUD LIVE' : 'GITHUB'}</span>
          </div>
          <h4>${escapeHtml(r.name)}</h4>
          <p>${escapeHtml(r.description || 'Deployed portfolio repository.')}</p>
          <div class="repo-links">
            ${r.homepageUrl ? `<a class="btn-outline btn-sm" href="${sanitizeUrl(r.homepageUrl)}" target="_blank" rel="noreferrer">Live App ↗</a>` : ''}
            <a class="btn-ghost btn-sm" href="${sanitizeUrl(r.url)}" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </article>`
        )
        .join('');
    })
    .catch(() => {});
}
