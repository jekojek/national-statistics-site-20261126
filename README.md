[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/jekojek/national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/jekojek/national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Nusantara Numbers

**Indonesia in numbers, clearly.** A fast, fully offline national statistics
site for Indonesia — built for the make.fun bounty
[best-national-statistics-site-20261126-0539](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

Five pages, no build step, no network at runtime:

- **Overview** — 8 headline indicators (population, GDP, income per person,
  growth, inflation, unemployment, poverty, life expectancy), GDP growth
  2015–2024, and income per person 2015–2024.
- **Economy** — total GDP 2015–2024 with a working bar/line toggle, sector
  mix donut, employment by sector, trade and investment figures.
- **People** — age structure, the 10 largest provinces, wellbeing figures.
- **Compare** — Indonesia vs five ASEAN neighbours (Vietnam, Philippines,
  Thailand, Malaysia, Singapore) on four indicators, with a working
  indicator switch that re-ranks the chart and the table.
- **Data** — the full table of 26 indicators, sortable, every figure with
  its source and year, plus a sources-and-method note.

## Data

Every figure is real and cited. Sources: World Bank World Development
Indicators, BPS — Statistics Indonesia, International Labour Organization,
CIA World Factbook. Most figures are for 2024, the latest year with complete
data. Data checked 27 November 2026. The dataset is embedded in
`app/data.js` — the site makes zero network requests, has no trackers, and
works fully offline.

## Run it

```sh
node serve.ts            # serves app/ on http://127.0.0.1:8901
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored builder
(`vendor/makefun-frontend.ts`, unchanged).

## Screenshots

Taken with headless Chromium (`tools/shots.mjs`, Playwright) — see
`shots.json` for which views. The first screenshot is the cover; one is a
390×844 phone view.

## License

MIT. The statistics shown belong to their sources (see the Data page);
the site's own code and text are original.

New to make.fun? Sign up with referral code `xesesfrd`.
