# littlesystemsstudio.github.io

The Little Systems Studio website: plain HTML, CSS and JavaScript with no build step. GitHub Pages
serves the files as they are (`.nojekyll` switches Jekyll off).

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page: hero with the live level, products, about, contact |
| `products/behavior-2d/index.html` | The Behavior 2D product page (also its support page) |
| `games/index.html` | The Games & apps tab: a grid of every `kind: "game"` and `kind: "app"` product, in list order |
| `games/up-a-storey/index.html` | The Up a Storey game page (also its support page) |
| `games/bloomhour/index.html` | The Bloomhour app page (also its support page) |
| `bloomhour/privacy/index.html` | Bloomhour's privacy policy. The app links to this exact URL, so never move it |
| `bloomhour/index.html` | A short address that redirects to `games/bloomhour/` |
| `games/lamplit-car-park/index.html` | The Lamplit Car Park game page (also its support page) |
| `lamplit-car-park/privacy/index.html` | Lamplit Car Park's privacy policy. The game links to this exact URL, so never move it |
| `lamplit-car-park/index.html` | A short address that redirects to `games/lamplit-car-park/` |
| `games/honeystone/index.html` | The Honeystone game page (also its support page) |
| `honeystone/privacy/index.html` | Honeystone's privacy policy, including how to delete your data (`#deleting-your-data`, which Play Console links to). The game links to this exact URL, so never move it |
| `honeystone/index.html` | A short address that redirects to `games/honeystone/` |
| `games/slip-road/index.html`, `games/mown/index.html`, `games/teatime-sudoku/index.html` | The Slip Road, Mown and Teatime Sudoku game pages (also their support pages) |
| `slip-road/privacy/`, `mown/privacy/`, `teatime-sudoku/privacy/` | Their privacy policies. Each game links to its exact URL, so never move them |
| `slip-road/index.html`, `mown/index.html`, `teatime-sudoku/index.html` | Short addresses that redirect to each game's page |
| `games/seaside-stacks/index.html` | The Seaside Stacks game page (also its support page). Its privacy policy is at `seaside-stacks/privacy/` |
| `games/moonstile/index.html`, `moonstile/privacy/`, `moonstile/index.html` | The Moonstile app page (also its support page), its privacy policy (the app links to this exact URL, so never move it) and a short address that redirects to the app page |
| `games/puddock/index.html`, `puddock/privacy/`, `puddock/index.html` | The Puddock app page (also its support page), its privacy policy (the app links to this exact URL, so never move it) and a short address that redirects to the app page |
| `games/updraught/index.html`, `updraught/privacy/`, `updraught/index.html` | The Updraught game page (also its support page), its privacy policy (the game links to this exact URL, so never move it) and a short address that redirects to the game page |
| `games/reef-kraken/index.html` | The Reef Kraken game page (also its support page), with wide screenshots (`.shots.is-wide`) because the game is played in landscape. Its privacy policy is at `reef-kraken/privacy/` (the game links to that exact URL, so never move it), and `reef-kraken/index.html` is a short address that redirects to the game page |
| `games/nightfare/index.html`, `games/branch-line-patience/index.html`, `games/dewdrop-spider/index.html` | The NightFare, Branch Line Patience and Dewdrop Spider game pages (also their support pages). Each privacy policy is at `<id>/privacy/` (the game links to that exact URL, so never move it), and `<id>/index.html` is a short address that redirects to the game page |
| `games/buttonwise/index.html`, `games/early-saucer/index.html`, `games/stripewell/index.html`, `games/tusk-to-tide/index.html` | The Buttonwise, Early Saucer, Stripewell and Tusk to Tide game pages (also their support pages; Tusk to Tide's has wide screenshots). Their privacy policies are at `buttonwise/privacy/`, `earlysaucer/privacy/`, `stripewell/privacy/` and `tusk-and-tide/privacy/` (the games link to those exact URLs, so never move them), and the `index.html` in each of those folders is a short address that redirects to the game page |
| `assets/js/products.js` | **Every product, game and app**, in display order. `kind: "tool"` shows on the home page; `kind: "game"` and `kind: "app"` on the Games & apps page |
| `assets/js/site.js` | Theme toggle, product grid, copy-email button |
| `assets/js/level.js`, `level-data.js` | The hero's animated level, drawn from Behavior 2D's real demo NavMesh |
| `assets/css/site.css` | All styles. Colours are at the top: dark first, then light |
| `assets/fonts/` | Inter Regular and SemiBold (SIL Open Font License; see `CREDITS.md`) |
| `assets/img/` | Product, game and app art, phone screenshots and the link-preview images |
| `404.html` | "Page not found" |
| `CREDITS.md` | Where every font and image comes from, and its licence |

## Add a product

1. Make its art: a 3:2 image, saved as WebP at 1200×800 and 640×427 in `assets/img/products/<id>/`.
2. Copy the `behavior-2d` entry in `assets/js/products.js` and change the fields. The grid follows the list's
   order; `featured: true` shows one product large at the top.
3. Give it a page: copy `products/behavior-2d/` to `products/<id>/` and rewrite it.
4. Add the page to `sitemap.xml`.

## Add a game or app

Games and apps share the Games & apps tab (its address stays `games/`).

1. Make its art (3:2, saved as WebP at 1500×1000, 1200×800 and 640×427), a 1200×630 `share-1200.jpg`, and phone
   screenshots at 540×1200 as WebP, all in `assets/img/games/<id>/`. `site_images.py`, kept outside this repo, makes
   them from 1206×2622 screenshots.
2. Write the page's text in `game_pages.py`, also kept outside this repo, and run it. It writes `games/<id>/index.html`,
   the `products.js` entry, the short address at `<id>/`, the `sitemap.xml` entry and the privacy page's links back.
   The pages for Honeystone, Updraught, Buttonwise, Early Saucer, Stripewell and Tusk to Tide are edited by hand.
3. Add the page to the plain list in `games/index.html` (the `noscript` text and the footer).
4. If it has a privacy policy, publish it at `<id>/privacy/index.html` (copy `bloomhour/privacy/`, or make it with
   `privacy_md_to_html.py`, which copies `honeystone/privacy/`), link it from the page's support card and footer, and
   add `<id>/index.html` redirecting to `games/<id>/` (copy `bloomhour/index.html`). The privacy page's breadcrumb and
   footer link back to `games/<id>/`.
5. Add the page (and the privacy page) to `sitemap.xml`, and credit the images in `CREDITS.md`.

## When a product goes live

In its `products.js` entry set `status: "available"`, change `statusText` (for example
"On the Unity Asset Store") and set `storeUrl` to the store page. The card then gets a "Get it" link. On the
product page, swap the "In review" (or "Coming soon") badge and note for a button to the store.

Never add a store link before the product is live.

## Preview locally

Any static server works, for example `python3 -m http.server`, then open the address it prints.
