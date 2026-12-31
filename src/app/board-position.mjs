// Tabuleiros de posição: pares, simetria, pistas de distância e posicionamento.
import { dashedPolygon, solidPolygon } from './dash-outline.mjs';
import { arrowGlyphs, distance, isRippleBlocked, sightRay } from '../logic/deductions.mjs';
import { layoutSize } from '../logic/placement.mjs';
import { tandemBlocked, tandemPairs } from './session.mjs';
import {
  lineLayer,
  coord,
  symbol,
  cell,
  crossed,
  dotState,
  dotBody,
  dotClass,
  tool,
  tools,
  segment
} from './board-primitives.mjs';

export function tandem(level, session, translate, completed) {
  const blocked = new Set(session.unassisted ? [] : tandemBlocked(level, session.board.dots));
  const pairs = tandemPairs(level, session.board.dots),
    paired = new Set(pairs.flat());
  const cells = level.z
    .map((region, i) => {
      const printed = level.g.includes(i),
        marked = session.board.dots.includes(i);
      const struck = session.board.notes.includes(i),
        excluded = blocked.has(i);
      const state = printed
        ? 'fixed'
        : marked
          ? 'played'
          : struck || excluded
            ? 'crossed'
            : 'vacant';
      const dividers =
        (i % level.w < level.w - 1 && region !== level.z[i + 1]
          ? '<i class="border-east"></i>'
          : '') +
        (i + level.w < level.z.length && region !== level.z[i + level.w]
          ? '<i class="border-south"></i>'
          : '');
      return cell(
        i,
        level.w,
        translate,
        dividers +
          (printed || marked
            ? symbol(0)
            : struck
              ? crossed
              : excluded
                ? '<span aria-hidden="true">×</span>'
                : ''),
        [
          `${translate('region')} ${region + 1}`,
          translate(printed || marked ? 'dot' : struck ? 'cross' : excluded ? 'blocked' : 'empty'),
          ...(printed ? [translate('fixed')] : [])
        ],
        state + (marked && !printed && !paired.has(i) ? ' unpaired-dot' : ''),
        completed || printed
      );
    })
    .join('');
  return `<div class="board tandem" style="--n:${level.w}">${cells}${lineLayer(level.w, level.w, pairs.map(([a, b]) => segment(a, b, level.w, 'pair')).join(''))}</div>`;
}

