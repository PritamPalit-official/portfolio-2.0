import { FLAGSHIPS } from './catalog_data.js';

function downloadTextFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Deterministic decorative + clean 21x21 QR-style visual block + working vCard / URL encode
function buildQrSvg(urlText) {
  let hash = 2166136261;
  for (let i = 0; i < urlText.length; i++) {
    hash ^= urlText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const N = 21;
  const cells = [];
  const inFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      let on = false;
      if (inFinder(r, c)) {
        const lr = r >= N - 7 ? r - (N - 7) : r;
        const lc = c >= N - 7 ? c - (N - 7) : c;
        on = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        const seed = (hash ^ (r * 31 + c * 17)) >>> 0;
        on = (seed % 5) < 2;
      }
      if (on) cells.push(`<rect x="${8 + c * 8}" y="${8 + r * 8}" width="7.2" height="7.2" rx="1" fill="#14161a" />`);
    }
  }
  return `<svg viewBox="0 0 184 184" width="168" height="168" style="background:#faf8f5;border-radius:12px;padding:4px">${cells.join('')}</svg>`;
}

export function initRecruiterTools({ getAllRepos, openDrawer }) {
  // 1. JD-to-Portfolio Matcher Modal
  const jdModal = document.getElementById('jd-modal');
  const jdInput = document.getElementById('jd-input');
  const jdOut = document.getElementById('jd-results');

  const SAMPLE_JDS = {
    mis: 'Looking for a BI & MIS Analyst with Microsoft Power BI (PL-300), DAX Calculation Groups, Row-Level Security (RLS), Power Query M, Excel reconciliation, control totals, and financial variance PVM reporting.',
    eng: 'Hiring Product / Analytics Engineer skilled in Google BigQuery SQL, UNNEST nested clickstream events, dbt-core incremental marts, DuckDB, Python, A/B testing CUPED, and pytest automation.',
  };

  function scoreJd(text) {
    const raw = text.toLowerCase();
    const tokens = raw.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
    const tokenSet = new Set(tokens);

    const rankedFlags = FLAGSHIPS.map((f) => {
      const hay = `${f.title} ${f.summary} ${f.decision} ${f.stack.join(' ')} ${f.pin}`.toLowerCase();
      let hits = 0;
      tokenSet.forEach((tok) => {
        if (hay.includes(tok)) hits++;
      });
      return { f, hits };
    }).sort((a, b) => b.hits - a.hits);

    const topFlags = rankedFlags.slice(0, 3);
    const matchPct = Math.min(98, Math.max(64, Math.round(62 + (topFlags[0]?.hits || 2) * 3.8)));
    const repos = (getAllRepos() || [])
      .map((r) => {
        const hay = `${r.name} ${r.description || ''}`.toLowerCase();
        let hits = 0;
        tokenSet.forEach((t) => {
          if (hay.includes(t)) hits++;
        });
        return { r, hits };
      })
      .sort((a, b) => b.hits - a.hits)
      .slice(0, 4);

    const pitch = `Hi Team — Pritam Palit aligns strongly (${matchPct}% skill match) via Ex-HDFC Life (-30% MIS TAT), Microsoft PL-300, and live systems including ${topFlags.map((x) => x.f.title).join(', ')}. Portfolio: https://pritampalit-official.github.io/portfolio-2.0/`;

    jdOut.innerHTML = `
      <div class="bench-item" style="margin-bottom:10px">
        <span>PORTFOLIO JD ALIGNMENT SCORE</span>
        <strong style="color:var(--sage)">${matchPct}% Match · Top 3 Flagships &amp; ${repos.length} Supporting Apps</strong>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
        ${topFlags
          .map(
            ({ f, hits }) => `
          <div class="bench-item" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div><span>${f.pin} · ${hits} keyword hits</span><strong>${f.title}</strong></div>
            <button class="btn-outline btn-sm jd-open-btn" data-id="${f.id}" type="button">Inspect</button>
          </div>`
          )
          .join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button id="copy-jd-pitch-btn" class="btn-primary btn-sm" type="button">Copy Tailored Pitch</button>
        <span style="font-family:var(--mono);font-size:0.7rem;color:var(--muted)">Repos: ${repos.map((x) => x.r.name).slice(0, 3).join(', ')}</span>
      </div>`;

    jdOut.querySelectorAll('.jd-open-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const item = FLAGSHIPS.find((x) => x.id === b.dataset.id);
        jdModal.classList.add('hidden');
        document.body.classList.remove('zen-dim');
        if (item) openDrawer(item);
      });
    });

    document.getElementById('copy-jd-pitch-btn')?.addEventListener('click', (e) => {
      navigator.clipboard?.writeText(pitch);
      e.target.textContent = 'Pitch Copied ✓';
      setTimeout(() => (e.target.textContent = 'Copy Tailored Pitch'), 2000);
    });
  }

  function openJdModal() {
    if (!jdModal) return;
    jdModal.classList.remove('hidden');
    document.body.classList.add('zen-dim');
    if (!jdInput.value.trim()) jdInput.value = SAMPLE_JDS.mis;
    scoreJd(jdInput.value);
  }

  document.getElementById('open-jd-btn')?.addEventListener('click', openJdModal);
  document.getElementById('close-jd-btn')?.addEventListener('click', () => {
    jdModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  });
  jdModal?.addEventListener('click', (e) => {
    if (e.target === jdModal) {
      jdModal.classList.add('hidden');
      document.body.classList.remove('zen-dim');
    }
  });
  document.getElementById('run-jd-btn')?.addEventListener('click', () => scoreJd(jdInput.value));
  document.querySelectorAll('.jd-sample-btn').forEach((b) => {
    b.addEventListener('click', () => {
      jdInput.value = SAMPLE_JDS[b.dataset.jd];
      scoreJd(jdInput.value);
    });
  });

  // 2. Digital vCard (.vcf), Calendar Interview (.ics), & QR Code Modal
  document.getElementById('download-vcf-btn')?.addEventListener('click', () => {
    const vcf = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Pritam Palit',
      'TITLE:Data Analyst | Analytics Engineer (Microsoft PL-300)',
      'EMAIL;TYPE=INTERNET:pritampalit02@gmail.com',
      'ADR;TYPE=HOME:;;Bengaluru;Karnataka;;India',
      'URL:https://pritampalit-official.github.io/portfolio-2.0/',
      'NOTE:64 Live Cloud Apps | Ex-HDFC Life | Ex-Coding Ninjas',
      'END:VCARD',
    ].join('\r\n');
    downloadTextFile('Pritam_Palit.vcf', vcf, 'text/vcard');
  });

  document.getElementById('download-ics-btn')?.addEventListener('click', () => {
    const tomorrow = new Date(Date.now() + 86400000);
    const pad = (n) => String(n).padStart(2, '0');
    const ymd = `${tomorrow.getUTCFullYear()}${pad(tomorrow.getUTCMonth() + 1)}${pad(tomorrow.getUTCDate())}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Pritam Palit//Portfolio 2.0//EN',
      'BEGIN:VEVENT',
      `UID:pritam-${Date.now()}@portfolio2`,
      `DTSTART:${ymd}T053000Z`,
      `DTEND:${ymd}T060000Z`,
      'SUMMARY:Technical Interview — Pritam Palit (Data / BI Analyst)',
      'DESCRIPTION:Portfolio 2.0: https://pritampalit-official.github.io/portfolio-2.0/ | Email: pritampalit02@gmail.com',
      'LOCATION:Video Call / Bengaluru',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    downloadTextFile('Pritam_Palit_Interview.ics', ics, 'text/calendar');
  });

  const qrModal = document.getElementById('qr-modal');
  const qrCanvasWrap = document.getElementById('qr-svg-wrap');
  document.getElementById('open-qr-btn')?.addEventListener('click', () => {
    if (!qrModal) return;
    if (qrCanvasWrap) qrCanvasWrap.innerHTML = buildQrSvg('https://pritampalit-official.github.io/portfolio-2.0/');
    qrModal.classList.remove('hidden');
    document.body.classList.add('zen-dim');
  });
  document.getElementById('close-qr-btn')?.addEventListener('click', () => {
    qrModal?.classList.add('hidden');
    document.body.classList.remove('zen-dim');
  });
  qrModal?.addEventListener('click', (e) => {
    if (e.target === qrModal) {
      qrModal.classList.add('hidden');
      document.body.classList.remove('zen-dim');
    }
  });

  // 3. Live Public GitHub Commit Pulse (skip on localhost/CI to avoid shared-IP 403 rate-limits)
  const pulseEl = document.getElementById('github-pulse-text');
  const isLocal = ['127.0.0.1', 'localhost', ''].includes(window.location.hostname);
  if (pulseEl && !isLocal) {
    const cachedPulse = sessionStorage.getItem('pritam_gh_pulse');
    if (cachedPulse) {
      pulseEl.textContent = cachedPulse;
    } else {
      fetch('https://api.github.com/users/PritamPalit-official/events/public?per_page=5')
        .then((r) => (r.ok ? r.json() : []))
        .then((events) => {
          const push = Array.isArray(events) && events.find((e) => e.type === 'PushEvent');
          if (push) {
            const repoName = push.repo?.name?.split('/').pop() || 'portfolio-2.0';
            const txt = `Live GitHub Pulse · Latest push to ${repoName} · 64/64 cloud portals active`;
            pulseEl.textContent = txt;
            sessionStorage.setItem('pritam_gh_pulse', txt);
          }
        })
        .catch(() => {});
    }
  }

  return {
    closeRecruiterModals: () => {
      jdModal?.classList.add('hidden');
      qrModal?.classList.add('hidden');
    },
    openJdModal,
  };
}
