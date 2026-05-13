// ══════════════════════════════════════════════════════════════
//  Portfolio Script — Premium Interactions
// ══════════════════════════════════════════════════════════════

// ── Custom Cursor ──────────────────────────────────────────────
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
if (cursorDot && cursorRing) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animateCursor() {
    cursorDot.style.left  = mx + 'px';
    cursorDot.style.top   = my + 'px';
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateCursor);
  })();
  document.querySelectorAll('a, button, .project-card, .skill-card, .slicer-select, input, textarea')
    .forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

// ── Particle canvas ────────────────────────────────────────────
const canvas = document.getElementById('heroCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);
  for (let i = 0; i < 90; i++) particles.push({
    x: Math.random()*2000, y: Math.random()*900,
    vx: (Math.random()-.5)*0.35, vy: (Math.random()-.5)*0.35,
    r: Math.random()*1.6+0.4, a: Math.random()*0.5+0.1
  });
  function drawParticles() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(99,179,255,${p.a})`; ctx.fill();
    });
    for(let i=0;i<particles.length;i++) for(let j=i+1;j<particles.length;j++){
      const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){ ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y);
        ctx.strokeStyle=`rgba(37,99,235,${0.12*(1-d/120)})`; ctx.lineWidth=0.6; ctx.stroke(); }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

// ── Typed.js hero role ─────────────────────────────────────────
if (typeof Typed !== 'undefined' && document.getElementById('typed-role')) {
  new Typed('#typed-role', {
    strings: ['Data Analyst', 'BI Analyst', 'Business Analyst', 'Python Developer', 'SQL Expert'],
    typeSpeed: 65, backSpeed: 35, backDelay: 1800, loop: true, smartBackspace: true
  });
}

// ── Scroll Progress Bar ────────────────────────────────────────
const progressBar = document.getElementById('scroll-progress');
function updateProgress() {
  if (!progressBar) return;
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}

// ── Nav: scroll effect + active section ───────────────────────
const nav     = document.getElementById('nav');
const backTop = document.getElementById('backTop');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

function updateNav() {
  const y = window.scrollY;
  if (nav) { y > 60 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled'); }
  if (backTop) { y > 400 ? backTop.classList.add('show') : backTop.classList.remove('show'); }

  // Active section detection
  let current = '';
  sections.forEach(sec => {
    if (y >= sec.offsetTop - 130) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  updateProgress();
}
window.addEventListener('scroll', updateNav, { passive: true });

// ── Mobile menu ────────────────────────────────────────────────
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const isOpen = links.getAttribute('data-open') === 'true';
  if (!isOpen) {
    links.style.cssText = 'display:flex;flex-direction:column;position:absolute;top:68px;left:0;right:0;background:rgba(5,11,24,0.98);padding:20px 24px;gap:18px;border-bottom:1px solid rgba(99,179,255,0.12);z-index:999;';
    links.setAttribute('data-open','true');
  } else {
    links.style.display = 'none'; links.setAttribute('data-open','false');
  }
}

// ── Animated Number Counters ───────────────────────────────────
function animateCounter(el) {
  const target   = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0');
  const suffix   = el.dataset.suffix !== undefined ? el.dataset.suffix : (Number.isInteger(target) ? '' : '');
  const duration = 1400;
  const start    = performance.now();
  function update(now) {
    const t   = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3); // ease-out cubic
    const val  = target * ease;
    el.textContent = val.toFixed(decimals) + (suffix || '');
    if (t < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ── Scroll Reveal + Counter trigger ───────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

// Counters in hero (trigger once hero stats come into view)
const statEls = document.querySelectorAll('[data-count]');
let countersRan = false;
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !countersRan) {
      countersRan = true;
      statEls.forEach(el => animateCounter(el));
    }
  });
}, { threshold: 0.3 });
if (statEls.length) counterObs.observe(statEls[0].closest('.hero-stats') || statEls[0]);

// ── Skill bar animation ────────────────────────────────────────
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-card').forEach(c => barObs.observe(c));

// ── Contact form ───────────────────────────────────────────────
function submitForm(e) {
  e.preventDefault();
  const btn     = document.getElementById('formBtn');
  const name    = document.getElementById('formName').value;
  const email   = document.getElementById('formEmail').value;
  const subject = document.getElementById('formSubject').value;
  const message = document.getElementById('formMessage').value;
  btn.textContent = 'Sending…'; btn.disabled = true;
  const mailto = `mailto:nihalparakkottu@gmail.com?subject=${encodeURIComponent((subject||'Portfolio Contact')+' — from '+name)}&body=${encodeURIComponent('From: '+name+'\nEmail: '+email+'\n\n'+message)}`;
  window.location.href = mailto;
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    btn.textContent = 'Send Message ✉️'; btn.disabled = false;
  }, 800);
}

// ── 3D Tilt Effect on Project Cards ───────────────────────────
function initTilt() {
  document.querySelectorAll('.project-card, .service-card').forEach(card => {
    // Inject glare element
    if (!card.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      card.appendChild(glare);
    }
    const glare = card.querySelector('.tilt-glare');
    const isService = card.classList.contains('service-card');
    const MAX_TILT = isService ? 8 : 12; // degrees
    const MAX_LIFT = isService ? 10 : 16; // px

    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotX   = ((y - cy) / cy) * -MAX_TILT;
      const rotY   = ((x - cx) / cx) *  MAX_TILT;

      card.style.transform    = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-${MAX_LIFT}px)`;
      card.style.transition   = 'transform 0.08s linear, border-color 0.4s, box-shadow 0.4s';

      // Move glare to mouse position
      glare.style.background  = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.13) 0%, transparent 65%)`;
      glare.style.opacity     = '1';

      // Dynamic shadow follows tilt
      const sx = (-rotY * 1.8).toFixed(1);
      const sy = ( rotX * 1.8).toFixed(1);
      card.style.boxShadow    = `${sx}px ${sy}px 40px rgba(0,0,0,0.45), 0 0 50px rgba(37,99,235,0.12)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform    = '';
      card.style.transition   = 'transform 0.55s cubic-bezier(0.23,1,0.32,1), border-color 0.4s, box-shadow 0.4s';
      card.style.boxShadow    = '';
      glare.style.opacity     = '0';
    });
  });
}

// Run tilt after a tiny delay so all cards are rendered
setTimeout(initTilt, 300);

