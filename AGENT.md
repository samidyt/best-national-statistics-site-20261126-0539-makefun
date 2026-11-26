# AGENT.md — NusaData (best-national-statistics-site-20261126-0539)

## What this is
A make.fun bounty entry: a national statistics site for Indonesia, built as
static files under `app/` with no build step and no network requests. The
entrypoint is `main.ts` (Node 22, standard library only); it copies `app/`
and `screenshots/` to the output directory and writes `dossier.json` with
`buildDossier` from `vendor/makefun-frontend.ts` (kit copy, unchanged).

## How to run it
- Serve: `node serve.ts` → http://localhost:8080 (desktop + phone sizes).
- Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- Two runs of `main.ts` must write identical bytes (verify with `diff -r`).

## Where things live
- `app/index.html` — shell (header nav, `#app`, footer). One page, hash routes.
- `app/style.css` — the whole look. System fonts only; nothing fetched.
- `app/data.js` — every figure, each with source + reference year. The only
  place numbers live. Sources: BPS — Statistics Indonesia, World Bank,
  Ministry of Health (SSGI), United Nations (WPP 2024).
- `app/charts.js` — inline-SVG chart builders: line, bar, horizontal bar,
  donut, population pyramid. No chart library.
- `app/views.js` — one render function per page: overview, population,
  economy, health, education, employment, regions, explorer, indicator
  detail, sources, not-found.
- `app/main.js` — hash router, shared state, one delegated listener for all
  controls (year selector, chart toggles, province sort/selector, explorer
  search + category filter + indicator picker).

## Rules the site follows
- No network requests: every script, stylesheet and image is a file under
  `app/` (system fonts only). No `fetch`, no CDN, no external links that
  load anything.
- Every figure carries its source and year, on the page and in `data.js`.
  Figures are rounded published numbers; nothing is invented. Where BPS and
  the World Bank disagree, BPS is used and the difference is noted.
- Every control on every page must work. A control that does nothing is a
  bug: fix it or remove it.
- Original design, text and names. No BPS branding, no copied text or images.
- `app/index.html` ≤ 1 MiB; `app/` ≤ 16 MiB and 993 entries; screenshots 3–4,
  each ≤ 256 KiB, long side ≤ 1280 px, short side ≥ 360 px; `dossier.json`
  ≤ 1.5 MiB.

## Screenshots
Real renders of the site's own code in a headless browser (see `shots.json`
for which view each file shows): 1-overview.jpg (desktop cover),
2-economy.jpg (desktop), 3-regions.jpg (desktop), 4-overview-phone.jpg
(390 × 844). Retake them after any visual change.

## Repo
Public GitHub repo `samidyt/best-national-statistics-site-20261126-0539-makefun`,
MIT LICENSE. README carries the competition's three make.fun badge lines;
GitHub About has the bounty page as homepage and the `makefun` topic.
