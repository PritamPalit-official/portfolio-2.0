// Portfolio 2.0 v17.0 — Procedural Audio DSP Studio, Safe Archive CSV Export, Flagship Dossier & Native Share

import { sanitizeCsvCell } from './security_utils.js?v=17';

export function initAudioAndRecruiterStudio({ FLAGSHIPS, getAllRepos, announce }) {
  // 1. Download Complete 6-Flagship Markdown Architecture Dossier (#412)
  document.getElementById('dl-dossier-btn')?.addEventListener('click', () => {
    const md = [
      '# Pritam Palit — Portfolio 2.0 Flagship Architecture Dossier',
      'Contact: pritampalit02@gmail.com | Bengaluru, IN | Microsoft PL-300 Certified\n',
      ...FLAGSHIPS.map((f, i) => [
        `## 0${i + 1}. ${f.title} (${f.pin})`,
        `- **Impact:** ${f.metric}`,
        `- **Summary:** ${f.summary}`,
        `- **Key Decision:** ${f.decision}`,
        `- **Stack:** ${f.stack.join(', ')}`,
        `- **Repo:** ${f.links.repo}`,
        f.links.streamlit ? `- **Live App:** ${f.links.streamlit}` : '',
        '',
      ].filter(Boolean).join('\n')),
    ].join('\n');
    const a = document.createElement('a');
    a.href = `data:text/markdown;charset=utf-8,${encodeURIComponent(md)}`;
    a.download = 'Pritam_Palit_Architecture_Dossier.md';
    a.click();
    window.showAtelierToast?.('Downloaded Architecture Dossier (.md) ✓');
  });

  // 2. Export Filtered 64-Repo Catalog as Structured Formula-Safe CSV (#433)
  document.getElementById('export-archive-csv-btn')?.addEventListener('click', () => {
    const repos = getAllRepos?.() || [];
    const csv = [
      'name,description,github_url,live_app_url',
      ...repos.map((r) => [sanitizeCsvCell(r.name), sanitizeCsvCell(r.description), sanitizeCsvCell(r.url), sanitizeCsvCell(r.homepageUrl)].join(',')),
    ].join('\n');
    const a = document.createElement('a');
    a.href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    a.download = 'Pritam_Palit_64_Cloud_Repositories.csv';
    a.click();
    window.showAtelierToast?.(`Exported ${repos.length} Repositories to CSV ✓`);
  });

  // 3. Randomize Governance Interview Question Drill (#420)
  document.addEventListener('click', (e) => {
    if (!e.target.closest?.('#qa-random-btn')) return;
    const items = Array.from(document.querySelectorAll('#governance-stage .qa-item'));
    if (!items.length) return;
    items.forEach((d) => (d.open = false));
    const pick = items[Math.floor(Math.random() * items.length)];
    pick.style.display = '';
    pick.open = true;
    pick.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.playAtelierChime?.(660);
    announce?.('Loaded random interview question drill');
  });

  // 4. Native Web Share API inside QR / Contact Actions (#467)
  document.getElementById('native-share-btn')?.addEventListener('click', async () => {
    const payload = {
      title: 'Pritam Palit · Portfolio 2.0 — Data & BI Architect',
      text: '64/64 live data analytics, dbt, Power BI (PL-300) & Causal ML systems.',
      url: 'https://pritampalit-official.github.io/portfolio-2.0/',
    };
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch { /* fallback to clipboard */ }
    }
    navigator.clipboard?.writeText(payload.url);
    window.showAtelierToast?.('Copied Portfolio URL to Clipboard ✓');
  });

  // 5. Procedural Metric Curve Sonification (pure WebAudio synthesis) (#380)
  document.getElementById('sonify-metrics-btn')?.addEventListener('click', () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const t = ctx.currentTime + idx * 0.13;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.03, t + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      window.showAtelierToast?.('Playing Portfolio Metric Progression ♪');
      setTimeout(() => ctx.close().catch(() => {}), 1400);
    } catch { /* ignore */ }
  });

  // 6. Service Worker Seamless Update Notification (#459)
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.showAtelierToast?.('New Atelier Build Active ✓');
    });
  }
}
