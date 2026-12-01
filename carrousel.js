/* Bande « Les plus populaires » : flèches ← → (ordinateur).
   Fait défiler d'une carte ; désactive la flèche quand on est au bout. */
(function () {
  var track = document.getElementById('populaires');
  if (!track) return;
  var btns = document.querySelectorAll('.scroll-btn[aria-controls="populaires"]');

  function step() {
    var card = track.querySelector('.pop-card');
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
  }
  function update() {
    var max = track.scrollWidth - track.clientWidth - 2;
    btns.forEach(function (b) {
      b.disabled = b.dataset.dir === '-1' ? track.scrollLeft <= 2 : track.scrollLeft >= max;
    });
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: 'smooth' });
    });
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
