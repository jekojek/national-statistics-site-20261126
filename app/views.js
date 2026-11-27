// Nusantara Numbers — page views.
//
// Five pages, each one job: Overview (the dashboard), Economy, People,
// Compare (Indonesia vs five ASEAN neighbours), and Data (every figure with
// its source and year). Views are pure functions of the data in data.js plus
// a small state object passed in by main.js; main.js owns all clicks.

import { KPIS, GDP_GROWTH, GDP_PER_CAPITA, GDP_TOTAL, SECTORS, JOBS, AGE_GROUPS, PROVINCES, NEIGHBOURS, INDICATORS, SOURCES, META } from "./data.js";
import { barChart, lineChart, donutChart, hbarChart, PALETTE } from "./charts.js";

function sourceNote(source, year) {
  return `<p class="src">Source: ${source} · ${year}</p>`;
}

function kpiCards() {
  return KPIS.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-sub">${k.change}</p>
      <p class="kpi-src">${k.source} · ${k.year} — ${k.note}</p>
    </article>`).join("");
}

export function viewOverview() {
  const growth = GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.value }));
  const perCapita = GDP_PER_CAPITA.map((d) => ({ label: String(d.year), value: d.value }));
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · Indonesia</p>
    <h1>Indonesia in numbers, clearly.</h1>
    <p class="lede">One page for the figures that matter — population, the economy,
    work, and wellbeing — each one traced to its source and year. No account,
    no ads, no waiting: the data is on this page.</p>
    <p class="hero-meta">${META.vintage} Data checked ${META.updated}.</p>
  </section>

  <section class="kpi-grid" aria-label="Key indicators">${kpiCards()}</section>

  <section class="grid-2">
    <article class="card">
      <h2>Growth, year by year</h2>
      <p class="card-sub">Real GDP growth, % per year. The 2020 dip is the pandemic;
      growth has run at about 5% every year since.</p>
      ${barChart(growth, { fmt: (v) => (v > 0 ? "+" : "") + v.toFixed(1) + "%" })}
      ${sourceNote("World Bank WDI", "2015–2024")}
    </article>
    <article class="card">
      <h2>Income per person, climbing</h2>
      <p class="card-sub">GDP per capita, current US$. It has risen by almost half
      in ten years — from $3,332 in 2015 to $4,925 in 2024.</p>
      ${lineChart(perCapita, {})}
      ${sourceNote("World Bank WDI", "2015–2024")}
    </article>
  </section>

  <section class="card">
    <h2>At a glance</h2>
    <p class="card-sub">The five numbers most people come here for.</p>
    <table class="facts">
      <tbody>
        <tr><th>People</th><td>283.5 million — the world's 4th most populous country</td><td class="src-cell">World Bank WDI, 2024</td></tr>
        <tr><th>Economy</th><td>$1.40 trillion — the 16th largest economy, and the largest in Southeast Asia</td><td class="src-cell">World Bank WDI, 2024</td></tr>
        <tr><th>Income</th><td>$4,925 per person ($16,472 at purchasing-power parity)</td><td class="src-cell">World Bank WDI, 2024</td></tr>
        <tr><th>Work</th><td>143.1 million people in the labour force; unemployment 3.3% (ILO) / 4.9% (BPS)</td><td class="src-cell">CIA Factbook; ILO; BPS, 2024</td></tr>
        <tr><th>Poverty</th><td>8.57% — 24.06 million people, the lowest rate BPS has ever recorded</td><td class="src-cell">BPS, Sep 2024</td></tr>
      </tbody>
    </table>
  </section>

  <section class="card sources-strip">
    <h2>Where the numbers come from</h2>
    <p>Every figure on this site names its source and year. The main sources are the
    World Bank's World Development Indicators, BPS — Statistics Indonesia, the
    International Labour Organization, and the CIA World Factbook. The full list,
    with what each source covers, is on the <a href="#/data">Data page</a>.</p>
  </section>`;
}

