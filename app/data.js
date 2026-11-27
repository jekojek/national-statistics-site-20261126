// Nusantara Numbers — data layer.
//
// Every figure below was checked against its primary source on 27 Nov 2026
// (World Bank WDI, BPS Statistics Indonesia, ILO, CIA World Factbook).
// Each record carries its value, the year it refers to, and its source, so
// every number shown on the site can be traced back to where it came from.
// No figure is fetched from the network at runtime: the whole dataset is
// embedded here, which is what makes the site fast and fully offline.

export const META = {
  country: "Indonesia",
  countryCode: "IDN",
  updated: "27 November 2026",
  vintage: "Most figures are for 2024, the latest year with complete data.",
};

export const SOURCES = [
  {
    short: "World Bank WDI",
    full: "World Bank, World Development Indicators (data.worldbank.org)",
    note: "Population, GDP, GDP per capita, GDP growth, age structure, FDI, CPI inflation, life expectancy, and the ASEAN comparison figures.",
  },
  {
    short: "BPS",
    full: "BPS — Statistics Indonesia (bps.go.id)",
    note: "National poverty rate (8.57%, September 2024), poverty line, and provincial population estimates (mid-2024).",
  },
  {
    short: "ILO",
    full: "International Labour Organization, ILO modelled estimates",
    note: "Unemployment rate, 2024.",
  },
  {
    short: "CIA World Factbook",
    full: "CIA World Factbook — Indonesia (2024 estimates)",
    note: "Labour force, employment by sector, and exports of goods and services as a share of GDP.",
  },
];

// Headline indicators shown as KPI cards on the overview page.
export const KPIS = [
  { id: "population", label: "Population", value: "283.5 million", change: "+0.8% a year", year: 2024, source: "World Bank WDI", note: "4th largest in the world" },
  { id: "gdp", label: "GDP", value: "$1.40 trillion", change: "+5.0% in 2024", year: 2024, source: "World Bank WDI", note: "16th largest economy" },
  { id: "gdpPerCapita", label: "GDP per person", value: "$4,925", change: "$16,472 at PPP", year: 2024, source: "World Bank WDI", note: "Upper-middle income" },
  { id: "growth", label: "Real GDP growth", value: "5.0%", change: "5.3% in 2022", year: 2024, source: "World Bank WDI", note: "Steady ~5% a decade" },
  { id: "inflation", label: "Consumer inflation", value: "2.3%", change: "Within target band", year: 2024, source: "World Bank WDI", note: "Consumer prices, annual" },
  { id: "unemployment", label: "Unemployment", value: "3.3%", change: "ILO modelled estimate", year: 2024, source: "ILO", note: "BPS measure: 4.9% (Aug 2024)" },
  { id: "poverty", label: "Poverty rate", value: "8.57%", change: "24.06 million people", year: "Sep 2024", source: "BPS", note: "Lowest on record since 1960" },
  { id: "lifeExpectancy", label: "Life expectancy", value: "71.3 years", change: "At birth", year: 2024, source: "World Bank WDI", note: "Women live ~5 years longer" },
];

// Annual series (World Bank). GDP per capita is current US dollars.
export const GDP_GROWTH = [
  { year: 2015, value: 4.9 }, { year: 2016, value: 5.0 }, { year: 2017, value: 5.1 },
  { year: 2018, value: 5.2 }, { year: 2019, value: 5.0 }, { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 }, { year: 2022, value: 5.3 }, { year: 2023, value: 5.0 },
  { year: 2024, value: 5.0 },
];

export const GDP_PER_CAPITA = [
  { year: 2015, value: 3332 }, { year: 2016, value: 3563 }, { year: 2017, value: 3838 },
  { year: 2018, value: 3894 }, { year: 2019, value: 4135 }, { year: 2020, value: 3872 },
  { year: 2021, value: 4293 }, { year: 2022, value: 4726 }, { year: 2023, value: 4860 },
  { year: 2024, value: 4925 },
];

