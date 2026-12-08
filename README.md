# littlesystemsstudio.github.io

The Little Systems Studio website: plain HTML, CSS and JavaScript with no build step. GitHub Pages
serves the files as they are (`.nojekyll` switches Jekyll off).

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page: hero with the live level, products, about, contact |
| `products/behavior-2d/index.html` | The Behavior 2D product page (also its support page) |
| `games/index.html` | The Games tab: a grid of every `kind: "game"` product |
| `games/up-a-storey/index.html` | The Up a Storey game page (also its support page) |
| `assets/js/products.js` | **Every product and game**, in display order. `kind: "tool"` shows on the home page, `kind: "game"` on the Games page |
| `assets/js/site.js` | Theme toggle, product grid, copy-email button |
| `assets/js/level.js`, `level-data.js` | The hero's animated level, drawn from Behavior 2D's real demo NavMesh |
| `assets/css/site.css` | All styles. Colours are at the top: dark first, then light |
| `assets/fonts/` | Inter Regular and SemiBold (SIL Open Font License; see `CREDITS.md`) |
| `assets/img/` | Product art and the link-preview image |
| `404.html` | "Page not found" |
| `CREDITS.md` | Where every font and image comes from, and its licence |

## Add a product

1. Make its art: a 3:2 image, saved as WebP at 1200×800 and 640×427 in `assets/img/products/<id>/`.
2. Copy the `behavior-2d` entry in `assets/js/products.js` and change the fields. The grid follows the list's
   order; `featured: true` shows one product large at the top.
3. Give it a page: copy `products/behavior-2d/` to `products/<id>/` and rewrite it.
4. Add the page to `sitemap.xml`.

## Add a game

1. Make its art (3:2, as above) in `assets/img/games/<id>/`, plus phone screenshots at 540×1200 as WebP.
2. Add an entry to `assets/js/products.js` with `kind: "game"` and `page: "games/<id>/"`.
3. Copy `games/up-a-storey/` to `games/<id>/` and rewrite it.
4. Add the page to `sitemap.xml`.

## When a product goes live

In its `products.js` entry set `status: "available"`, change `statusText` (for example
"On the Unity Asset Store") and set `storeUrl` to the store page. The card then gets a "Get it" link. On the
product page, swap the "In review" (or "Coming soon") badge and note for a button to the store.

Never add a store link before the product is live.

## Preview locally

Any static server works, for example `python3 -m http.server`, then open the address it prints.