export function printGrid(id, level, session, translate, completed) {
  const row = (source, interactive) =>
    Array.from({ length: level.w * level.w }, (_, i) => {
      if (!interactive)
        return `<span class="cell ${source.includes(i) ? 'fixed' : 'vacant'}" aria-hidden="true">${source.includes(i) ? symbol(0) : ''}</span>`;
      const print = level.g?.includes(i),
        state = dotState(session, i);
      // Uma marca sobre o eixo é dividida em dois contornos fechados, sem
      // interromper o eixo ou deixar os traços da dica encobertos por ele.
      const r = Math.floor(i / level.w),
        c = i % level.w;
      const axisCell =
        level.axis === 'v'
          ? 2 * c === level.w - 1
          : level.axis === 'h'
            ? 2 * r === level.w - 1
            : level.axis === 'd'
              ? r === c
              : level.axis === 'a'
                ? r + c === level.w - 1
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
      const polygons = outlines[level.axis];
      const mark = axisCell
        ? `<svg class="mirror-axis-mark" viewBox="0 0 100 100" aria-hidden="true"><path class="mirror-outline-solid" d="${polygons.map(solidPolygon).join(' ')}"/><path class="mirror-outline-dashed" d="${polygons.map((points) => dashedPolygon(points)).join(' ')}"/></svg>`
        : '';
      return cell(
        i,
        level.w,
        translate,
        (print ? symbol(0) : dotBody(state)) + mark,
        print ? [translate('dot'), translate('fixed')] : [translate(state)],
        (print ? 'fixed' : dotClass(state)) + (axisCell ? ' on-mirror-axis' : ''),
        completed || Boolean(print)
      );
    }).join('');
  const axes = {
    v: [level.w / 2, 0, level.w / 2, level.w],
    h: [0, level.w / 2, level.w, level.w / 2],
    d: [0, 0, level.w, level.w],
    a: [level.w, 0, 0, level.w]
  };
  const [x1, y1, x2, y2] = axes[level.axis] ?? [];
  const axis = level.axis
    ? lineLayer(
        level.w,
        level.w,
        `<line class="axis" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
      )
    : '';
  // Lista as posições impressas para que as duas grades sejam comparáveis sem depender de visão.
  const reference = level.v
    ? `<div class="print-comparison">${level.v.map((source, k) => `<div class="board print" aria-label="${translate('print')} ${k + 1}: ${source.map((i) => coord(i, level.w, translate)).join('; ')}" role="img" style="--n:${level.w}">${row(source, false)}</div>`).join('<span aria-hidden="true">+</span>')}</div>`
    : '';
  return (
    reference +
    `<div class="board mirror-board" role="group" ${level.axis ? `aria-label="${translate('axis-' + level.axis)}"` : ''} style="--n:${level.w}">${row([], true)}${axis}</div>`
  );
}

export function clueGrid(id, level, session, translate, completed) {
  const dots = session.board.dots;
  const cells = Array.from({ length: level.w * level.w }, (_, i) => {
    if (Object.hasOwn(level.c, i)) {
      const clue = level.c[i];
      const actual =
        id === '03'
          ? Math.min(...dots.map((j) => distance(i, j, level.w)))
          : sightRay(level.w, i, clue[0], level.c).filter((j) => dots.includes(j)).length;
      const value = id === '03' ? clue : clue[1],
        match = actual === value;
      const arrow = id === '03' ? '' : arrowGlyphs[clue[0]];
      const direction = id === '27' ? translate('ray-' + clue[0]) + ' ' : '';
      // A faixa é apenas a geometria da pista; nunca mostra uma dedução nem altera jogadas.
      const ray =
        id === '27'
          ? sightRay(level.w, i, clue[0], level.c)
              .map(
                (j) =>
                  `<i class="sight-ray-cell" style="--dx:${(j % level.w) - (i % level.w)};--dy:${Math.floor(j / level.w) - Math.floor(i / level.w)}"></i>`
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
        coord(i, level.w, translate) +
        ', ' +
        direction +
        value +
        (match ? ', ' + translate('matched') : '') +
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
    const state = dotState(session, i),
      excluded = !session.unassisted && id === '03' && isRippleBlocked(level, i);
    return cell(
      i,
      level.w,
      translate,
      excluded ? '×' : dotBody(state),
      [translate(excluded ? 'blocked' : state)],
      excluded ? 'crossed' : dotClass(state),
      completed || excluded
    );
  }).join('');
  return `<div class="board clue-board ${id === '27' ? 'sight-board' : 'ripple-board'}" style="--n:${level.w}">${cells}</div><div class="dot-total">${translate('dotCount')}: ${dots.length} / ${level.count}</div>`;
}

export function placement(id, level, session, translate, completed) {
  const inFold = id === '16',
    [w, h] = layoutSize(id, level);
  const selected = level.g?.concat(session.board.dots) ?? session.board.dots;
  const view = inFold && ['left', 'right'].includes(session.zoom) ? session.zoom : 'full';
  const cols = inFold && view !== 'full' ? h : w;
  const offset = view === 'right' ? h : 0;
  const outer = [];
  const pin = (n, label, x, y) =>
    `<span class="vote placement-pin" role="img" aria-label="${label}: ${n}" style="left:${x}%;top:${y}%">${n}</span>`;
  if (id === '09')
    level.c.forEach((gaps, axis) =>
      gaps.forEach((n, i) => {
        if (n === null) return;
        const line = i + 1,
          along = (100 * line) / w;
        const label = translate(axis ? 'col' : 'row') + ' ' + line + ' ↔ ' + (line + 1);
        outer.push(pin(n, label, axis ? along : 0, axis ? 0 : along));
      })
    );
  if (inFold)
    level.c.forEach((n, r) =>
      outer.push(pin(n, translate('row') + ' ' + (r + 1), 100, (100 * (r + 0.5)) / h))
    );
  const markup = Array.from({ length: cols * h }, (_, j) => {
    const i = Math.floor(j / cols) * w + (j % cols) + offset,
      fixed = level.g?.includes(i),
      state = dotState(session, i);
    if (id === '17' && Object.hasOwn(level.c, i))
      return `<span class="cell fixed numeric" role="img" aria-label="${coord(i, w, translate)}: ${level.c[i]}">${level.c[i]}</span>`;
    return cell(
      i,
      w,
      translate,
      fixed ? symbol(0) : dotBody(state),
      fixed ? [translate('dot'), translate('fixed')] : [translate(state)],
      fixed ? 'fixed' : dotClass(state),
      completed || Boolean(fixed)
    );
  }).join('');
  const settings = inFold
    ? tools(
        translate,
        ['full', 'left', 'right']
          .map((v) => tool('fold-' + v, translate, v === view, false, translate('fold-' + v)))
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
      .flatMap((n, i) =>
        n ? [coord(i, h, translate) + ': ' + n + ' ' + translate('dotCount')] : []
      )
      .join('; ');
    after = `<section class="fold-result"><p>${translate('folded')}</p><div class="board" role="img" aria-label="${translate('folded')}${a ? ': ' + a : ''}" style="--n:${h}">${lines.map((n) => '<span aria-hidden="true" class="cell">' + (n === 2 ? '◎' : n ? symbol(0) : '') + '</span>').join('')}</div></section>`;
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
