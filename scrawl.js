// Waiting Room — scrawl.js
// Writes the interviewees' names as big handwriting in SVG, stroke by stroke, scrawled over the
// layout (each name gets a seeded spot and angle, --tx --ty --rot, for the CSS). The line itself is
// clean: one plain 2px stroke on screen at any size, no wiggle and no thick-to-thin (the owner asked
// for both). Also draws the scribbled rings and boxes round some words and buttons.
//
//   <span class="scrawl" data-scrawl="jonah"><span class="vh">Jonah</span></span>
//   <span data-scribble="ring">Monate</span>      (ring | box | under)
//
// Names on the Interviews page and the home collages (inside a.episode, a.slide) write themselves each time you point at the link
// or tab to it, on screens that can hover; the CSS hides them the rest of the time, and always on
// touch screens (the owner asked). Everywhere else a name writes itself when it comes into view. People who ask their system
// for reduced motion get the finished name straight away.
//
// BOIL: when on, a written name keeps "boiling" like hand-drawn animation: 12 times a second each
// stroke and letter is drawn again a little off. The owner asked for it to be off for now. To bring
// it back, set BOIL = true and put the "stillhalten / hold still" button ([data-still]) back in the
// header of the pages with names; it stops the boil.
(function () {
  var BOIL = false;
  var NS = 'http://www.w3.org/2000/svg';
  var LINE = 2; // stroke width in screen pixels
  var rand = Math.random;
  function r(a) { return (rand() - 0.5) * 2 * a; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  // An oval drawn the way a hand draws an O: from the top, anticlockwise, round more than once.
  function oval(cx, cy, rx, ry, start, turns, shrink) {
    var pts = [], n = Math.round(26 * turns);
    for (var i = 0; i <= n; i++) {
      var a = (start - i / n * turns * 360) * Math.PI / 180, k = 1 - shrink * i / n;
      pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
    }
    return pts;
  }

  // Lowercase letters as pen strokes, in writing order, on a grid where the baseline is y = 100,
  // the x-height y = 50, ascenders reach y = 0 and descenders y = 146. 'l' = straight segments,
  // 'c' = a smooth curve through the points (a repeated point makes a sharp turn), 'd' = the dot on
  // an i or j, a short jab of the pen. w = width.
  var GLYPHS = {
    j: { w: 36, s: [['c', [[29, 52], [30, 90], [29, 122], [22, 140], [10, 145], [1, 136]]],
                    ['d', [[31, 33], [35, 28]]]] },
    o: { w: 50, s: [['c', oval(25, 76, 24, 25, -70, 1.1, 0.05)]] },
    n: { w: 48, s: [['c', [[4, 50], [5, 76], [5, 100], [5, 100], [9, 70], [19, 55], [32, 52], [41, 60], [44, 78], [45, 100]]]] },
    a: { w: 52, s: [['c', [[45, 57], [37, 49], [21, 50], [8, 62], [5, 82], [13, 98], [28, 100], [39, 90], [44, 72],
                          [46, 55], [46, 55], [46, 80], [50, 100]]]] },
    h: { w: 48, s: [['c', [[6, 0], [5, 50], [5, 100], [5, 100], [9, 70], [19, 55], [32, 52], [41, 60], [44, 78], [45, 100]]]] },
    e: { w: 46, s: [['c', [[4, 76], [22, 75], [38, 69], [40, 57], [31, 50], [15, 53], [5, 68], [5, 87], [16, 99], [31, 100], [43, 92]]]] },
    i: { w: 16, s: [['l', [[8, 52], [8, 100]]], ['d', [[8, 34], [12, 29]]]] },
    '?': { w: 60, s: [['c', [[5, 27], [12, 9], [29, 1], [48, 5], [57, 21], [51, 38], [33, 51], [28, 64], [29, 77]]],
                      ['d', [[27, 94], [31, 90]]]] }
  };

  // Scribbles round words, on a 100 × 100 box that is stretched over the word.
  var SHAPES = {
    ring: [['c', oval(50, 52, 49, 47, -160, 1.25, 0.07)]],
    box: [['l', [[3, 9], [97, 3], [96, 95], [4, 97], [2, 4], [28, 7]]]],
    under: [['c', [[0, 50], [30, 38], [64, 52], [100, 36]]]]
  };

  // Turn a stroke into points about `step` units apart.
  function densify(kind, pts, step) {
    var out = [], i, j, n, d;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      n = Math.max(2, Math.ceil(d / step));
      for (j = 0; j < n; j++) {
        var t = j / n;
        if (kind !== 'c') { out.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]); continue; }
        var t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(function (k) {
          return 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
            (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t3);
        }));
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }

  // A stroke's points and its length.
  function prepare(pts) {
    var len = 0;
    for (var i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return { pts: pts, len: len };
  }

  // A repeatable random sequence, so a name is always written with the same hand: the same letter
  // sizes and tilts on every visit. Only the boil (when on) changes.
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return function () {
      h = (h + 0x6D2B79F5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Set a word the way someone scrawls it: letters of different sizes, squashed or stretched,
  // tilted, leaning differently, crowded or apart, and off the line: the whole word drifts up or
  // down, sags or humps, and each letter sits higher or lower. The letter shapes themselves are bent
  // out of true (the same way on every visit, see seeded()), but each line stays smooth.
  var TALL = 1.08;
  function layoutWord(word) {
    var strokes = [], x = 0, hand = seeded(word), n = word.length;
    function lr(a) { return (hand() - 0.5) * 2 * a; }
    var drift = lr(0.08), bow = lr(11);
    for (var c = 0; c < n; c++) {
      var g = GLYPHS[word.charAt(c)];
      if (!g) { x += 36; continue; }
      var sy = 0.84 + hand() * 0.34, sx = sy * (0.88 + hand() * 0.24);
      var rot = lr(6) * Math.PI / 180, cx = g.w / 2, u = n > 1 ? c / (n - 1) : 0.5;
      var dy = lr(9) + x * drift + bow * Math.sin(u * Math.PI), lean = 0.12 + lr(0.07);
      var cos = Math.cos(rot), sin = Math.sin(rot), x0 = x;
      g.s.forEach(function (st) {
        var bend = st[0] === 'd' ? 0.8 : st[1].length > 14 ? 1.4 : st[0] === 'c' ? 2.2 : 3, seen = {};
        var pts = st[1].map(function (p) {
          var key = p[0] + ',' + p[1];
          if (!seen[key]) seen[key] = [p[0] + lr(bend), p[1] + lr(bend)];
          return seen[key];
        });
        var o = prepare(densify(st[0], pts, 2.5).map(function (p) {
          var px = (p[0] - cx) * sx, py = (p[1] - 100) * sy * TALL;
          var qx = px * cos - py * sin + x0 + cx * sx, qy = px * sin + py * cos + 100 + dy;
          return [qx + (100 - qy) * lean, qy];
        }));
        o.letter = c;
        strokes.push(o);
      });
      x += g.w * sx + 5 + lr(5);
    }
    return strokes;
  }

  function fmt(x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }

  var all = [];

  function make(el, strokes, o) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (o.stretch) {
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'none');
    } else {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, pad = 8;
      strokes.forEach(function (st) {
        st.pts.forEach(function (p) {
          if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0];
          if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1];
        });
      });
      svg.setAttribute('viewBox', [x0 - pad, y0 - pad, x1 - x0 + 2 * pad, y1 - y0 + 2 * pad].map(function (v) { return v.toFixed(1); }).join(' '));
    }
    // a plain line of the same width on screen however big the drawing is
    var path = document.createElementNS(NS, 'path');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', LINE);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('vector-effect', 'non-scaling-stroke');
    svg.appendChild(path);
    el.appendChild(svg);
    el.classList.add('is-drawn');
    var lift = o.stretch ? 4 : 10, total = 0;
    strokes.forEach(function (st) { total += st.len; });
    var s = {
      el: el, svg: svg, strokes: strokes, path: path, amp: o.amp, lift: lift,
      timeline: total + lift * (strokes.length - 1), dur: o.dur, visible: false, started: 0, hot: false
    };
    all.push(s);
    return s;
  }

  // One frame. `progress` < 1 while the name is being written. With BOIL on, every stroke is also
  // nudged to a new spot each frame; without it the name holds still.
  function draw(s, progress) {
    var a = s.amp, k = !BOIL ? 0 : s.hot ? 1.7 : 1, shake = {}, d = '', cursor = 0;
    // each letter jumps a little as a whole, every frame
    s.strokes.forEach(function (st) {
      if (st.letter != null && !shake[st.letter]) shake[st.letter] = [r(a.shake * k), r(a.shake * k)];
    });
    s.strokes.forEach(function (st) {
      var f = progress >= 1 ? 1 : clamp((progress * s.timeline - cursor) / st.len);
      cursor += st.len + s.lift;
      if (f <= 0) return;
      var n = st.pts.length, end = Math.max(2, Math.ceil(n * f));
      var j = shake[st.letter] || [0, 0], ox = r(a.shift * k) + j[0], oy = r(a.shift * k) + j[1];
      var pts = [], i;
      for (i = 0; i < end; i++) pts.push([st.pts[i][0] + ox, st.pts[i][1] + oy]);
      // the pen starts a little early and runs on a little past the end
      var over = Math.min(a.over, st.len * 0.06);
      // (picked once per stroke without the boil, so a still name does not flicker while it is written)
      if (BOIL || st.e0 == null) { st.e0 = rand(); st.e1 = rand(); }
      var q = pts[Math.min(3, pts.length - 1)], p = pts[0], dl = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, e = st.e0 * over;
      pts.unshift([p[0] - (q[0] - p[0]) / dl * e, p[1] - (q[1] - p[1]) / dl * e]);
      if (f === 1) {
        p = pts[pts.length - 1]; q = pts[Math.max(0, pts.length - 4)];
        dl = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1; e = st.e1 * over * 1.4;
        pts.push([p[0] + (p[0] - q[0]) / dl * e, p[1] + (p[1] - q[1]) / dl * e]);
      }
      d += 'M' + pts.map(function (v) { return fmt(v[0], v[1]); }).join('L');
    });
    s.path.setAttribute('d', d);
  }

  // Motion: on, unless the visitor asked for less motion (or, with BOIL on, pressed "Hold still").
  var still = false;
  try {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saved = BOIL ? localStorage.getItem('still') : null;
    still = saved === '1' || (saved !== '0' && reduce);
  } catch (e) {}

  var raf = 0, last = 0, FPS = 12;
  function progressOf(s, now) { return still ? 1 : clamp((now - s.started) / s.dur); }
  // a name is live while it is on screen, or, for a name that waits for the pointer, while pointed at
  function live(s) { return s.onHover ? s.on : s.visible; }
  function tick(now) {
    raf = 0;
    var writing = false, any = false;
    all.forEach(function (s) {
      if (!live(s) || s.done) return;
      any = true;
      if (!s.started) s.started = now;
      if (progressOf(s, now) < 1) writing = true;
    });
    if (!any) return;
    if (now - last >= (writing ? 1000 / 30 : 1000 / FPS) || (!BOIL && !writing)) {
      last = now;
      all.forEach(function (s) {
        if (!live(s) || s.done) return;
        var pr = progressOf(s, now);
        draw(s, pr);
        if (!BOIL && pr >= 1) s.done = true;   // written: hold still, nothing more to draw
      });
    }
    if (!BOIL && !writing) return;
    raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (still) { all.forEach(function (s) { if (live(s)) draw(s, 1); }); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  // write a name again from the first stroke
  function rewrite(s) {
    s.started = 0; s.done = false;
    draw(s, 0);
  }

  function setStill(v) {
    still = v;
    try { localStorage.setItem('still', v ? '1' : '0'); } catch (e) {}
    document.querySelectorAll('[data-still]').forEach(function (b) { b.setAttribute('aria-pressed', String(v)); });
    if (v && raf) { cancelAnimationFrame(raf); raf = 0; }
    kick();
  }

  function init() {
    document.querySelectorAll('[data-scrawl]').forEach(function (el) {
      var word = el.getAttribute('data-scrawl'), place = seeded(word + '/place');
      // where the name lands over the layout: the CSS turns these into an offset and an angle
      el.style.setProperty('--tx', place().toFixed(3));
      el.style.setProperty('--ty', place().toFixed(3));
      el.style.setProperty('--rot', ((place() - 0.5) * 14).toFixed(1) + 'deg');
      make(el, layoutWord(word), {
        amp: { shift: 1.2, over: 4, shake: 1.6 },
        dur: 1500
      });
    });
    document.querySelectorAll('[data-scribble]').forEach(function (el) {
      var shape = SHAPES[el.getAttribute('data-scribble')];
      if (!shape) return;
      make(el, shape.map(function (st) { return prepare(densify(st[0], st[1], 2)); }), {
        stretch: true,
        amp: { shift: 1.2, over: 5, shake: 0 },
        dur: 700
      });
    });

    // Arrived by clicking a name that was just written: show it here finished, not written again.
    var written = null;
    try { written = sessionStorage.getItem('scrawl-written'); sessionStorage.removeItem('scrawl-written'); } catch (e) {}
    if (written) all.forEach(function (s) {
      if (s.el.getAttribute('data-scrawl') === written && !s.el.closest('a')) { draw(s, 1); s.done = true; }
    });

    // Names further down write themselves when you reach them (and, with BOIL on, only what is on
    // screen boils).
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          all.forEach(function (s) { if (s.el === en.target) s.visible = en.isIntersecting; });
        });
        kick();
      }, { rootMargin: '80px' });
      all.forEach(function (s) { io.observe(s.el); });
    } else {
      all.forEach(function (s) { s.visible = true; });
    }

    // A name inside a link (a row on the Interviews page, a collage on the home page) waits for the
    // pointer, on screens that can hover:
    // pointing at the link, or tabbing to it, writes the name again. (With BOIL on, it also shakes
    // harder while pointed at.)
    // The name is written from the point where the pointer came into the link (kept on screen);
    // tabbing to it uses the name's seeded spot.
    var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    function atPointer(s, link, e) {
      var r = link.getBoundingClientRect(), w = s.el.offsetWidth, h = s.el.offsetHeight;
      var vw = document.documentElement.clientWidth;
      var x = e.clientX - r.left - w * 0.06, y = e.clientY - r.top - h * 0.45;
      x = Math.max(8 - r.left, Math.min(x, vw - r.left - w - 8));
      // a home collage sits beside the next one, in a row that clips what sticks out: keep its
      // name inside its own collage
      if (link.classList.contains('slide')) {
        var box = s.el.parentNode.getBoundingClientRect();
        x = Math.max(8, Math.min(x, box.width - w - 8));    // 8px for its slight tilt
        y = Math.max(8, Math.min(y, box.height - h - 8));
      }
      s.el.style.setProperty('--px', x.toFixed(0) + 'px');
      s.el.style.setProperty('--py', y.toFixed(0) + 'px');
      s.el.classList.add('at-pointer');
    }
    all.forEach(function (s) {
      var link = s.el.closest('a');
      if (!link) return;
      if (canHover && link.matches('.episode, .slide')) { s.onHover = true; s.path.setAttribute('d', ''); }
      // touch screens: the CSS hides the list's names, so following the link has seen no name
      // written (the home collages show theirs, written as they come into view)
      if (!canHover && link.classList.contains('episode')) s.unseen = true;
      // Pointer and keyboard focus are tracked apart, so the name is written only when the link
      // first becomes active: clicking a row you already point at (which also focuses it) does
      // not start it over.
      var hovered = false, focused = false;
      function update(e) {
        var active = hovered || focused;
        s.hot = active;
        if (!s.onHover) return;
        if (active && !s.on) {
          if (e.type === 'mouseenter') atPointer(s, link, e); else s.el.classList.remove('at-pointer');
          s.on = true; rewrite(s); kick();
        } else if (!active) s.on = false;
      }
      link.addEventListener('mouseenter', function (e) { hovered = true; update(e); });
      link.addEventListener('mouseleave', function (e) { hovered = false; update(e); });
      link.addEventListener('focus', function (e) { focused = true; update(e); });
      link.addEventListener('blur', function (e) { focused = false; update(e); });
      // Following the link after seeing the name written: the page it opens shows that name
      // already written instead of writing it a second time.
      link.addEventListener('click', function () {
        if (!s.unseen && (s.onHover ? s.on : s.visible)) {
          try { sessionStorage.setItem('scrawl-written', s.el.getAttribute('data-scrawl')); } catch (e) {}
        }
      });
    });

    document.querySelectorAll('[data-still]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(still));
      b.addEventListener('click', function () { setStill(!still); });
    });
    kick();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
