// Primitivas SVG/HTML e rótulos acessíveis compartilhados pelos tabuleiros.
export const lineLayer = (width, height, body) =>
  `<svg class="drawing" viewBox="0 0 ${width} ${height}" aria-hidden="true">${body}</svg>`;

export const point = (cellIndex, width) => [
  (cellIndex % width) + 0.5,
  Math.floor(cellIndex / width) + 0.5
];

const pos = ([x, y]) => ({ x, y });

export const matchedLabel = (translate, met) => (met ? ', ' + translate('matched') : '');

export const coord = (cellIndex, width, translate) =>
  `${translate('row')} ${Math.floor(cellIndex / width) + 1}, ${translate('col')} ${(cellIndex % width) + 1}`;

export const symbol = (symbolIndex) =>
  `<span aria-hidden="true" class="symbol ${['dot', 'triangle', 'square'][symbolIndex]}"></span>`;

export const button = (id, label, inner, opts = {}) =>
  `<button type="button" data-action="${id}" title="${label}" aria-label="${label}" ${opts.off ? 'disabled' : ''} ${opts.pressed === undefined ? '' : `aria-pressed="${opts.pressed}"`} class="${opts.className ?? ''}">${inner}</button>`;

export const cell = (cellIndex, width, translate, body, label, classes, off, display = cellIndex) =>
  button('c' + cellIndex, [coord(display, width, translate), ...label].join(', '), body, {
    className: 'cell ' + classes,
    off
  });

export const stroke = (orientation) =>
  `<span class="cover-stroke ${orientation}" aria-hidden="true"></span>`;

export const arrowsByDirection = { up: '↑', right: '→', down: '↓', left: '←' };

export const crossed = '<span class="exclusion-mark" aria-hidden="true">×</span>';

export const dotState = (session, cellIndex) =>
  session.board.dots.includes(cellIndex)
    ? 'dot'
    : session.board.notes.includes(cellIndex)
      ? 'cross'
      : 'empty';

export const dotBody = (state) => (state === 'dot' ? symbol(0) : state === 'cross' ? crossed : '');

export const dotClass = (state) =>
  state === 'dot' ? 'played' : state === 'cross' ? 'crossed' : 'vacant';

export const tool = (k, translate, active, off, inner) =>
  button(k, translate(k.replace(/^tool-/, '')), inner, { className: 'chip', off, pressed: active });

export const tools = (translate, content) =>
  `<div class="tools" role="group" aria-label="${translate('tools')}">${content}</div>`;

export const segment = (a, b, width, cls) => {
  const { x, y } = pos(point(a, width)),
    [x2, y2] = point(b, width);
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
};

export function drawChoice(
  cellIndex,
  width,
  translate,
  session,
  completed,
  fixed,
  value,
  visual,
  names,
  display = cellIndex
) {
  const selected = session.selected === cellIndex;
  return cell(
    cellIndex,
    width,
    translate,
    value === undefined ? '' : visual(value),
    [
      translate(value === undefined ? 'empty' : names[value]),
      ...(fixed ? [translate('fixed')] : []),
      ...(selected ? [translate('selected')] : [])
    ],
    (fixed ? 'fixed' : value === undefined ? 'vacant' : 'played') + (selected ? ' selected' : ''),
    completed || fixed,
    display
  );
}

export const slash = (v) =>
  '<span aria-hidden="true" class="diagonal ' + (v ? 'ascending' : 'descending') + '"></span>';

export const printCell = (body, cls = '') => `<span class="cell ${cls}">${body}</span>`;

export const ring = '<i class="hollow-dot" aria-hidden="true"></i>';

function totalTag(symbolIndex, live, kind, cellIndex, translate) {
  if (symbolIndex === undefined) return '<span></span>';
  return `<span class="rot-total ${symbolIndex === live ? 'matching clue-met' : ''}" aria-label="${translate(kind)} ${cellIndex + 1}: ${live}/${symbolIndex}${matchedLabel(translate, symbolIndex === live)}">${symbolIndex}</span>`;
}

export function rimGrid(width, center, labels, translate, live) {
  const line = (a, k) => labels[a].map((n, i) => totalTag(n, live[a][i], k, i, translate)).join('');
  return `<div class="rot-rim" style="--m:${width}"><div class="rot-col">${line(1, 'col')}</div><div class="rot-row">${line(0, 'row')}</div><div class="rot-main">${center}</div></div>`;
}
