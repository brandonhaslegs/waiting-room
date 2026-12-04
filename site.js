// Language: saved choice → browser language → German. Runs in <head> so the page never flashes the wrong language.
(function () {
  var lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  if (lang !== 'de' && lang !== 'en') {
    lang = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  }
  document.documentElement.lang = lang;
  document.documentElement.classList.add('js');

  function sync() {
    var current = document.documentElement.lang;
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === current));
    });
  }

  // The interview files keep the non-breaking spaces from the owner's .docx files. Left as they
  // are, long runs of words cannot wrap (too wide for a phone). On screen they become normal
  // spaces, except between two digits ("116 117"). The files are not changed.
  function relaxSpaces() {
    var walker = document.createTreeWalker(document.querySelector('.ep-body') || document.createElement('div'), NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf('\u00a0') === -1) continue;
      node.nodeValue = node.nodeValue.replace(/\u00a0/g, function (m, i, str) {
        return /\d/.test(str.charAt(i - 1)) && /\d/.test(str.charAt(i + 1)) ? m : ' ';
      });
    }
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
    relaxSpaces();
  });
})();
