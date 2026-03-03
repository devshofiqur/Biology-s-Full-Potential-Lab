/* =============================================
   HELIX LABS v2 — main.js
   ============================================= */
(function () {
  'use strict';

  /* ---- Navbar sticky ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('sticky', window.scrollY > 20);
  }, { passive: true });

  /* ---- Drawer (Mobile Nav) ---- */
  const ham       = document.querySelector('.ham');
  const drawer    = document.getElementById('drawer');
  const overlay   = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');

  const openDrawer = () => {
    drawer.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
    ham.classList.add('open');
    ham.setAttribute('aria-expanded', 'true');
  };
  const closeDrawer = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    ham.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
  };

  if (ham)         ham.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (overlay)     overlay.addEventListener('click', closeDrawer);

  // close on drawer link click
  document.querySelectorAll('.drawer-link, .drawer-sub a').forEach(a => {
    a.addEventListener('click', closeDrawer);
  });

  /* ---- Drawer accordion sub-menus ---- */
  document.querySelectorAll('.drawer-link[data-sub]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const subId = link.dataset.sub;
      const sub = document.getElementById(subId);
      const isOpen = sub.style.display === 'block';
      sub.style.display = isOpen ? 'none' : 'block';
      link.querySelector('.drawer-arrow').style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });

  /* ---- Scroll Reveal ---- */
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => revealObs.observe(el));

  /* ---- Animated counters ---- */
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseFloat(el.dataset.count);
      const sfx = el.dataset.suffix || '';
      const dec = (end % 1 !== 0) ? 1 : 0;
      const dur = 1800, step = 16;
      const inc = end / (dur / step);
      let cur = 0;
      const t = setInterval(() => {
        cur += inc;
        if (cur >= end) { cur = end; clearInterval(t); }
        el.textContent = dec ? cur.toFixed(dec) + sfx : Math.floor(cur) + sfx;
      }, step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => countObs.observe(c));

  /* ---- Particles ---- */
  const pContainer = document.querySelector('.hero-particles');
  if (pContainer) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 2.5 + 1;
      p.style.cssText = `
        left:${Math.random() * 100}%;
        width:${size}px;height:${size}px;
        --drift:${(Math.random() - 0.5) * 120}px;
        animation-duration:${8 + Math.random() * 14}s;
        animation-delay:${Math.random() * 8}s;
        opacity:${Math.random() * 0.5 + 0.2};
      `;
      pContainer.appendChild(p);
    }
  }

  /* ---- Add to Cart ---- */
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Added!';
      btn.style.background = 'var(--accent)';
      btn.style.color = 'var(--bg)';
      btn.style.borderColor = 'var(--accent)';
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.cssText = '';
      }, 1600);
      const dot = document.querySelector('.cart-dot');
      if (dot) {
        dot.textContent = (parseInt(dot.textContent) || 0) + 1;
        dot.style.transform = 'scale(1.5)';
        setTimeout(() => dot.style.transform = '', 250);
      }
    });
  });

  /* ---- Newsletter form ---- */
  const nlForm = document.querySelector('.nl-form');
  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = nlForm.querySelector('input');
      const btn = nlForm.querySelector('button');
      if (!inp.value.trim()) { inp.focus(); return; }
      const orig = btn.textContent;
      btn.textContent = '✓ Subscribed!';
      btn.disabled = true;
      inp.value = '';
      setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const activeObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => activeObs.observe(s));

})();
