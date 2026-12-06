// Small decorative animations inside project cards (canvas is aria-hidden):
//  - "f1": a race circuit where three cars trade places (F1 winner prediction)
//  - "football": a pitch where the ball is passed between players and shot at goal (match prediction)
// Static frame when the user prefers reduced motion; each animation runs only while its card is on screen.
(function () {
  var canvases = document.querySelectorAll('.proj-anim');
  if (!canvases.length || !document.createElement('canvas').getContext) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function css(n, f) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f; }
  function dot(ctx, x, y, r, c, a) { ctx.globalAlpha = a == null ? 1 : a; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }

  function f1(ctx, w, h) {
    var pts = [], len = 0, cx = w / 2, cy = h / 2, rx = w * 0.4, ry = h * 0.34;
    for (var i = 0; i <= 300; i++) {
      var a = i / 300 * Math.PI * 2, k = 1 + 0.16 * Math.sin(2 * a) + 0.07 * Math.cos(3 * a + 0.6);
      var p = { x: cx + rx * Math.cos(a) * k, y: cy + ry * Math.sin(a) * (1 - 0.12 * Math.cos(2 * a)) };
      if (pts.length) len += Math.hypot(p.x - pts[pts.length - 1].x, p.y - pts[pts.length - 1].y);
      p.d = len; pts.push(p);
    }
    function at(u) {
      u = ((u % 1) + 1) % 1; var t = u * len, lo = 0, hi = pts.length - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (pts[m].d < t) lo = m; else hi = m; }
      var A = pts[lo], B = pts[hi], f = (t - A.d) / ((B.d - A.d) || 1);
      return { x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f };
    }
    var cars = [{ p: 0, ph: 0, c: '--accent' }, { p: 0.03, ph: 2.1, c: '--car2' }, { p: 0.06, ph: 4.2, c: '--car3' }];
    return function (time, dt) {
      ctx.clearRect(0, 0, w, h); ctx.lineJoin = 'round';
      ctx.beginPath(); pts.forEach(function (p, i) { if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); });
      ctx.strokeStyle = css('--track', 'rgba(0,0,0,.08)'); ctx.lineWidth = 14; ctx.stroke();
      ctx.setLineDash([6, 8]); ctx.strokeStyle = css('--border', '#ddd'); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
      cars.forEach(function (c) {
        c.p += (0.07 + 0.02 * Math.sin(time * 0.4 + c.ph)) * dt;
        var col = css(c.c, '#1f5fbf');
        for (var k = 6; k >= 0; k--) { var q = at(c.p - k * 0.005); dot(ctx, q.x, q.y, k ? 2.5 : 4.5, col, k ? 0.1 * (7 - k) / 7 : 1); }
      });
    };
  }

  function football(ctx, w, h) {
    var m = 10, players = [
      { x: 0.2, y: 0.3, c: '--accent' }, { x: 0.35, y: 0.72, c: '--accent' }, { x: 0.55, y: 0.38, c: '--accent' },
      { x: 0.45, y: 0.5, c: '--car2' }, { x: 0.7, y: 0.65, c: '--car2' }, { x: 0.8, y: 0.3, c: '--car2' }
    ];
    var route = [0, 1, 2, 'goal'], leg = 0, t = 0;
    function pos(i) { if (i === 'goal') return { x: w - m - 2, y: h / 2 + 6 * Math.sin(leg) }; return { x: m + players[i].x * (w - 2 * m), y: m + players[i].y * (h - 2 * m) }; }
    return function (time, dt) {
      var line = css('--border', '#ddd'), muted = css('--muted', '#888');
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = line; ctx.lineWidth = 1.5;
      ctx.strokeRect(m, m, w - 2 * m, h - 2 * m);
      ctx.beginPath(); ctx.moveTo(w / 2, m); ctx.lineTo(w / 2, h - m); ctx.stroke();
      ctx.beginPath(); ctx.arc(w / 2, h / 2, h * 0.16, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeRect(m, h * 0.32, w * 0.1, h * 0.36); ctx.strokeRect(w - m - w * 0.1, h * 0.32, w * 0.1, h * 0.36);
      ctx.strokeStyle = muted; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(m, h * 0.42); ctx.lineTo(m, h * 0.58); ctx.moveTo(w - m, h * 0.42); ctx.lineTo(w - m, h * 0.58); ctx.stroke();
      players.forEach(function (p, i) { var q = pos(i); dot(ctx, q.x + Math.sin(time * 1.3 + i) * 2, q.y + Math.cos(time + i) * 2, 5, css(p.c, '#1f5fbf')); });
      t += dt * (route[leg + 1] === 'goal' ? 1.6 : 1.1);
      if (t >= 1) { t = 0; leg++; if (leg >= route.length - 1) leg = 0; }
      var a = pos(route[leg]), b = pos(route[leg + 1]), e = t * t * (3 - 2 * t);
      var bx = a.x + (b.x - a.x) * e, by = a.y + (b.y - a.y) * e - Math.sin(e * Math.PI) * 8;
      dot(ctx, bx, by, 3.5, css('--text', '#111'));
    };
  }

  canvases.forEach(function (canvas) {
    var ctx = canvas.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), draw, raf = 0, last = 0, on = false;
    function setup() {
      var r = canvas.getBoundingClientRect(); canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw = (canvas.getAttribute('data-anim') === 'f1' ? f1 : football)(ctx, r.width, r.height);
      draw(0, 0);
    }
    function loop(ts) { var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; draw(ts / 1000, dt); if (on) raf = requestAnimationFrame(loop); }
    function run(v) { on = v && !reduce && !document.hidden; cancelAnimationFrame(raf); last = 0; if (on) raf = requestAnimationFrame(loop); }
    setup();
    var visible = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; run(visible); }).observe(canvas);
    else { visible = true; run(true); }
    document.addEventListener('visibilitychange', function () { run(visible); });
    document.addEventListener('themechange', function () { if (!on) draw(0, 0); });
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { setup(); run(visible); }, 150); });
  });
})();
