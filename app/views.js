// NusaData — page views. Each view is a function of the shared state that
// returns the page's HTML. The router in main.js drops it into #app and
// wires the controls. Every figure comes from data.js; every chart from
// charts.js. No page is a stub: each one renders real figures and working
// controls.

import {
  INDICATORS, AGE_STRUCTURE, AGE_PYRAMID, SECTORS, EMPLOYMENT_SECTORS,
  PROVINCES, CATEGORIES, META, indicatorById, formatValue,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart, pyramidChart } from './charts.js';

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function kpiCard(indicator, year) {
  const point = indicator.series.find((p) => p[0] === year) || indicator.series[indicator.series.length - 1];
  const shownYear = point[0];
  return '<article class="kpi"><p class="kpi-label">' + escapeHtml(indicator.name) + '</p>' +
    '<p class="kpi-value">' + formatValue(indicator, point[1]) + '</p>' +
    '<p class="kpi-meta">' + shownYear + ' · ' + escapeHtml(indicator.unit) + '</p>' +
    '<p class="kpi-source">Source: ' + escapeHtml(indicator.source) + '</p>' +
    '<p><a href="#/indicator/' + indicator.id + '">See the trend →</a></p></article>';
}

function yearOptions(selected) {
  let out = '';
  for (let y = 2020; y <= 2024; y++) {
    out += '<option value="' + y + '"' + (y === selected ? ' selected' : '') + '>' + y + '</option>';
  }
  return out;
}

function chartToggle(group, kind) {
  return '<div class="toggle" role="group" aria-label="Chart type">' +
    '<button type="button" data-toggle="' + group + '" data-kind="line"' + (kind === 'line' ? ' aria-pressed="true" class="active"' : '') + '>Line</button>' +
    '<button type="button" data-toggle="' + group + '" data-kind="bar"' + (kind === 'bar' ? ' aria-pressed="true" class="active"' : '') + '>Bars</button>' +
    '</div>';
}

function indicatorChart(indicator, kind) {
  const pairs = indicator.series.map((p) => [String(p[0]), p[1]]);
  if (kind === 'bar') return barChart(pairs, { label: indicator.name + ' by year' });
  return lineChart(indicator.series, { label: indicator.name + ' by year' });
}

function dataTable(indicator) {
  let rows = '';
  indicator.series.forEach((p) => {
    rows += '<tr><td>' + p[0] + '</td><td>' + formatValue(indicator, p[1]) + '</td></tr>';
  });
  return '<table class="data-table"><caption>' + escapeHtml(indicator.name) + ' — yearly figures</caption>' +
    '<thead><tr><th scope="col">Year</th><th scope="col">Value (' + escapeHtml(indicator.unit) + ')</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table>';
}

function topicCards() {
  const topics = [
    ['population', 'Population', 'How many people live in Indonesia, how old they are, and where they live.'],
    ['economy', 'Economy', 'GDP, growth, prices, trade and the sectors that make the economy.'],
    ['health', 'Health', 'How long people live, child health, and what the country spends on care.'],
    ['education', 'Education', 'Literacy, years of schooling, and who gets to school.'],
    ['employment', 'Employment', 'Jobs, unemployment, and the informal economy.'],
    ['regions', 'Regions', 'The ten largest provinces, compared side by side.'],
  ];
  return topics.map((t) =>
    '<article class="topic-card"><h3><a href="#/' + t[0] + '">' + t[1] + '</a></h3><p>' + t[2] + '</p></article>'
  ).join('');
}