export const GDP_TOTAL = [
  { year: 2015, value: 861 }, { year: 2016, value: 932 }, { year: 2017, value: 1016 },
  { year: 2018, value: 1042 }, { year: 2019, value: 1119 }, { year: 2020, value: 1059 },
  { year: 2021, value: 1187 }, { year: 2022, value: 1319 }, { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];

// Value added by sector, % of GDP, 2024 (World Bank). The three shares do not
// sum to 100%: the remainder is net taxes on products.
export const SECTORS = [
  { name: "Services", share: 43.8, note: "Trade, transport, finance, government" },
  { name: "Industry", share: 39.3, note: "Manufacturing 18.7%, mining, construction" },
  { name: "Agriculture", share: 12.6, note: "Crops, livestock, forestry, fishing" },
];

// Employment by sector, % of workers (CIA World Factbook, 2024 est.).
export const JOBS = [
  { name: "Services", share: 50.2 },
  { name: "Agriculture", share: 27.3 },
  { name: "Industry", share: 22.5 },
];

// Age structure, % of population, 2024 (World Bank WDI).
export const AGE_GROUPS = [
  { name: "0–14 years", share: 24.6, note: "About 70 million children" },
  { name: "15–64 years", share: 68.1, note: "About 193 million working-age" },
  { name: "65+ years", share: 7.3, note: "About 21 million seniors" },
];

// Largest provinces, population in millions, BPS mid-2024 estimates (rounded).
export const PROVINCES = [
  { name: "West Java", pop: 50.3, island: "Java" },
  { name: "East Java", pop: 42.0, island: "Java" },
  { name: "Central Java", pop: 38.3, island: "Java" },
  { name: "North Sumatra", pop: 15.6, island: "Sumatra" },
  { name: "Banten", pop: 12.4, island: "Java" },
  { name: "Jakarta", pop: 10.6, island: "Java" },
  { name: "South Sulawesi", pop: 9.5, island: "Sulawesi" },
  { name: "Lampung", pop: 9.3, island: "Sumatra" },
  { name: "South Sumatra", pop: 9.0, island: "Sumatra" },
  { name: "West Sumatra", pop: 5.8, island: "Sumatra" },
];

// ASEAN neighbours for the comparison page (World Bank WDI, 2024, rounded).
// Life expectancy is the latest available World Bank figure (2023–2024).
export const NEIGHBOURS = [
  { name: "Indonesia", pop: 283.5, gdpPerCapita: 4925, growth: 5.0, life: 71.3, highlight: true },
  { name: "Vietnam", pop: 100.7, gdpPerCapita: 4711, growth: 7.1, life: 74.6 },
  { name: "Philippines", pop: 114.9, gdpPerCapita: 3906, growth: 5.6, life: 71.8 },
  { name: "Thailand", pop: 71.7, gdpPerCapita: 7294, growth: 2.5, life: 76.4 },
  { name: "Malaysia", pop: 34.1, gdpPerCapita: 13142, growth: 5.1, life: 76.2 },
  { name: "Singapore", pop: 6.0, gdpPerCapita: 90674, growth: 4.4, life: 84.1 },
];

// The full data table: every indicator the site shows, in one place.
export const INDICATORS = [
  { indicator: "Population", value: "283.5 million", year: 2024, source: "World Bank WDI" },
  { indicator: "Population growth", value: "0.8% per year", year: 2024, source: "World Bank WDI" },
  { indicator: "Population density", value: "148.6 people / km²", year: 2023, source: "World Bank WDI" },
  { indicator: "Urban population", value: "58.8% of total", year: 2024, source: "World Bank WDI" },
  { indicator: "Median age", value: "31.8 years", year: "2024 est.", source: "CIA World Factbook" },
  { indicator: "Fertility rate", value: "2.1 births per woman", year: 2023, source: "World Bank WDI" },
  { indicator: "Life expectancy at birth", value: "71.3 years", year: 2024, source: "World Bank WDI" },
  { indicator: "GDP (current US$)", value: "$1.396 trillion", year: 2024, source: "World Bank WDI" },
  { indicator: "GDP, PPP (current intl $)", value: "$4.66 trillion", year: 2024, source: "World Bank WDI" },
  { indicator: "GDP per capita (current US$)", value: "$4,925", year: 2024, source: "World Bank WDI" },
  { indicator: "GDP per capita, PPP", value: "$16,472", year: 2024, source: "World Bank WDI" },
  { indicator: "GNI per capita, Atlas method", value: "$4,910", year: 2024, source: "World Bank WDI" },
  { indicator: "Real GDP growth", value: "5.0%", year: 2024, source: "World Bank WDI" },
  { indicator: "Consumer price inflation", value: "2.3%", year: 2024, source: "World Bank WDI" },
  { indicator: "Services, value added (% of GDP)", value: "43.8%", year: 2024, source: "World Bank WDI" },
  { indicator: "Industry, value added (% of GDP)", value: "39.3%", year: 2024, source: "World Bank WDI" },
  { indicator: "Agriculture, value added (% of GDP)", value: "12.6%", year: 2024, source: "World Bank WDI" },
  { indicator: "Exports of goods and services (% of GDP)", value: "22.2%", year: "2024 est.", source: "CIA World Factbook" },
  { indicator: "Foreign direct investment, net inflows", value: "$24.2 billion", year: 2024, source: "World Bank WDI" },
  { indicator: "Labour force", value: "143.1 million", year: "2024 est.", source: "CIA World Factbook" },
  { indicator: "Unemployment (ILO modelled)", value: "3.3%", year: 2024, source: "ILO" },
  { indicator: "Unemployment (BPS open rate)", value: "4.9%", year: "Aug 2024", source: "BPS" },
  { indicator: "Poverty rate (national line)", value: "8.57%", year: "Sep 2024", source: "BPS" },
  { indicator: "People below the poverty line", value: "24.06 million", year: "Sep 2024", source: "BPS" },
  { indicator: "Poverty line", value: "Rp 595,242 per person / month", year: "Sep 2024", source: "BPS" },
  { indicator: "Income group", value: "Upper-middle income", year: 2024, source: "World Bank" },
];
