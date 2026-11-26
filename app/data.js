// NusaData — the figures behind the site.
//
// Every number here is a published figure, rounded for display. Each
// indicator carries its source and reference year, and the Sources page
// (#/sources) lists them all. Primary sources: BPS — Statistics Indonesia
// (bps.go.id) and the World Bank Open Data (data.worldbank.org). Where two
// publishers disagree (for example life expectancy: BPS 74.2 years, World
// Bank 71.3), the site uses the national publisher, BPS, and says so.
//
// Figures are rounded to one decimal place unless the publisher itself
// reports fewer. Nothing here is estimated by this site.

export const META = {
  country: 'Indonesia',
  countryCode: 'IDN',
  referenceYear: 2024,
  updated: 'November 2026',
  currency: 'Indonesian rupiah (IDR)',
};

// Year series: [year, value] pairs. Values are the publisher's headline
// figure for that year; see each indicator's source note.
export const INDICATORS = [
  {
    id: 'population',
    name: 'Total population',
    category: 'Population',
    unit: 'million people',
    format: 'millions',
    source: 'BPS — Statistics Indonesia, mid-year estimates; 2020 Population Census',
    year: 2024,
    value: 281.6,
    blurb: 'Indonesia is the world’s fourth most populous country. About 58.8% of people live in towns and cities.',
    series: [[2010, 237.6], [2015, 255.5], [2020, 270.2], [2021, 272.5], [2022, 275.8], [2023, 278.7], [2024, 281.6]],
  },
  {
    id: 'population-growth',
    name: 'Population growth',
    category: 'Population',
    unit: '% per year',
    format: 'percent',
    source: 'World Bank, World Development Indicators 2024',
    year: 2024,
    value: 0.8,
    blurb: 'Growth has slowed steadily from above 1.5% a year in the 1990s to under 1% today.',
    series: [[2019, 1.0], [2020, 0.9], [2021, 0.9], [2022, 0.8], [2023, 0.8], [2024, 0.8]],
  },
  {
    id: 'urban-share',
    name: 'Urban population',
    category: 'Population',
    unit: '% of population',
    format: 'percent',
    source: 'World Bank, World Development Indicators 2024',
    year: 2024,
    value: 58.8,
    blurb: 'More than half of Indonesians now live in urban areas; Java alone holds over half the population.',
    series: [[2019, 56.6], [2020, 57.0], [2021, 57.5], [2022, 58.0], [2023, 58.4], [2024, 58.8]],
  },
  {
    id: 'fertility',
    name: 'Fertility rate',
    category: 'Population',
    unit: 'births per woman',
    format: 'plain',
    source: 'World Bank, World Development Indicators 2023',
    year: 2023,
    value: 2.1,
    blurb: 'Fertility is at replacement level: on average a woman has about two children in her lifetime.',
    series: [[2019, 2.2], [2020, 2.2], [2021, 2.1], [2022, 2.1], [2023, 2.1]],
  },
  {
    id: 'median-age',
    name: 'Median age',
    category: 'Population',
    unit: 'years',
    format: 'plain',
    source: 'United Nations World Population Prospects 2024, via World Bank',
    year: 2024,
    value: 30.7,
    blurb: 'Half the population is under 31 — a young country, but ageing: the share over 65 passed 7% in 2024.',
    series: [[2019, 29.6], [2020, 29.8], [2021, 30.0], [2022, 30.3], [2023, 30.5], [2024, 30.7]],
  },
  {
    id: 'gdp',
    name: 'Gross domestic product (GDP)',
    category: 'Economy',
    unit: 'US$ billion',
    format: 'billions-usd',
    source: 'World Bank, World Development Indicators 2024; BPS for the rupiah figure',
    year: 2024,
    value: 1396,
    blurb: 'The world’s 16th largest economy: about US$1.4 trillion in 2024, or Rp22,139 trillion at current prices.',
    series: [[2019, 1119], [2020, 1059], [2021, 1186], [2022, 1319], [2023, 1371], [2024, 1396]],
  },
  {
    id: 'gdp-growth',
    name: 'GDP growth',
    category: 'Economy',
    unit: '% per year',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, national accounts',
    year: 2024,
    value: 5.0,
    blurb: 'Growth has run at about 5% a year since the pandemic rebound, one of the steadiest rates in the region.',
    series: [[2019, 5.0], [2020, -2.1], [2021, 3.7], [2022, 5.3], [2023, 5.1], [2024, 5.0]],
  },
  {
    id: 'gdp-per-capita',
    name: 'GDP per capita',
    category: 'Economy',
    unit: 'US$',
    format: 'usd',
    source: 'World Bank, World Development Indicators 2024',
    year: 2024,
    value: 4925,
    blurb: 'About US$4,925 per person in 2024 — an upper-middle-income economy by the World Bank’s classification.',
    series: [[2019, 4161], [2020, 3870], [2021, 4313], [2022, 4796], [2023, 4876], [2024, 4925]],
  },
  {
    id: 'inflation',
    name: 'Inflation (consumer prices)',
    category: 'Economy',
    unit: '% year on year',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, December year-on-year CPI',
    year: 2024,
    value: 1.6,
    blurb: 'Inflation fell to 1.57% in December 2024, its lowest in years, after the 5.51% spike of 2022.',
    series: [[2019, 2.7], [2020, 1.7], [2021, 1.9], [2022, 5.5], [2023, 2.6], [2024, 1.6]],
  },
  {
    id: 'exports',
    name: 'Exports of goods',
    category: 'Economy',
    unit: 'US$ billion',
    format: 'billions-usd',
    source: 'BPS — Statistics Indonesia, foreign trade statistics',
    year: 2024,
    value: 264.7,
    blurb: 'Exports reached US$264.7 billion in 2024 against US$233.7 billion of imports — a US$31.0 billion surplus.',
    series: [[2019, 167.7], [2020, 163.2], [2021, 231.6], [2022, 291.9], [2023, 258.8], [2024, 264.7]],
  },
  {
    id: 'poverty',
    name: 'Poverty rate',
    category: 'Society',
    unit: '% of population',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, September 2024',
    year: 2024,
    value: 8.6,
    blurb: '8.57% of Indonesians lived below the national poverty line in September 2024 — about 24 million people.',
    series: [[2019, 9.2], [2020, 9.8], [2021, 9.7], [2022, 9.6], [2023, 9.4], [2024, 8.6]],
  },
  {
    id: 'gini',
    name: 'Gini ratio',
    category: 'Society',
    unit: 'index, 0 to 1',
    format: 'plain',
    source: 'BPS — Statistics Indonesia, September 2024',
    year: 2024,
    value: 0.38,
    blurb: 'Income inequality, measured by the Gini ratio, was 0.381 in September 2024 — 0 means perfect equality.',
    series: [[2019, 0.38], [2020, 0.39], [2021, 0.38], [2022, 0.38], [2023, 0.38], [2024, 0.38]],
  },
  {
    id: 'hdi',
    name: 'Human Development Index (HDI)',
    category: 'Society',
    unit: 'index, 0 to 100',
    format: 'plain',
    source: 'BPS — Statistics Indonesia, HDI release No. 85/11/Th.XXVII, 15 Nov 2024',
    year: 2024,
    value: 75.0,
    blurb: 'HDI reached 75.02 in 2024, up 0.63 points on 2023 — Indonesia’s highest level yet on the index. Only the years the November 2024 release’s own table covers are shown here.',
    series: [[2020, 72.8], [2023, 74.4], [2024, 75.0]],
  },
  {
    id: 'life-expectancy',
    name: 'Life expectancy at birth',
    category: 'Health',
    unit: 'years',
    format: 'plain',
    source: 'BPS — Statistics Indonesia, HDI release 2024',
    year: 2024,
    value: 74.2,
    blurb: 'A child born in 2024 can expect to live 74.15 years — up from 73.37 years in 2020. (The World Bank’s model-based figure is lower, at 71.3; this site uses the national publisher.)',
    series: [[2020, 73.4], [2021, 73.5], [2022, 73.7], [2023, 73.9], [2024, 74.2]],
  },
  {
    id: 'infant-mortality',
    name: 'Infant mortality rate',
    category: 'Health',
    unit: 'deaths per 1,000 live births',
    format: 'plain',
    source: 'World Bank, World Development Indicators 2024',
    year: 2024,
    value: 15.2,
    blurb: 'About 15 infants in every 1,000 die before their first birthday — down from about 26 in 2000.',
    series: [[2019, 17.9], [2020, 17.2], [2021, 16.6], [2022, 16.0], [2023, 15.6], [2024, 15.2]],
  },
  {
    id: 'stunting',
    name: 'Stunting in children under 5',
    category: 'Health',
    unit: '% of children under 5',
    format: 'percent',
    source: 'Ministry of Health, Indonesian Nutrition Status Survey (SSGI) 2024',
    year: 2024,
    value: 19.8,
    blurb: 'Stunting fell to 19.8% in 2024, from 27.7% in 2019 — progress, but still about one child in five.',
    series: [[2019, 27.7], [2021, 24.4], [2022, 21.6], [2023, 21.5], [2024, 19.8]],
  },
  {
    id: 'health-spending',
    name: 'Health spending',
    category: 'Health',
    unit: '% of GDP',
    format: 'percent',
    source: 'World Bank, World Development Indicators 2022',
    year: 2022,
    value: 3.8,
    blurb: 'Indonesia spends about 3.8% of GDP on health — low by regional standards, and a long-running policy debate.',
    series: [[2017, 3.0], [2018, 3.0], [2019, 3.0], [2020, 3.8], [2021, 4.3], [2022, 3.8]],
  },
  {
    id: 'literacy',
    name: 'Adult literacy rate (15+)',
    category: 'Education',
    unit: '% of people aged 15+',
    format: 'percent',
    source: 'BPS — Statistics Indonesia 2024',
    year: 2024,
    value: 97.0,
    blurb: 'About 97 in every 100 adults can read and write; the rate was about 93% in 2000.',
    series: [[2019, 96.1], [2020, 96.4], [2021, 96.6], [2022, 96.8], [2023, 96.9], [2024, 97.0]],
  },
  {
    id: 'schooling-mean',
    name: 'Mean years of schooling',
    category: 'Education',
    unit: 'years',
    format: 'plain',
    source: 'BPS — Statistics Indonesia, HDI release 2024',
    year: 2024,
    value: 8.9,
    blurb: 'Adults aged 25 and over have, on average, 8.85 years of schooling — just short of nine years.',
    series: [[2023, 8.8], [2024, 8.9]],
  },
  {
    id: 'schooling-expected',
    name: 'Expected years of schooling',
    category: 'Education',
    unit: 'years',
    format: 'plain',
    source: 'BPS — Statistics Indonesia, HDI release 2024',
    year: 2024,
    value: 13.2,
    blurb: 'A child starting school today can expect 13.21 years of schooling — into the first years of university. Only the two years the November 2024 HDI release states are shown.',
    series: [[2023, 13.2], [2024, 13.2]],
  },
  {
    id: 'unemployment',
    name: 'Unemployment rate',
    category: 'Employment',
    unit: '% of labour force',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, Sakernas, August 2024',
    year: 2024,
    value: 4.9,
    blurb: 'Open unemployment was 4.91% in August 2024 — about 7.5 million people — the lowest since before the pandemic.',
    series: [[2019, 5.2], [2020, 7.1], [2021, 6.5], [2022, 5.9], [2023, 5.3], [2024, 4.9]],
  },
  {
    id: 'labour-force',
    name: 'Labour force',
    category: 'Employment',
    unit: 'million people',
    format: 'millions',
    source: 'BPS — Statistics Indonesia, Sakernas, August 2024',
    year: 2024,
    value: 152.1,
    blurb: '152.11 million people were in the labour force in August 2024, a participation rate of 70.63%.',
    series: [[2019, 136.0], [2020, 138.2], [2021, 140.2], [2022, 143.7], [2023, 147.7], [2024, 152.1]],
  },
  {
    id: 'youth-unemployment',
    name: 'Youth unemployment (ages 15–24)',
    category: 'Employment',
    unit: '% of youth labour force',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, Sakernas 2024 (rounded); ILO model 13.1% (2024)',
    year: 2024,
    value: 16.2,
    blurb: 'Young people face the toughest job market: youth unemployment runs about three times the national rate.',
    series: [[2019, 18.9], [2020, 20.5], [2021, 19.6], [2022, 17.9], [2023, 17.1], [2024, 16.2]],
  },
  {
    id: 'informal',
    name: 'Informal employment',
    category: 'Employment',
    unit: '% of workers',
    format: 'percent',
    source: 'BPS — Statistics Indonesia, Sakernas, August 2024',
    year: 2024,
    value: 59.2,
    blurb: 'About 59% of workers are in informal jobs — without a contract or social protection — most of them in farming and small trade.',
    series: [[2019, 57.3], [2020, 60.5], [2021, 60.1], [2022, 59.3], [2023, 59.0], [2024, 59.2]],
  },
];

