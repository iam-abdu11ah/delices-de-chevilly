/* Menu déroulant (mobile / tablette) : ouvre et ferme la liste des rayons.
   Se ferme au clic sur un lien, au clic en dehors et avec la touche Échap. */
(function () {
  var head = document.querySelector('.site-head');
  var btn = head && head.querySelector('.menu-toggle');
  var nav = document.getElementById('menu');
  if (!btn || !nav) return;

  function setOpen(open) {
    head.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  btn.addEventListener('click', function () {
    setOpen(!head.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!head.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && head.classList.contains('open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();
