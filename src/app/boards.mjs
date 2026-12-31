import { dashedPolygon, solidPolygon } from './dash-outline.mjs';
import { crownwakeBoard, silkMillBoard, crownGlyph, silkGlyph } from './new-game-boards.mjs';
import { ringIds, pulseTargets, pulses } from '../logic/rings.mjs';
import { coverIds, rect, seamCount, underpassClue } from '../logic/covers.mjs';
import { range } from '../logic/generate.mjs';
import { splitClueMet } from '../logic/split-vote.mjs';
import { inkTotals, rotate, tileCounts, unionInk } from '../logic/rotation-prints.mjs';
import { trailIds, trailNext } from '../logic/trails.mjs';
import { midpoint } from '../logic/paired-routes.mjs';
import { patternIds, trackDots, trackCells, changes } from '../logic/pattern-grids.mjs';
import { flowChannels } from '../logic/inflow.mjs';
import {
  arrowGlyphs,
  cornerTerms,
  distance,
  isRippleBlocked,
  sightRay
} from '../logic/deductions.mjs';
import { layoutSize, placementIds } from '../logic/placement.mjs';
import { tandemBlocked, tandemPairs } from './session.mjs';

const lineLayer = (w, h, body) =>
  `<svg class="drawing" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const point = (i, w) => [(i % w) + 0.5, Math.floor(i / w) + 0.5];
const pos = ([x, y]) => ({ x, y });
const matchedLabel = (t, met) => (met ? ', ' + t('matched') : '');
const coord = (i, w, t) => `${t('row')} ${Math.floor(i / w) + 1}, ${t('col')} ${(i % w) + 1}`;
const symbol = (n) =>
  `<span aria-hidden="true" class="symbol ${['dot', 'triangle', 'square'][n]}"></span>`;
const button = (id, label, inner, opts = {}) =>
  `<button type="button" data-action="${id}" title="${label}" aria-label="${label}" ${opts.off ? 'disabled' : ''} ${opts.pressed === undefined ? '' : `aria-pressed="${opts.pressed}"`} class="${opts.className ?? ''}">${inner}</button>`;
const cell = (i, w, t, body, label, classes, off, display = i) =>
  button('c' + i, [coord(display, w, t), ...label].join(', '), body, {
    className: 'cell ' + classes,
    off
  });
const stroke = (orientation) =>
  `<span class="cover-stroke ${orientation}" aria-hidden="true"></span>`;
const arrowsByDirection = { up: '↑', right: '→', down: '↓', left: '←' };
const crossed = '<span class="exclusion-mark" aria-hidden="true">×</span>';
const dotState = (s, i) =>
  s.board.dots.includes(i) ? 'dot' : s.board.notes.includes(i) ? 'cross' : 'empty';
const dotBody = (state) => (state === 'dot' ? symbol(0) : state === 'cross' ? crossed : '');
const dotClass = (state) => (state === 'dot' ? 'played' : state === 'cross' ? 'crossed' : 'vacant');
const tool = (k, t, active, off, inner) =>
  button(k, t(k.replace(/^tool-/, '')), inner, { className: 'chip', off, pressed: active });
const tools = (t, content) =>
  `<div class="tools" role="group" aria-label="${t('tools')}">${content}</div>`;
const segment = (a, b, w, cls) => {
  const { x, y } = pos(point(a, w)),
    [x2, y2] = point(b, w);
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
};

function tandem(l, s, t, done) {
  const blocked = new Set(s.unassisted ? [] : tandemBlocked(l, s.board.dots));
  const pairs = tandemPairs(l, s.board.dots),
    paired = new Set(pairs.flat());
  const cells = l.z
    .map((region, i) => {
      const printed = l.g.includes(i),
        marked = s.board.dots.includes(i);
      const struck = s.board.notes.includes(i),
        excluded = blocked.has(i);
      const state = printed
        ? 'fixed'
        : marked
          ? 'played'
          : struck || excluded
            ? 'crossed'
            : 'vacant';
      const dividers =
        (i % l.w < l.w - 1 && region !== l.z[i + 1] ? '<i class="border-east"></i>' : '') +
        (i + l.w < l.z.length && region !== l.z[i + l.w] ? '<i class="border-south"></i>' : '');
      return cell(
        i,
        l.w,
        t,
        dividers +
          (printed || marked
            ? symbol(0)
            : struck
              ? crossed
              : excluded
                ? '<span aria-hidden="true">×</span>'
                : ''),
        [
          `${t('region')} ${region + 1}`,
          t(printed || marked ? 'dot' : struck ? 'cross' : excluded ? 'blocked' : 'empty'),
          ...(printed ? [t('fixed')] : [])
        ],
        state + (marked && !printed && !paired.has(i) ? ' unpaired-dot' : ''),
        done || printed
      );
    })
    .join('');
  return `<div class="board tandem" style="--n:${l.w}">${cells}${lineLayer(l.w, l.w, pairs.map(([a, b]) => segment(a, b, l.w, 'pair')).join(''))}</div>`;
}

function split(l, s, t, done) {
  const cells = Array.from({ length: l.w * l.w }, (_, i) => {
    const fixed = Object.hasOwn(l.givens, i),
      selected = s.selected === i;
    const shape = l.givens[i] ?? s.board.shapes[i];
    return cell(
      i,
      l.w,
      t,
      shape === undefined ? '' : symbol(shape),
      [
        t(shape === undefined ? 'empty' : shape === 0 ? 'dot' : 'triangle'),
        ...(fixed ? [t('fixed')] : []),
        ...(selected ? [t('selected')] : [])
      ],
      (fixed ? 'fixed' : shape === undefined ? 'vacant' : 'played') + (selected ? ' selected' : ''),
      done || fixed
    );
  }).join('');
  const clues = Object.entries(l.q)
    .map(([index, n]) => {
      const i = Number(index),
        block = [i, i + 1, i + l.w, i + l.w + 1].map((j) => l.givens[j] ?? s.board.shapes[j]);
      const met = splitClueMet(n, block);
      return `<span role="img" class="vote${met ? ' clue-met' : ''}" aria-label="${t(['', 'threeDots', 'twoEach', 'threeTriangles'][n])}: ${coord(i, l.w, t)}${matchedLabel(t, met)}" style="left:${(100 * ((i % l.w) + 1)) / l.w}%;top:${(100 * (Math.floor(i / l.w) + 1)) / l.w}%">${['', '●', '=', '△'][n]}</span>`;
    })
    .join('');
  return `<div class="board split-board" style="--n:${l.w}">${cells}${clues}</div>`;
}

function flow(l, s, t, done) {
  const links = s.board.links;
  // O canal ativo é inteiramente colorido. O traço chega ao centro dos nós,
  // que têm fundo opaco; somente a haste fica sob eles, nunca a ponta.
  // No vai-e-volta, duas pistas paralelas e duas pontas distintas substituem
  // o canal cinza, sem esconder a direção de nenhum dos movimentos.
  const channels = l.channels
    .filter(([a, b]) => links[a] !== b && links[b] !== a)
    .map(([a, b]) => segment(a, b, l.w, 'channel'))
    .join('');
  const arrows = links
    .flatMap((to, i) => {
      if (to === -1) return [];
      const [x, y] = point(i, l.w),
        [a, b] = point(to, l.w);
      const dx = a - x,
        dy = b - y,
        both = links[to] === i;
      const offset = both ? 0.12 : 0,
        wing = both ? 0.065 : 0.11;
      const at = (f, v = 0) =>
        [x + dx * f + dy * (offset + v), y + dy * f - dx * (offset + v)].join(' ');
      return [
        `<g class="flow-direction"><path class="flow-shaft" d="M ${at(0)} L ${at(1)}"/><path class="arrow" data-arrow-from="${i}" data-arrow-to="${to}" d="M ${at(0.43, wing)} L ${at(0.63)} L ${at(0.43, -wing)}"/></g>`
      ];
    })
    .join('');
  // Uma pista só confere quando a rota já traçada chega ao zero pelo
  // número indicado de canais; um caminho aberto ou cíclico não confere.
  const graph = flowChannels(l);
  const metClues = new Set(
    Object.entries(l.clues)
      .filter(([start, target]) => {
        let node = Number(start),
          steps = 0;
        const seen = new Set();
        while (node !== l.root && !seen.has(node) && graph[node]?.includes(links[node])) {
          seen.add(node);
          node = links[node];
          steps++;
        }
        return node === l.root && steps === target;
      })
      .map(([i]) => Number(i))
  );
  const nodes = links
    .map((to, i) => {
      const d =
        to === -1
          ? 'noArrow'
          : to - i === -l.w
            ? 'up'
            : to - i === l.w
              ? 'down'
              : to > i
                ? 'right'
                : 'left';
      const met = metClues.has(i),
        label =
          [coord(i, l.w, t), i === l.root ? 0 : (l.clues[i] ?? t('empty')), t(d)].join(', ') +
          matchedLabel(t, met);
      return `<div class="node-slot">${button(
        'c' + i,
        label,
        i === l.root ? '0' : (l.clues[i] ?? '·'),
        {
          off: done || i === l.root,
          className: 'node' + (i === l.root ? ' root' : '') + (met ? ' clue-met' : '')
        }
      )}</div>`;
    })
    .join('');
  return `<div class="graph" style="--n:${l.w}">${lineLayer(l.w, l.h, channels + arrows)}${nodes}</div>`;
}

function printGrid(id, l, s, t, done) {
  const row = (source, interactive) =>
    Array.from({ length: l.w * l.w }, (_, i) => {
      if (!interactive)
        return `<span class="cell ${source.includes(i) ? 'fixed' : 'vacant'}" aria-hidden="true">${source.includes(i) ? symbol(0) : ''}</span>`;
      const print = l.g?.includes(i),
        state = dotState(s, i);
      // Uma marca sobre o eixo é dividida em dois contornos fechados, sem
      // interromper o eixo ou deixar os traços da dica encobertos por ele.
      const r = Math.floor(i / l.w),
        c = i % l.w;
      const axisCell =
        l.axis === 'v'
          ? 2 * c === l.w - 1
          : l.axis === 'h'
            ? 2 * r === l.w - 1
            : l.axis === 'd'
              ? r === c
              : l.axis === 'a'
                ? r + c === l.w - 1
                : false;
      const outlines = {
        v: [
          [
            [14, 14],
            [40, 14],
            [40, 86],
            [14, 86]
          ],
          [
            [60, 14],
            [86, 14],
            [86, 86],
            [60, 86]
          ]
        ],
        h: [
          [
            [14, 14],
            [86, 14],
            [86, 40],
            [14, 40]
          ],
          [
            [14, 60],
            [86, 60],
            [86, 86],
            [14, 86]
          ]
        ],
        d: [
          [
            [38, 14],
            [86, 14],
            [86, 62]
          ],
          [
            [14, 38],
            [14, 86],
            [62, 86]
          ]
        ],
        a: [
          [
            [14, 14],
            [62, 14],
            [14, 62]
          ],
          [
            [86, 38],
            [86, 86],
            [38, 86]
          ]
        ]
      };
      const polygons = outlines[l.axis];
      const mark = axisCell
        ? `<svg class="mirror-axis-mark" viewBox="0 0 100 100" aria-hidden="true"><path class="mirror-outline-solid" d="${polygons.map(solidPolygon).join(' ')}"/><path class="mirror-outline-dashed" d="${polygons.map((points) => dashedPolygon(points)).join(' ')}"/></svg>`
        : '';
      return cell(
        i,
        l.w,
        t,
        (print ? symbol(0) : dotBody(state)) + mark,
        print ? [t('dot'), t('fixed')] : [t(state)],
        (print ? 'fixed' : dotClass(state)) + (axisCell ? ' on-mirror-axis' : ''),
        done || Boolean(print)
      );
    }).join('');
  const axes = {
    v: [l.w / 2, 0, l.w / 2, l.w],
    h: [0, l.w / 2, l.w, l.w / 2],
    d: [0, 0, l.w, l.w],
    a: [l.w, 0, 0, l.w]
  };
  const [x1, y1, x2, y2] = axes[l.axis] ?? [];
  const axis = l.axis
    ? lineLayer(l.w, l.w, `<line class="axis" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`)
    : '';
  // Lista as posições impressas para que as duas grades sejam comparáveis sem depender de visão.
  const reference = l.v
    ? `<div class="print-comparison">${l.v.map((source, k) => `<div class="board print" aria-label="${t('print')} ${k + 1}: ${source.map((i) => coord(i, l.w, t)).join('; ')}" role="img" style="--n:${l.w}">${row(source, false)}</div>`).join('<span aria-hidden="true">+</span>')}</div>`
    : '';
  return (
    reference +
    `<div class="board mirror-board" role="group" ${l.axis ? `aria-label="${t('axis-' + l.axis)}"` : ''} style="--n:${l.w}">${row([], true)}${axis}</div>`
  );
}

function clueGrid(id, l, s, t, done) {
  const dots = s.board.dots;
  const cells = Array.from({ length: l.w * l.w }, (_, i) => {
    if (Object.hasOwn(l.c, i)) {
      const clue = l.c[i];
      const actual =
        id === '03'
          ? Math.min(...dots.map((j) => distance(i, j, l.w)))
          : sightRay(l.w, i, clue[0], l.c).filter((j) => dots.includes(j)).length;
      const value = id === '03' ? clue : clue[1],
        match = actual === value;
      const arrow = id === '03' ? '' : arrowGlyphs[clue[0]];
      const direction = id === '27' ? t('ray-' + clue[0]) + ' ' : '';
      // A faixa é apenas a geometria da pista; nunca mostra uma dedução nem altera jogadas.
      const ray =
        id === '27'
          ? sightRay(l.w, i, clue[0], l.c)
              .map(
                (j) =>
                  `<i class="sight-ray-cell" style="--dx:${(j % l.w) - (i % l.w)};--dy:${Math.floor(j / l.w) - Math.floor(i / l.w)}"></i>`
              )
              .join('')
          : '';
      return (
        '<span class="cell fixed numeric' +
        (id === '27' ? ' sight-clue' : '') +
        (match ? ' met' : '') +
        '" role="img"' +
        (id === '27' ? ' tabindex="0"' : '') +
        ' aria-label="' +
        coord(i, l.w, t) +
        ', ' +
        direction +
        value +
        (match ? ', ' + t('matched') : '') +
        '">' +
        '<span class="numeric-face' +
        (match ? ' clue-met' : '') +
        '" aria-hidden="true">' +
        arrow +
        value +
        '</span>' +
        ray +
        '</span>'
      );
    }
    const state = dotState(s, i),
      excluded = !s.unassisted && id === '03' && isRippleBlocked(l, i);
    return cell(
      i,
      l.w,
      t,
      excluded ? '×' : dotBody(state),
      [t(excluded ? 'blocked' : state)],
      excluded ? 'crossed' : dotClass(state),
      done || excluded
    );
  }).join('');
  return `<div class="board clue-board ${id === '27' ? 'sight-board' : 'ripple-board'}" style="--n:${l.w}">${cells}</div><div class="dot-total">${t('dotCount')}: ${dots.length} / ${l.count}</div>`;
}

function drawChoice(i, w, t, s, done, fixed, value, visual, names, display = i) {
  const selected = s.selected === i;
  return cell(
    i,
    w,
    t,
    value === undefined ? '' : visual(value),
    [
      t(value === undefined ? 'empty' : names[value]),
      ...(fixed ? [t('fixed')] : []),
      ...(selected ? [t('selected')] : [])
    ],
    (fixed ? 'fixed' : value === undefined ? 'vacant' : 'played') + (selected ? ' selected' : ''),
    done || fixed,
    display
  );
}
function cascade(l, s, t, done) {
  const names = ['dot', 'triangle', 'square'];
  let index = 0;
  const rows = Array.from(
    { length: l.w },
    (_, r) =>
      '<div class="cascade-row">' +
      Array.from({ length: l.w - r }, (_, c) => {
        const i = index++,
          fixed = Object.hasOwn(l.givens, i);
        return drawChoice(
          i,
          l.w,
          t,
          s,
          done,
          fixed,
          l.givens[i] ?? s.board.shapes[i],
          symbol,
          names,
          r * l.w + c
        );
      }).join('') +
      '</div>'
  ).join('');
  return `<div class="cycle" aria-label="${t('cycle')}" role="img">${[0, 1, 2, 0].map(symbol).join('<span aria-hidden="true">→</span>')}</div><div class="cascade" style="--n:${l.w}">${rows}</div>`;
}

const slash = (v) =>
  '<span aria-hidden="true" class="diagonal ' + (v ? 'ascending' : 'descending') + '"></span>';
// O cartão reutiliza o desenho da peça, mas não acrescenta controles ao tabuleiro.
export function renderHintPiece(name, id) {
  if (name === 'crown-piece') return crownGlyph;
  if (name.startsWith('silk-'))
    return silkGlyph(['silk-straight', 'silk-bend', 'silk-mirror'].indexOf(name) + 1);
  const index = ['dot', 'triangle', 'square'].indexOf(name);
  if (index >= 0) return symbol(index);
  if (name === 'cross') return crossed;
  if (name === 'horizontal' || name === 'vertical')
    return id === '21' ? (name === 'vertical' ? '┃' : '━') : stroke(name);
  if (name === 'downward' || name === 'upward') return slash(name === 'upward');
  return arrowsByDirection[name] ?? '';
}

function slant(l, s, t, done) {
  const names = ['downward', 'upward'];
  const cells = Array.from({ length: l.w * l.w }, (_, i) =>
    drawChoice(i, l.w, t, s, done, false, s.board.shapes[i], slash, names)
  ).join('');
  const corners = Object.entries(l.c)
    .map(([sIndex, n]) => {
      const q = +sIndex,
        w = l.w + 1,
        terms = cornerTerms(l.w, q);
      const matched =
        terms.every(([i]) => Object.hasOwn(s.board.shapes, i)) &&
        terms.filter(([i, v]) => s.board.shapes[i] === v).length === n;
      return `<span role="img" aria-label="${t('corner')}: ${coord(q, w, t)}, ${n}${matched ? ', ' + t('matched') : ''}" class="vote corner${matched ? ' met clue-met' : ''}" data-slant-vertex="${q}" style="left:${(100 * (q % w)) / l.w}%;top:${(100 * Math.floor(q / w)) / l.w}%">${n}</span>`;
    })
    .join('');
  return (
    `<div class="board slant" style="--n:${l.w}">${cells}${corners}</div>` +
    (done ? '' : `<p class="slant-tip">${t('slant-tap')}</p>`)
  );
}

function placement(id, l, s, t, done) {
  const inFold = id === '16',
    [w, h] = layoutSize(id, l);
  const selected = l.g?.concat(s.board.dots) ?? s.board.dots;
  const view = inFold && ['left', 'right'].includes(s.zoom) ? s.zoom : 'full';
  const cols = inFold && view !== 'full' ? h : w;
  const offset = view === 'right' ? h : 0;
  const outer = [];
  const pin = (n, label, x, y) =>
    `<span class="vote placement-pin" role="img" aria-label="${label}: ${n}" style="left:${x}%;top:${y}%">${n}</span>`;
  if (id === '09')
    l.c.forEach((gaps, axis) =>
      gaps.forEach((n, i) => {
        if (n === null) return;
        const line = i + 1,
          along = (100 * line) / w;
        const label = t(axis ? 'col' : 'row') + ' ' + line + ' ↔ ' + (line + 1);
        outer.push(pin(n, label, axis ? along : 0, axis ? 0 : along));
      })
    );
  if (inFold)
    l.c.forEach((n, r) => outer.push(pin(n, t('row') + ' ' + (r + 1), 100, (100 * (r + 0.5)) / h)));
  const markup = Array.from({ length: cols * h }, (_, j) => {
    const i = Math.floor(j / cols) * w + (j % cols) + offset,
      fixed = l.g?.includes(i),
      state = dotState(s, i);
    if (id === '17' && Object.hasOwn(l.c, i))
      return `<span class="cell fixed numeric" role="img" aria-label="${coord(i, w, t)}: ${l.c[i]}">${l.c[i]}</span>`;
    return cell(
      i,
      w,
      t,
      fixed ? symbol(0) : dotBody(state),
      fixed ? [t('dot'), t('fixed')] : [t(state)],
      fixed ? 'fixed' : dotClass(state),
      done || Boolean(fixed)
    );
  }).join('');
  const settings = inFold
    ? tools(
        t,
        ['full', 'left', 'right']
          .map((v) => tool('fold-' + v, t, v === view, false, t('fold-' + v)))
          .join('')
      )
    : '';
  // O tabuleiro da dobra mostra só a projeção das jogadas atuais, não a resposta.
  let after = '';
  if (inFold) {
    const lines = Array.from({ length: h * h }, (_, i) => {
      const row = Math.floor(i / h),
        c = i % h;
      return (
        Number(selected.includes(row * w + h - 1 - c)) + Number(selected.includes(row * w + h + c))
      );
    });
    const a = lines
      .flatMap((n, i) => (n ? [coord(i, h, t) + ': ' + n + ' ' + t('dotCount')] : []))
      .join('; ');
    after = `<section class="fold-result"><p>${t('folded')}</p><div class="board" role="img" aria-label="${t('folded')}${a ? ': ' + a : ''}" style="--n:${h}">${lines.map((n) => '<span aria-hidden="true" class="cell">' + (n === 2 ? '◎' : n ? symbol(0) : '') + '</span>').join('')}</div></section>`;
  }
  const axis =
    inFold && view === 'full'
      ? lineLayer(w, h, `<line class="axis fold-axis" x1="${h}" x2="${h}" y1="0" y2="${h}"/>`)
      : '';
  return (
    settings +
    `<div class="board placement p-${id}${view === 'full' ? '' : ' zoom'}" style="--n:${cols}">${markup}${outer.join('')}${axis}</div>` +
    after
  );
}

function patternGrid(id, l, s, t, done) {
  const { w } = l,
    tracks = id === '26',
    core = id === '19';
  const measure = (n, w) => ((n + 0.5) * 100) / w;
  if (tracks) {
    const filled = trackDots(l, s.board.dots);
    const cells = filled
      .map(
        (v, i) =>
          `<span class="cell track-circle ${l.g.map((d, j) => (trackCells(w, d).includes(i) ? 'track-cell-' + j : '')).join(' ')}" role="img" aria-label="${coord(i, w, t)}, ${t(v ? 'solid-circle' : 'hollow-circle')}">${v ? symbol(0) : '<i class="hollow-dot" aria-hidden="true"></i>'}</span>`
      )
      .join('');
    const switches = l.g
      .map((d, i) => {
        const [direction, place, axis, n] =
          d < w
            ? ['↓', 'above', 'col', d]
            : d < 2 * w
              ? ['→', 'left', 'row', d - w]
              : ['↗', 'below', 'col', d - 2 * w];
        const action = button('c' + i, `${direction} ${t(axis)} ${n + 1}`, direction, {
          className: 'track-switch track-index-' + i,
          pressed: s.board.dots.includes(i),
          off: done
        });
        return `<span class="rim-mark ${place}" style="--at:${measure(n, w)}%">${action}</span>`;
      })
      .join('');
    // O realce é transitório e usa somente as células públicas de cada faixa.
    const highlightRules = l.g
      .map(
        (_, i) =>
          `.track-board:has(.track-index-${i}:is(:hover,:focus)) .track-cell-${i}{background:var(--rose);box-shadow:inset 0 -2px var(--red)}`
      )
      .join('');
    return `<div class="board pattern-rim track-board" style="--n:${w}"><style>${highlightRules}</style>${cells}${switches}</div><p class="dot-total" aria-live="polite">${t('solid-circle')}: ${filled.filter(Boolean).length} / ${w * w}</p>`;
  }
  const text = (value) => (core ? String(value) : value === 0 ? '┃' : '━');
  const label = (v) => (core ? String(v) : t(v === 0 ? 'vertical' : 'horizontal'));
  const cells = Array.from({ length: w * w }, (_, i) => {
    const printed = Object.hasOwn(l.givens, i),
      v = l.givens[i] ?? s.board.shapes[i];
    return cell(
      i,
      w,
      t,
      v === undefined ? '' : text(v),
      [
        v === undefined ? t('empty') : label(v),
        ...(printed ? [t('fixed')] : []),
        ...(s.selected === i ? [t('selected')] : [])
      ],
      'numeric ' +
        (printed ? 'fixed' : v === undefined ? 'vacant' : 'played') +
        (s.selected === i ? ' selected' : ''),
      done || printed
    );
  }).join('');
  const clues = core
    ? l.c
        .map(
          ([y, x, n]) =>
            `<span class="core-pin" role="img" aria-label="${t('block-clue')}, ${coord(y * w + x, w, t)}: ${n}" style="left:${((x + 1) * 100) / w}%;top:${((y + 1) * 100) / w}%">${n}</span>`
        )
        .join('')
    : l.c
        .map((n, i) => {
          const line = range(w)
            .map((j) => (i < w ? i * w + j : j * w + i - w))
            .map((cell) => l.givens[cell] ?? s.board.shapes[cell]);
          const met = line.every((v) => v !== undefined) && changes(line) === n;
          return `<span class="rim-mark ${i < w ? 'left' : 'above'}${met ? ' clue-met' : ''}" style="--at:${measure(i % w, w)}%" role="img" aria-label="${t(i < w ? 'row' : 'col')} ${(i % w) + 1}: ${n}${matchedLabel(t, met)}">${n}</span>`;
        })
        .join('');
  return `<div class="board clue-board ${core ? 'core-board' : 'pattern-rim wave-board'}" style="--n:${w}">${cells}${clues}</div>`;
}

function pathBoard(id, l, s, t, done) {
  const { w, h = w } = l,
    { dots, shapes } = s.board;
  const rigid = id === '04',
    stride = id === '23',
    halfway = id === '24';
  // Há pistas no centro de uma casa que também é extremidade de outra ligação.
  const sharedCenters = new Set(
    halfway
      ? l.c
          .filter(([x, y]) => x % 2 === 0 && y % 2 === 0)
          .map(([x, y]) => x / 2 + (y / 2) * w)
          .filter((i) => l.solid.includes(i) || l.hollow.includes(i))
      : []
  );
  const pairs = rigid
    ? dots.flatMap((i) => dots.filter((j) => j % w === (i % w) + 1).map((j) => [i, j]))
    : stride
      ? dots.map((x, i) => [i === 0 ? l.start : dots[i - 1], x])
      : Object.entries(shapes).map(([a, b]) => [+a, b]);
  const inPath = new Set(pairs.flat()),
    last = stride ? (dots.at(-1) ?? l.start) : -1;
  const cells = Array.from({ length: w * h }, (_, i) => {
    const marked = rigid ? dots.includes(i) : stride ? l.points.includes(i) : l.solid.includes(i);
    const hollow = (stride && i === l.start) || (!stride && !rigid && l.hollow.includes(i));
    const blocked = rigid && l.blocks.includes(i),
      crossedOut = rigid && !blocked && s.board.notes.includes(i);
    const classes =
      (blocked
        ? 'striped'
        : marked || hollow
          ? 'printed-pin'
          : crossedOut
            ? 'crossed'
            : rigid
              ? 'vacant'
              : '') +
      (inPath.has(i) || dots.includes(i) ? ' played' : '') +
      (i === s.selected || i === last ? ' selected' : '') +
      (sharedCenters.has(i) ? ' shared-center' : '');
    const off =
      done ||
      blocked ||
      (stride ? !marked || i === l.start || dots.includes(i) : !rigid && !marked && !hollow);
    return cell(
      i,
      w,
      t,
      hollow
        ? '<i class="hollow-dot" aria-hidden="true"></i>'
        : marked
          ? symbol(0)
          : crossedOut
            ? crossed
            : '',
      [
        t(
          blocked
            ? 'blocked'
            : hollow
              ? 'hollow-circle'
              : marked
                ? 'dot'
                : crossedOut
                  ? 'cross'
                  : 'empty'
        ),
        ...(i === last ? [t('selected')] : [])
      ],
      classes,
      off
    );
  }).join('');
  const rim = (n, side, loc, label) =>
    `<span class="rim-mark ${side}" style="--at:${loc}%" role="img" aria-label="${label}: ${n}">${n}</span>`;
  const clues = rigid
    ? l.count
        .map((n, i) => rim(n, 'left', ((i + 0.5) * 100) / h, t('row') + ' ' + (i + 1)))
        .join('') +
      l.d
        .map((n, i) => rim(n, 'above', ((i + 1) * 100) / w, `${t('col')} ${i + 1} ↔ ${i + 2}`))
        .join('')
    : '';
  const distances = stride
    ? `<div class="distance-track" role="list" aria-label="${t('steps')}">${l.c.map((n, i) => `<span role="listitem" ${i === dots.length ? 'aria-current="step"' : ''} class="${i < dots.length ? 'past' : ''}">${n}</span>`).join('')}</div>`
    : '';
  const diamonds = halfway
    ? l.c
        .map(([x, y]) => {
          const found = pairs.some((pair) => midpoint(...pair, w).every((v, i) => v === [x, y][i]));
          const shared = x % 2 === 0 && y % 2 === 0 && sharedCenters.has(x / 2 + (y / 2) * w);
          // O contorno tem centro transparente para não cobrir o ponto ou o círculo.
          const vertices = [
              [20, 2],
              [38, 20],
              [20, 38],
              [2, 20]
            ],
            outline = solidPolygon(vertices);
          const rim = found ? dashedPolygon(vertices, { dash: 5, gap: 5 }) : outline;
          return `<svg class="pair-diamond${found ? ' used' : ''}${shared ? ' shared' : ''}" viewBox="0 0 40 40" role="img" aria-label="${t(found ? 'used-midpoint' : 'midpoint')}: ${t('row')} ${1 + y / 2}, ${t('col')} ${1 + x / 2}" style="left:${((x + 1) * 50) / w}%;top:${((y + 1) * 50) / w}%"><path class="diamond-halo" d="${outline}" vector-effect="non-scaling-stroke"/><path class="diamond-rim" d="${rim}" vector-effect="non-scaling-stroke"/></svg>`;
        })
        .join('')
    : '';
  return (
    distances +
    `<div class="board path-board ${rigid ? 'pattern-rim rigid-board' : halfway ? 'halfway-board' : ''}" style="--n:${w}">${cells}${lineLayer(w, h, pairs.map(([a, b]) => segment(a, b, w, 'route')).join(''))}${clues}${diamonds}</div>`
  );
}

function trailBoard(id, l, s, t, done) {
  const { w, h = w } = l,
    start = l.start ?? 0,
    end = l.end ?? w * h - 1,
    dots = s.board.dots;
  const beacon = id === '05',
    skip = id === '11',
    path = [start, ...dots],
    tail = path.at(-1);
  const options = new Set(trailNext(id, l, path));
  const marks = new Set([...path, end]);
  const markCount = (i) =>
    [i - w, i + w, ...(i % w > 0 ? [i - 1] : []), ...(i % w < w - 1 ? [i + 1] : [])].filter((j) =>
      marks.has(j)
    ).length;
  const cells = Array.from({ length: w * h }, (_, i) => {
    if (beacon && Object.hasOwn(l.c, i))
      return cell(
        i,
        w,
        t,
        l.c[i],
        [t('clue') + ' ' + l.c[i]],
        'numeric fixed' + (markCount(i) === l.c[i] ? ' fulfilled' : ''),
        true
      );
    const diamond = skip && l.stars.includes(i),
      reverse = id === '18',
      target = i === end,
      mark = reverse
        ? l.v[i]
          ? symbol(0)
          : '<i class="hollow-dot" aria-hidden="true"></i>'
        : diamond
          ? '<i class="trail-diamond" aria-hidden="true"></i>'
          : target
            ? symbol(beacon ? 2 : 0)
            : i === start
              ? '<i class="hollow-dot" aria-hidden="true"></i>'
              : marks.has(i)
                ? symbol(0)
                : '';
    return cell(
      i,
      w,
      t,
      mark,
      [
        ...(i === start ? [t('trail-start')] : []),
        ...(target ? [t('trail-finish')] : []),
        ...(diamond ? [t('diamond')] : []),
        ...(reverse ? [t(l.v[i] ? 'dot' : 'hollow-circle')] : []),
        ...(i === tail ? [t('selected')] : [])
      ],
      (i === tail ? ' selected' : '') +
        (path.includes(i) ? ' played' : '') +
        (options.has(i) ? ' path-option' : '') +
        (target ? ' finish-cell' : ''),
      done || path.includes(i)
    );
  }).join('');
  const lines = path
    .slice(1)
    .map((b, i) => segment(path[i], b, w, 'route'))
    .join('');
  const cap = skip
    ? `<p class="dot-total">${t('next-distance')}: ${1 + (dots.length % 2)} · ◆ ${l.stars.filter((x) => dots.includes(x)).length}/2</p>`
    : id === '18'
      ? `<p class="dot-total">${t('trail-start')} ↖ · ${t('trail-finish')} ↘</p>`
      : '';
  return (
    `<div class="board clue-board path-board trail-board" style="--n:${w}">${cells}${lineLayer(w, h, lines)}</div>` +
    cap
  );
}

const printCell = (body, cls = '') => `<span class="cell ${cls}">${body}</span>`;
const ring = '<i class="hollow-dot" aria-hidden="true"></i>';
function copiesBoard(l, s, t, done) {
  const { w } = l,
    n = w * w;
  const cards = l.prints
    .map((source, j) => {
      const printed = new Set(source.map((i) => rotate(i, w, s.aligned ? -j : 0)));
      const guess = s.board.shapes[j],
        mark = guess === undefined ? -1 : rotate(guess, w, s.aligned ? 0 : j);
      const grid = range(n)
        .map((i) => {
          const discarded = s.board.notes.includes(j * n + rotate(i, w, s.aligned ? 0 : -j));
          return cell(
            j * n + i,
            w,
            t,
            (printed.has(i) ? symbol(0) : '') + (discarded ? crossed : ''),
            [
              j * 90 + '°',
              t(printed.has(i) ? 'dot' : 'empty'),
              ...(mark === i ? [t('selected')] : []),
              ...(discarded ? [t('cross')] : [])
            ],
            mark === i
              ? 'selected played'
              : discarded
                ? 'crossed'
                : printed.has(i)
                  ? 'fixed'
                  : 'vacant',
            done,
            i
          );
        })
        .join('');
      const caption =
        j === 0
          ? t('misprint-original')
          : t(s.aligned ? 'misprint-aligned-caption' : 'misprint-rotation').replace(
              '{angle}',
              j * 90
            );
      return `<figure><div class="board" style="--n:${w}" role="group" aria-label="${j * 90}°">${grid}</div><figcaption>${caption}</figcaption></figure>`;
    })
    .join('');
  return `<div class="rot-copies">${cards}</div>`;
}
function totalTag(n, live, kind, i, t) {
  if (n === undefined) return '<span></span>';
  return `<span class="rot-total ${n === live ? 'matching clue-met' : ''}" aria-label="${t(kind)} ${i + 1}: ${live}/${n}${matchedLabel(t, n === live)}">${n}</span>`;
}
function rimGrid(w, center, labels, t, live) {
  const line = (a, k) => labels[a].map((n, i) => totalTag(n, live[a][i], k, i, t)).join('');
  return `<div class="rot-rim" style="--m:${w}"><div class="rot-col">${line(1, 'col')}</div><div class="rot-row">${line(0, 'row')}</div><div class="rot-main">${center}</div></div>`;
}
function quarterBoard(l, s, t, done) {
  const { w } = l,
    angles = range(4).map((j) => s.board.shapes[j] ?? 0),
    compass = ['↖', '↗', '↙', '↘'];
  const label = (j) =>
    [
      t('rotation-tile') + ' ' + compass[j],
      angles[j] * 90 + '°',
      l.v[j].map((i) => coord(rotate(i, w, angles[j]), w, t)).join('; ')
    ].join(' · ');
  const grid = l.v
    .map((source, j) => {
      const printed = new Set(source.map((i) => rotate(i, w, angles[j])));
      const dots = range(w * w)
        .map((i) => printCell(printed.has(i) ? symbol(0) : ''))
        .join('');
      return button('c' + j, label(j), `<span class="board" style="--n:${w}">${dots}</span>`, {
        className: 'rot-piece',
        off: done
      });
    })
    .join('');
  const labels = [Array(2 * w).fill(undefined), Array(2 * w).fill(undefined)];
  l.c.forEach(([a, i, n]) => {
    labels[a][i] = n;
  });
  return (
    rimGrid(2 * w, `<div class="rot-tiles">${grid}</div>`, labels, t, tileCounts(l, angles)) +
    tools(
      t,
      angles
        .map((n, j) =>
          button('rotate-' + j, label(j), compass[j] + ' ' + n * 90 + '°', {
            className: 'chip' + (angles.filter((a) => a === n).length > 1 ? ' repeat-angle' : ''),
            off: done
          })
        )
        .join('')
    )
  );
}
function overprintBoard(l, s, t, done) {
  const { w } = l,
    dots = s.board.dots,
    ink = new Set(unionInk(w, dots)),
    allowed = new Set(l.c);
  const paper = range(w * w)
    .map((i) => printCell(allowed.has(i) ? (ink.has(i) ? symbol(0) : ring) : ''))
    .join('');
  const specs = l.c
    .map((i) => coord(i, w, t) + ' ' + t(ink.has(i) ? 'dot' : 'hollow-circle'))
    .join('; ');
  const grid = range(w * w)
    .map((i) => {
      const state = dotState(s, i);
      return cell(i, w, t, dotBody(state), [t(state)], dotClass(state), done);
    })
    .join('');
  return (
    `<div class="rot-impression"><span>${t('print')}</span><div class="board print" style="--n:${w}" role="img" aria-label="${t('print')}: ${specs}">${paper}</div></div>` +
    rimGrid(w, `<div class="board" style="--n:${w}">${grid}</div>`, l.v, t, inkTotals(w, dots))
  );
}

function coverBoard(id, l, s, t, done) {
  const { w, h = w } = l,
    { shapes } = s.board,
    pairs = Object.entries(shapes).map(([a, b]) => [+a, b]),
    selected = s.selected,
    used = new Set(pairs.flat());
  const cells = range(w * h)
    .map((i) => {
      const select = i === selected ? ' selected' : '';
      if (id === '07') {
        if (Object.hasOwn(l.c, i)) {
          const n = l.c[i],
            { count, open } = underpassClue(l, shapes, i);
          const met = count === n && !open,
            label = [coord(i, w, t), t('clue'), count + '/' + n].join(', ') + matchedLabel(t, met);
          return `<span class="cell fixed numeric ${met ? 'met' : ''}" role="img" aria-label="${label}"><span class="numeric-face${met ? ' clue-met' : ''}" aria-hidden="true">${n}</span></span>`;
        }
        const n = shapes[i],
          key = n === 0 ? 'horizontal' : n === 1 ? 'vertical' : 'empty';
        return cell(
          i,
          w,
          t,
          n === undefined ? '' : stroke(key),
          [t(key)],
          (n === undefined ? 'vacant' : 'played') + select,
          done
        );
      }
      const dot = id === '13' || l.solid.includes(i),
        hollow = id === '22' && l.hollow.includes(i);
      return cell(
        i,
        w,
        t,
        dot ? symbol(0) : hollow ? ring : '',
        [
          t(dot ? 'dot' : hollow ? 'hollow-circle' : 'empty'),
          ...(used.has(i) ? [t('paired')] : [])
        ],
        (dot || hollow ? 'printed-pin' : 'vacant') + select + (used.has(i) ? ' played' : ''),
        done || !(dot || hollow)
      );
    })
    .join('');
  const overlay =
    id === '13'
      ? lineLayer(w, h, pairs.map(([a, b]) => segment(a, b, w, 'route')).join('')) +
        l.c
          .map(([y, x, n]) => {
            const count = seamCount(w, pairs, y, x);
            return `<span role="img" aria-label="${t('block-clue')}, ${coord(y * w + x, w, t)}: ${count}/${n}${matchedLabel(t, count === n)}" class="seam-mark ${count === n ? 'met clue-met' : ''}" style="left:${((x + 1) * 100) / w}%;top:${((y + 1) * 100) / h}%">${n}</span>`;
          })
          .join('')
      : id === '22'
        ? lineLayer(
            w,
            h,
            '<defs><pattern id="cover-error-hatch" width=".18" height=".18" patternUnits="userSpaceOnUse" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2=".18"/></pattern></defs>' +
              pairs
                .map(([a, b]) => {
                  const r = rect(w, a, b);
                  return `<rect class="covered-area" data-cover-from="${a}" data-cover-to="${b}" x="${r.x + 0.1}" y="${r.y + 0.1}" width="${r.w - 0.2}" height="${r.h - 0.2}"/>`;
                })
                .join('')
          )
        : '';
  return `<div class="board cover-board cover-${id}" style="--n:${w};--h:${h}">${cells}${overlay}</div>`;
}

function circularBoard(id, l, s, t, done) {
  const pulse = id === '12',
    { dots, shapes } = s.board,
    pairs = Object.entries(shapes).map(([a, b]) => [+a, b]);
  const position = (i) => [
    50 + 41 * Math.sin((i * 2 * Math.PI) / l.w),
    50 - 41 * Math.cos((i * 2 * Math.PI) / l.w)
  ];
  const paths = pulse ? dots.flatMap((i) => pulseTargets(i).map((j) => [i, j])) : pairs;
  const lines = paths
    .map(([a, b]) => {
      const [x1, y1] = position(a),
        [x2, y2] = position(b);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ring-link ${pulse ? 'pulse-link' : ''}"/>`;
    })
    .join('');
  const matched = pairs.map(([a, b]) => l.v[a] + l.v[b]);
  const display = pulse
    ? `<div class="ring-count" aria-label="${t('ring-active')}">${dots.length}/4</div>`
    : '';
  const pegs = range(l.w)
    .map((i) => {
      const [x, y] = position(i),
        value = pulse ? i || 12 : l.v[i],
        target = pulse ? l.c[i] : undefined;
      const count = pulse && target !== undefined ? pulses(dots, i) : null;
      const met = count !== null && count === target,
        used = !pulse && pairs.some((p) => p.includes(i));
      const active = pulse ? dots.includes(i) : i === s.selected,
        crossedOut = pulse && s.board.notes.includes(i);
      const label =
        [
          t('ring-position') + ' ' + (pulse ? value : i + 1),
          ...(!pulse ? [String(value)] : []),
          ...(count === null ? [] : [count + '/' + target]),
          ...(used ? [t('paired')] : []),
          ...(crossedOut ? [t('cross')] : [])
        ].join(', ') + matchedLabel(t, met);
      const inner =
        String(value) +
        (count === null ? '' : `<small>${count}/${target}</small>`) +
        (crossedOut ? crossed : '');
      return `<div class="ring-slot" style="left:${x}%;top:${y}%">${button('c' + i, label, inner, {
        className:
          'ring-peg ' +
          (met ? 'matching clue-met ' : '') +
          (active ? 'selected ' : '') +
          (used ? 'played' : '') +
          (crossedOut ? ' crossed' : ''),
        pressed: active,
        off: done
      })}</div>`;
    })
    .join('');
  const targets = pulse
    ? ''
    : `<div class="ring-targets" role="list" aria-label="${t('dial-goals')}">${l.c
        .map((n, i) => {
          const completed =
            l.c.slice(0, i + 1).filter((k) => k === n).length <=
            matched.filter((k) => k === n).length;
          return `<span role="listitem" aria-label="${n}${matchedLabel(t, completed)}" class="${completed ? 'matching clue-met' : ''}">${n}</span>`;
        })
        .join('')}</div>`;
  return (
    `<div class="game-ring" style="--ring-limit:${240 / l.w}cqi">${lineLayer(100, 100, lines)}${display}${pegs}</div>` +
    targets
  );
}

