# Deal Radar — Real Black Friday Deals, Checked Nov 27, 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/bonzoholda/makefun-black-friday-deal-finder-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/bonzoholda/makefun-black-friday-deal-finder-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Entry for the make.fun bounty **[Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01)**.

## What it is

**Deal Radar** is a static deal-finder site listing **15 real Black Friday deals** — Apple, Sony, HP, TCL, Dyson, Shark, Ninja, KitchenAid and ecobee gear at Amazon, Best Buy and Walmart — each found and checked by hand on Black Friday itself, **Friday Nov 27, 2026, at 1:06 PM UTC (8:06 PM WIB)**.

Every deal shows:

- the product, its store, and a link to that product at the store
- the sale price, the usual price, and the saving in dollars and percent (computed from the two prices, so the maths always adds up)
- when the price was checked and the source where it was read
- an honest **“is it really a deal?” verdict**: `REAL DEAL · NEW LOW` (lowest price ever tracked), `REAL DEAL · STRONG PRICE` (a genuine cut), or `CHECK THE FINE PRINT` (the headline saving overstates it — an inflated list price or a “comparable value”)

The finder is searchable and filterable by category, store and minimum discount, sortable best-first / by discount / by saving / by price, and every deal opens a detail page with the evidence behind its verdict. It runs entirely from its own static files — no network requests, no build step — on desktop and on a phone.

## How the deals were checked

Each price was read on the store’s own page or in a deals report dated November 2026 that names the store and the price (9to5Mac’s Amazon Black Friday Week coverage, Inksight’s kitchen-deal checks, and Best Buy’s own product pages and Black Friday release). The detail page of every deal names its source and quotes the evidence. Two deals in the list carry a `CHECK THE FINE PRINT` verdict on purpose: the Shark AI Ultra robot vacuum, whose typical selling price is nearer $449.99 than its $549.99 list price, and the TCL 65-inch TV, whose $469.99 reference is Best Buy’s “comparable value”, not a was-price.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

Then open <http://localhost:8080> in a browser. No build step, no dependencies.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## Layout

- `app/index.html` — the page shell
- `app/style.css` — the whole design (system fonts, CSS only, no external assets)
- `app/deals.js` — the 15 verified deals, with store links, sources and verdict evidence
- `app/filters.js` — search, filter and sort logic
- `app/render.js` — deal cards, the detail view and the result summary
- `app/main.js` — wiring: controls, grid rendering and hash routing
- `screenshots/` — real renders of the site in a headless browser (desktop + phone)
- `main.ts` — the entrypoint that hands the site in
- `serve.ts` — a tiny static server for local testing

## License

MIT — see [LICENSE](LICENSE).
