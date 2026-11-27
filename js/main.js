(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);

  // Header background on scroll
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menuBtn = $('.menu-btn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  document.querySelectorAll('.mobile-menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Active nav link
  const links = [...document.querySelectorAll('.nav-links a')];
  const io2 = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const t = document.querySelector(a.getAttribute('href')); if (t) io2.observe(t); });

  // Typing role
  const typer = $('#typer');
  const words = ['Flutter apps', 'Android apps', 'iOS apps', 'payment flows', 'real-time features', 'store releases'];
  if (typer && !reduced) {
    let w = 0, i = words[0].length, deleting = true;
    const step = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      typer.textContent = word.slice(0, i);
      let delay = deleting ? 45 : 85;
      if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
      else if (!deleting && i === words[w].length) { deleting = true; delay = 1800; }
      setTimeout(step, delay);
    };
    setTimeout(step, 2200);
  }

  // Count-up stats
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const end = Number(e.target.dataset.count), suf = e.target.dataset.suffix || '';
    if (reduced) return;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1300);
      e.target.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  counters.forEach((c) => cio.observe(c));

  // Project card spotlight (desktop only)
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.project').forEach((el) => el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  // App icons: fall back to the letter tile if an image can't load
  document.querySelectorAll('.app-icon img').forEach((img) => {
    const fail = () => img.parentElement.classList.add('no-img');
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
  });

  // Copy email
  const toast = $('#toast');
  let tt;
  const say = (m) => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2000); };
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('mulukanoorvarun2001@gmail.com'); say('Email copied'); }
    catch (_) { say('mulukanoorvarun2001@gmail.com'); }
  });

  $('#year').textContent = String(new Date().getFullYear());
})();
