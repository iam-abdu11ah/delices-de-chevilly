# Les Délices de Chevilly

Static website for *Les Délices de Chevilly*, a boulangerie-pizzeria at 14 rue du Poitou, 94550 Chevilly-Larue.

Plain HTML, CSS and JavaScript — no build step. Open `index.html` in a browser, or deploy the folder as-is to any static host (Netlify, Cloudflare Pages, GitHub Pages…).

## Pages

| File | Content |
|---|---|
| `index.html` | Home: cover, departments, popular items, opening hours, map, contact |
| `boulangerie.html`, `pizzas.html`, `paninis.html`, `calzones.html` | Product lists with search |
| `mentions-legales.html` | Legal notice (LCEN) and personal data |

## Scripts

- `header.js` — glass header: measures its height, solid at the top of category pages, hides on scroll down on phones
- `filtre.js` — product search on the category pages
- `ouverture.js` — live “Ouvert / Fermé” status (Paris time), reads the hours from the JSON-LD block in `index.html`


---

Développé par Abdullah.