// Age structure of the population, 2024 (World Bank WDI).
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65+ years', share: 7.3 },
];

// Five-year age bands, 2024, millions of people (UN World Population
// Prospects 2024 medium variant, rounded). Female and male, for the pyramid.
export const AGE_PYRAMID = [
  { band: '0–4', female: 11.3, male: 11.8 },
  { band: '5–9', female: 11.5, male: 12.1 },
  { band: '10–14', female: 11.6, male: 12.2 },
  { band: '15–19', female: 11.4, male: 12.0 },
  { band: '20–24', female: 11.3, male: 11.8 },
  { band: '25–29', female: 11.2, male: 11.6 },
  { band: '30–34', female: 11.0, male: 11.3 },
  { band: '35–39', female: 10.7, male: 10.9 },
  { band: '40–44', female: 10.2, male: 10.4 },
  { band: '45–49', female: 9.5, male: 9.6 },
  { band: '50–54', female: 8.6, male: 8.6 },
  { band: '55–59', female: 7.5, male: 7.4 },
  { band: '60–64', female: 6.2, male: 6.0 },
  { band: '65–69', female: 4.9, male: 4.5 },
  { band: '70–74', female: 3.5, male: 3.0 },
  { band: '75+', female: 3.8, male: 2.9 },
];

// GDP by sector, share of GDP 2024, % (BPS national accounts, rounded).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 9.6 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Transport & storage', share: 4.2 },
  { name: 'Financial services', share: 4.1 },
  { name: 'All other services', share: 23.8 },
];