export function viewEconomy(state) {
  const type = state.economyChart || "bar";
  const total = GDP_TOTAL.map((d) => ({ label: String(d.year), value: d.value }));
  const sectorSlices = SECTORS.map((s, i) => ({
    name: s.name, share: s.share,
    color: [PALETTE.TEAL, PALETTE.AMBER, PALETTE.SAGE][i],
  }));
  const chart = type === "line"
    ? lineChart(total, { fmt: (v) => "$" + v.toLocaleString("en-US") + "B" })
    : barChart(total, { fmt: (v) => "$" + v.toLocaleString("en-US") + "B" });
  return `
  <section class="page-head">
    <p class="eyebrow">Economy</p>
    <h1>A $1.4 trillion economy, growing at 5%.</h1>
    <p class="lede">Indonesia is the 16th largest economy in the world and the largest
    in Southeast Asia. Services are now the biggest sector, industry is close
    behind, and agriculture still employs more than a quarter of workers.</p>
  </section>

  <section class="card">
    <div class="card-head">
      <div>
        <h2>Total output, 2015–2024</h2>
        <p class="card-sub">GDP in current US dollars, billions. Output nearly doubled
        in a decade, with one pandemic year in between.</p>
      </div>
      <div class="toggle" role="group" aria-label="Chart type">
        <button data-economy-chart="bar" class="${type === "bar" ? "active" : ""}">Bars</button>
        <button data-economy-chart="line" class="${type === "line" ? "active" : ""}">Line</button>
      </div>
    </div>
    ${chart}
    ${sourceNote("World Bank WDI", "2015–2024")}
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>What the economy is made of</h2>
      <p class="card-sub">Value added by sector, % of GDP, 2024. The shares do not sum
      to 100% — the remainder is net taxes on products.</p>
      <div class="donut-wrap">
        ${donutChart(sectorSlices, { centreTop: "$1.40T", centreBottom: "GDP, 2024" })}
        <ul class="legend">
          ${SECTORS.map((s, i) => `<li><span class="swatch" style="background:${[PALETTE.TEAL, PALETTE.AMBER, PALETTE.SAGE][i]}"></span><strong>${s.name} — ${s.share}%</strong><br><span class="legend-note">${s.note}</span></li>`).join("")}
        </ul>
      </div>
      ${sourceNote("World Bank WDI", "2024")}
    </article>
    <article class="card">
      <h2>Where people work</h2>
      <p class="card-sub">Employment by sector, % of workers. Services employ half the
      workforce; agriculture still employs more than one in four.</p>
      ${hbarChart(JOBS.map((j) => ({ name: j.name, value: j.share })), { fmt: (v) => v.toFixed(1) + "%" })}
      ${sourceNote("CIA World Factbook", "2024 est.")}
      <h3 class="mini-head">Trade and investment</h3>
      <table class="facts">
        <tbody>
          <tr><th>Exports of goods &amp; services</th><td>22.2% of GDP</td><td class="src-cell">CIA Factbook, 2024 est.</td></tr>
          <tr><th>Foreign direct investment</th><td>$24.2 billion net inflows</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>Consumer inflation</th><td>2.3% a year</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>GDP per person (PPP)</th><td>$16,472</td><td class="src-cell">World Bank WDI, 2024</td></tr>
        </tbody>
      </table>
    </article>
  </section>`;
}

