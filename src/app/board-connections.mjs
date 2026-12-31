// Tabuleiros de percursos, ligações geométricas e peças de cobertura.
import { dashedPolygon, solidPolygon } from './dash-outline.mjs';
import { rect, seamCount, underpassClue } from '../logic/covers.mjs';
import { range } from '../logic/generate.mjs';
import { trailNext } from '../logic/trails.mjs';
import { midpoint } from '../logic/paired-routes.mjs';
import { flowChannels } from '../logic/inflow.mjs';
import { cornerTerms } from '../logic/deductions.mjs';
import {
  lineLayer,
  point,
  matchedLabel,
  coord,
  symbol,
  button,
  cell,
  stroke,
  crossed,
  segment,
  drawChoice,
  slash,
  ring
} from './board-primitives.mjs';

export function flow(level, session, translate, completed) {
  const links = session.board.links;
  // O canal ativo é inteiramente colorido. O traço chega ao centro dos nós,
  // que têm fundo opaco; somente a haste fica sob eles, nunca a ponta.
  // No vai-e-volta, duas pistas paralelas e duas pontas distintas substituem
  // o canal cinza, sem esconder a direção de nenhum dos movimentos.
  const channels = level.channels
    .filter(([a, b]) => links[a] !== b && links[b] !== a)
    .map(([a, b]) => segment(a, b, level.w, 'channel'))
    .join('');
  const arrows = links
    .flatMap((to, i) => {
      if (to === -1) return [];
      const [x, y] = point(i, level.w),
        [a, b] = point(to, level.w);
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
  const graph = flowChannels(level);
  const metClues = new Set(
    Object.entries(level.clues)
      .filter(([start, target]) => {
        let node = Number(start),
          steps = 0;
        const seen = new Set();
        while (node !== level.root && !seen.has(node) && graph[node]?.includes(links[node])) {
          seen.add(node);
          node = links[node];
          steps++;
        }
        return node === level.root && steps === target;
      })
      .map(([i]) => Number(i))
  );
  const nodes = links
    .map((to, i) => {
      const d =
        to === -1
          ? 'noArrow'
          : to - i === -level.w
            ? 'up'
            : to - i === level.w
              ? 'down'
              : to > i
                ? 'right'
                : 'left';
      const met = metClues.has(i),
        label =
          [
            coord(i, level.w, translate),
            i === level.root ? 0 : (level.clues[i] ?? translate('empty')),
            translate(d)
          ].join(', ') + matchedLabel(translate, met);
      return `<div class="node-slot">${button(
        'c' + i,
        label,
        i === level.root ? '0' : (level.clues[i] ?? '·'),
        {
          off: completed || i === level.root,
          className: 'node' + (i === level.root ? ' root' : '') + (met ? ' clue-met' : '')
        }
      )}</div>`;
    })
    .join('');
  return `<div class="graph" style="--n:${level.w}">${lineLayer(level.w, level.h, channels + arrows)}${nodes}</div>`;
}

export function slant(level, session, translate, completed) {
  const names = ['downward', 'upward'];
  const cells = Array.from({ length: level.w * level.w }, (_, i) =>
    drawChoice(
      i,
      level.w,
      translate,
      session,
      completed,
      false,
      session.board.shapes[i],
      slash,
      names
    )
  ).join('');
  const corners = Object.entries(level.c)
    .map(([sIndex, n]) => {
      const q = +sIndex,
        w = level.w + 1,
        terms = cornerTerms(level.w, q);
      const matched =
        terms.every(([i]) => Object.hasOwn(session.board.shapes, i)) &&
        terms.filter(([i, v]) => session.board.shapes[i] === v).length === n;
      return `<span role="img" aria-label="${translate('corner')}: ${coord(q, w, translate)}, ${n}${matched ? ', ' + translate('matched') : ''}" class="vote corner${matched ? ' met clue-met' : ''}" data-slant-vertex="${q}" style="left:${(100 * (q % w)) / level.w}%;top:${(100 * Math.floor(q / w)) / level.w}%">${n}</span>`;
    })
    .join('');
  return (
    `<div class="board slant" style="--n:${level.w}">${cells}${corners}</div>` +
    (completed ? '' : `<p class="slant-tip">${translate('slant-tap')}</p>`)
  );
}

export function pathBoard(id, level, session, translate, completed) {
  const { w, h = w } = level,
    { dots, shapes } = session.board;
  const rigid = id === '04',
    stride = id === '23',
    halfway = id === '24';
  // Há pistas no centro de uma casa que também é extremidade de outra ligação.
  const sharedCenters = new Set(
    halfway
      ? level.c
          .filter(([x, y]) => x % 2 === 0 && y % 2 === 0)
          .map(([x, y]) => x / 2 + (y / 2) * w)
          .filter((i) => level.solid.includes(i) || level.hollow.includes(i))
      : []
  );
  const pairs = rigid
    ? dots.flatMap((i) => dots.filter((j) => j % w === (i % w) + 1).map((j) => [i, j]))
    : stride
      ? dots.map((x, i) => [i === 0 ? level.start : dots[i - 1], x])
      : Object.entries(shapes).map(([a, b]) => [+a, b]);
  const inPath = new Set(pairs.flat()),
    last = stride ? (dots.at(-1) ?? level.start) : -1;
  const cells = Array.from({ length: w * h }, (_, i) => {
    const marked = rigid
      ? dots.includes(i)
      : stride
        ? level.points.includes(i)
        : level.solid.includes(i);
    const hollow = (stride && i === level.start) || (!stride && !rigid && level.hollow.includes(i));
    const blocked = rigid && level.blocks.includes(i),
      crossedOut = rigid && !blocked && session.board.notes.includes(i);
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
      (i === session.selected || i === last ? ' selected' : '') +
      (sharedCenters.has(i) ? ' shared-center' : '');
    const off =
      completed ||
      blocked ||
      (stride ? !marked || i === level.start || dots.includes(i) : !rigid && !marked && !hollow);
    return cell(
      i,
      w,
      translate,
      hollow
        ? '<i class="hollow-dot" aria-hidden="true"></i>'
        : marked
          ? symbol(0)
          : crossedOut
            ? crossed
            : '',
      [
        translate(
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
        ...(i === last ? [translate('selected')] : [])
      ],
      classes,
      off
    );
  }).join('');
  const rim = (n, side, loc, label) =>
    `<span class="rim-mark ${side}" style="--at:${loc}%" role="img" aria-label="${label}: ${n}">${n}</span>`;
  const clues = rigid
    ? level.count
        .map((n, i) => rim(n, 'left', ((i + 0.5) * 100) / h, translate('row') + ' ' + (i + 1)))
        .join('') +
      level.d
        .map((n, i) =>
          rim(n, 'above', ((i + 1) * 100) / w, `${translate('col')} ${i + 1} ↔ ${i + 2}`)
        )
        .join('')
    : '';
  const distances = stride
    ? `<div class="distance-track" role="list" aria-label="${translate('steps')}">${level.c.map((n, i) => `<span role="listitem" ${i === dots.length ? 'aria-current="step"' : ''} class="${i < dots.length ? 'past' : ''}">${n}</span>`).join('')}</div>`
    : '';
  const diamonds = halfway
    ? level.c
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
          return `<svg class="pair-diamond${found ? ' used' : ''}${shared ? ' shared' : ''}" viewBox="0 0 40 40" role="img" aria-label="${translate(found ? 'used-midpoint' : 'midpoint')}: ${translate('row')} ${1 + y / 2}, ${translate('col')} ${1 + x / 2}" style="left:${((x + 1) * 50) / w}%;top:${((y + 1) * 50) / w}%"><path class="diamond-halo" d="${outline}" vector-effect="non-scaling-stroke"/><path class="diamond-rim" d="${rim}" vector-effect="non-scaling-stroke"/></svg>`;
        })
        .join('')
    : '';
  return (
    distances +
    `<div class="board path-board ${rigid ? 'pattern-rim rigid-board' : halfway ? 'halfway-board' : ''}" style="--n:${w}">${cells}${lineLayer(w, h, pairs.map(([a, b]) => segment(a, b, w, 'route')).join(''))}${clues}${diamonds}</div>`
  );
}

export function trailBoard(id, level, session, translate, completed) {
  const { w, h = w } = level,
    start = level.start ?? 0,
    end = level.end ?? w * h - 1,
    dots = session.board.dots;
  const beacon = id === '05',
    skip = id === '11',
    path = [start, ...dots],
    tail = path.at(-1);
  const options = new Set(trailNext(id, level, path));
  const marks = new Set([...path, end]);
  const markCount = (i) =>
    [i - w, i + w, ...(i % w > 0 ? [i - 1] : []), ...(i % w < w - 1 ? [i + 1] : [])].filter((j) =>
      marks.has(j)
    ).length;
  const cells = Array.from({ length: w * h }, (_, i) => {
    if (beacon && Object.hasOwn(level.c, i))
      return cell(
        i,
        w,
        translate,
        level.c[i],
        [translate('clue') + ' ' + level.c[i]],
        'numeric fixed' + (markCount(i) === level.c[i] ? ' fulfilled' : ''),
        true
      );
    const diamond = skip && level.stars.includes(i),
      reverse = id === '18',
      target = i === end,
      mark = reverse
        ? level.v[i]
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
      translate,
      mark,
      [
        ...(i === start ? [translate('trail-start')] : []),
        ...(target ? [translate('trail-finish')] : []),
        ...(diamond ? [translate('diamond')] : []),
        ...(reverse ? [translate(level.v[i] ? 'dot' : 'hollow-circle')] : []),
        ...(i === tail ? [translate('selected')] : [])
      ],
      (i === tail ? ' selected' : '') +
        (path.includes(i) ? ' played' : '') +
        (options.has(i) ? ' path-option' : '') +
        (target ? ' finish-cell' : ''),
      completed || path.includes(i)
    );
  }).join('');
  const lines = path
    .slice(1)
    .map((b, i) => segment(path[i], b, w, 'route'))
    .join('');
  const cap = skip
    ? `<p class="dot-total">${translate('next-distance')}: ${1 + (dots.length % 2)} · ◆ ${level.stars.filter((x) => dots.includes(x)).length}/2</p>`
    : id === '18'
      ? `<p class="dot-total">${translate('trail-start')} ↖ · ${translate('trail-finish')} ↘</p>`
      : '';
  return (
    `<div class="board clue-board path-board trail-board" style="--n:${w}">${cells}${lineLayer(w, h, lines)}</div>` +
    cap
  );
}