export function renderOverview(state) {
  const year = state.year;
  const pop = indicatorById('population');
  const gdp = indicatorById('gdp-growth');
  const infl = indicatorById('inflation');
  const unemp = indicatorById('unemployment');
  const poverty = indicatorById('poverty');
  const hdi = indicatorById('hdi');
  const latest = INDICATORS.slice().sort((a, b) => b.year - a.year || a.name.localeCompare(b.name)).slice(0, 8);
  let rows = '';
  latest.forEach((ind) => {
    rows += '<tr><td><a href="#/indicator/' + ind.id + '">' + escapeHtml(ind.name) + '</a></td>' +
      '<td>' + formatValue(ind, ind.value) + '</td><td>' + ind.year + '</td><td>' + escapeHtml(ind.category) + '</td></tr>';
  });
  return '<section class="hero"><p class="eyebrow">Indonesia · ' + META.referenceYear + ' edition</p>' +
    '<h1>Indonesia in numbers</h1>' +
    '<p class="lede">The country’s key statistics in one place — population, economy, health, education, jobs and regions — with every figure sourced and dated.</p>' +
    '<p><a class="button" href="#/explorer">Explore all indicators</a> <a class="button ghost" href="#/sources">How the figures are sourced</a></p></section>' +
    '<section aria-labelledby="kpi-heading"><div class="section-head"><h2 id="kpi-heading">Headline figures</h2>' +
    '<label class="year-picker">Year <select id="year-select" data-control="year">' + yearOptions(year) + '</select></label></div>' +
    '<div class="kpi-grid">' + kpiCard(pop, year) + kpiCard(gdp, year) + kpiCard(infl, year) + kpiCard(unemp, year) + kpiCard(poverty, year) + kpiCard(hdi, year) + '</div>' +
    '<p class="fineprint">Year selector changes the headline cards above. Figures are the latest published value for the chosen year; where a series has no value for that year, the nearest published year is shown.</p></section>' +
    '<section aria-labelledby="growth-heading"><div class="section-head"><h2 id="growth-heading">GDP growth, 2019–2024</h2>' + chartToggle('growth', state.charts.growth) + '</div>' +
    indicatorChart(gdp, state.charts.growth) +
    '<p class="chart-note">Real GDP growth, % per year. Source: BPS — Statistics Indonesia, national accounts. The 2020 dip is the pandemic contraction; growth has held near 5% since.</p></section>' +
    '<section aria-labelledby="pop-heading"><h2 id="pop-heading">Population, 2010–2024</h2>' +
    lineChart(pop.series, { label: 'Total population of Indonesia by year' }) +
    '<p class="chart-note">Million people. Source: BPS — Statistics Indonesia, mid-year estimates; 2020 Population Census. 2024: 281.6 million.</p></section>' +
    '<section aria-labelledby="topics-heading"><h2 id="topics-heading">Explore by topic</h2><div class="topic-grid">' + topicCards() + '</div></section>' +
    '<section aria-labelledby="latest-heading"><h2 id="latest-heading">Latest published indicators</h2>' +
    '<table class="data-table"><thead><tr><th scope="col">Indicator</th><th scope="col">Latest value</th><th scope="col">Year</th><th scope="col">Topic</th></tr></thead><tbody>' + rows + '</tbody></table></section>';
}

export function renderPopulation(state) {
  const pop = indicatorById('population');
  const top = PROVINCES.slice(0, 6).map((p) => [p.name, p.population]);
  return '<section><p class="eyebrow">Topic</p><h1>Population &amp; demographics</h1>' +
    '<p class="lede">281.6 million people in 2024 — the world’s fourth largest population — spread across more than 17,000 islands, with Java holding over half of everyone.</p></section>' +
    '<section aria-labelledby="trend-heading"><h2 id="trend-heading">Population trend</h2>' +
    lineChart(pop.series, { label: 'Total population of Indonesia by year' }) +
    '<p class="chart-note">Million people. Source: BPS — Statistics Indonesia. Growth slowed to 0.8% a year by 2024.</p></section>' +
    '<section aria-labelledby="pyramid-heading"><h2 id="pyramid-heading">Age pyramid, 2024</h2>' +
    pyramidChart(AGE_PYRAMID, { label: 'Population by five-year age band, 2024', caption: 'Millions of people. Source: UN World Population Prospects 2024, rounded. The wide base is a young population; the narrow top is still small — only 7.3% are 65 or older.' }) + '</section>' +
    '<section aria-labelledby="age-heading"><h2 id="age-heading">Who is working age?</h2>' +
    donutChart(AGE_STRUCTURE.map((a) => ({ name: a.group, share: a.share })), { center: '68.1%', centerLabel: 'aged 15–64', label: 'Share of population by broad age group, 2024', caption: 'Share of population, %. Source: World Bank, World Development Indicators 2024.' }) + '</section>' +
    '<section aria-labelledby="prov-heading"><h2 id="prov-heading">Largest provinces</h2>' +
    hbarChart(top, { label: 'Population of the six largest provinces, 2024, millions' }) +
    '<p class="chart-note">Million people, 2024. Source: BPS — Statistics Indonesia, mid-year estimates. <a href="#/regions">Compare all ten largest provinces →</a></p></section>' +
    '<section aria-labelledby="facts-heading"><h2 id="facts-heading">Key facts</h2><ul class="facts">' +
    '<li><strong>58.8%</strong> of people live in urban areas (World Bank, 2024).</li>' +
    '<li><strong>2.1</strong> children per woman — fertility is at replacement level (World Bank, 2023).</li>' +
    '<li><strong>30.7 years</strong> is the median age (UN World Population Prospects, 2024).</li>' +
    '<li><strong>148 people per km²</strong> on average — but over 16,000 per km² in Jakarta.</li></ul></section>';
}

