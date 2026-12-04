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

  // Waiting clock: time since you first opened the site in this tab, carried across pages.
  var start = Date.now();
  try {
    var saved = parseInt(sessionStorage.getItem('wr-start'), 10);
    if (saved && saved <= start) start = saved; else sessionStorage.setItem('wr-start', String(start));
  } catch (e) {}
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var s = Math.floor((Date.now() - start) / 1000);
    var text = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60);
    document.querySelectorAll('[data-clock]').forEach(function (el) { el.textContent = text; });
  }

  // Home: on wide screens with a mouse, an episode's portrait follows the cursor.
  function followCursor() {
    var mq = window.matchMedia('(hover: hover) and (min-width: 900px)');
    document.querySelectorAll('.ep-row').forEach(function (row) {
      var img = row.querySelector('.ep-img');
      if (!img) return;
      row.addEventListener('mousemove', function (e) {
        if (!mq.matches) return;
        img.style.setProperty('--x', (e.clientX + 24) + 'px');
        img.style.setProperty('--y', (e.clientY - img.offsetHeight / 2) + 'px');
      });
    });
  }

  // The interview files keep the non-breaking spaces from the owner's .docx files. Left as they
  // are, long runs of words cannot wrap (ragged lines, and too wide for a phone). On screen they
  // become normal spaces, except between two digits ("116 117"). The files are not changed.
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

  // Interview pages, 900 px and up: the photos from the text show in the black panel. Each one
  // takes over once you scroll past its place in the text, marked there by "← Abb. 2".
  function photoPanel() {
    var frame = document.querySelector('.ep-frame');
    var cap = document.querySelector('.ep-cap');
    if (!frame) return;
    var portrait = frame.querySelector('.is-portrait');
    var slides = {};
    var refs = [];

    document.querySelectorAll('.ep-body .photo').forEach(function (img) {
      var block = img.closest('[lang]');
      var isEn = block && block.getAttribute('lang') === 'en';
      var n = 1 + [].indexOf.call(block.querySelectorAll('.photo'), img) + 1;
      var src = img.getAttribute('src');
      if (!slides[src]) {
        var copy = document.createElement('img');
        copy.className = 'photo';
        copy.src = src;
        copy.alt = '';
        copy.loading = 'lazy';
        frame.appendChild(copy);
        slides[src] = copy;
      }
      var ref = document.createElement('p');
      ref.className = 'fig-ref';
      ref.textContent = '← ' + (isEn ? 'Fig. ' : 'Abb. ') + n + ' · ' + img.alt;
      img.parentNode.insertBefore(ref, img);
      refs.push({ el: ref, slide: slides[src] });
    });

    var current = null;
    function update() {
      var line = window.innerHeight * 0.55, active = null;
      refs.forEach(function (r) {
        if (r.el.offsetParent !== null && r.el.getBoundingClientRect().top < line) active = r;
      });
      if (active === current && current !== undefined) return;
      current = active;
      var show = active ? active.slide : portrait;
      frame.querySelectorAll('img').forEach(function (i) { i.classList.toggle('is-on', i === show); });
      refs.forEach(function (r) { r.el.classList.toggle('is-on', r === active); });
      if (cap) cap.textContent = active ? active.el.textContent.replace(/^← /, '') : '';
    }
    var queued = false;
    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; update(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('wr:lang', function () { current = undefined; update(); });
    current = undefined;
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.lang = btn.getAttribute('data-set-lang');
        try { localStorage.setItem('lang', root.lang); } catch (e) {}
        syncLangButtons();
        document.dispatchEvent(new Event('wr:lang'));
      });
    });
    syncLangButtons();
    tick();
    setInterval(tick, 1000);
    relaxSpaces();
    followCursor();
    photoPanel();
  });
})();
