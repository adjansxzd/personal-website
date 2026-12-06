// Loaded synchronously in <head>: sets the "js" class and the saved theme before first paint (no flash).
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark' || t === 'light') root.setAttribute('data-theme', t);
  } catch (e) { /* storage blocked: follow the system theme */ }
})();