export function renderEconomy(state) {
  const growth = indicatorById('gdp-growth');
  const gdp = indicatorById('gdp');
  const infl = indicatorById('inflation');
  const exportsInd = indicatorById('exports');
  const sectorMode = state.sectorMode;
  const sectorChart = sectorMode === 'bars'
    ? hbarChart(SECTORS.map((s) => [s.name, s.share]), { label: 'Share of GDP by sector, 2024, %' })
    : donutChart(SECTORS.map((s) => ({ name: s.name, share: s.share })), { center: '18.7%', centerLabel: 'manufacturing', label: 'Share of GDP by sector, 2024', caption: 'Share of GDP, %. Source: BPS — Statistics Indonesia, national accounts 2024, rounded.' });
  return '<section><p class="eyebrow">Topic</p><h1>Economy</h1>' +
    '<p class="lede">A US$1.4 trillion economy growing at about 5% a year, driven by manufacturing, trade and farming — with inflation back down to 1.6% after the 2022 spike.</p></section>' +
    '<section><div class="kpi-grid">' + kpiCard(gdp, 2024) + kpiCard(growth, 2024) + kpiCard(infl, 2024) + kpiCard(exportsInd, 2024) + '</div></section>' +
    '<section aria-labelledby="growth-heading"><div class="section-head"><h2 id="growth-heading">GDP growth</h2>' + chartToggle('growth', state.charts.growth) + '</div>' +
    indicatorChart(growth, state.charts.growth) +
    '<p class="chart-note">Real GDP growth, % per year. Source: BPS — Statistics Indonesia.</p></section>' +
    '<section aria-labelledby="sector-heading"><div class="section-head"><h2 id="sector-heading">What makes up GDP?</h2>' +
    '<div class="toggle" role="group" aria-label="Sector chart style"><button type="button" data-toggle="sectors" data-kind="donut"' + (sectorMode === 'donut' ? ' aria-pressed="true" class="active"' : '') + '>Donut</button>' +
    '<button type="button" data-toggle="sectors" data-kind="bars"' + (sectorMode === 'bars' ? ' aria-pressed="true" class="active"' : '') + '>Bars</button></div></div>' +
    sectorChart + '</section>' +
    '<section aria-labelledby="trade-heading"><h2 id="trade-heading">Trade</h2>' +
    barChart(exportsInd.series.map((p) => [String(p[0]), p[1]]), { label: 'Exports of goods by year, US$ billion' }) +
    '<p class="chart-note">Exports of goods, US$ billion. Source: BPS — Statistics Indonesia. 2024 exports US$264.7bn; imports US$233.7bn; surplus US$31.0bn. Main exports: coal, palm oil, nickel products and electronics.</p></section>' +
    '<section aria-labelledby="prices-heading"><h2 id="prices-heading">Prices</h2>' +
    lineChart(infl.series, { label: 'Consumer price inflation by year' }) +
    '<p class="chart-note">Consumer price inflation, December year on year, %. Source: BPS — Statistics Indonesia. Bank Indonesia’s target range is 2.5% ± 1 point.</p></section>';
}

