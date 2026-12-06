// Hero animation: a stylised race circuit with three "cars" that trade places,
// a nod to the F1 winner-prediction project. Decorative only (canvas is aria-hidden).
// Off when the user prefers reduced motion; paused when the tab is hidden or the hero is off-screen.
(function () {
  var canvas = document.querySelector('.hero-track');
  if (!canvas || !canvas.getContext) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0, h = 0, pts = [], len = 0, raf = 0, running = true, visible = true, t0 = 0;
  var cars = [
    { pos: 0.00, base: 0.040, phase: 0.0, color: '--accent' },
    { pos: 0.03, base: 0.040, phase: 2.1, color: '--car2' },
    { pos: 0.06, base: 0.040, phase: 4.2, color: '--car3' }
  ];

  function css(name, fallback) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback; }

  // Closed circuit: an ellipse bent by a few harmonics, placed on the right side of the hero
  function build() {
    var r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var hero = canvas.parentElement.getBoundingClientRect();
    var left = hero.left - r.left, right = hero.right - r.left; // hero content box inside the wide canvas
    var narrow = window.innerWidth < 720;
    var rx = narrow ? (right - left) * 0.42 : Math.min((right - left) * 0.3, 300);
    var ry = h * (narrow ? 0.3 : 0.34);
    var cx = narrow ? (left + right) / 2 : right - rx * 0.75, cy = h * (narrow ? 0.55 : 0.45);
    pts = []; len = 0;
    for (var i = 0; i <= 400; i++) {
      var a = i / 400 * Math.PI * 2;
      var k = 1 + 0.18 * Math.sin(2 * a) + 0.08 * Math.cos(3 * a + 0.6);
      var p = { x: cx + rx * Math.cos(a) * k, y: cy + ry * Math.sin(a) * (1 - 0.12 * Math.cos(2 * a)) };
      if (pts.length) len += Math.hypot(p.x - pts[pts.length - 1].x, p.y - pts[pts.length - 1].y);
      p.d = len; pts.push(p);
    }
  }

  function at(u) { // point at fraction u of the lap
    u = ((u % 1) + 1) % 1;
    var target = u * len, lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (pts[m].d < target) lo = m; else hi = m; }
    var a = pts[lo], b = pts[hi], f = (target - a.d) / ((b.d - a.d) || 1);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  }

  function drawTrack() {
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
    ctx.strokeStyle = css('--track', 'rgba(0,0,0,.08)'); ctx.lineWidth = 22; ctx.stroke();
    ctx.setLineDash([10, 12]); ctx.strokeStyle = css('--border', '#ddd'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
    var s = at(0), n = at(0.004), ang = Math.atan2(n.y - s.y, n.x - s.x) + Math.PI / 2; // start / finish line
    ctx.strokeStyle = css('--muted', '#888'); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(s.x - Math.cos(ang) * 12, s.y - Math.sin(ang) * 12); ctx.lineTo(s.x + Math.cos(ang) * 12, s.y + Math.sin(ang) * 12); ctx.stroke();
  }

  function frame(ts) {
    if (!t0) t0 = ts;
    var dt = Math.min(0.05, (ts - t0) / 1000); t0 = ts;
    ctx.clearRect(0, 0, w, h);
    drawTrack();
    var time = ts / 1000;
    cars.forEach(function (c) {
      c.pos += (c.base + 0.012 * Math.sin(time * 0.35 + c.phase)) * dt; // pace varies, so cars overtake
      var col = css(c.color, '#1f5fbf');
      for (var k = 8; k >= 0; k--) { // fading trail
        var p = at(c.pos - k * 0.0035);
        ctx.globalAlpha = k ? 0.08 * (9 - k) / 9 : 1;
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, k ? 4 : 6, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    if (running && visible) raf = requestAnimationFrame(frame);
  }

  function restart() { cancelAnimationFrame(raf); t0 = 0; if (running && visible) raf = requestAnimationFrame(frame); }
  function still() { ctx.clearRect(0, 0, w, h); drawTrack(); cars.forEach(function (c) { var p = at(c.pos); ctx.fillStyle = css(c.color, '#1f5fbf'); ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.fill(); }); }

  var resizeTimer;
  window.addEventListener('resize', function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(function () { build(); if (reduce) still(); }, 150); });
  document.addEventListener('themechange', function () { if (reduce) still(); });
  build();
  if (reduce) { still(); return; } // reduced motion: static picture of the circuit, no movement
  document.addEventListener('visibilitychange', function () { running = !document.hidden; restart(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; restart(); }).observe(canvas.parentElement);
  restart();
})();
