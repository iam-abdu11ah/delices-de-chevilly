/* Version immersive (ordinateur) : illustrations au trait dans les marges gauche
   et droite, qui défilent à une vitesse différente de la page (parallaxe).
   Masquées quand les marges sont trop étroites, et figées si l'utilisateur
   a demandé moins d'animations (système). */
(function () {
  var CONTENT = 1180;                      // largeur du contenu (.wrap)
  var MIN_GUTTER = 110;                    // marge minimale pour afficher les dessins
  // Boulangerie et pizzeria alternées, pour ne jamais avoir deux dessins voisins du même thème.
  var ART = ['croissant', 'part-pizza', 'boule', 'sandwich-chaud', 'baguette-ble', 'pelle-pizza',
             'pain-au-chocolat', 'tomates-basilic', 'rouleau-petits-pains', 'calzone', 'epis', 'fromage', 'pizza'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var layer = document.createElement('div');
  layer.className = 'decor';
  layer.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(layer, document.body.firstChild);

  var items = [];
  function build() {
    layer.innerHTML = '';
    items = [];
    var gutter = (window.innerWidth - CONTENT) / 2;
    if (gutter < MIN_GUTTER) { layer.style.display = 'none'; return; }
    layer.style.display = '';
    var size = Math.max(170, Math.min(330, gutter * 1.15));
    var docH = document.documentElement.scrollHeight;
    var start = Math.min(700, window.innerHeight * .75);   // après la couverture
    var stepY = 400, i = 0;                                 // un dessin tous les ~400px, en alternant gauche / droite
    for (var y = start; y < docH - 200; y += stepY, i++) {
      var left = i % 2 === 0;
      var img = document.createElement('img');
      img.src = 'img/deco/deco-' + ART[i % ART.length] + '.svg';
      img.alt = '';
      img.decoding = 'async';
      img.style.width = Math.round(size * [1, .82, .92, .76][i % 4]) + 'px';   // tailles variées
      img.style.top = (y + (i % 3) * 40) + 'px';
      img.style[left ? 'left' : 'right'] = (-size * .28) + 'px';
      var turn = (left ? 1 : -1) * (8 + (i * 7) % 14);
      var speed = [0.12, -0.08, 0.18, -0.05][i % 4];     // vitesses différentes → profondeur
      layer.appendChild(img);
      items.push({ el: img, turn: turn, speed: speed });
    }
    move();
  }
  function move() {
    var y = reduce ? 0 : window.scrollY;
    for (var k = 0; k < items.length; k++) {
      var it = items[k];
      it.el.style.transform = 'translate3d(0,' + (y * it.speed).toFixed(1) + 'px,0) rotate(' + (it.turn + (reduce ? 0 : y * it.speed * .02)).toFixed(2) + 'deg)';
    }
  }
  // Appel direct : les navigateurs envoient au plus un « scroll » par image.
  window.addEventListener('scroll', move, { passive: true });
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 150); });
  window.addEventListener('load', build);
  build();
})();
