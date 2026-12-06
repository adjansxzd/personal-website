// Progressive enhancement only: the page works without this file.
(function () {
  var root = document.documentElement;
  root.classList.add('js'); // fallback if js-flag.js failed to load
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }

  // --- Theme toggle (light / dark). Without a saved choice the system setting is used. ---
  var themeBtn = document.querySelector('.theme-toggle');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function currentTheme() { return root.getAttribute('data-theme') || (mq && mq.matches ? 'dark' : 'light'); }
  function paintThemeButton() {
    if (!themeBtn) return;
    var dark = currentTheme() === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.querySelector('.theme-label').textContent = dark ? themeBtn.getAttribute('data-label-light') : themeBtn.getAttribute('data-label-dark');
    themeBtn.setAttribute('aria-label', themeBtn.querySelector('.theme-label').textContent);
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next); store('theme', next); paintThemeButton();
      document.dispatchEvent(new CustomEvent('themechange'));
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', paintThemeButton);
    paintThemeButton();
  }

  // --- Mobile menu ---
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  function closeMenu(focusToggle) {
    nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    if (focusToggle) toggle.focus();
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && nav.classList.contains('open')) closeMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu(true); });
  }

  // --- Language links: remember the choice and keep the current section ---
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      store('lang', a.getAttribute('data-lang'));
      if (location.hash) a.setAttribute('href', a.getAttribute('href').split('#')[0] + location.hash);
    });
  });

  // --- Scroll spy: highlight the section currently on screen ---
  var links = Array.prototype.slice.call(document.querySelectorAll('#site-nav a[href^="#"]'));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
  function spy() {
    var y = window.scrollY + window.innerHeight * 0.3, active = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= y) active = s; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = sections[sections.length - 1];
    links.forEach(function (a) {
      if (a.getAttribute('href') === '#' + active.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  if (sections.length) {
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { spy(); ticking = false; }); } }, { passive: true });
    window.addEventListener('hashchange', function () { if (location.hash) history.replaceState(null, '', location.hash); });
    spy();
  }

  // --- Hero glow follows the pointer a little (desktop mouse only, motion allowed) ---
  var hero = document.querySelector('.hero');
  if (hero && window.matchMedia && matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var raf = 0, px = 0, py = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 60; py = ((e.clientY - r.top) / r.height - 0.5) * 40;
      if (!raf) raf = requestAnimationFrame(function () { hero.style.setProperty('--mx', px.toFixed(1) + 'px'); hero.style.setProperty('--my', py.toFixed(1) + 'px'); raf = 0; });
    });
    hero.addEventListener('pointerleave', function () { hero.style.setProperty('--mx', '0px'); hero.style.setProperty('--my', '0px'); });
  }

  // --- Reveal sections on scroll ---
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('visible'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  items.forEach(function (el) { io.observe(el); });
})();
