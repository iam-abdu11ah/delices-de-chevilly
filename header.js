/* En-tête en verre :
   0. vert plein tout en haut de la page, verre dès qu’on défile (.is-scrolled) ;
   1. mesure sa hauteur (--head-h) pour que le haut de la page glisse dessous
      et qu'il y ait toujours une photo ou un aplat vert à flouter ;
   2. sur mobile, se cache quand on fait défiler vers le bas et réapparaît
      dès qu'on remonte (la règle CSS n’agit que sous 850px). */
(function () {
  var head = document.querySelector('.site-head');
  if (!head) return;
  var root = document.documentElement;

  // La classe sur <html> permet à la barre de recherche de remonter
  // quand l'en-tête est caché (mobile uniquement, voir style.css).
  function setHidden(b) {
    head.classList.toggle('head-hidden', b);
    root.classList.toggle('head-is-hidden', b);
  }

  function measure() {
    root.style.setProperty('--head-h', head.offsetHeight + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  // Vert plein tout en haut de la page, verre dès qu'on a défilé.
  function setScrolled() {
    head.classList.toggle('is-scrolled', window.scrollY > 4);
  }
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  // On mesure le défilement depuis le dernier changement de sens (« turn ») :
  // un défilement lent vers le haut avance de 1–3 px par image, il faut donc
  // cumuler la distance plutôt que comparer deux images successives.
  var last = window.scrollY, dir = 0, turn = last, ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY, h = head.offsetHeight;
    if (y === last) return;
    var d = y > last ? 1 : -1;
    if (d !== dir) { dir = d; turn = last; }
    last = y;
    if (y <= h) {
      setHidden(false);
    } else if (dir > 0 && y - turn > 10 && !head.contains(document.activeElement)) {
      // Ne jamais cacher l'en-tête si on y navigue au clavier.
      setHidden(true);
    } else if (dir < 0 && turn - y > 10) {
      setHidden(false);
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  head.addEventListener('focusin', function () { setHidden(false); });
})();
