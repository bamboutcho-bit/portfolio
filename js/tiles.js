/* Draws the zellige stars. One star = two overlapping squares, the "khatam" of Moroccan tilework. */
const star = (R, turn = 0, n = 8, k = 0.7654) => {
  const p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i * Math.PI) / n + (turn * Math.PI) / 180, r = i % 2 ? R * k : R;
    p.push((r * Math.cos(a)).toFixed(2) + ',' + (r * Math.sin(a)).toFixed(2));
  }
  return p.join(' ');
};
const poly = (points, attrs) => `<polygon points="${points}" ${attrs}/>`;
const ring = (n, d, turn) => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${(360 / n) * i + turn})"/>`).join('');

const GLYPHS = {
  server: '<path d="M-20-18h40v14h-40zM-20 4h40v14h-40zM-12-11h.1M-12 11h.1M0-11h12M0 11h12"/>',
  people: '<circle cx="-8" cy="-9" r="7"/><path d="M-22 18c0-18 28-18 28 0M7-16a7 7 0 0 1 0 14M12 4c6 2 10 6 10 14"/>',
  vinyl: '<circle r="21"/><circle r="7"/><path d="M0 0h.1M-14-4a15 15 0 0 1 10-10M14 4a15 15 0 0 1-10 10"/>',
  hex: '<path d="M0-22 19-11v22L0 22-19 11v-22z"/><path d="M-8 1l6 6L9-6"/>',
  play: '<path d="M-22-15h44v30h-44zM-6-8v16L8 0z"/>',
  wave: '<path d="M-22 15h44M-22 7C-8 7-14-18 4-18c11 0 15 11 8 16-5 3-10-1-8-6M2 7c6 0 12 0 20-5"/>',
  pad: '<path d="M-12-11h24c9 0 12 24 6 26-5 2-8-7-12-7H-6c-4 0-7 9-12 7-6-2-3-26 6-26zM-14-2h8M-10-6v8M9-4h.1M13 1h.1"/>',
  candles: '<path d="M-14-20v8M-14 8v10M-19-12h10V8h-10zM0-12v6M0 12v8M-5-6H5v18H-5zM14-22v6M14 2v10M9-16h10V2H9z"/>',
  nodes: '<circle r="6"/><circle cx="-16" cy="-15" r="5"/><circle cx="16" cy="-15" r="5"/><circle cx="-16" cy="15" r="5"/><circle cx="16" cy="15" r="5"/><path d="M-12-11l8 7M12-11l-8 7M-12 11l8-7M12 11l-8-7"/>',
  chip: '<path d="M-13-13h26v26h-26zM-5-5H5V5H-5zM-7-13v-8M7-13v-8M-7 13v8M7 13v8M-13-7h-8M-13 7h-8M13-7h8M13 7h8"/>',
  film: '<path d="M-21-16h42v32h-42zM-11-16v32M11-16v32M-21-5h10M-21 6h10M11-5h10M11 6h10"/>',
  bag: '<path d="M-16-8h32l3 28h-38zM-8-2v-10a8 8 0 0 1 16 0v10"/>',
  check: '<path d="M-21-13l4 4 7-8M-21 9l4 4 7-8M0-11h21M0 11h21"/>',
  book: '<path d="M0-13C-6-18-14-18-22-16v30c8-2 16-2 22 3 6-5 14-5 22-3v-30c-8-2-16-2-22 3zM0-13v30"/>',
  paw: '<circle cx="-15" cy="-4" r="4.500"/><circle cx="-6" cy="-15" r="4.500"/><circle cx="6" cy="-15" r="4.500"/><circle cx="15" cy="-4" r="4.500"/><path d="M0-3c8 0 15 9 12 16-3 6-8 2-12 2s-9 4-12-2C-15 6-8-3 0-3z"/>',
  gears: '<circle cx="-7" cy="5" r="6"/><path d="M-7-7v-3M-7 17v3M-19 5h-3M5 5h3M-15-3l-3-3M1 13l3 3M-15 13l-3 3M1-3l2-2"/><circle cx="14" cy="-13" r="4"/><path d="M14-21v-2M14-5v2M22-13h2"/>'
};

/* Four ways to cut the inner pieces, so that neighbouring stars differ. */
const CUTS = [
  c => `<g fill="${c}">${ring(8, 'M0-88 9-70 0-60-9-70z', 0)}</g>`,
  c => `<g fill="none" stroke="${c}" stroke-width="3">${poly(star(80, 22.5), '')}${poly(star(80), '')}</g>`,
  c => `<g fill="${c}">${ring(8, 'M0-90 6-72-6-72z', 0)}${ring(8, 'M0-70 7-62 0-56-7-62z', 22.5)}</g>`,
  c => `<g fill="none" stroke="${c}" stroke-width="3">${poly(star(84), '')}</g><g fill="${c}">${ring(8, 'M0-76a6 6 0 1 1-.1 0z', 0)}</g>`
];

function tile(p, i) {
  return `<svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
    ${poly(star(99), `class="glaze" fill="${p.c}"`)}
    <g class="turn">${CUTS[i % 4](p.c2)}</g>
    ${poly(star(52, 22.5), `fill="${p.c2}"`)}
    <g fill="none" stroke="${p.c}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.120)">${GLYPHS[p.glyph]}</g></svg>`;
}

/* The large rosette on a project's own page. */
function rosette(p, i) {
  const L = p.c2, n = [16, 12, 16, 12][i % 4];
  return `<svg viewBox="-200 -200 400 400" aria-hidden="true" focusable="false">
    <g class="spin slow" fill="none" stroke="${L}" stroke-width="2">${poly(star(196, 0, n, 0.86), '')}${poly(star(196, 180 / n, n, 0.86), '')}</g>
    <g class="spin back" fill="${L}">${ring(n, 'M0-164 13-140 0-116-13-140z', 0)}</g>
    <g class="spin slow" fill="none" stroke="${L}" stroke-width="2">${poly(star(150), '')}${poly(star(150, 22.5), '')}</g>
    <g class="spin" fill="${L}" opacity=".45">${ring(8, 'M0-112 11-94 0-78-11-94z', 22.5)}</g>
    ${poly(star(80), `fill="${L}"`)}
    <g fill="none" stroke="${p.c}" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round" transform="scale(1.700)">${GLYPHS[p.glyph]}</g></svg>`;
}

/* The plain wall behind the stars: white outlines on cobalt, as one repeating square. */
function wall(fill, line) {
  const quarter = [[-100, -100], [100, -100], [-100, 100], [100, 100]].map(([x, y]) => `<g transform="translate(${x} ${y})">${poly(star(30), `fill="${line}"`)}${poly(star(15, 22.5), `fill="${fill}"`)}</g>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" width="200" height="200">${poly(star(99), `fill="none" stroke="${line}" stroke-width="2.500"`)}${poly(star(70, 22.5), `fill="none" stroke="${line}" stroke-width="2"`)}${poly(star(44), `fill="${line}"`)}${quarter}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