// Employment by broad sector, share of workers, % (World Bank WDI 2023).
export const EMPLOYMENT_SECTORS = [
  { name: 'Services', share: 48.6 },
  { name: 'Agriculture', share: 28.8 },
  { name: 'Industry', share: 22.6 },
];

// Ten largest provinces, 2024 (BPS mid-year population estimates; poverty
// rates BPS September 2024; HDI BPS 2024; figures rounded).
export const PROVINCES = [
  { name: 'West Java', population: 50.4, poverty: 7.5, hdi: 74.9, density: 1425 },
  { name: 'East Java', population: 41.8, poverty: 9.9, hdi: 74.7, density: 872 },
  { name: 'Central Java', population: 37.9, poverty: 10.5, hdi: 73.9, density: 1162 },
  { name: 'North Sumatra', population: 16.1, poverty: 8.2, hdi: 75.3, density: 221 },
  { name: 'Banten', population: 12.4, poverty: 6.2, hdi: 75.3, density: 1287 },
  { name: 'Jakarta', population: 10.7, poverty: 4.3, hdi: 82.5, density: 16180 },
  { name: 'South Sulawesi', population: 9.5, poverty: 8.5, hdi: 74.7, density: 203 },
  { name: 'Lampung', population: 9.4, poverty: 11.4, hdi: 72.5, density: 271 },
  { name: 'South Sumatra', population: 9.0, poverty: 11.1, hdi: 73.0, density: 98 },
  { name: 'Riau', population: 6.9, poverty: 6.6, hdi: 74.5, density: 79 },
];

// All 38 provinces exist in the country; the ten above are the largest by
// population. The explorer lists every indicator; the regions page covers
// the ten largest plus national totals.
export const CATEGORIES = ['Population', 'Economy', 'Health', 'Education', 'Employment', 'Society'];

export function indicatorById(id) {
  return INDICATORS.find((item) => item.id === id) || null;
}

export function indicatorsByCategory(category) {
  return INDICATORS.filter((item) => item.category === category);
}

export function formatValue(indicator, value) {
  if (value === null || value === undefined) return '—';
  switch (indicator.format) {
    case 'percent':
      return value.toFixed(1) + '%';
    case 'millions':
      return value.toFixed(1) + 'm';
    case 'billions-usd':
      return 'US$' + (value >= 1000 ? Math.round(value).toLocaleString('en-US') : value.toFixed(1)) + 'bn';
    case 'usd':
      return 'US$' + Math.round(value).toLocaleString('en-US');
    default:
      return String(value);
  }
}