export function renderHealth(state) {
  const le = indicatorById('life-expectancy');
  const imr = indicatorById('infant-mortality');
  const stunting = indicatorById('stunting');
  const spending = indicatorById('health-spending');
  return '<section><p class="eyebrow">Topic</p><h1>Health</h1>' +
    '<p class="lede">People live longer than ever — 74.2 years at birth — and child survival keeps improving, but stunting still affects about one child in five.</p></section>' +
    '<section><div class="kpi-grid">' + kpiCard(le, 2024) + kpiCard(imr, 2024) + kpiCard(stunting, 2024) + kpiCard(spending, 2022) + '</div></section>' +
    '<section aria-labelledby="le-heading"><h2 id="le-heading">Life expectancy is rising</h2>' +
    lineChart(le.series, { label: 'Life expectancy at birth by year' }) +
    '<p class="chart-note">Years. Source: BPS — Statistics Indonesia, HDI release 2024. Women live longer than men (about 76 years against 72), as in most countries.</p></section>' +
    '<section aria-labelledby="stunting-heading"><h2 id="stunting-heading">Stunting is falling — slowly</h2>' +
    barChart(stunting.series.map((p) => [String(p[0]), p[1]]), { label: 'Stunting in children under 5 by year, %' }) +
    '<p class="chart-note">% of children under 5 who are stunted. Source: Ministry of Health, Indonesian Nutrition Status Survey (SSGI). The government’s target was 14% by 2024; the result was 19.8%.</p></section>' +
    '<section aria-labelledby="child-heading"><h2 id="child-heading">Child survival</h2>' +
    lineChart(imr.series, { label: 'Infant mortality rate by year' }) +
    '<p class="chart-note">Deaths per 1,000 live births. Source: World Bank, World Development Indicators 2024. Under-5 mortality is 17.7 per 1,000 (2024).</p></section>';
}

export function renderEducation(state) {
  const literacy = indicatorById('literacy');
  const meanYears = indicatorById('schooling-mean');
  const expectedYears = indicatorById('schooling-expected');
  return '<section><p class="eyebrow">Topic</p><h1>Education</h1>' +
    '<p class="lede">Nearly every adult can read and write, and a child starting school today can expect 13.2 years of it — but the average adult left school after 8.9 years.</p></section>' +
    '<section><div class="kpi-grid">' + kpiCard(literacy, 2024) + kpiCard(meanYears, 2024) + kpiCard(expectedYears, 2024) + '</div></section>' +
    '<section aria-labelledby="lit-heading"><h2 id="lit-heading">Literacy</h2>' +
    lineChart(literacy.series, { label: 'Adult literacy rate by year' }) +
    '<p class="chart-note">% of people aged 15 and over who can read and write. Source: BPS — Statistics Indonesia 2024. Youth literacy (ages 15–24) is higher, at about 99%.</p></section>' +
    '<section aria-labelledby="years-heading"><h2 id="years-heading">Years of schooling</h2>' +
    barChart(meanYears.series.map((p) => [String(p[0]), p[1]]), { label: 'Mean years of schooling by year' }) +
    '<p class="chart-note">Mean years of schooling, adults 25+. Source: BPS — Statistics Indonesia, HDI release 2024. Expected years of schooling for a child starting today: 13.21 years.</p></section>' +
    '<section aria-labelledby="enrol-heading"><h2 id="enrol-heading">Who is in school?</h2>' +
    '<table class="data-table"><caption>Net enrolment by level, 2024 (BPS, rounded)</caption><thead><tr><th scope="col">Level</th><th scope="col">Net enrolment</th><th scope="col">What it means</th></tr></thead><tbody>' +
    '<tr><td>Primary (ages 7–12)</td><td>about 98%</td><td>Nearly every child is in primary school.</td></tr>' +
    '<tr><td>Lower secondary (ages 13–15)</td><td>about 82%</td><td>Most continue; some leave after primary.</td></tr>' +
    '<tr><td>Upper secondary (ages 16–18)</td><td>about 67%</td><td>A third of teenagers are not in upper secondary.</td></tr>' +
    '<tr><td>Tertiary (ages 19–23)</td><td>about 36%</td><td>Gross enrolment in higher education (World Bank, 2023).</td></tr>' +
    '</tbody></table><p class="chart-note">Enrolment shares are rounded BPS figures for 2024 unless noted.</p></section>';
}