function backbeatBoard({ w, h, givens, quotas }, s, t, done) {
  const value = (i) => givens[i] ?? s.board.shapes[i];
  const totals = quotas
    .map((quota, c) => {
      const column = range(h).map((r) => value(r * w + c));
      const count = column.filter((v) => v === 0).length;
      const complete = count === quota && column.every((v) => v !== undefined);
      return `<span class="${complete ? 'matching clue-met' : ''}" role="img" aria-label="${t('col')} ${c + 1}: ${count}/${quota}${matchedLabel(t, complete)}">${quota}</span>`;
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
        t,
        dotBody(state),
        [t(state), ...(fixed ? [t('fixed')] : [])],
        fixed ? 'fixed' : dotClass(state),
        done || fixed
      );
    })
    .join('');
  // Conta só batidas, incluindo pistas fixas; × e casas indecisas não pontuam.
  const rowCounts = range(h)
    .map((r) => {
      const count = range(w).filter((c) => value(r * w + c) === 0).length;
      return `<span role="img" class="${count === 3 ? 'row-complete clue-met' : ''}" aria-label="${t('row')} ${r + 1}: ${count}/3${matchedLabel(t, count === 3)}">${count}/3</span>`;
    })
    .join('');
  return `<div class="backbeat" style="--n:${w};--h:${h}"><div class="backbeat-totals">${totals}</div><div class="board">${cells}</div><div class="backbeat-row-counts">${rowCounts}</div></div>`;
}
// O renderizador é somente uma projeção das pistas e da jogada atual.
// Cada família mantém sua geometria; aceitação de jogadas e vitória ficam nos motores.
export function renderBoard(id, level, session, t, done) {
  if (id === '31') return crownwakeBoard(level, session, t, done);
  if (id === '32') return silkMillBoard(level, session, t, done);
  if (id === '30') return backbeatBoard(level, session, t, done);
  if (ringIds.includes(id)) return circularBoard(id, level, session, t, done);
  if (coverIds.includes(id)) return coverBoard(id, level, session, t, done);
  if (id === '10') return copiesBoard(level, session, t, done);
  if (id === '14') return quarterBoard(level, session, t, done);
  if (id === '15') return overprintBoard(level, session, t, done);
  if (trailIds.includes(id)) return trailBoard(id, level, session, t, done);
  if (['04', '23', '24'].includes(id)) return pathBoard(id, level, session, t, done);
  if (patternIds.includes(id)) return patternGrid(id, level, session, t, done);
  if (placementIds.includes(id)) return placement(id, level, session, t, done);
  const board = { '01': printGrid, '02': printGrid };
  if (id === '03' || id === '27') return clueGrid(id, level, session, t, done);
  if (id === '08' || id === '25') return (id === '08' ? cascade : slant)(level, session, t, done);
  if (board[id]) return board[id](id, level, session, t, done);
  return (id === '06' ? flow : id === '28' ? tandem : split)(level, session, t, done);
}
