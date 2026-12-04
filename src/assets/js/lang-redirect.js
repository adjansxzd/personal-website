// Root page: send the visitor to their saved or browser language (default: Russian).
(function () {
  var supported = ['kk', 'ru', 'en'], lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) { /* storage blocked */ }
  if (supported.indexOf(lang) < 0) {
    var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    lang = prefs.filter(function (l) { return supported.indexOf(l) >= 0; })[0] || 'ru';
  }
  location.replace(lang + '/index.html');
})();
