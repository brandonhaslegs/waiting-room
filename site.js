// Language: saved choice → browser language → German. Runs in <head> so the page never flashes the wrong language.
(function () {
  var lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  if (lang !== 'de' && lang !== 'en') {
    lang = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  }
  document.documentElement.lang = lang;

  function sync() {
    var current = document.documentElement.lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === current));
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-set-lang');
        document.documentElement.lang = next;
        try { localStorage.setItem('lang', next); } catch (e) {}
        sync();
      });
    });
    sync();
  });
})();