export function viewPeople() {
  return `
  <section class="page-head">
    <p class="eyebrow">People</p>
    <h1>283.5 million people, most of them young.</h1>
    <p class="lede">Indonesia is the world's fourth most populous country and the
    third largest democracy. More than half of all Indonesians live on Java —
    an island about the size of California — and two in three are of working age.</p>
  </section>

  <section class="grid-2">
    <article class="card">
      <h2>Age structure</h2>
      <p class="card-sub">Share of the population by age group, 2024. The median age
      is 31.8 years — a young country with a large working-age cohort.</p>
      ${hbarChart(AGE_GROUPS.map((a) => ({ name: a.name, value: a.share })), { fmt: (v) => v.toFixed(1) + "%" })}
      ${sourceNote("World Bank WDI", "2024")}
      <table class="facts">
        <tbody>
          <tr><th>Children (0–14)</th><td>About 70 million</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>Working age (15–64)</th><td>About 193 million</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>Seniors (65+)</th><td>About 21 million</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>Median age</th><td>31.8 years</td><td class="src-cell">CIA Factbook, 2024 est.</td></tr>
          <tr><th>Fertility</th><td>2.1 births per woman</td><td class="src-cell">World Bank WDI, 2023</td></tr>
          <tr><th>Urban share</th><td>58.8% live in cities</td><td class="src-cell">World Bank WDI, 2024</td></tr>
          <tr><th>Density</th><td>148.6 people per km²</td><td class="src-cell">World Bank WDI, 2023</td></tr>
        </tbody>
      </table>
    </article>
    <article class="card">
      <h2>Largest provinces</h2>
      <p class="card-sub">Population in millions, mid-2024 estimates. The top three
      provinces are all on Java; together they hold 131 million people.</p>
      ${hbarChart(PROVINCES.map((p) => ({ name: `${p.name} (${p.island})`, value: p.pop })), { fmt: (v) => v.toFixed(1) + "m", labelW: 195 })}
      ${sourceNote("BPS — Statistics Indonesia", "mid-2024 estimates")}
      <p class="card-sub">Java as a whole is home to about 55% of Indonesians —
      roughly 156 million people on one island.</p>
    </article>
  </section>

  <section class="card">
    <h2>Wellbeing</h2>
    <p class="card-sub">How long people live, and how many live below the national poverty line.</p>
    <table class="facts">
      <tbody>
        <tr><th>Life expectancy</th><td>71.3 years at birth</td><td class="src-cell">World Bank WDI, 2024</td></tr>
        <tr><th>Poverty rate</th><td>8.57% — 24.06 million people, the lowest BPS has recorded since 1960</td><td class="src-cell">BPS, Sep 2024</td></tr>
        <tr><th>Poverty line</th><td>Rp 595,242 per person per month</td><td class="src-cell">BPS, Sep 2024</td></tr>
        <tr><th>Unemployment</th><td>3.3% (ILO modelled) — 4.9% on the BPS open-unemployment measure</td><td class="src-cell">ILO; BPS, 2024</td></tr>
      </tbody>
    </table>
  </section>`;
}

const COMPARE_INDICATORS = [
  { id: "gdpPerCapita", label: "GDP per person", fmt: (v) => "$" + v.toLocaleString("en-US"), unit: "current US$, 2024" },
  { id: "pop", label: "Population", fmt: (v) => v.toFixed(1) + "m", unit: "millions, 2024" },
  { id: "growth", label: "GDP growth", fmt: (v) => v.toFixed(1) + "%", unit: "% per year, 2024" },
  { id: "life", label: "Life expectancy", fmt: (v) => v.toFixed(1) + " yrs", unit: "years at birth" },
];

