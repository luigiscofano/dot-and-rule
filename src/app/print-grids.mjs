import { solveMirror, solveBlackout } from '../logic/prints.mjs';
import { solveDeduction } from '../logic/deductions.mjs';
import { solveSplitVote } from '../logic/split-vote.mjs';
import { solveBackbeat } from '../logic/backbeat.mjs';

const cellSize = 32;
const line = (x1, y1, x2, y2, attrs = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attrs}/>`;
const rect = (x, y, w, h, attrs = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
const dot = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#000"/>`;
const label = (x, y, n, size = 15) =>
  `<text x="${x}" y="${y}" text-anchor="middle" dy=".34em" font-size="${size}">${n}</text>`;
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 ${w + 10} ${h + 10}" aria-hidden="true" fill="#000" font-family="Arial,sans-serif">${body}</svg>`;
const point = (i, w, d = cellSize) => [((i % w) + 0.5) * d, (Math.floor(i / w) + 0.5) * d];
const inside = (contents, x, y) => `<g transform="translate(${x} ${y})">${contents}</g>`;
const rows = (n) => Array.from({ length: n }, (_, i) => i);
const border = 'fill="none" stroke="#000" stroke-width="1"';
const thin = 'stroke="#555" stroke-width=".6"';

function grid(w, h = w, d = cellSize) {
  return (
    rect(0, 0, w * d, h * d, border) +
    rows(w - 1)
      .map((i) => line((i + 1) * d, 0, (i + 1) * d, h * d, thin))
      .join('') +
    rows(h - 1)
      .map((i) => line(0, (i + 1) * d, w * d, (i + 1) * d, thin))
      .join('')
  );
}
const marks = (ids, w, d) => ids.map((i) => dot(...point(i, w, d), d * 0.155)).join('');
const solutionOf = (proof) => proof.solutions[0] ?? null;
const searchOptions = { limit: 1, budget: 90000 };

function mirror({ w, g, axis }, solution) {
  const d = w * cellSize;
  const axes = {
    v: [d / 2, 0, d / 2, d],
    h: [0, d / 2, d, d / 2],
    d: [0, 0, d, d],
    a: [d, 0, 0, d]
  };
  return svg(
    d,
    d,
    grid(w) +
      line(...axes[axis], 'stroke="#000" stroke-width="1.7" stroke-dasharray="5 4"') +
      marks(g, w, cellSize) +
      marks(solution ?? [], w, cellSize)
  );
}

function blackout({ w, v }, solution) {
  const d = w * cellSize,
    gap = 12,
    full = 2 * d + gap;
  const top = v
    .map((points, k) => inside(grid(w) + marks(points, w, cellSize), k * (d + gap), 19))
    .join('');
  return svg(
    full,
    2 * d + 46,
    label(d / 2, 9, 'A', 20) +
      label(d * 1.5 + gap, 9, 'B', 20) +
      top +
      label(full / 2, d + 32, '?', 20) +
      inside(grid(w) + marks(solution ?? [], w, cellSize), (full - d) / 2, d + 44)
  );
}
function ripple({ w, c }, solution) {
  const cells = Object.entries(c)
    .map(([i, n]) => {
      const [x, y] = point(+i, w);
      return rect(x - 15, y - 15, 30, 30, 'fill="#eee"') + label(x, y, n);
    })
    .join('');
  const dots = (solution ?? []).flatMap((v, i) => (v === 1 ? [i] : []));
  return svg(w * cellSize, w * cellSize, grid(w) + cells + marks(dots, w, cellSize));
}

