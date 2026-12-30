import { checkInflow, solveInflow } from '../logic/inflow.mjs';
import { coversWon, rect, solveCovers } from '../logic/covers.mjs';
import { solveHalfway, solveStride } from '../logic/paired-routes.mjs';

const unit = 30;
const length = (l) => l.w * (l.h ?? l.w);
const cells = (l) => Array.from({ length: length(l) }, (_, i) => i);
const center = (l, i) => [((i % l.w) + 0.5) * unit, (Math.floor(i / l.w) + 0.5) * unit];
const line = ([x1, y1], [x2, y2], attrs = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#000" ${attrs}/>`;
const frame = (x, y, w, h, stroke = '#000', sw = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${stroke}" stroke-width="${sw}"/>`;
const circle = ([x, y], r, fill = '#000', stroke = 'none', sw = 1) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const number = ([x, y], n, sz = 12, ink = '#000') =>
  `<text x="${x}" y="${y}" text-anchor="middle" dy=".34em" fill="${ink}" font-size="${sz}" font-weight="700">${n}</text>`;
const stroke = 'stroke-width="2.6" stroke-linecap="round"';
const links = (l, pairs) =>
  pairs.map(([a, b]) => line(center(l, a), center(l, b), stroke)).join('');
const asPairs = (s) => Object.entries(s ?? {}).map(([a, b]) => [Number(a), b]);
const W = (l) => l.w * unit;
const H = (l) => (l.h ?? l.w) * unit;
const grid = (l) =>
  [
    ...Array.from({ length: l.w - 1 }, (_, i) =>
      line([(i + 1) * unit, 0], [(i + 1) * unit, H(l)], 'stroke-width=".65"')
    ),
    ...Array.from({ length: (l.h ?? l.w) - 1 }, (_, i) =>
      line([0, (i + 1) * unit], [W(l), (i + 1) * unit], 'stroke-width=".65"')
    ),
    frame(0, 0, W(l), H(l))
  ].join('');
const svg = (l, body, top = 0) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 ${-4 - top} ${W(l) + 8} ${H(l) + 8 + top}" aria-hidden="true" font-family="Arial,sans-serif">${body}</svg>`;

// Seta desenhada no canal, sem depender de fontes e sem cobrir os números.
function arrow(l, a, b) {
  const [x, y] = center(l, a),
    [tx, ty] = center(l, b),
    dx = (tx - x) / unit,
    dy = (ty - y) / unit;
  const p = (f, s = 0) => [x + f * dx - s * dy, y + f * dy + s * dx];
  return line(p(9), p(22), stroke) + line(p(17, 4), p(22), stroke) + line(p(17, -4), p(22), stroke);
}
function inflow(l, s) {
  const channels = l.channels
    .map(([a, b]) =>
      line(center(l, a), center(l, b), 'stroke-width="1.35" stroke-dasharray="2.4 2.4"')
    )
    .join('');
  const solution = s?.map((b, a) => (b >= 0 ? arrow(l, a, b) : '')).join('') ?? '';
  const vertices = cells(l)
    .map((i) => {
      const p = center(l, i),
        clue = i === l.root ? 0 : l.clues[i];
      if (i === l.root) return circle(p, 7, '#000') + number(p, 0, 11, '#fff');
      if (clue !== undefined) return circle(p, 7, '#fff', '#000', 1.05) + number(p, clue, 10);
      return circle(p, 2.2, '#fff', '#000', 1.05);
    })
    .join('');
  return svg(l, channels + solution + vertices);
}
function underpass(l, s) {
  const clues = Object.entries(l.c)
    .map(([i, n]) => number(center(l, +i), n, 16))
    .join('');
  const bars = asPairs(s)
    .map(([i, v]) => {
      const [x, y] = center(l, i),
        dx = v ? 0 : 9,
        dy = v ? 9 : 0;
      return line([x - dx, y - dy], [x + dx, y + dy], stroke);
    })
    .join('');
  return svg(l, grid(l) + clues + bars);
}
function seams(l, s) {
  const pins = cells(l)
    .map((i) => circle(center(l, i), 2.5))
    .join('');
  const clues = l.c
    .map(([y, x, n]) => {
      const p = [(x + 1) * unit, (y + 1) * unit];
      return circle(p, 6.2, '#fff', '#000', 0.7) + number(p, n, 9);
    })
    .join('');
  return svg(l, grid(l) + links(l, asPairs(s)) + pins + clues);
}
function perforate(l, s) {
  const outlines = asPairs(s)
    .map(([a, b]) => {
      const r = rect(l.w, a, b);
      return frame(
        r.x * unit + 1.1,
        r.y * unit + 1.1,
        r.w * unit - 2.2,
        r.h * unit - 2.2,
        '#000',
        2.2
      );
    })
    .join('');
  const pins =
    l.solid.map((i) => circle(center(l, i), 4.2)).join('') +
    l.hollow.map((i) => circle(center(l, i), 4.2, '#fff', '#000', 1.55)).join('');
  return svg(l, grid(l) + outlines + pins);
}
function stride(l, s) {
  // A sequência tem quebra de linha própria; nenhum número encolhe em fases longas.
  const columns = Math.min(l.c.length, Math.max(1, Math.floor(W(l) / 17)));
  const rows = Math.ceil(l.c.length / columns),
    top = rows * 18 + 6;
  const sequence = l.c
    .map((n, i) => {
      const x = (i % columns) * (W(l) / columns) + W(l) / columns / 2,
        y = -top + 9 + Math.floor(i / columns) * 18;
      return (
        number([x, y], n, 11) +
        (i % columns !== columns - 1 && i !== l.c.length - 1
          ? number([x + W(l) / columns / 2, y], '·', 9)
          : '')
      );
    })
    .join('');
  const path = s
    ? links(
        l,
        s.slice(1).map((b, i) => [s[i], b])
      )
    : '';
  const visit = new Map(s?.map((i, index) => [i, index + 1]) ?? []);
  const pins = l.points
    .map((i) => {
      const p = center(l, i),
        step = visit.get(i);
      if (i === l.start) return circle(p, 6, '#fff', '#000', 2) + (step ? number(p, step, 8) : '');
      return step ? circle(p, 6) + number(p, step, 8, '#fff') : circle(p, 3.8);
    })
    .join('');
  return svg(l, sequence + grid(l) + path + pins, top);
}
function halfway(l, s) {
  const pins =
    l.solid.map((i) => circle(center(l, i), 4)).join('') +
    l.hollow.map((i) => circle(center(l, i), 4, '#fff', '#000', 1.5)).join('');
  // Um losango e um ponto podem ocupar a mesma posição: o centro não é preenchido.
  const clues = l.c
    .map(([dx, dy]) => {
      const x = ((dx + 1) * unit) / 2,
        y = ((dy + 1) * unit) / 2;
      return `<path d="M ${x} ${y - 8} ${x + 8} ${y} ${x} ${y + 8} ${x - 8} ${y} Z" fill="none" stroke="#000" stroke-width="1.25"/>`;
    })
    .join('');
  return svg(l, grid(l) + links(l, s ?? []) + pins + clues);
}

const oneCover = (id) => (l) => {
  const solution = solveCovers(id, l, { limit: 1 })[0];
  return solution && coversWon(id, l, solution) ? solution : null;
};
const oneRoute = (solve) => (l) => solve(l, [], { limit: 1, budget: 100000 }).solutions[0] ?? null;
function oneInflow(l) {
  const { links: solution } = solveInflow(l, { limit: 1, budget: 1000000 });
  return solution && checkInflow(l, solution).valid ? solution : null;
}

export const printRoutes = Object.freeze({
  '06': {
    solve: oneInflow,
    draw: inflow,
    rules: [
      'Draw one arrow from each node except 0, along a dotted channel. All arrows must lead to 0 without looping. A number counts the exact steps from its node to 0.',
      'Trace uma seta saindo de cada nó, exceto o 0, por um canal pontilhado. Todas devem levar ao 0, sem ciclos. Cada número indica o total exato de passos daquele nó até o 0.',
      'Traza una flecha desde cada nodo salvo el 0, por un canal punteado. Todas deben llegar al 0 sin ciclos. Cada número indica los pasos exactos desde ese nodo hasta el 0.',
      'Trace une flèche par nœud sauf le 0, le long d’un canal pointillé. Toutes doivent conduire au 0, sans boucle. Chaque nombre indique le nombre exact de pas jusqu’au 0.'
    ]
  },
  '07': {
    solve: oneCover('07'),
    draw: underpass,
    rules: [
      'Draw one horizontal or vertical bar in every empty cell. A clue counts only the adjacent bars pointing toward it: horizontal on its left or right, vertical above or below.',
      'Desenhe uma barra horizontal ou vertical em cada casa vazia. A pista conta apenas barras vizinhas voltadas para ela: horizontais à esquerda ou à direita, verticais acima ou abaixo.',
      'Dibuja una barra horizontal o vertical en cada casilla vacía. Una pista cuenta solo las barras vecinas que apuntan hacia ella: horizontales a los lados, verticales arriba o abajo.',
      'Trace un trait horizontal ou vertical dans chaque case vide. Un indice compte seulement les traits voisins dirigés vers lui : horizontaux sur ses côtés, verticaux au-dessus ou en dessous.'
    ]
  },
  '13': {
    solve: oneCover('13'),
    draw: seams,
    rules: [
      'Join every dot to exactly one adjacent dot, horizontally or vertically. A clue at a grid crossing counts pairs with both dots in its surrounding 2 × 2 block.',
      'Ligue cada ponto a exatamente um vizinho, na horizontal ou na vertical. A pista no cruzamento conta pares com os dois pontos dentro do bloco 2 × 2 ao redor.',
      'Une cada punto a un solo punto vecino, en horizontal o vertical. Una pista en un cruce cuenta los pares cuyos dos puntos están dentro del bloque 2 × 2 que la rodea.',
      'Relie chaque point à un seul voisin horizontal ou vertical. Un indice au croisement compte les paires dont les deux points appartiennent au bloc 2 × 2 autour de lui.'
    ]
  },
  '22': {
    solve: oneCover('22'),
    draw: perforate,
    rules: [
      'Divide the whole grid into non-overlapping rectangles. Each has exactly one filled dot and one hollow circle at opposite corners. A one-cell-wide strip is allowed.',
      'Divida toda a grade em retângulos sem sobreposição. Cada um tem exatamente um ponto cheio e um círculo vazio em cantos opostos. São permitidas faixas de uma casa de largura.',
      'Divide toda la cuadrícula en rectángulos que no se superpongan. Cada uno tiene exactamente un punto lleno y un círculo vacío en esquinas opuestas. Se permiten franjas de una casilla.',
      'Découpe toute la grille en rectangles sans chevauchement. Chacun contient exactement un point plein et un cercle vide à des coins opposés. Les bandes d’une case sont permises.'
    ]
  },
  '23': {
    solve: oneRoute(solveStride),
    draw: stride,
    rules: [
      'Start at the hollow circle and visit each dot once. Read the distances from left to right, then down. Move straight across that many grid spaces per step, never jumping over a dot.',
      'Comece no círculo vazio e visite cada ponto uma vez. Leia as distâncias da esquerda para a direita e de cima para baixo. Ande esse número de casas em linha reta ortogonal, sem saltar pontos.',
      'Empieza en el círculo vacío y visita cada punto una sola vez. Lee las distancias de izquierda a derecha y de arriba abajo. Avanza esas casillas en horizontal o vertical, sin saltar puntos.',
      'Pars du cercle vide et visite chaque point une fois. Lis les distances de gauche à droite, puis de haut en bas. Avance d’autant de cases à l’horizontale ou à la verticale, sans sauter de point.'
    ]
  },
  '24': {
    solve: oneRoute(solveHalfway),
    draw: halfway,
    rules: [
      'Connect each filled dot to one hollow circle with a straight line. Each line must have a diamond exactly at its midpoint. Use each circle and each diamond once. Campaign levels 1–25 do not allow crossings.',
      'Ligue cada ponto cheio a um círculo vazio com uma reta. Cada reta precisa ter um losango exatamente no ponto médio. Use cada círculo e cada losango uma vez. Na campanha, não cruze linhas nas fases 1–25.',
      'Une cada punto lleno a un círculo vacío con una recta. Cada recta debe tener un rombo exactamente en su punto medio. Usa cada círculo y cada rombo una sola vez. No cruces líneas en los niveles 1–25 de la campaña.',
      'Relie chaque point plein à un cercle vide par un segment. Chaque segment doit avoir un losange exactement en son milieu. Utilise chaque cercle et chaque losange une seule fois. Pas de croisements aux niveaux 1–25 de la campagne.'
    ]
  }
});