export function coverBoard(id, level, session, translate, completed) {
  const { w, h = w } = level,
    { shapes } = session.board,
    pairs = Object.entries(shapes).map(([a, b]) => [+a, b]),
    selected = session.selected,
    used = new Set(pairs.flat());
  const cells = range(w * h)
    .map((i) => {
      const select = i === selected ? ' selected' : '';
      if (id === '07') {
        if (Object.hasOwn(level.c, i)) {
          const n = level.c[i],
            { count, open } = underpassClue(level, shapes, i);
          const met = count === n && !open,
            label =
              [coord(i, w, translate), translate('clue'), count + '/' + n].join(', ') +
              matchedLabel(translate, met);
          return `<span class="cell fixed numeric ${met ? 'met' : ''}" role="img" aria-label="${label}"><span class="numeric-face${met ? ' clue-met' : ''}" aria-hidden="true">${n}</span></span>`;
        }
        const n = shapes[i],
          key = n === 0 ? 'horizontal' : n === 1 ? 'vertical' : 'empty';
        return cell(
          i,
          w,
          translate,
          n === undefined ? '' : stroke(key),
          [translate(key)],
          (n === undefined ? 'vacant' : 'played') + select,
          completed
        );
      }
      const dot = id === '13' || level.solid.includes(i),
        hollow = id === '22' && level.hollow.includes(i);
      return cell(
        i,
        w,
        translate,
        dot ? symbol(0) : hollow ? ring : '',
        [
          translate(dot ? 'dot' : hollow ? 'hollow-circle' : 'empty'),
          ...(used.has(i) ? [translate('paired')] : [])
        ],
        (dot || hollow ? 'printed-pin' : 'vacant') + select + (used.has(i) ? ' played' : ''),
        completed || !(dot || hollow)
      );
    })
    .join('');
  const overlay =
    id === '13'
      ? lineLayer(w, h, pairs.map(([a, b]) => segment(a, b, w, 'route')).join('')) +
        level.c
          .map(([y, x, n]) => {
            const count = seamCount(w, pairs, y, x);
            return `<span role="img" aria-label="${translate('block-clue')}, ${coord(y * w + x, w, translate)}: ${count}/${n}${matchedLabel(translate, count === n)}" class="seam-mark ${count === n ? 'met clue-met' : ''}" style="left:${((x + 1) * 100) / w}%;top:${((y + 1) * 100) / h}%">${n}</span>`;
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
