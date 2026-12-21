// Zero-flicker synchronous hydration before first paint (CSP 'self' safe)
try {
  const m = localStorage.getItem('atelier_mood');
  if (m === 'daylight') document.documentElement.dataset.preMood = 'daylight';
  else if (m === 'slate' || m === 'oled') document.documentElement.dataset.preMood = m;
  if (localStorage.getItem('atelier_contrast') === '1') document.documentElement.classList.add('high-contrast-pre');
  if (localStorage.getItem('atelier_compact') === '1') document.documentElement.classList.add('compact-pre');
} catch { /* ignore */ }
