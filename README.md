# Les Délices de Chevilly

Static website for *Les Délices de Chevilly*, a boulangerie-pizzeria at 14 rue du Poitou, 94550 Chevilly-Larue.

Plain HTML, CSS and JavaScript — no build step. Open `index.html` in a browser, 

or check out the deployed site on : https://iam-abdu11ah.github.io/delices-de-chevilly/index.html

or https://delices-de-chevilly.netlify.app/

## Pages

| File | Content |
|---|---|
| `index.html` | Home: cover, departments, popular items, opening hours, map, contact |
| `boulangerie.html`, `pizzas.html`, `calzones.html` | Product lists with search |
| `boissons.html` | Drinks & sweets: list rows (photo · name · price) |
| `sandwichs-chauds.html` | Sandwiches: cold crudités sandwiches (from 3.50 €) + every pizza recipe in a hot half baguette, same price, + Tenders |
| `mentions-legales.html` | Legal notice (LCEN) and personal data |

## Scripts

- `header.js` — glass header: measures its height, solid at the top of category pages, hides on scroll down on phones
- `filtre.js` — product search on the category pages
- `ouverture.js` — live “Ouvert / Fermé” status (Paris time), reads the hours from the JSON-LD block in `index.html`


---

Développé par Abdullah.