function piece(value, x, y) {
  if (value === 0) return dot(x, y);
  if (value === 1)
    return `<path d="M ${x} ${y - 7} L ${x + 7} ${y + 6} H ${x - 7} Z" fill="none" stroke="#000" stroke-width="1.5"/>`;
  if (value === 2) return rect(x - 6, y - 6, 12, 12, 'fill="#000"');
  return '';
}
function cellPiece(value, x, y, fixed = false) {
  return (fixed ? rect(x - 14.5, y - 14.5, 29, 29, 'fill="#eee"') : '') + piece(value, x, y);
}
function cascade({ w, givens }, solution) {
  let i = 0;
  const cycle =
    rows(4)
      .map((j) => piece(j % 3, (w * cellSize) / 2 + (j - 1.5) * 23, 9))
      .join('') +
    rows(3)
      .map((j) => label((w * cellSize) / 2 + (j - 1) * 23, 9, '→', 12))
      .join('');
  // O deslocamento de meia casa alinha cada peça com as duas acima dela.
  const cells = rows(w)
    .map((r) =>
      rows(w - r)
        .map((c) => {
          const x = (c + r / 2) * cellSize,
            y = r * cellSize + 23,
            fixed = Object.hasOwn(givens, i);
          const value = givens[i] ?? solution?.[i];
          i++;
          return rect(x, y, cellSize, cellSize, border) + cellPiece(value, x + 16, y + 16, fixed);
        })
        .join('')
    )
    .join('');
  return svg(w * cellSize, w * cellSize + 23, cycle + cells);
}
function split({ w, q, givens }, solution) {
  const cells = rows(w * w)
    .map((i) => cellPiece(givens[i] ?? solution?.[i], ...point(i, w), Object.hasOwn(givens, i)))
    .join('');
  // Cada pista fica no cruzamento das quatro casas que ela conta.
  const clues = Object.entries(q)
    .map(([index, n]) => {
      const x = ((index % w) + 1) * cellSize,
        y = (Math.floor(index / w) + 1) * cellSize;
      return (
        `<circle cx="${x}" cy="${y}" r="8.75" fill="#fff" stroke="#000" stroke-width="1"/>` +
        (n === 2
          ? label(x, y, '=', 11)
          : `<g transform="translate(${x} ${y}) scale(.7)">${piece(n === 1 ? 0 : 1, 0, 0)}</g>`)
      );
    })
    .join('');
  return svg(w * cellSize, w * cellSize, grid(w) + cells + clues);
}
function backbeat({ w, h, givens, quotas }, solution) {
  const cells = rows(w * h)
    .map((i) => {
      const [x, y] = point(i, w);
      const fixed = Object.hasOwn(givens, i),
        v = givens[i] ?? solution?.[i];
      const cross = 'stroke="#000" stroke-width="1.5"';
      return (
        (fixed ? rect(x - 14.5, y - 14.5, 29, 29, 'fill="#eee"') : '') +
        (v === 0
          ? dot(x, y)
          : v === 1
            ? line(x - 5, y - 5, x + 5, y + 5, cross) + line(x - 5, y + 5, x + 5, y - 5, cross)
            : '')
      );
    })
    .join('');
  return svg(
    w * cellSize,
    h * cellSize + 20,
    quotas.map((n, c) => label((c + 0.5) * cellSize, 10, n)).join('') +
      inside(grid(w, h) + cells, 0, 20)
  );
}

