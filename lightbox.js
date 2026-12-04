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
    var big = dlg.querySelector('img'), current = -1;

    // the photos on screen: each photo is in the page twice on Jonah's page, once per language
    function shown() { return imgs.filter(function (i) { return i.offsetParent !== null; }); }
    function open(img) {
      current = shown().indexOf(img);
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      if (!dlg.open) dlg.showModal();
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
      img.addEventListener('click', function () { open(img); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
      });
    });
    dlg.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
