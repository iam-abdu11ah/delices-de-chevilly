/* Filtre de catalogue : masque les produits qui ne correspondent pas à la recherche. */
(function () {
  var input = document.getElementById('q');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  if (!input || !count || !empty) return;

  var products = Array.prototype.slice.call(document.querySelectorAll('.product, .menu-item'));
  var grids = Array.prototype.slice.call(document.querySelectorAll('.grid, .menu-list'));
  var total = products.length;

  function normalize(s) {
    return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  products.forEach(function (p) {
    p.dataset.search = normalize(p.textContent);
  });

  function label(n) {
    if (n === total) return '';   // pas de compteur sans recherche
    return n + ' produit' + (n > 1 ? 's' : '') + ' sur ' + total;
  }

  function run() {
    var term = normalize(input.value.trim());
    var shown = 0;

    products.forEach(function (p) {
      var ok = term === '' || p.dataset.search.indexOf(term) !== -1;
      p.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });

    grids.forEach(function (grid) {
      var visible = grid.querySelectorAll('.product:not(.is-hidden), .menu-item:not(.is-hidden)').length;
      grid.classList.toggle('is-hidden', visible === 0);
      var head = grid.previousElementSibling;
      if (head && head.classList.contains('sub-head')) {
        head.classList.toggle('is-hidden', visible === 0);
      }
    });

    // Masquer une colonne ou un groupe entier (Boissons / Confiseries, Sandwichs crudités / chauds) s'il est vide.
    Array.prototype.forEach.call(document.querySelectorAll('.menu-col, .cat-group'), function (col) {
      col.classList.toggle('is-hidden', !col.querySelector('.product:not(.is-hidden), .menu-item:not(.is-hidden)'));
    });

    empty.style.display = shown === 0 ? 'block' : 'none';
    count.textContent = label(shown);
  }

  // La barre de recherche reste collée en haut de l'écran : si l'on tape
  // alors qu'on a défilé loin dans la liste, on remonte au début des
  // résultats (sinon ils pourraient se retrouver hors de l'écran).
  var finder = input.closest('.finder');
  var mark = document.createElement('div');
  if (finder) finder.parentNode.insertBefore(mark, finder);

  function backToResults() {
    if (!finder) return;
    var stickTop = parseFloat(getComputedStyle(finder).top) || 0;
    var target = mark.getBoundingClientRect().top + window.scrollY - stickTop + 26;
    if (window.scrollY > target) window.scrollTo({ top: target, behavior: 'instant' });
  }

  input.addEventListener('input', function () { run(); backToResults(); });
  count.textContent = label(total);
})();