export const printGrids = {
  '01': {
    solve: solveMirror,
    draw: mirror,
    rules: [
      'Add the reflection of every printed dot across the dashed line: the same perpendicular distance on the opposite side. Leave all other cells blank.',
      'Desenhe o reflexo de cada ponto impresso do outro lado da linha tracejada, à mesma distância perpendicular. Deixe as outras casas em branco.',
      'Dibuja el reflejo de cada punto impreso al otro lado de la línea discontinua, a la misma distancia perpendicular. Deja las demás casillas en blanco.',
      'Placez le reflet de chaque point imprimé de l’autre côté de l’axe pointillé, à la même distance perpendiculaire. Laissez les autres cases vides.'
    ]
  },
  '02': {
    solve: solveBlackout,
    draw: blackout,
    rules: [
      'Compare the same cell in grids A and B. In the ? grid, mark a dot only if exactly one of the two contains a dot there.',
      'Compare a mesma casa nas grades A e B. Na grade ?, marque um ponto só quando exatamente uma das duas tiver ponto naquela casa.',
      'Compara la misma casilla de A y B. En la cuadrícula ?, marca un punto solo si exactamente una de las dos lo tiene en esa casilla.',
      'Comparez la même case dans A et B. Dans la grille ?, ajoutez un point seulement si une seule des deux grilles en a un dans cette case.'
    ]
  },
  '03': {
    solve: (level) => solutionOf(solveDeduction('03', level, undefined, searchOptions)),
    draw: ripple,
    rules: ({ count }) => [
      `Place the minimum of ${count} dots in blank cells. Each number is the distance to its closest dot, counting steps along rows and columns, never diagonally.`,
      `Coloque o mínimo de ${count} pontos em casas vazias. Cada número é a distância até o ponto mais próximo, contando passos pela horizontal e pela vertical, nunca na diagonal.`,
      `Coloca el mínimo de ${count} puntos en casillas vacías. Cada número es la distancia hasta el punto más cercano, contando pasos en horizontal y vertical, nunca en diagonal.`,
      `Placez le minimum de ${count} points dans des cases vides. Chaque nombre est la distance au point le plus proche, en comptant les pas horizontaux et verticaux, jamais diagonaux.`
    ]
  },
  '08': {
    solve: (level) => solutionOf(solveDeduction('08', level, undefined, searchOptions)),
    draw: cascade,
    rules: [
      'Fill all cells with the three shapes shown. For the two shapes directly above a cell: if different, draw the missing shape; if equal, draw the next shape in the cycle.',
      'Preencha todas as casas com as três figuras mostradas. Olhe as duas peças diretamente acima: se forem diferentes, use a que falta; se forem iguais, use a próxima no ciclo.',
      'Rellena todas las casillas con las tres figuras mostradas. Mira las dos piezas justo encima: si son distintas, dibuja la que falta; si son iguales, dibuja la siguiente en el ciclo.',
      'Remplissez toutes les cases avec les trois formes montrées. Regardez les deux pièces juste au-dessus : si elles diffèrent, dessinez la forme manquante ; si elles sont identiques, prenez la suivante dans le cycle.'
    ]
  },
  '29': {
    solve: (level) => solutionOf(solveSplitVote(level, {}, searchOptions)),
    draw: split,
    rules: [
      'Fill each cell with a dot or triangle. Each circled clue counts its four adjacent corners: a dot needs three or four dots, = exactly two of each, and a triangle three or four triangles.',
      'Preencha cada casa com ponto ou triângulo. Cada pista circulada vale para as quatro casas que a tocam: ponto pede três ou quatro pontos, = exatamente dois de cada, triângulo três ou quatro triângulos.',
      'Rellena cada casilla con un punto o un triángulo. Cada pista circular vale para las cuatro casillas que toca: punto pide tres o cuatro puntos, = exactamente dos de cada, triángulo tres o cuatro triángulos.',
      'Remplissez chaque case par un point ou un triangle. Chaque indice encerclé concerne les quatre cases qui le touchent : point pour trois ou quatre points, = pour exactement deux de chaque, triangle pour trois ou quatre triangles.'
    ]
  },
  '30': {
    solve: (level) => solutionOf(solveBackbeat(level, {}, searchOptions)),
    draw: backbeat,
    rules: [
      'Place exactly three equally spaced dots in each row. The number above a column is its total of dots. Mark every other cell with an ×; keep all printed marks.',
      'Coloque exatamente três pontos com intervalos iguais em cada linha. O número acima da coluna indica seu total de pontos. Marque as outras casas com × e mantenha todas as marcas impressas.',
      'Coloca exactamente tres puntos equidistantes en cada fila. El número encima de una columna indica su total de puntos. Marca las otras casillas con × y conserva las marcas impresas.',
      'Placez exactement trois points à intervalles égaux dans chaque ligne. Le nombre au-dessus d’une colonne indique son total de points. Marquez toutes les autres cases d’une × et gardez les marques imprimées.'
    ]
  }
};
