// Hero animation: a small "neural network" of drifting nodes that link up when close
// and lean toward the pointer. Decorative only (canvas is aria-hidden).
// Off when the user prefers reduced motion; paused when the tab is hidden or the hero is off-screen.
(function () {
  var canvas = document.querySelector('.hero-net');
  if (!canvas || !canvas.getContext) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var nodes = [], w = 0, h = 0, pointer = null, running = true, visible = true, raf = 0;
  var LINK = 120;

  function color(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#1f5fbf'; }

  function resize() {
    var r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.max(18, Math.min(60, Math.round((w * h) / 9000)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 });
    }
  }

  var accent = color('--accent');
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var upd = function () { accent = color('--accent'); };
    if (mq.addEventListener) mq.addEventListener('change', upd); else if (mq.addListener) mq.addListener(upd);
  }
  document.addEventListener('themechange', function () { accent = color('--accent'); });

  function step() {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (pointer) {
        var dx = pointer.x - n.x, dy = pointer.y - n.y, d = Math.hypot(dx, dy);
        if (d < 160 && d > 1) { n.vx += dx / d * 0.02; n.vy += dy / d * 0.02; }
      }
      n.vx *= 0.99; n.vy *= 0.99;
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    ctx.strokeStyle = accent; ctx.fillStyle = accent;
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dist = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
        if (dist < LINK) {
          ctx.globalAlpha = (1 - dist / LINK) * 0.35;
          ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 0.55;
    for (var k = 0; k < nodes.length; k++) { ctx.beginPath(); ctx.arc(nodes[k].x, nodes[k].y, 2.2, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (running && visible) raf = requestAnimationFrame(step);
  }

  function restart() { cancelAnimationFrame(raf); if (running && visible) raf = requestAnimationFrame(step); }

  var hero = canvas.parentElement;
  hero.addEventListener('pointermove', function (e) { var r = canvas.getBoundingClientRect(); pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; });
  hero.addEventListener('pointerleave', function () { pointer = null; });
  document.addEventListener('visibilitychange', function () { running = !document.hidden; restart(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; restart(); }).observe(hero);
  }
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(resize, 150); });
  resize(); restart();
})();
