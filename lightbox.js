// Waiting Room — lightbox.js
// On the interview pages every photo opens full size: click it (or tab to it and press Enter).
// Click anywhere, press Esc or the × to close it again; the arrow keys go to the next or the
// previous photo of the language you are reading. Uses <dialog>, so focus and Esc come for free.
(function () {
  function init() {
    var imgs = [].slice.call(document.querySelectorAll('.interview img.photo'))
      .filter(function (i) { return !i.closest('a'); });   // not the teaser's thumbnail
    if (!imgs.length) return;

    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.innerHTML = '<img alt="">' +
      '<button type="button" class="lightbox-close" aria-label="Schließen / Close">×</button>';
    document.body.appendChild(dlg);
    dlg.tabIndex = -1;
    var big = dlg.querySelector('img'), current = -1, byPointer = false;

    // the photos on screen: each photo is in the page twice on Jonah's page, once per language
    function shown() { return imgs.filter(function (i) { return i.offsetParent !== null; }); }
    // opened by a click or tap: no focus ring on the × now, nor on the photo when it closes
    // (a keyboard keeps both, so you can see where you are)
    function open(img, pointer) {
      if (!dlg.open) byPointer = !!pointer;
      current = shown().indexOf(img);
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      if (!dlg.open) { dlg.showModal(); if (byPointer) dlg.focus(); }
    }
    function step(d) {
      var list = shown();
      if (!list.length) return;
      current = (current + d + list.length) % list.length;
      open(list[current]);
    }

    imgs.forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.addEventListener('click', function (e) { open(img, e.detail > 0); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
      });
    });
    dlg.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () {
      if (byPointer) setTimeout(function () {
        if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      }, 0);
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
