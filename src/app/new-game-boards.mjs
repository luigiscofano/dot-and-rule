import { crownwakeDistance } from '../logic/crownwake.mjs';
import { silkMillFlow } from '../logic/silkmill.mjs';
// Vetores compartilhados entre tabuleiro, exemplos didáticos e impressão.
export const crownGlyph =
  '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l7 6 6-10 6 10 7-6-4 16H7zM8 28h16"/></svg>';
// O X do assento tem geometria própria: não é o pequeno marcador lateral dos outros anéis.
const crownExclusionGlyph =
  '<svg class="crown-exclusion" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M5 5L27 27M27 5L5 27"/></svg>';
const tilePaths = [
  '',
  'M16 0V32M0 16H32',
  'M16 0Q16 16 32 16M0 16Q16 16 16 32',
  'M16 0Q16 16 0 16M16 32Q16 16 32 16'
];
export const silkGlyph = (n) =>
  n
    ? '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="' +
      tilePaths[n] +
      '"/></svg>'
    : '';
export const silkSymbol = (n) =>
  '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">' +
  ([
    '',
    '<circle cx="16" cy="16" r="10"/>',
    '<path d="M16 5 27 26H5Z"/>',
    '<rect x="6" y="6" width="20" height="20" rx="1"/>'
  ][n] ?? '') +
  '</svg>';
const symbolName = (n) => ['', 'circle', 'triangle', 'square'][n];
const tileName = (n) => ['empty', 'silk-straight', 'silk-bend', 'silk-mirror'][n ?? 0];
const label = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const matchedLabel = (t, met) => (met ? ', ' + t('matched') : '');
export function crownwakeBoard(l, s, t, done) {
  const n = l.size;
  const pos = (i, r) => [
    50 + r * Math.sin((i * 2 * Math.PI) / n),
    50 - r * Math.cos((i * 2 * Math.PI) / n)
  ];
  const marks = s.board.shapes,
    count = Object.values(marks).filter((v) => v === 1).length;
  const cells = Array.from({ length: n }, (_, i) => marks[i] ?? 0);
  const metClue = (edge, clue) => {
    if (crownwakeDistance(cells, edge) !== clue || count > l.crowns) return false;
    if (count === l.crowns) return true;
    // A pista só está definitivamente satisfeita se os extremos têm
    // coroas e todos os assentos entre elas já estão riscados.
    let left = edge,
      right = (edge + 1) % n;
    while (cells[left] === 2) left = (left + n - 1) % n;
    while (cells[right] === 2) right = (right + 1) % n;
    return cells[left] === 1 && cells[right] === 1;
  };
  const pegs = Array.from({ length: n }, (_, i) => {
    const [x, y] = pos(i, 32),
      v = marks[i];
    return `<div class="crown-seat" style="left:${x}%;top:${y}%"><button data-action="c${i}" class="ring-peg ${v ? 'played' : ''}" aria-label="${label(t('ring-position') + ' ' + (i + 1) + ', ' + t(v === 1 ? 'crown-piece' : v === 2 ? 'cross' : 'empty'))}" ${done ? 'disabled' : ''}>${v === 1 ? crownGlyph : v === 2 ? crownExclusionGlyph : '<span class="crown-seat-dot"></span>'}</button></div>`;
  }).join('');
  const badges = l.clues
    .map(({ edge, value }) => {
      const [cx, cy] = pos(edge + 0.5, 45),
        met = metClue(edge, value);
      return `<span class="crown-clue${met ? ' clue-met' : ''}" role="img" aria-label="${label(t('crown-edge') + ' ' + (edge + 1) + '–' + (((edge + 1) % n) + 1) + ': ' + value + matchedLabel(t, met))}" style="left:${cx}%;top:${cy}%">${value}</span>`;
    })
    .join('');
  return `<div class="crownwake-board" style="--seat-size:${Math.min(17, 150 / n)}%"><svg viewBox="0 0 100 100" class="new-game-ring" aria-hidden="true"><circle cx="50" cy="50" r="32" fill="none" stroke="var(--fine)" stroke-width=".6"/>${l.clues
    .map(({ edge }) => {
      const [a, b] = pos(edge + 0.5, 32),
        [x, y] = pos(edge + 0.5, 45);
      return `<path d="M${a} ${b}L${x} ${y}" stroke="var(--fine)" stroke-width=".8"/>`;
    })
    .join(
      ''
    )}</svg><div class="crown-center${count === l.crowns ? ' clue-met' : ''}" role="img" aria-label="${label(t('crown-piece') + ': ' + count + '/' + l.crowns + matchedLabel(t, count === l.crowns))}">${crownGlyph}<strong>${count}/${l.crowns}</strong></div>${pegs}${badges}</div>`;
}

