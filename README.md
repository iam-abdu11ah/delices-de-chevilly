# Les Délices de Chevilly

Static website for *Les Délices de Chevilly*, a boulangerie-pizzeria at 14 rue du Poitou, 94550 Chevilly-Larue.

Plain HTML, CSS and JavaScript — no build step. Open `index.html` in a browser, or deploy the folder as-is to any static host (Netlify, Cloudflare Pages, GitHub Pages…).

## Pages

| File | Content |
|---|---|
| `index.html` | Home: cover, departments, popular items, opening hours, map, contact |
| `boulangerie.html`, `pizzas.html`, `calzones.html` | Product lists with search |
| `boissons.html` | Drinks & sweets: list rows (photo · name · price) |
| `sandwichs-chauds.html` | Hot sandwiches: every pizza recipe in a half baguette, same price, + Tenders |
| `mentions-legales.html` | Legal notice (LCEN) and personal data |

## Scripts

- `header.js` — glass header: measures its height, solid at the top of category pages, hides on scroll down on phones
- `filtre.js` — product search on the category pages
- `ouverture.js` — live “Ouvert / Fermé” status (Paris time), reads the hours from the JSON-LD block in `index.html`


## Photos — boissons & confiseries

Each row of `boissons.html` shows `img/produits/<name>.jpg`. Until a photo exists, a neutral placeholder is shown.
Photos: square (about 400 × 400 px), JPG, product on a plain light background. Expected file names:

```
img/produits/canette-33cl.jpg  ←  Canette 33 cl
img/produits/soda-50cl.jpg  ←  Soda 50 cl
img/produits/cristaline-aromatisee-50cl.jpg  ←  Cristaline aromatisée 50 cl
img/produits/cristaline-50cl.jpg  ←  Cristaline 50 cl
img/produits/cristaline-1-5l.jpg  ←  Cristaline 1,5 L
img/produits/cristaline-pack-6.jpg  ←  Pack de 6 Cristaline 1,5 L
img/produits/capri-sun.jpg  ←  Capri-Sun 25 cl
img/produits/sirop-50cl.jpg  ←  Sirop 50 cl
img/produits/mogu-mogu.jpg  ←  Mogu Mogu
img/produits/freez.jpg  ←  Freez
img/produits/red-bull.jpg  ←  Red Bull
img/produits/monster.jpg  ←  Monster
img/produits/bouteille-1-25l.jpg  ←  Bouteille 1,25 L
img/produits/bouteille-1-5l.jpg  ←  Bouteille 1,5 L
img/produits/coca-cola-1-5l.jpg  ←  Coca-Cola 1,5 L
img/produits/bouteille-2l.jpg  ←  Bouteille 2 L
img/produits/coca-cola-1-75l.jpg  ←  Coca-Cola 1,75 L
img/produits/kinder-bueno.jpg  ←  Kinder Bueno
img/produits/lion.jpg  ←  Lion
img/produits/mars.jpg  ←  Mars
img/produits/kit-kat.jpg  ←  Kit Kat
img/produits/snickers.jpg  ←  Snickers
img/produits/smarties.jpg  ←  Smarties
img/produits/kinder-country.jpg  ←  Kinder Country
img/produits/kinder-delice.jpg  ←  Kinder Délice
img/produits/crepe-wahou.jpg  ←  Crêpe Wahou
img/produits/tablette-chocolat.jpg  ←  Tablette de chocolat
img/produits/mentos.jpg  ←  Mentos
img/produits/hollywood.jpg  ←  Chewing-gum Hollywood
img/produits/freedent.jpg  ←  Freedent
img/produits/chupa-chups.jpg  ←  Sucette Chupa Chups
img/produits/malabar.jpg  ←  Malabar
img/produits/carambar.jpg  ←  Carambar
img/produits/chewing-gum-pasteque.jpg  ←  Chewing-gum pastèque
img/produits/fini.jpg  ←  Fini
img/produits/sucette-classique.jpg  ←  Sucette classique
img/produits/pipas.jpg  ←  Pipas
img/produits/pringles.jpg  ←  Pringles
```

---

Développé par Abdullah.