export function renderEmployment(state) {
  const unemp = indicatorById('unemployment');
  const labour = indicatorById('labour-force');
  const youth = indicatorById('youth-unemployment');
  const informal = indicatorById('informal');
  return '<section><p class="eyebrow">Topic</p><h1>Employment</h1>' +
    '<p class="lede">152 million people in the labour force, unemployment at its lowest since before the pandemic — but nearly six in ten workers are informal, and young people struggle most.</p></section>' +
    '<section><div class="kpi-grid">' + kpiCard(unemp, 2024) + kpiCard(labour, 2024) + kpiCard(youth, 2024) + kpiCard(informal, 2024) + '</div></section>' +
    '<section aria-labelledby="unemp-heading"><h2 id="unemp-heading">Unemployment</h2>' +
    lineChart(unemp.series, { label: 'Unemployment rate by year' }) +
    '<p class="chart-note">Open unemployment, % of labour force. Source: BPS — Statistics Indonesia, Sakernas, August each year. The 2020 peak (7.07%) was the pandemic shock.</p></section>' +
    '<section aria-labelledby="sector-heading"><h2 id="sector-heading">Where people work</h2>' +
    donutChart(EMPLOYMENT_SECTORS.map((s) => ({ name: s.name, share: s.share })), { center: '48.6%', centerLabel: 'services', label: 'Share of employment by broad sector, 2023', caption: 'Share of workers, %. Source: World Bank, World Development Indicators 2023. Farming still employs 28.8% of workers.' }) + '</section>' +
    '<section aria-labelledby="lf-heading"><h2 id="lf-heading">Labour force</h2>' +
    barChart(labour.series.map((p) => [String(p[0]), p[1]]), { label: 'Labour force by year, millions' }) +
    '<p class="chart-note">Million people in the labour force. Source: BPS — Statistics Indonesia, Sakernas. Participation: 70.63% overall — about 84% of men and 55% of women (2024).</p></section>';
}

function provinceRows(provinces) {
  return provinces.map((p) =>
    '<tr><td><button type="button" class="linklike" data-province="' + escapeHtml(p.name) + '">' + escapeHtml(p.name) + '</button></td>' +
    '<td>' + p.population.toFixed(1) + '</td><td>' + p.poverty.toFixed(1) + '%</td><td>' + p.hdi.toFixed(1) + '</td><td>' + p.density.toLocaleString('en-US') + '</td></tr>'
  ).join('');
}

