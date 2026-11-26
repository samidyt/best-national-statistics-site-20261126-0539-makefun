[![Make.fun competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/samidyt/best-national-statistics-site-20261126-0539-makefun/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/samidyt/best-national-statistics-site-20261126-0539-makefun/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# NusaData — Indonesia in Numbers

A national statistics site for **Indonesia**, built for the [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) competition on make.fun.

The country's key statistics in one place — population, economy, health, education, jobs and regions — with every figure sourced and dated. It runs entirely from its own static files: no build step, no network requests, on a desktop and on a phone.

## What is inside

- **Overview** (`#/`) — headline figures for a chosen year (2020–2024), GDP growth and population charts, and the latest published indicators.
- **Population** (`#/population`) — population trend, a 2024 age pyramid, age-structure donut, largest provinces.
- **Economy** (`#/economy`) — GDP, growth, inflation, trade, and GDP by sector (donut or bars).
- **Health** (`#/health`) — life expectancy, infant mortality, stunting, health spending.
- **Education** (`#/education`) — literacy, years of schooling, enrolment by level.
- **Employment** (`#/employment`) — unemployment, labour force, youth unemployment, informal work, sectors.
- **Regions** (`#/regions`) — the ten largest provinces compared (sortable), with a province profile selector.
- **Data explorer** (`#/explorer`) — all 24 indicators in one searchable, filterable list; pick one to see its trend, chart and yearly table.
- **Indicator pages** (`#/indicator/<id>`) — one page per indicator with its trend, data table, source and related indicators.
- **Sources & method** (`#/sources`) — how figures are chosen, and every indicator's publisher and year.

Every control works: year selector, chart-type toggles (line/bars, donut/bars), province sort and selector, indicator search and category filter, sortable province table. Charts are inline SVG drawn from the data in `app/data.js` — no chart library, no CDN, no fetch.

## The figures

Real published figures, rounded for display, each with its source and year:

- **BPS — Statistics Indonesia**: population 281.6m (2024), GDP growth 5.0% (2024), inflation 1.6% (Dec 2024), unemployment 4.9% (Aug 2024), poverty 8.6% (Sep 2024), HDI 75.02 (2024), life expectancy 74.2 years (2024).
- **World Bank**: GDP US$1,396bn (2024), GDP per capita US$4,925 (2024), urban share 58.8% (2024), infant mortality 15.2 per 1,000 (2024).
- **Ministry of Health (SSGI 2024)**: stunting 19.8%.

Where publishers disagree, the national publisher (BPS) is used and the difference is noted on the site. See `app/data.js` and the Sources page for the full list.

## Run it locally

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Node 22 or later. Open `http://localhost:8080` in a desktop browser or at a phone size; the pages are hash-routed, so `#/economy`, `#/regions` and the rest all work from the same `index.html`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged). Two runs write identical bytes.

## Layout

```
main.ts                 entrypoint: copies app/ + screenshots/, writes dossier.json
serve.ts                local static server for app/ (development only)
vendor/makefun-frontend.ts   kit library, unchanged
app/
  index.html            shell: header nav, #app, footer
  style.css             the whole look (system fonts only)
  data.js               every figure, with source + year
  charts.js             inline-SVG chart builders (line, bar, hbar, donut, pyramid)
  views.js              one render function per page
  main.js               hash router, state, control wiring
screenshots/             4 real browser renders of the site (1 desktop cover,
                        1 economy page, 1 regions page, 1 phone overview)
```

## License

MIT — see [LICENSE](LICENSE).
