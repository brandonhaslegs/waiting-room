// Waiting Room — fontswitch.js
// A temporary tool: a menu in the bottom-left corner to try other monospace fonts for the text.
// The choice is kept in this browser (localStorage) and applies on every page. The fonts are in
// fonts/try/ (self-hosted, never from Google). Once the owner has picked one: delete this file,
// its <script> tags and fonts/try/, and set the font in --mono in styles.css.
(function () {
  var FONTS = [
    { name: 'System', label: 'system (sf mono)' },
    { name: 'JetBrains Mono', file: 'JetBrainsMono-Regular.woff2' },
    { name: 'Server Mono', file: 'ServerMono-Regular.woff2' },
    { name: 'Office Code Pro', file: 'OfficeCodePro-Regular.woff2' },
    { name: 'Lab Mono', file: 'LabMono-Regular.woff2' },
    // its ß is an empty glyph, so ß (U+00DF) is left out and comes from the system font
    { name: 'Whois Mono', file: 'WhoisMono-Regular.ttf', range: 'U+0000-00DE, U+00E0-FFFF' }
  ];
  var FALLBACK = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';
  var root = document.documentElement;

  var css = FONTS.filter(function (f) { return f.file; }).map(function (f) {
    var fmt = { woff2: 'woff2', woff: 'woff', ttf: 'truetype' }[f.file.split('.').pop()];
    return '@font-face{font-family:"' + f.name + '";src:url("fonts/try/' + f.file + '") format("' + fmt + '");' +
      (f.range ? 'unicode-range:' + f.range + ';' : '') + 'font-display:swap}';
  }).join('') +
    '.font-switch{position:fixed;left:10px;bottom:10px;z-index:50;width:38px;height:30px;display:grid;place-items:center;' +
    'background:#0b0b0b;border:1px solid var(--line);color:var(--text)}' +
    '.font-switch:hover,.font-switch:focus-within{border-color:var(--muted)}' +
    '.font-switch select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}' +
    '.site-footer{padding-left:calc(10px + 38px + 14px)}' +
    '@media print{.font-switch{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function apply(name) {
    if (name && name !== 'System') root.style.setProperty('--mono', '"' + name + '", ' + FALLBACK);
    else root.style.removeProperty('--mono');
  }
  var saved = null;
  try { saved = localStorage.getItem('font'); } catch (e) {}
  apply(saved);   // straight away, before the page is drawn

  function build() {
    var box = document.createElement('label');
    box.className = 'font-switch';
    box.innerHTML = '<span aria-hidden="true">Aa</span>';
    var sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Schrift / Font');
    FONTS.forEach(function (f) {
      var o = document.createElement('option');
      o.value = f.name;
      o.textContent = f.label || f.name.toLowerCase();
      if (f.file) o.style.fontFamily = '"' + f.name + '", ' + FALLBACK;
      sel.appendChild(o);
    });
    sel.value = saved || 'System';
    box.title = sel.value;
    sel.addEventListener('change', function () {
      apply(sel.value);
      box.title = sel.value;
      try { localStorage.setItem('font', sel.value); } catch (e) {}
    });
    box.appendChild(sel);
    document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