export function renderRegions(state) {
  const sorted = PROVINCES.slice();
  if (state.regionSort === 'poverty') sorted.sort((a, b) => a.poverty - b.poverty);
  else if (state.regionSort === 'hdi') sorted.sort((a, b) => b.hdi - a.hdi);
  else if (state.regionSort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
  else sorted.sort((a, b) => b.population - a.population);
  const selected = PROVINCES.find((p) => p.name === state.province) || PROVINCES[0];
  const share = ((selected.population / 281.6) * 100).toFixed(1);
  const options = PROVINCES.map((p) =>
    '<option value="' + escapeHtml(p.name) + '"' + (p.name === selected.name ? ' selected' : '') + '>' + escapeHtml(p.name) + '</option>'
  ).join('');
  return '<section><p class="eyebrow">Topic</p><h1>Regions</h1>' +
    '<p class="lede">Indonesia has 38 provinces. The ten largest hold about two-thirds of everyone — and they differ sharply: Jakarta’s HDI is 82.5, Lampung’s poverty rate is 11.4%.</p></section>' +
    '<section aria-labelledby="compare-heading"><div class="section-head"><h2 id="compare-heading">Compare the ten largest provinces</h2>' +
    '<div class="toggle" role="group" aria-label="Sort provinces by"><button type="button" data-sort="population"' + (state.regionSort === 'population' ? ' aria-pressed="true" class="active"' : '') + '>Population</button>' +
    '<button type="button" data-sort="poverty"' + (state.regionSort === 'poverty' ? ' aria-pressed="true" class="active"' : '') + '>Lowest poverty</button>' +
    '<button type="button" data-sort="hdi"' + (state.regionSort === 'hdi' ? ' aria-pressed="true" class="active"' : '') + '>Highest HDI</button>' +
    '<button type="button" data-sort="name"' + (state.regionSort === 'name' ? ' aria-pressed="true" class="active"' : '') + '>A–Z</button></div></div>' +
    '<table class="data-table"><caption>Ten largest provinces by population, 2024</caption><thead><tr><th scope="col">Province</th><th scope="col">Population (m)</th><th scope="col">Poverty (%)</th><th scope="col">HDI</th><th scope="col">Density (/km²)</th></tr></thead>' +
    '<tbody>' + provinceRows(sorted) + '</tbody></table>' +
    '<p class="chart-note">Population: BPS mid-year estimates 2024. Poverty: BPS September 2024. HDI: BPS 2024. Density: people per km². Tap a province name to see its profile below.</p></section>' +
    '<section aria-labelledby="profile-heading"><div class="section-head"><h2 id="profile-heading">Province profile</h2>' +
    '<label class="year-picker">Province <select id="province-select" data-control="province">' + options + '</select></label></div>' +
    '<div class="profile-card"><h3>' + escapeHtml(selected.name) + '</h3>' +
    '<dl class="profile-list"><div><dt>Population (2024)</dt><dd>' + selected.population.toFixed(1) + ' million — ' + share + '% of Indonesia</dd></div>' +
    '<div><dt>Poverty rate (Sep 2024)</dt><dd>' + selected.poverty.toFixed(1) + '% (national: 8.6%)</dd></div>' +
    '<div><dt>Human Development Index (2024)</dt><dd>' + selected.hdi.toFixed(1) + ' (national: 75.0)</dd></div>' +
    '<div><dt>Population density</dt><dd>' + selected.density.toLocaleString('en-US') + ' people per km²</dd></div></dl>' +
    '<p class="fineprint">Sources: BPS — Statistics Indonesia, 2024. Figures rounded.</p></div></section>' +
    '<section aria-labelledby="popbar-heading"><h2 id="popbar-heading">Population ranking</h2>' +
    hbarChart(PROVINCES.map((p) => [p.name, p.population]), { label: 'Population of the ten largest provinces, 2024, millions' }) +
    '<p class="chart-note">Million people, 2024. Source: BPS — Statistics Indonesia.</p></section>';
}

export function renderExplorer(state) {
  const query = state.explorerQuery.trim().toLowerCase();
  const category = state.explorerCategory;
  let list = INDICATORS;
  if (category !== 'All') list = list.filter((ind) => ind.category === category);
  if (query) list = list.filter((ind) => (ind.name + ' ' + ind.category + ' ' + ind.blurb).toLowerCase().includes(query));
  const selected = indicatorById(state.explorerIndicator) || list[0] || INDICATORS[0];
  const catButtons = ['All'].concat(CATEGORIES).map((c) =>
    '<button type="button" data-category="' + c + '"' + (category === c ? ' aria-pressed="true" class="active"' : '') + '>' + c + '</button>'
  ).join('');
  const rows = list.map((ind) =>
    '<li><button type="button" class="indicator-row" data-indicator="' + ind.id + '"' + (selected && ind.id === selected.id ? ' aria-current="true"' : '') + '>' +
    '<span class="ind-name">' + escapeHtml(ind.name) + '</span>' +
    '<span class="ind-value">' + formatValue(ind, ind.value) + ' <span class="ind-year">(' + ind.year + ')</span></span>' +
    '<span class="ind-cat">' + escapeHtml(ind.category) + '</span></button></li>'
  ).join('');
  const detail = selected
    ? '<div class="section-head"><h2>' + escapeHtml(selected.name) + '</h2>' + chartToggle('explorer', state.charts.explorer) + '</div>' +
      '<p class="lede">' + escapeHtml(selected.blurb) + '</p>' +
      '<p class="big-value">' + formatValue(selected, selected.value) + ' <span>' + escapeHtml(selected.unit) + ', ' + selected.year + '</span></p>' +
      indicatorChart(selected, state.charts.explorer) + dataTable(selected) +
      '<p class="chart-note">Source: ' + escapeHtml(selected.source) + '. <a href="#/indicator/' + selected.id + '">Open this indicator’s own page →</a></p>'
    : '<p>No indicator matches that search. Try clearing the search or choosing another topic.</p>';
  return '<section><p class="eyebrow">Tool</p><h1>Data explorer</h1>' +
    '<p class="lede">Every indicator in the site — ' + INDICATORS.length + ' of them — in one place. Search, filter by topic, pick one, and see its trend and yearly figures.</p></section>' +
    '<section class="explorer"><div class="explorer-controls"><label class="search-label">Search indicators <input id="explorer-search" type="search" data-control="explorer-search" placeholder="Try “poverty”, “school”, “trade”… " value="' + escapeHtml(state.explorerQuery) + '"></label>' +
    '<div class="toggle wrap" role="group" aria-label="Filter by topic">' + catButtons + '</div></div>' +
    '<div class="explorer-grid"><div><h2>Indicators' + (list.length !== INDICATORS.length ? ' (' + list.length + ' of ' + INDICATORS.length + ')' : '') + '</h2>' +
    '<ul class="indicator-list">' + (rows || '<li class="empty">No indicators match.</li>') + '</ul></div>' +
    '<div>' + detail + '</div></div></section>';
}

export function renderIndicator(id, state) {
  const indicator = indicatorById(id);
  if (!indicator) {
    return '<section><h1>Indicator not found</h1><p>There is no indicator with that address. <a href="#/explorer">Browse all indicators in the explorer →</a></p></section>';
  }
  const related = INDICATORS.filter((ind) => ind.category === indicator.category && ind.id !== indicator.id);
  const relatedLinks = related.map((ind) => '<li><a href="#/indicator/' + ind.id + '">' + escapeHtml(ind.name) + '</a> — ' + formatValue(ind, ind.value) + ' (' + ind.year + ')</li>').join('');
  return '<section><p class="eyebrow">' + escapeHtml(indicator.category) + ' · Indicator</p>' +
    '<h1>' + escapeHtml(indicator.name) + '</h1>' +
    '<p class="lede">' + escapeHtml(indicator.blurb) + '</p>' +
    '<p class="big-value">' + formatValue(indicator, indicator.value) + ' <span>' + escapeHtml(indicator.unit) + ', ' + indicator.year + '</span></p></section>' +
    '<section><div class="section-head"><h2>Trend</h2>' + chartToggle('detail', state.charts.detail) + '</div>' +
    indicatorChart(indicator, state.charts.detail) + dataTable(indicator) +
    '<p class="chart-note">Source: ' + escapeHtml(indicator.source) + '. Figures rounded for display; see <a href="#/sources">Sources &amp; method</a>.</p></section>' +
    (relatedLinks ? '<section><h2>More in ' + escapeHtml(indicator.category) + '</h2><ul class="related">' + relatedLinks + '</ul></section>' : '') +
    '<p><a href="#/explorer">← Back to the data explorer</a></p>';
}

export function renderSources() {
  const rows = INDICATORS.map((ind) =>
    '<tr><td><a href="#/indicator/' + ind.id + '">' + escapeHtml(ind.name) + '</a></td><td>' + ind.year + '</td><td>' + escapeHtml(ind.source) + '</td></tr>'
  ).join('');
  return '<section><p class="eyebrow">About the data</p><h1>Sources &amp; method</h1>' +
    '<p class="lede">NusaData is an independent reader’s guide to Indonesia’s published statistics. It is not affiliated with BPS — Statistics Indonesia, the World Bank, or any government body, and it copies no other site’s design or text.</p></section>' +
    '<section><h2>How figures are chosen</h2><ul class="facts">' +
    '<li>Every figure is a published headline number from BPS — Statistics Indonesia or the World Bank’s World Development Indicators, with the publisher and year shown beside it.</li>' +
    '<li>Where the two publishers disagree, the national publisher (BPS) is used and the difference is noted — for example life expectancy: BPS 74.2 years (2024) against the World Bank’s model-based 71.3.</li>' +
    '<li>Figures are rounded to one decimal place for display. Rounding can make a chart’s labels differ by 0.1 from the publisher’s own tables; the underlying value is the publisher’s.</li>' +
    '<li>Years are the reference year of the figure, not the publication date. A 2024 figure may have been published in 2025.</li>' +
    '<li>Province populations are BPS mid-year estimates; province poverty rates are September 2024; province HDI is BPS 2024.</li>' +
    '<li>Nothing on this site is estimated, modelled or invented by the site itself. If a year has no published figure, the chart leaves the gap — it never fills one in.</li></ul></section>' +
    '<section><h2>Every indicator and its source</h2>' +
    '<table class="data-table"><thead><tr><th scope="col">Indicator</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
    '<section><h2>Publishers</h2><ul class="facts">' +
    '<li><strong>BPS — Statistics Indonesia</strong> (bps.go.id): the national statistics office. Population, national accounts, prices, poverty, labour force (Sakernas) and the Human Development Index.</li>' +
    '<li><strong>World Bank</strong> (data.worldbank.org): World Development Indicators. Urban share, fertility, GDP in US dollars, infant mortality, health spending and employment by sector.</li>' +
    '<li><strong>Ministry of Health</strong> (kemkes.go.id): Indonesian Nutrition Status Survey (SSGI) for stunting.</li>' +
    '<li><strong>United Nations</strong>: World Population Prospects 2024 for the age pyramid and median age.</li></ul>' +
    '<p class="fineprint">Site compiled November 2026. Figures were checked against the publishers’ releases; check the publisher for the latest revision.</p></section>';
}

export function renderNotFound() {
  return '<section><h1>Page not found</h1><p>That address does not exist on this site. <a href="#/">Go to the overview →</a></p></section>';
}