export function silkMillBoard(l, s, t, done) {
  const { w, h, inp, out, givens } = l,
    side = [];
  const flow = silkMillFlow(l, s.board.shapes);
  const symbol = (n, side, i, met = false) =>
    `<span class="silk-symbol${met ? ' clue-met' : ''}" role="img" aria-label="${label(t(side) + ' ' + (i + 1) + ': ' + t(symbolName(n)) + matchedLabel(t, met))}">${silkSymbol(n)}</span>`;
  for (let r = -1; r <= h; r++)
    for (let c = -1; c <= w; c++) {
      if ((r === -1 || r === h) && (c === -1 || c === w)) {
        side.push('<span></span>');
        continue;
      }
      if (r === -1) {
        side.push(symbol(inp[c], 'silk-top', c, flow.matched[c]));
        continue;
      }
      if (c === -1) {
        side.push(symbol(inp[w + r], 'silk-left', r, flow.matched[w + r]));
        continue;
      }
      if (r === h) {
        side.push(symbol(out[c], 'silk-bottom', c, flow.matched[w + h + c]));
        continue;
      }
      if (c === w) {
        side.push(symbol(out[w + r], 'silk-right', r, flow.matched[2 * w + h + r]));
        continue;
      }
      const i = r * w + c,
        v = givens?.[i] ?? s.board.shapes[i],
        fixed = Object.hasOwn(givens ?? {}, i);
      side.push(
        `<button data-action="c${i}" class="cell silk-tile ${fixed ? 'fixed' : v ? 'played' : 'vacant'}" aria-label="${label(t('row') + ' ' + (r + 1) + ', ' + t('col') + ' ' + (c + 1) + ', ' + t(tileName(v)) + (fixed ? ', ' + t('fixed') : ''))}" ${done || fixed ? 'disabled' : ''}>${silkGlyph(v) || '<span class="crown-seat-dot"></span>'}</button>`
      );
    }
  return `<div class="silk-board" data-piece-count="${l.tiles?.length ?? 3}" style="--silk-cols:${w + 2}">${side.join('')}</div>`;
}
// Na impressão, os símbolos nunca dependem da cor ou do estado do navegador.
export function printCrown(l, sol) {
  const pos = (i, r) => [
    100 + r * Math.sin((i * 2 * Math.PI) / l.size),
    100 - r * Math.cos((i * 2 * Math.PI) / l.size)
  ];
  const rad = Math.min(15, 110 / l.size);
  const circle = (x, y, r, fill = 'white') =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#111" stroke-width="1.25"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 210 210" fill="#111" font-family="Arial"><circle cx="100" cy="100" r="64" stroke="#111" fill="none"/>${l.clues
    .map(({ edge, value }) => {
      const [x, y] = pos(edge + 0.5, 89),
        [a, b] = pos(edge + 0.5, 64);
      return `<path d="M${a} ${b} L${x} ${y}" stroke="#111"/>${circle(x, y, 8)}<text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle">${value}</text>`;
    })
    .join('')}${Array.from({ length: l.size }, (_, i) => {
    const [x, y] = pos(i, 64);
    return (
      circle(x, y, rad) +
      (sol?.[i] === 1
        ? `<g transform="translate(${x - rad * 0.7} ${y - rad * 0.7}) scale(${(rad * 1.4) / 32})" stroke="#111" fill="none" stroke-width="2.4">${crownGlyph.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`
        : sol?.[i] === 2
          ? `<text x="${x}" y="${y + 4}" text-anchor="middle">×</text>`
          : '')
    );
  }).join(
    ''
  )}<text x="100" y="105" font-size="15" text-anchor="middle">♛ × ${l.crowns}</text></svg>`;
}
export function printSilk(l, sol) {
  const { w, h, inp, out, givens } = l,
    cell = 32,
    parts = [];
  const vector = (s, x, y, z) =>
    s
      ? '<g transform="translate(' +
        x +
        ' ' +
        y +
        ') scale(' +
        z / 32 +
        ')" stroke="#111" fill="none" stroke-width="2.4" stroke-linejoin="round">' +
        s.replace(/^<svg[^>]*>|<\/svg>$/g, '') +
        '</g>'
      : '';
  for (let r = -1; r <= h; r++)
    for (let c = -1; c <= w; c++) {
      const x = (c + 1) * cell,
        y = (r + 1) * cell;
      if ((r === -1 || r === h) && (c === -1 || c === w)) continue;
      if (r === -1 || r === h || c === -1 || c === w) {
        const n = r === -1 ? inp[c] : r === h ? out[c] : c === -1 ? inp[w + r] : out[w + r];
        parts.push(vector(silkSymbol(n), x + 4, y + 4, 24));
        continue;
      }
      const i = r * w + c,
        v = givens?.[i] ?? sol?.[i],
        fixed = Object.hasOwn(givens ?? {}, i);
      parts.push(
        `<rect x="${x}" y="${y}" width="32" height="32" fill="#fff" stroke="#111" stroke-width="${fixed ? 2 : 1}"/>` +
          vector(silkGlyph(v), x, y, 32)
      );
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(w + 2) * cell} ${(h + 2) * cell}">${parts.join('')}</svg>`;
}
