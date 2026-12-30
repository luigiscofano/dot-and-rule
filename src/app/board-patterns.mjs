// Tabuleiros de padrões: votações, pirâmides, linhas de mudança e batidas.
import { range } from '../logic/generate.mjs';
import { splitClueMet } from '../logic/split-vote.mjs';
import { trackDots, trackCells, changes } from '../logic/pattern-grids.mjs';
import {
  matchedLabel,
  coord,
  symbol,
  button,
  cell,
  dotBody,
  dotClass,
  drawChoice
} from './board-primitives.mjs';

export function split(level, session, translate, completed) {
  const cells = Array.from({ length: level.w * level.w }, (_, i) => {
    const fixed = Object.hasOwn(level.givens, i),
      selected = session.selected === i;
    const shape = level.givens[i] ?? session.board.shapes[i];
    return cell(
      i,
      level.w,
      translate,
      shape === undefined ? '' : symbol(shape),
      [
        translate(shape === undefined ? 'empty' : shape === 0 ? 'dot' : 'triangle'),
        ...(fixed ? [translate('fixed')] : []),
        ...(selected ? [translate('selected')] : [])
      ],
      (fixed ? 'fixed' : shape === undefined ? 'vacant' : 'played') + (selected ? ' selected' : ''),
      completed || fixed
    );
  }).join('');
  const clues = Object.entries(level.q)
    .map(([index, n]) => {
      const i = Number(index),
        block = [i, i + 1, i + level.w, i + level.w + 1].map(
          (j) => level.givens[j] ?? session.board.shapes[j]
        );
      const met = splitClueMet(n, block);
      return `<span role="img" class="vote${met ? ' clue-met' : ''}" aria-label="${translate(['', 'threeDots', 'twoEach', 'threeTriangles'][n])}: ${coord(i, level.w, translate)}${matchedLabel(translate, met)}" style="left:${(100 * ((i % level.w) + 1)) / level.w}%;top:${(100 * (Math.floor(i / level.w) + 1)) / level.w}%">${['', '●', '=', '△'][n]}</span>`;
    })
    .join('');
  return `<div class="board split-board" style="--n:${level.w}">${cells}${clues}</div>`;
}

export function cascade(level, session, translate, completed) {
  const names = ['dot', 'triangle', 'square'];
  let index = 0;
  const rows = Array.from(
    { length: level.w },
    (_, r) =>
      '<div class="cascade-row">' +
      Array.from({ length: level.w - r }, (_, c) => {
        const i = index++,
          fixed = Object.hasOwn(level.givens, i);
        return drawChoice(
          i,
          level.w,
          translate,
          session,
          completed,
          fixed,
          level.givens[i] ?? session.board.shapes[i],
          symbol,
          names,
          r * level.w + c
        );
      }).join('') +
      '</div>'
  ).join('');
  return `<div class="cycle" aria-label="${translate('cycle')}" role="img">${[0, 1, 2, 0].map(symbol).join('<span aria-hidden="true">→</span>')}</div><div class="cascade" style="--n:${level.w}">${rows}</div>`;
}

