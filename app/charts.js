// NusaData — chart builders. Every chart is plain inline SVG drawn from the
// data in data.js: no library, no network, nothing fetched at run time.
// Each function returns an SVG string; the views drop it into the page.
// All charts carry a text alternative (role="img" + aria-label) and a data
// table is always available beside the chart on the indicator pages.

const INK = '#123f3c';
const MUTED = '#5d7370';
const TEAL = '#0f766e';
const TEAL_SOFT = '#99d5cf';
const AMBER = '#d97706';
const AMBER_SOFT = '#fcd34d';
const GRID = '#dce6e3';
const RED = '#b45309';

function escapeText(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function niceTicks(min, max, count) {
  if (min === max) return [min];
  const span = max - min;
  const step = Math.pow(10, Math.floor(Math.log10(span / count)));
  const nice = [1, 2, 5, 10].map((m) => m * step).find((s) => span / s <= count) || 10 * step;
  const ticks = [];
  for (let v = Math.ceil(min / nice) * nice; v <= max + 1e-9; v += nice) {
    ticks.push(Math.round(v * 1000) / 1000);
  }
  return ticks;
}

function chartShell(width, height, label, inner, caption) {
  return (
    '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' +
    escapeText(label) + '" class="chart">' + inner + '</svg>' +
    (caption ? '<p class="chart-note">' + caption + '</p>' : '')
  );
}

// Line chart over [year, value] pairs.
export function lineChart(series, options) {
  const opts = options || {};
  const width = 640;
  const height = 300;
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 34;
  const values = series.map((p) => p[1]);
  let min = Math.min.apply(null, values);
  let max = Math.max.apply(null, values);
  if (min > 0 && (max - min) / max < 0.4) min = Math.max(0, min - (max - min) * 0.4);
  if (min < 0) min = Math.min(min, 0);
  else min = Math.min(0, min);
  if (max <= min) max = min + 1;
  const years = series.map((p) => p[0]);
  const x = (i) => padL + (i * (width - padL - padR)) / Math.max(1, series.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (height - padT - padB);
  const ticks = niceTicks(min, max, 4);
  let inner = '';
  ticks.forEach((t) => {
    inner += '<line x1="' + padL + '" y1="' + y(t).toFixed(1) + '" x2="' + (width - padR) + '" y2="' + y(t).toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    inner += '<text x="' + (padL - 8) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + t + '</text>';
  });
  const points = series.map((p, i) => x(i).toFixed(1) + ',' + y(p[1]).toFixed(1)).join(' ');
  inner += '<polyline points="' + points + '" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  series.forEach((p, i) => {
    inner += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p[1]).toFixed(1) + '" r="4" fill="#ffffff" stroke="' + TEAL + '" stroke-width="2.5"/>';
    inner += '<text x="' + x(i).toFixed(1) + '" y="' + (y(p[1]) - 10).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + INK + '">' + p[1] + '</text>';
    inner += '<text x="' + x(i).toFixed(1) + '" y="' + (height - 10) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + p[0] + '</text>';
  });
  const label = (opts.label || 'Line chart') + ': ' + series.map((p) => p[0] + ' ' + p[1]).join(', ');
  return chartShell(width, height, label, inner, opts.caption || '');
}

// Vertical bar chart over [label, value] pairs.
export function barChart(pairs, options) {
  const opts = options || {};
  const width = 640;
  const height = 300;
  const padL = 52;
  const padR = 14;
  const padT = 24;
  const padB = 34;
  const values = pairs.map((p) => p[1]);
  const max = Math.max.apply(null, values.concat([0])) || 1;
  const min = Math.min.apply(null, values.concat([0]));
  const top = max * 1.12;
  const bottom = min < 0 ? min * 1.12 : 0;
  const slot = (width - padL - padR) / pairs.length;
  const barW = Math.min(46, slot * 0.62);
  const y = (v) => padT + (1 - (v - bottom) / (top - bottom)) * (height - padT - padB);
  const zeroY = y(0);
  let inner = '';
  niceTicks(bottom, top, 4).forEach((t) => {
    inner += '<line x1="' + padL + '" y1="' + y(t).toFixed(1) + '" x2="' + (width - padR) + '" y2="' + y(t).toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    inner += '<text x="' + (padL - 8) + '" y="' + (y(t) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + t + '</text>';
  });
  pairs.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const v = p[1];
    const barTop = v >= 0 ? y(v) : zeroY;
    const barH = Math.abs(y(v) - zeroY);
    const fill = v < 0 ? RED : (opts.highlight === i ? AMBER : TEAL);
    inner += '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + barTop.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1, barH).toFixed(1) + '" rx="3" fill="' + fill + '"/>';
    inner += '<text x="' + cx.toFixed(1) + '" y="' + (barTop - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + INK + '">' + v + '</text>';
    inner += '<text x="' + cx.toFixed(1) + '" y="' + (height - 10) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + escapeText(String(p[0])) + '</text>';
  });
  const label = (opts.label || 'Bar chart') + ': ' + pairs.map((p) => p[0] + ' ' + p[1]).join(', ');
  return chartShell(width, height, label, inner, opts.caption || '');
}

