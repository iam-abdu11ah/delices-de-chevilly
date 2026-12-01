/* En-tête en verre :
   0. vert plein tout en haut de la page, verre dès qu’on défile (.is-scrolled) ;
   1. mesure sa hauteur (--head-h) pour que le haut de la page glisse dessous
      et qu'il y ait toujours une photo ou un aplat vert à flouter ;
   2. sur mobile, se cache quand on fait défiler vers le bas et réapparaît
      dès qu'on remonte (règles CSS actives sous 950px) ;
   3. jamais caché pendant que le menu déroulant est ouvert (menu.js) ;
   4. bouton d'appel flottant (téléphones) : visible seulement pendant que l'en-tête est caché,
      et sur l'accueil seulement si l'appel de la couverture n'est plus visible. */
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

  // Navigation au clavier dans l'en-tête : on ne le cache pas. (:focus-visible
  // ignore le focus laissé par un simple toucher, ex. sur le bouton ☰.)
  function keyboardInHead() {
    try { return !!head.querySelector(':focus-visible'); }
    catch (e) { return head.contains(document.activeElement); }
  }

  function measure() {
    root.style.setProperty('--head-h', head.offsetHeight + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  // Vert plein tout en haut de la page, verre dès qu'on a défilé.
  // Accueil : tant que « Appeler pour commander » de la couverture est à l'écran,
  // le bouton flottant reste caché (.fab-hide).
  var heroCall = document.querySelector('.hero .cta');
  function setScrolled() {
    head.classList.toggle('is-scrolled', window.scrollY > 4);
    if (heroCall) {
      var r = heroCall.getBoundingClientRect();
      root.classList.toggle('fab-hide', r.bottom > 0 && r.top < window.innerHeight);
    }
  }
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });
  window.addEventListener('resize', setScrolled);

  // On mesure le défilement depuis le dernier changement de sens (« turn ») :
  // un défilement lent vers le haut avance de 1–3 px par image, il faut donc
  // cumuler la distance plutôt que comparer deux images successives.
  var last = window.scrollY, dir = 0, turn = last;
  function update() {
    var y = window.scrollY, h = head.offsetHeight;
    if (y === last) return;
    var d = y > last ? 1 : -1;
    if (d !== dir) { dir = d; turn = last; }
    last = y;
    if (y <= h) {
      setHidden(false);
    } else if (dir > 0 && y - turn > 10 && !keyboardInHead() && !head.classList.contains('open')) {
      // Ne jamais cacher l'en-tête si on y navigue au clavier.
      setHidden(true);
    } else if (dir < 0 && turn - y > 10) {
      setHidden(false);
    }
  }
  // Appel direct : les navigateurs envoient déjà au plus un « scroll » par image.
  window.addEventListener('scroll', update, { passive: true });
  head.addEventListener('focusin', function () { setHidden(false); });

  // Arrivée sur une sous-catégorie (ex. boulangerie.html#viennoiseries, depuis
  // « Les plus populaires ») : le navigateur saute au repère avant que la hauteur
  // de l'en-tête soit mesurée ; on recale une fois la page chargée.
  window.addEventListener('load', function () {
    var id = decodeURIComponent(location.hash.slice(1));
    var target = id && document.getElementById(id);
    if (!target) return;
    measure();
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
})();
