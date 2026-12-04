// Waiting Room — site script. Runs in <head>, so the page never flashes the wrong language.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Language: saved choice → browser language → German.
  var lang = null;
  try { lang = localStorage.getItem('lang'); } catch (e) {}
  if (lang !== 'de' && lang !== 'en') {
    lang = /^de\b/i.test(navigator.language || '') ? 'de' : 'en';
  }
  root.lang = lang;

  function syncLangButtons() {
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === root.lang));
    });
  }

  // The interview files keep the non-breaking spaces from the owner's .docx files. Left as they
  // are, long runs of words cannot wrap (ragged lines, and too wide for a phone). On screen they
  // become normal spaces, except between two digits ("116 117"). The files are not changed.
  function relaxSpaces() {
    var walker = document.createTreeWalker(document.querySelector('.ep-body') || document.createElement('div'), NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf(' ') === -1) continue;
      node.nodeValue = node.nodeValue.replace(/ /g, function (m, i, str) {
        return /\d/.test(str.charAt(i - 1)) && /\d/.test(str.charAt(i + 1)) ? m : ' ';
      });
    }
  }

  // Interview pages: a small caption under each photo in the text, taken from its alt text
  // ("Abb. 2 — …" / "Fig. 2 — …"). Screen readers already get the alt text, so it is hidden from them.
  function captions() {
    document.querySelectorAll('.ep-body [lang]').forEach(function (block) {
      var isEn = block.getAttribute('lang') === 'en';
      block.querySelectorAll('.photo').forEach(function (img, i) {
        if (!img.alt) return;
        var cap = document.createElement('p');
        cap.className = 'cap micro';
        cap.setAttribute('aria-hidden', 'true');
        cap.textContent = (isEn ? 'Fig. ' : 'Abb. ') + (i + 1) + ' — ' + img.alt;
        img.insertAdjacentElement('afterend', cap);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.lang = btn.getAttribute('data-set-lang');
        try { localStorage.setItem('lang', root.lang); } catch (e) {}
        syncLangButtons();
      });
    });
    syncLangButtons();
    relaxSpaces();
    captions();
  });
})();
