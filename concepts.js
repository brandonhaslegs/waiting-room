// Concept switcher for the archived design concepts in concepts/1/ to concepts/4/: a small menu in
// the bottom-left corner of their pages that links to each concept's home page and back to the
// site. The site itself (concept 1 with the handwritten names, in the root folder) does not load
// it. Delete this file together with the concepts folder once they are no longer needed.
(function () {
  var me = document.currentScript;
  var root = me ? me.src.replace(/concepts\.js(\?.*)?$/, '') : '';
  var m = location.pathname.match(/\/concepts\/(\d)\//);
  var current = m ? m[1] : '4';
  var concepts = [
    ['1', 'Minimal', 'concepts/1/index.html'],
    ['2', 'Waiting room', 'concepts/2/index.html'],
    ['3', 'Posters', 'concepts/3/index.html'],
    ['4', 'Scrawl', 'concepts/4/index.html'],
    ['→', 'The site (chosen)', 'index.html']
  ];

  var css = [
    '.cx{position:fixed;z-index:2147483000;left:12px;bottom:calc(var(--cx-bottom,12px) + env(safe-area-inset-bottom,0px));',
    'font:600 12px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;text-transform:none;color:#111}',
    '.cx summary{list-style:none;display:flex;align-items:center;gap:7px;height:32px;padding:0 12px 0 10px;',
    'border-radius:999px;background:#111;color:#fff;cursor:pointer;user-select:none;',
    'box-shadow:0 0 0 1px rgb(255 255 255/.25),0 6px 20px rgb(0 0 0/.3)}',
    '.cx summary::-webkit-details-marker{display:none}',
    '.cx summary::after{content:"";width:6px;height:6px;margin-left:2px;border:solid currentColor;',
    'border-width:1.5px 1.5px 0 0;transform:translateY(2px) rotate(-45deg)}',
    '.cx[open] summary::after{transform:translateY(-2px) rotate(135deg)}',
    '.cx summary:focus-visible,.cx a:focus-visible{outline:2px solid #4b7bff;outline-offset:2px}',
    '.cx-n{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#fff;color:#111;font-size:11px}',
    '.cx ul{position:absolute;left:0;bottom:40px;min-width:190px;margin:0;padding:6px;list-style:none;',
    'border-radius:14px;background:#fff;box-shadow:0 0 0 1px rgb(0 0 0/.12),0 12px 32px rgb(0 0 0/.28)}',
    '.cx li{margin:0;padding:0}',
    '.cx a{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:9px;color:#111;text-decoration:none;font-weight:500}',
    '.cx a:hover{background:#eee;color:#111}',
    '.cx a .cx-n{background:#111;color:#fff}',
    '.cx a[aria-current="page"]{font-weight:700}',
    '.cx a[aria-current="page"]::after{content:"●";margin-left:auto;font-size:8px}',
    '@media print{.cx{display:none}}'
  ].join('');

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('details');
    box.className = 'cx';
    var label = concepts[+current - 1][1];
    var items = concepts.map(function (c) {
      return '<li><a href="' + root + c[2] + '"' + (c[0] === current ? ' aria-current="page"' : '') +
        '><span class="cx-n">' + c[0] + '</span>' + c[1] + '</a></li>';
    }).join('');
    box.innerHTML = '<summary aria-label="Concept ' + current + ' of 4: ' + label + '. Switch concept">' +
      '<span class="cx-n">' + current + '</span>Concept</summary><ul>' + items + '</ul>';
    document.body.appendChild(box);

    document.addEventListener('click', function (e) {
      if (box.open && !box.contains(e.target)) box.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box.open) { box.open = false; box.querySelector('summary').focus(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
