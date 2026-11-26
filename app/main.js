// NusaData — router and controls. Hash routes: #/ (overview), #/population,
// #/economy, #/health, #/education, #/employment, #/regions, #/explorer,
// #/indicator/<id>, #/sources. The state lives here and survives between
// pages; every control on every page re-renders through the same views, so
// a control that does nothing is a bug, not a decoration.

import {
  renderOverview, renderPopulation, renderEconomy, renderHealth,
  renderEducation, renderEmployment, renderRegions, renderExplorer,
  renderIndicator, renderSources, renderNotFound,
} from './views.js';

const app = document.getElementById('app');
const navLinks = Array.from(document.querySelectorAll('[data-nav]'));

const state = {
  year: 2024,
  charts: { growth: 'line', explorer: 'line', detail: 'line' },
  sectorMode: 'donut',
  regionSort: 'population',
  province: 'West Java',
  explorerQuery: '',
  explorerCategory: 'All',
  explorerIndicator: 'population',
};

const ROUTES = {
  '': renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  health: renderHealth,
  education: renderEducation,
  employment: renderEmployment,
  regions: renderRegions,
  explorer: renderExplorer,
  sources: renderSources,
};

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { page: parts[0] || '', arg: parts[1] || null };
}

function render() {
  const { page, arg } = parseHash();
  let html;
  if (page === 'indicator' && arg) {
    html = renderIndicator(arg, state);
  } else if (Object.prototype.hasOwnProperty.call(ROUTES, page)) {
    html = ROUTES[page](state);
  } else {
    html = renderNotFound();
  }
  app.innerHTML = html;
  const active = page === 'indicator' ? 'explorer' : page;
  navLinks.forEach((link) => {
    const target = link.getAttribute('data-nav');
    if (target === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  const heading = app.querySelector('h1');
  if (heading) document.title = heading.textContent + ' — NusaData · Indonesia in Numbers';
  // Set on every completed render, so a check can tell the page is drawn
  // (module evaluation and hash navigation both end up here). The DOM
  // marker is the checkable one: a plain window property is not reliably
  // visible to an automation evaluate in this browser build.
  document.documentElement.setAttribute('data-nusadata-ready', 'true');
  window.__nusadataReady = true;
}

function wireControls() {
  // One delegated listener covers every control on every page.
  app.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-toggle]');
    if (toggle) {
      const group = toggle.getAttribute('data-toggle');
      const kind = toggle.getAttribute('data-kind');
      if (group === 'growth') state.charts.growth = kind;
      else if (group === 'explorer') state.charts.explorer = kind;
      else if (group === 'detail') state.charts.detail = kind;
      else if (group === 'sectors') state.sectorMode = kind;
      render();
      return;
    }
    const sort = event.target.closest('[data-sort]');
    if (sort) {
      state.regionSort = sort.getAttribute('data-sort');
      render();
      return;
    }
    const category = event.target.closest('[data-category]');
    if (category) {
      state.explorerCategory = category.getAttribute('data-category');
      render();
      return;
    }
    const row = event.target.closest('[data-indicator]');
    if (row) {
      state.explorerIndicator = row.getAttribute('data-indicator');
      render();
      return;
    }
    const province = event.target.closest('[data-province]');
    if (province) {
      state.province = province.getAttribute('data-province');
      render();
      const select = document.getElementById('province-select');
      if (select) select.focus();
    }
  });

  app.addEventListener('change', (event) => {
    const control = event.target.closest('[data-control]');
    if (!control) return;
    const kind = control.getAttribute('data-control');
    if (kind === 'year') {
      state.year = Number(control.value);
      render();
    } else if (kind === 'province') {
      state.province = control.value;
      render();
    }
  });

  app.addEventListener('input', (event) => {
    const control = event.target.closest('[data-control="explorer-search"]');
    if (!control) return;
    state.explorerQuery = control.value;
    // Re-render the list without losing the caret: only rebuild the list
    // and the heading, not the whole page.
    const route = parseHash();
    if (route.page !== 'explorer') return;
    const search = document.getElementById('explorer-search');
    const caret = search ? search.selectionStart : 0;
    render();
    const again = document.getElementById('explorer-search');
    if (again) {
      again.focus();
      again.setSelectionRange(caret, caret);
    }
  });
}

window.addEventListener('hashchange', render);
wireControls();
render();

// A tiny hook the screenshots and the site's own checks use: the page is
// fully rendered when this is true.
window.__nusadataReady = true;
