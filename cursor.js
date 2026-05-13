// ── Shared cursor + scroll progress for all pages ─────────────

// Inject elements if not already in DOM
(function() {
  if (!document.getElementById('cursor-dot')) {
    const dot  = document.createElement('div'); dot.id  = 'cursor-dot';
    const ring = document.createElement('div'); ring.id = 'cursor-ring';
    const bar  = document.createElement('div'); bar.id  = 'scroll-progress';
    document.body.prepend(bar); document.body.prepend(ring); document.body.prepend(dot);
  }
})();

const _dot  = document.getElementById('cursor-dot');
const _ring = document.getElementById('cursor-ring');
const _bar  = document.getElementById('scroll-progress');

if (_dot && _ring) {
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function animateCursor() {
    _dot.style.left  = mx + 'px';
    _dot.style.top   = my + 'px';
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    _ring.style.left = rx + 'px';
    _ring.style.top  = ry + 'px';
    requestAnimationFrame(animateCursor);
  })();

  // Hover expand effect
  function addHover(el) {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  }
  document.querySelectorAll('a, button, input, textarea, select, .pdf-page-img, .project-card, .kpi-card, .blog-tab, .slicer-select')
    .forEach(addHover);

  // Re-apply to dynamically added elements
  const mutObs = new MutationObserver(() => {
    document.querySelectorAll('a, button, .pdf-page-img, .blog-tab')
      .forEach(el => { if (!el._cursorBound) { addHover(el); el._cursorBound = true; } });
  });
  mutObs.observe(document.body, { childList: true, subtree: true });
}

// Scroll progress bar
if (_bar) {
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
    _bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
}