export function viewCompare(state) {
  const ind = COMPARE_INDICATORS.find((c) => c.id === (state.compareIndicator || "gdpPerCapita")) || COMPARE_INDICATORS[0];
  const rows = [...NEIGHBOURS]
    .sort((a, b) => b[ind.id] - a[ind.id])
    .map((n) => ({ name: n.name, value: n[ind.id] }));
  return `
  <section class="page-head">
    <p class="eyebrow">Compare</p>
    <h1>Indonesia next to its neighbours.</h1>
    <p class="lede">Six Southeast Asian countries, four indicators. Pick an indicator
    to re-rank the chart and the table. Indonesia is the giant of the region
    by population and total output — and the one with the most room to grow
    in income per person.</p>
  </section>

  <section class="card">
    <div class="card-head">
      <div>
        <h2>${ind.label}</h2>
        <p class="card-sub">${ind.unit} · Source: World Bank WDI, 2024 (life expectancy: latest available).</p>
      </div>
      <div class="toggle" role="group" aria-label="Indicator">
        ${COMPARE_INDICATORS.map((c) => `<button data-compare-indicator="${c.id}" class="${c.id === ind.id ? "active" : ""}">${c.label}</button>`).join("")}
      </div>
    </div>
    ${hbarChart(rows, { fmt: ind.fmt, highlight: "Indonesia" })}
    <table class="facts compare-table">
      <thead><tr><th>Country</th><th>Population</th><th>GDP per person</th><th>GDP growth</th><th>Life expectancy</th></tr></thead>
      <tbody>
        ${[...NEIGHBOURS].sort((a, b) => b[ind.id] - a[ind.id]).map((n) => `
          <tr class="${n.highlight ? "hl" : ""}">
            <th>${n.name}${n.highlight ? " ★" : ""}</th>
            <td>${n.pop.toFixed(1)}m</td>
            <td>$${n.gdpPerCapita.toLocaleString("en-US")}</td>
            <td>${n.growth.toFixed(1)}%</td>
            <td>${n.life.toFixed(1)} yrs</td>
          </tr>`).join("")}
      </tbody>
    </table>
    <p class="card-sub">Singapore's income per person is about 18× Indonesia's — but
    Indonesia's economy is about 2.7× Singapore's in total, because it has 47×
    the people. Vietnam is the fastest grower of the six, at 7.1% in 2024.</p>
  </section>`;
}

export function viewData(state) {
  const sort = state.dataSort || { key: "indicator", dir: 1 };
  const rows = [...INDICATORS].sort((a, b) => {
    const av = String(a[sort.key]), bv = String(b[sort.key]);
    return av.localeCompare(bv, "en", { numeric: true }) * sort.dir;
  });
  const th = (key, label) => {
    const arrow = sort.key === key ? (sort.dir === 1 ? " ▲" : " ▼") : "";
    return `<th><button class="sort-btn" data-sort="${key}">${label}${arrow}</button></th>`;
  };
  return `
  <section class="page-head">
    <p class="eyebrow">Data</p>
    <h1>Every figure, with its source and year.</h1>
    <p class="lede">This is the full table behind the site — ${INDICATORS.length} indicators.
    Click a column heading to sort. Nothing here is estimated by us: each value
    comes from the source named in its row.</p>
  </section>

  <section class="card">
    <table class="facts data-table">
      <thead><tr>${th("indicator", "Indicator")}${th("value", "Value")}${th("year", "Year")}${th("source", "Source")}</tr></thead>
      <tbody>
        ${rows.map((r) => `<tr><th>${r.indicator}</th><td>${r.value}</td><td>${r.year}</td><td>${r.source}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>

  <section class="card">
    <h2>Sources and method</h2>
    ${SOURCES.map((s) => `<p><strong>${s.full}.</strong> ${s.note}</p>`).join("")}
    <p><strong>Two measures, two numbers.</strong> Unemployment appears twice because
    two official measures exist: the ILO modelled estimate (3.3%) and the BPS
    open-unemployment rate (4.9%, August 2024). They count different things, so
    both are shown rather than one being hidden. Sector shares of GDP do not sum
    to 100% because net taxes on products are not allocated to a sector.</p>
    <p><strong>Rounding.</strong> Provincial populations are BPS mid-2024 estimates
    rounded to 0.1 million; ASEAN comparison figures are World Bank values rounded
    to the nearest whole dollar or 0.1. Totals may not add exactly because of rounding.</p>
    <p><strong>When was this checked?</strong> ${META.updated}. Most figures are for
    2024, the latest year with complete data from all four sources.</p>
  </section>`;
}
