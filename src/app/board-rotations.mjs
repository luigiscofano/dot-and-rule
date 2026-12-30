// Visualização de folhas, rotações e sobreposição de estampas, incluindo mapas históricos.
import { range } from '../logic/generate.mjs';
import { inkTotals, rotate, tileCounts, unionInk } from '../logic/rotation-prints.mjs';
import {
  coord,
  symbol,
  button,
  cell,
  crossed,
  dotState,
  dotBody,
  dotClass,
  tools,
  printCell,
  ring,
  rimGrid
} from './board-primitives.mjs';

export function copiesBoard(level, session, translate, completed) {
  const { w } = level,
    n = w * w;
  const cards = level.prints
    .map((source, j) => {
      const printed = new Set(source.map((i) => rotate(i, w, session.aligned ? -j : 0)));
      const guess = session.board.shapes[j],
        mark = guess === undefined ? -1 : rotate(guess, w, session.aligned ? 0 : j);
      const grid = range(n)
        .map((i) => {
          const discarded = session.board.notes.includes(
            j * n + rotate(i, w, session.aligned ? 0 : -j)
          );
          return cell(
            j * n + i,
            w,
            translate,
            (printed.has(i) ? symbol(0) : '') + (discarded ? crossed : ''),
            [
              j * 90 + '°',
              translate(printed.has(i) ? 'dot' : 'empty'),
              ...(mark === i ? [translate('selected')] : []),
              ...(discarded ? [translate('cross')] : [])
            ],
            mark === i
              ? 'selected played'
              : discarded
                ? 'crossed'
                : printed.has(i)
                  ? 'fixed'
                  : 'vacant',
            completed,
            i
          );
        })
        .join('');
      const caption =
        j === 0
          ? translate('misprint-original')
          : translate(session.aligned ? 'misprint-aligned-caption' : 'misprint-rotation').replace(
              '{angle}',
              j * 90
            );
      return `<figure><div class="board" style="--n:${w}" role="group" aria-label="${j * 90}°">${grid}</div><figcaption>${caption}</figcaption></figure>`;
    })
    .join('');
  return `<div class="rot-copies">${cards}</div>`;
}

export function quarterBoard(level, session, translate, completed) {
  const { w } = level,
    angles = range(4).map((j) => session.board.shapes[j] ?? 0),
    compass = ['↖', '↗', '↙', '↘'];
  const label = (j) =>
    [
      translate('rotation-tile') + ' ' + compass[j],
      angles[j] * 90 + '°',
      level.v[j].map((i) => coord(rotate(i, w, angles[j]), w, translate)).join('; ')
    ].join(' · ');
  const grid = level.v
    .map((source, j) => {
      const printed = new Set(source.map((i) => rotate(i, w, angles[j])));
      const dots = range(w * w)
        .map((i) => printCell(printed.has(i) ? symbol(0) : ''))
        .join('');
      return button('c' + j, label(j), `<span class="board" style="--n:${w}">${dots}</span>`, {
        className: 'rot-piece',
        off: completed
      });
    })
    .join('');
  const labels = [Array(2 * w).fill(undefined), Array(2 * w).fill(undefined)];
  level.c.forEach(([a, i, n]) => {
    labels[a][i] = n;
  });
  return (
    rimGrid(
      2 * w,
      `<div class="rot-tiles">${grid}</div>`,
      labels,
      translate,
      tileCounts(level, angles)
    ) +
    tools(
      translate,
      angles
        .map((n, j) =>
          button('rotate-' + j, label(j), compass[j] + ' ' + n * 90 + '°', {
            className: 'chip' + (angles.filter((a) => a === n).length > 1 ? ' repeat-angle' : ''),
            off: completed
          })
        )
        .join('')
    )
  );
}

export function overprintBoard(level, session, translate, completed) {
  const { w } = level,
    dots = session.board.dots,
    ink = new Set(unionInk(w, dots)),
    allowed = new Set(level.c);
  const paper = range(w * w)
    .map((i) => printCell(allowed.has(i) ? (ink.has(i) ? symbol(0) : ring) : ''))
    .join('');
  const specs = level.c
    .map((i) => coord(i, w, translate) + ' ' + translate(ink.has(i) ? 'dot' : 'hollow-circle'))
    .join('; ');
  const grid = range(w * w)
    .map((i) => {
      const state = dotState(session, i);
      return cell(i, w, translate, dotBody(state), [translate(state)], dotClass(state), completed);
    })
    .join('');
  return (
    `<div class="rot-impression"><span>${translate('print')}</span><div class="board print" style="--n:${w}" role="img" aria-label="${translate('print')}: ${specs}">${paper}</div></div>` +
    rimGrid(
      w,
      `<div class="board" style="--n:${w}">${grid}</div>`,
      level.v,
      translate,
      inkTotals(w, dots)
    )
  );
}