// Horizontal bar chart over [label, value] pairs — best for ranked lists.
export function hbarChart(pairs, options) {
  const opts = options || {};
  const rowH = 34;
  const width = 640;
  const height = 28 + pairs.length * rowH + 8;
  const padL = 132;
  const padR = 56;
  const max = Math.max.apply(null, pairs.map((p) => p[1])) || 1;
  let inner = '';
  pairs.forEach((p, i) => {
    const yTop = 14 + i * rowH;
    const w = ((width - padL - padR) * p[1]) / max;
    const fill = opts.highlight === i ? AMBER : TEAL;
    inner += '<text x="' + (padL - 10) + '" y="' + (yTop + 15) + '" text-anchor="end" font-size="12" fill="' + INK + '">' + escapeText(String(p[0])) + '</text>';
    inner += '<rect x="' + padL + '" y="' + yTop + '" width="' + Math.max(2, w).toFixed(1) + '" height="20" rx="3" fill="' + fill + '"/>';
    inner += '<text x="' + (padL + w + 8).toFixed(1) + '" y="' + (yTop + 15) + '" font-size="12" font-weight="600" fill="' + INK + '">' + p[1] + '</text>';
  });
  const label = (opts.label || 'Horizontal bar chart') + ': ' + pairs.map((p) => p[0] + ' ' + p[1]).join(', ');
  return chartShell(width, height, label, inner, opts.caption || '');
}

// Donut chart with a legend. Shares must sum to about 100.
export function donutChart(slices, options) {
  const opts = options || {};
  const size = 300;
  const cx = 110;
  const cy = 110;
  const r = 82;
  const rIn = 52;
  const colors = [TEAL, AMBER, '#2a9d8f', '#e76f51', '#457b9d', '#8ab17d', '#e9c46a', '#6d6875', '#b7b7a4'];
  let angle = -Math.PI / 2;
  let inner = '';
  slices.forEach((s, i) => {
    const frac = s.share / 100;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + rIn * Math.cos(a1);
    const yi1 = cy + rIn * Math.sin(a1);
    const xi0 = cx + rIn * Math.cos(a0);
    const yi0 = cy + rIn * Math.sin(a0);
    inner += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + rIn + ' ' + rIn + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) +
      ' Z" fill="' + colors[i % colors.length] + '"/>';
  });
  inner += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="20" font-weight="700" fill="' + INK + '">' + (opts.center || '') + '</text>';
  inner += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + escapeText(opts.centerLabel || '') + '</text>';
  let legend = '';
  slices.forEach((s, i) => {
    legend += '<li><span class="swatch" style="background:' + colors[i % colors.length] + '"></span>' +
      escapeText(s.name) + ' <strong>' + s.share + '%</strong></li>';
  });
  const label = (opts.label || 'Donut chart') + ': ' + slices.map((s) => s.name + ' ' + s.share + '%').join(', ');
  return '<div class="donut-wrap"><svg viewBox="0 0 220 220" role="img" aria-label="' + escapeText(label) +
    '" class="chart donut">' + inner + '</svg><ul class="legend">' + legend + '</ul></div>' +
    (opts.caption ? '<p class="chart-note">' + opts.caption + '</p>' : '');
}

// Population pyramid: female bars to the left, male to the right.
export function pyramidChart(bands, options) {
  const opts = options || {};
  const rowH = 24;
  const width = 640;
  const height = 30 + bands.length * rowH + 8;
  const mid = width / 2;
  const max = Math.max.apply(null, bands.flatMap((b) => [b.female, b.male])) || 1;
  const half = (width - 150) / 2;
  let inner = '';
  inner += '<text x="' + (mid - half - 6) + '" y="16" text-anchor="end" font-size="12" font-weight="600" fill="' + INK + '">Female</text>';
  inner += '<text x="' + (mid + half + 6) + '" y="16" font-size="12" font-weight="600" fill="' + INK + '">Male</text>';
  bands.forEach((b, i) => {
    const yTop = 22 + i * rowH;
    const wF = (b.female / max) * half;
    const wM = (b.male / max) * half;
    inner += '<text x="' + mid + '" y="' + (yTop + 14) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + escapeText(b.band) + '</text>';
    inner += '<rect x="' + (mid - 26 - wF).toFixed(1) + '" y="' + yTop + '" width="' + wF.toFixed(1) + '" height="16" rx="2" fill="' + TEAL + '"/>';
    inner += '<rect x="' + (mid + 26).toFixed(1) + '" y="' + yTop + '" width="' + wM.toFixed(1) + '" height="16" rx="2" fill="' + AMBER + '"/>';
  });
  const label = (opts.label || 'Population pyramid') + ': ' + bands.map((b) => b.band + ' years, ' + b.female + 'm women and ' + b.male + 'm men').join('; ');
  return chartShell(width, height, label, inner, opts.caption || '');
}

export { TEAL_SOFT, AMBER_SOFT };
