// Pre-paint theme & accessibility hydrator (strict CSP external script — zero FOUC)
(function () {
  try {
    var params = new URLSearchParams(window.location.search);
    var m = params.get('mood') || localStorage.getItem('atelier_mood') || 'obsidian';
    var d = document.documentElement;
    if (m === 'daylight' || m === 'slate' || m === 'oled') {
      d.dataset.preMood = m;
    }
    if (m === 'daylight') {
      d.style.backgroundColor = '#f5f2eb';
      d.style.color = '#16181d';
    } else if (m === 'slate') {
      d.style.backgroundColor = '#080d1a';
    } else if (m === 'oled') {
      d.style.backgroundColor = '#000000';
    }
    if (localStorage.getItem('atelier_compact') === '1') d.classList.add('density-compact');
    if (localStorage.getItem('atelier_hc') === '1') d.classList.add('high-contrast');
    if (localStorage.getItem('atelier_solid') === '1') d.classList.add('reduced-transparency');
  } catch (e) { /* noop */ }
})();
