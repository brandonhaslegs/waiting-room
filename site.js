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
  // Home: the wordmark as big as the screen allows, scaling smoothly with it (the owner asked).
  // The words get all the height the chair, its line and the "latest interview" callout leave
  // free (the chair shrinks, within limits, so WAITING can reach across), then Archivo's width
  // axis (62% to 125%) makes WAITING run edge to edge. The callout
  // sits under the chair, or in the bottom left corner beside ROOM, whichever leaves the words
  // bigger; where the two swap they give the same size, so nothing jumps. The CSS sizes are the
  // fallback without JavaScript.
  function fitMark() {
    var mark = document.querySelector('.mark');
    if (!mark) return;
    var hero = mark.parentElement, a = mark.querySelector('.mark-a'), b = mark.querySelector('.mark-b');
    var object = hero.querySelector('.hero-object'), latest = hero.querySelector('.latest');
    var img = hero.querySelector('.hero-chair');
    var LH = 0.78, GAP = 20, MIN = 62, MAX = 125, CHAIR_MIN = 100;

    // measure with the callout under the chair and the chair at its CSS size
    hero.classList.remove('corner');
    hero.style.paddingTop = hero.style.paddingBottom = '';
    if (img) img.style.width = '';
    mark.style.fontSize = '100px';
    // Spacing set pair by pair, so the word looks evenly spaced (the owner asked: W and A, O and M
    // were loose, A and I tight). AIR is how close each pair's outlines come with no spacing, in
    // thousandths of an em, at the widths in AT (measured from the font's outlines). Each pair then
    // gets a share of one base gap that suits its shapes: straight beside straight the most,
    // round or slanted shapes less, W beside A least, since the eye judges the area between letters
    // rather than the closest point. The base grows a little as the letters get wider.
    var AT = [62, 70, 80, 90, 100, 110, 125];
    var AIR = {
      WA: [79, 89, 101, 114, 126, 134, 145], AI: [40, 49, 61, 72, 83, 83, 82],
      IT: [55, 64, 75, 86, 97, 97, 97], TI: [55, 65, 77, 89, 101, 99, 97],
      IN: [80, 94, 112, 130, 148, 148, 148], NG: [70, 80, 93, 106, 119, 119, 119],
      RO: [58, 66, 76, 86, 95, 96, 96], OO: [60, 66, 74, 82, 90, 90, 90],
      OM: [70, 80, 93, 106, 119, 119, 119]
    };
    // tuned by eye against I-T-I, which the owner found right
    var SHARE = { WA: 0.2, AI: 0.6, IT: 0.55, TI: 0.55, IN: 0.6, NG: 0.55, RO: 0.6, OO: 0.55, OM: 0.6 };
    function airAt(pair, s) {
      var t = AIR[pair];
      for (var i = 1; i < AT.length; i++) {
        if (s <= AT[i]) return (t[i - 1] + (t[i] - t[i - 1]) * (s - AT[i - 1]) / (AT[i] - AT[i - 1])) / 1000;
      }
      return t[t.length - 1] / 1000;
    }
    // each letter in its own span (once), so each pair can get its own gap
    [a, b].forEach(function (el) {
      if (el.querySelector('.ch')) return;
      var word = el.textContent;
      el.textContent = '';
      for (var i = 0; i < word.length; i++) {
        var c = document.createElement('span');
        c.className = 'ch'; c.textContent = word[i];
        el.appendChild(c);
      }
    });
    function setStretch(el, s) {
      var base = 0.042 + (s - MIN) / (MAX - MIN) * 0.025;
      el.style.fontStretch = s + '%';
      el.style.letterSpacing = '0';
      el.style.paddingRight = '';
      var chars = el.querySelectorAll('.ch');
      for (var i = 0; i < chars.length - 1; i++) {
        var pair = (chars[i].textContent + chars[i + 1].textContent).toUpperCase();
        var gap = AIR[pair] ? base * SHARE[pair] - airAt(pair, s) : -0.02;
        chars[i].style.marginRight = gap.toFixed(4) + 'em';
      }
    }
    function width(el, s) { setStretch(el, s); return el.getBoundingClientRect().width / 100; }
    var aLo = width(a, MIN), aHi = width(a, MAX), bLo = width(b, MIN), bHi = width(b, MAX);
    function stretchFor(lo, hi, r) { return Math.max(MIN, Math.min(MAX, MIN + (r - lo) / (hi - lo) * (MAX - MIN))); }
    function at(lo, hi, s) { return lo + (hi - lo) * (s - MIN) / (MAX - MIN); }
    function outer(el) {
      var m = getComputedStyle(el);
      return el.getBoundingClientRect().height + parseFloat(m.marginTop) + parseFloat(m.marginBottom);
    }

    var g = parseFloat(getComputedStyle(hero).paddingLeft);
    var W = hero.clientWidth - 2 * g;
    var header = document.querySelector('.site-header');
    // the cover fills the first screen under the header; the slideshow and the text follow below
    // measured in CSS's small viewport height, which holds still while a phone's address bar
    // slides in and out (window.innerHeight does not)
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;top:0;left:0;width:0;height:100svh;visibility:hidden';
    document.body.appendChild(probe);
    var screenH = probe.getBoundingClientRect().height || window.innerHeight;
    probe.remove();
    var H = screenH - (header ? header.offsetHeight : 0);
    var imgBox = img ? img.getBoundingClientRect() : { width: 0, height: 0 };
    var aspect = imgBox.width ? imgBox.height / imgBox.width : 1;
    var chairH = imgBox.height;
    var tagH = outer(object) - chairH;   // the line under the chair
    // under the chair the callout keeps room above it for the name; in the corner it does not
    var stackH = latest ? outer(latest) : 0, teaserH = latest ? latest.getBoundingClientRect().height : 0, teaserW = latest ? latest.getBoundingClientRect().width : 0;
    // font size that fills the height, given what sits between the words; with the callout in the
    // corner, the chair and its line must also clear the callout where it is taller than ROOM
    function byHeight(between, corner) {
      var fs = (H - g - between - 2 * GAP) / (2 * LH);
      if (corner && LH * fs < teaserH) fs = Math.min(teaserH / LH, (H - g - between - 2 * GAP - teaserH) / LH);
      return fs;
    }

    // The words as big as the room allows. Where that leaves WAITING short of the full width, the
    // chair gives way (down to CHAIR_MIN wide) until WAITING fills it at the widest setting.
    var fill = W / aHi;
    function solve(extra, corner, cap) {
      var fs = byHeight(extra + chairH, corner), ch = chairH;
      if (fs < fill) {
        var fs2 = Math.min(fill, byHeight(extra + CHAIR_MIN * aspect, corner));
        if (fs2 > fs) {
          fs = fs2;
          ch = H - g - 2 * GAP - extra - LH * fs - (corner ? Math.max(LH * fs, teaserH) : LH * fs);
        }
      }
      return { fs: Math.min(fs, cap), chair: Math.min(chairH, ch) };
    }

    // callout under the chair, or in the corner beside ROOM: whichever leaves the words bigger.
    // Both change smoothly with the screen, so the bigger of the two does too.
    var best = solve(tagH + stackH, false, W / aLo), corner = false;
    var room = W - teaserW - GAP;
    if (latest && room > 0) {
      var c = solve(tagH, true, Math.min(W / aLo, room / bLo));
      if (c.fs >= best.fs) { best = c; corner = true; }
    }
    var fs = Math.max(Math.floor(best.fs), 48);
    // Phones: WAITING fills the width at the narrowest setting and there is height to spare. The
    // chair gives some of it up (down to CHAIR_MIN) and the letters stretch upright into the rest,
    // up to 2.2 times their height (the owner asked: a poster look). Smooth: no spare, no stretch.
    var k = 1, chair = best.chair;
    if (!corner && fs >= W / aLo - 1) {
      var spare = H - g - (tagH + stackH) - chair - 2 * GAP - 2 * LH * fs;
      if (spare > 0) {
        var give = Math.max(0, Math.min(spare, chair - CHAIR_MIN * aspect));
        chair -= give;
        k = Math.min(2.2, 1 + (spare + give) / (2 * LH * fs));
      }
    }
    if (img && chair < chairH) img.style.width = (chair / aspect) + 'px';
    a.style.transform = b.style.transform = k > 1 ? 'scaleY(' + k + ')' : '';
    a.style.transformOrigin = 'left top';
    b.style.transformOrigin = 'right bottom';

    var sA = stretchFor(aLo, aHi, W / fs), sB = sA;
    if (corner && at(bLo, bHi, sB) * fs > room) sB = stretchFor(bLo, bHi, room / fs);
    hero.classList.toggle('corner', corner);
    mark.style.fontSize = fs + 'px';
    setStretch(a, sA);
    setStretch(b, sB);
    // the width axis is not quite linear: measure, and narrow the words to fit exactly
    [[a, W], [b, corner ? room : W]].forEach(function (p) {
      for (var i = 0; i < 3; i++) {
        var over = p[0].getBoundingClientRect().width - p[1];
        if (over <= 0.5) break;
        var s = parseFloat(p[0].style.fontStretch);
        if (s <= MIN) break;
        var slope = (aHi - aLo) * fs / (MAX - MIN);
        if (p[0] === b) slope = (bHi - bLo) * fs / (MAX - MIN);
        setStretch(p[0], Math.max(MIN, s - over / slope - 0.1));
      }
    });
    // the chair (and the callout, when it is under it) centred in the room between the words
    hero.style.minHeight = H + 'px';
    var band = LH * fs * k;
    hero.style.paddingTop = (band + GAP) + 'px';
    hero.style.paddingBottom = ((corner ? Math.max(band, teaserH) : band) + GAP + g) + 'px';
  }

  // The header on one line where it fits, tightened if need be; the pages drop to a line of their
  // own only where even that does not fit (the owner asked: as good as never).
  function fitNav() {
    var h = document.querySelector('.site-header');
    if (!h) return;
    h.classList.remove('tight', 'stacked');
    var items = Array.prototype.filter.call(h.children, function (e) { return e.offsetParent !== null; });
    // wrapped if one item starts below where another ends (they are centred, so tops differ)
    function wrapped() {
      var rects = items.map(function (e) { return e.getBoundingClientRect(); });
      var minBottom = Math.min.apply(null, rects.map(function (r) { return r.bottom; }));
      return rects.some(function (r) { return r.top >= minBottom - 1; });
    }
    // first try one tighter line (no bullets, smaller gaps); only then two lines
    if (wrapped()) {
      h.classList.add('tight');
      if (wrapped()) { h.classList.remove('tight'); h.classList.add('stacked'); }
    }
  }
  function fit() { fitNav(); fitMark(); }

  // Home collages: three photos scattered over each other, straight, not tilted (the owner asked).
  // Seeded from the interviewee's name (data-seed), so each collage is the same on every visit
  // and on every page. Sizes and
  // places are percentages of the collage box (1.15 wide to 1 high), so they scale with it.
  function scatterCollages() {
    document.querySelectorAll('.collage').forEach(function (box) {
      var h = 2166136261, word = box.getAttribute('data-seed') || 'x';
      for (var i = 0; i < word.length; i++) { h ^= word.charCodeAt(i); h = Math.imul(h, 16777619); }
      function rand() {   // mulberry32
        h |= 0; h = h + 0x6D2B79F5 | 0;
        var t = Math.imul(h ^ h >>> 15, 1 | h);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      }
      var BW = 1.15, BH = 1, PAD = 0.04;
      // where each photo leans: the first top left, the second right, the third low in the middle
      var slots = [[0.05, 0.08], [0.95, 0.2], [0.45, 0.95]];
      [1, 2, 3].sort(function () { return rand() - 0.5; });   // draws kept so the places stay the same
      box.querySelectorAll('.photo').forEach(function (img, i) {
        var ar = img.getAttribute('height') / img.getAttribute('width');   // height per width
        var w, hgt;
        if (ar >= 1) { hgt = (i === 0 ? 0.74 : 0.5) + rand() * 0.12; w = hgt / ar; }
        else { w = (i === 0 ? 0.78 : 0.55) + rand() * 0.12; hgt = w * ar; }
        var free = [BW - 2 * PAD - w, BH - 2 * PAD - hgt];
        var x = PAD + Math.max(0, Math.min(1, slots[i][0] + (rand() - 0.5) * 0.3)) * Math.max(0, free[0]);
        var y = PAD + Math.max(0, Math.min(1, slots[i][1] + (rand() - 0.5) * 0.3)) * Math.max(0, free[1]);
        img.style.width = (w / BW * 100) + '%';
        img.style.height = (hgt / BH * 100) + '%';
        img.style.left = (x / BW * 100) + '%';
        img.style.top = (y / BH * 100) + '%';
        rand();   // one draw per photo kept from the old tilt, so the layout stays the same
        img._area = w * hgt;
      });
      // biggest at the back, smaller ones in front, so none disappears under another
      var imgs = Array.prototype.slice.call(box.querySelectorAll('.photo'));
      imgs.sort(function (a, b) { return b._area - a._area; })
        .forEach(function (img, k) { img.style.zIndex = k + 1; });
    });
  }

  // Home slideshow: arrows step one photo at a time (shown only where the row overflows and the
  // screen has a mouse); swiping and trackpads scroll it as they are.
  function setupSlides() {
    var row = document.querySelector('.slides'), nav = document.querySelector('.slides-nav');
    if (!row || !nav) return;
    var prev = nav.querySelector('.slides-prev'), next = nav.querySelector('.slides-next');
    function update() {
      var over = row.scrollWidth > row.clientWidth + 1;
      nav.hidden = !over || !window.matchMedia('(hover: hover)').matches;
      prev.disabled = row.scrollLeft <= 1;
      next.disabled = row.scrollLeft >= row.scrollWidth - row.clientWidth - 1;
    }
    function step(dir) {
      var pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
      var x = row.scrollLeft + pad, slides = row.querySelectorAll('.slide'), target = null;
      for (var i = 0; i < slides.length; i++) {
        var left = slides[i].offsetLeft - row.offsetLeft;
        if (dir > 0 && left > x + 2) { target = left; break; }
        if (dir < 0 && left < x - 2) target = left;
      }
      if (target === null) target = dir > 0 ? row.scrollWidth : 0;
      row.scrollTo({ left: target - pad, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    row.querySelectorAll('img').forEach(function (img) { img.addEventListener('load', update); });
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    fit();
    scatterCollages();
    setupSlides();
    if (document.fonts) document.fonts.ready.then(fit);
    if (document.querySelector('.site-header')) {
      // refit with every resize, so the words scale smoothly with the window, and once more when
      // resizing stops, so the final size always wins even where frames are held back
      var frame, settle;
      window.addEventListener('resize', function () {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(fit);
        clearTimeout(settle);
        settle = setTimeout(fit, 150);
      });
    }
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-set-lang');
        document.documentElement.lang = next;
        try { localStorage.setItem('lang', next); } catch (e) {}
        sync();
        fit();   // the German pages are wider
      });
    });
    sync();
    relaxSpaces();
  });
})();