export function patternGrid(id, level, session, translate, completed) {
  const { w } = level,
    tracks = id === '26',
    core = id === '19';
  const measure = (n, w) => ((n + 0.5) * 100) / w;
  if (tracks) {
    const filled = trackDots(level, session.board.dots);
    const cells = filled
      .map(
        (v, i) =>
          `<span class="cell track-circle ${level.g.map((d, j) => (trackCells(w, d).includes(i) ? 'track-cell-' + j : '')).join(' ')}" role="img" aria-label="${coord(i, w, translate)}, ${translate(v ? 'solid-circle' : 'hollow-circle')}">${v ? symbol(0) : '<i class="hollow-dot" aria-hidden="true"></i>'}</span>`
      )
      .join('');
    const switches = level.g
      .map((d, i) => {
        const [direction, place, axis, n] =
          d < w
            ? ['↓', 'above', 'col', d]
            : d < 2 * w
              ? ['→', 'left', 'row', d - w]
              : ['↗', 'below', 'col', d - 2 * w];
        const action = button('c' + i, `${direction} ${translate(axis)} ${n + 1}`, direction, {
          className: 'track-switch track-index-' + i,
          pressed: session.board.dots.includes(i),
          off: completed
        });
        return `<span class="rim-mark ${place}" style="--at:${measure(n, w)}%">${action}</span>`;
      })
      .join('');
    // O realce é transitório e usa somente as células públicas de cada faixa.
    const highlightRules = level.g
      .map(
        (_, i) =>
          `.track-board:has(.track-index-${i}:is(:hover,:focus)) .track-cell-${i}{background:var(--rose);box-shadow:inset 0 -2px var(--red)}`
      )
      .join('');
    return `<div class="board pattern-rim track-board" style="--n:${w}"><style>${highlightRules}</style>${cells}${switches}</div><p class="dot-total" aria-live="polite">${translate('solid-circle')}: ${filled.filter(Boolean).length} / ${w * w}</p>`;
  }
  const text = (value) => (core ? String(value) : value === 0 ? '┃' : '━');
  const label = (v) => (core ? String(v) : translate(v === 0 ? 'vertical' : 'horizontal'));
  const cells = Array.from({ length: w * w }, (_, i) => {
    const printed = Object.hasOwn(level.givens, i),
      v = level.givens[i] ?? session.board.shapes[i];
    return cell(
      i,
      w,
      translate,
      v === undefined ? '' : text(v),
      [
        v === undefined ? translate('empty') : label(v),
        ...(printed ? [translate('fixed')] : []),
        ...(session.selected === i ? [translate('selected')] : [])
      ],
      'numeric ' +
        (printed ? 'fixed' : v === undefined ? 'vacant' : 'played') +
        (session.selected === i ? ' selected' : ''),
      completed || printed
    );
  }).join('');
  const clues = core
    ? level.c
        .map(
          ([y, x, n]) =>
            `<span class="core-pin" role="img" aria-label="${translate('block-clue')}, ${coord(y * w + x, w, translate)}: ${n}" style="left:${((x + 1) * 100) / w}%;top:${((y + 1) * 100) / w}%">${n}</span>`
        )
        .join('')
    : level.c
        .map((n, i) => {
          const line = range(w)
            .map((j) => (i < w ? i * w + j : j * w + i - w))
            .map((cell) => level.givens[cell] ?? session.board.shapes[cell]);
          const met = line.every((v) => v !== undefined) && changes(line) === n;
          return `<span class="rim-mark ${i < w ? 'left' : 'above'}${met ? ' clue-met' : ''}" style="--at:${measure(i % w, w)}%" role="img" aria-label="${translate(i < w ? 'row' : 'col')} ${(i % w) + 1}: ${n}${matchedLabel(translate, met)}">${n}</span>`;
        })
        .join('');
  return `<div class="board clue-board ${core ? 'core-board' : 'pattern-rim wave-board'}" style="--n:${w}">${cells}${clues}</div>`;
}

export function backbeatBoard({ w, h, givens, quotas }, session, translate, completed) {
  const value = (i) => givens[i] ?? session.board.shapes[i];
  const totals = quotas
    .map((quota, c) => {
      const column = range(h).map((r) => value(r * w + c));
      const count = column.filter((v) => v === 0).length;
      const complete = count === quota && column.every((v) => v !== undefined);
      return `<span class="${complete ? 'matching clue-met' : ''}" role="img" aria-label="${translate('col')} ${c + 1}: ${count}/${quota}${matchedLabel(translate, complete)}">${quota}</span>`;
    })
    .join('');
  const cells = range(w * h)
    .map((i) => {
      const fixed = Object.hasOwn(givens, i),
        v = value(i);
      const state = v === 0 ? 'dot' : v === 1 ? 'cross' : 'empty';
      return cell(
        i,
        w,
        translate,
        dotBody(state),
        [translate(state), ...(fixed ? [translate('fixed')] : [])],
        fixed ? 'fixed' : dotClass(state),
        completed || fixed
      );
    })
    .join('');
  // Conta só batidas, incluindo pistas fixas; × e casas indecisas não pontuam.
  const rowCounts = range(h)
    .map((r) => {
      const count = range(w).filter((c) => value(r * w + c) === 0).length;
      return `<span role="img" class="${count === 3 ? 'row-complete clue-met' : ''}" aria-label="${translate('row')} ${r + 1}: ${count}/3${matchedLabel(translate, count === 3)}">${count}/3</span>`;
    })
    .join('');
  return `<div class="backbeat" style="--n:${w};--h:${h}"><div class="backbeat-totals">${totals}</div><div class="board">${cells}</div><div class="backbeat-row-counts">${rowCounts}</div></div>`;
}
