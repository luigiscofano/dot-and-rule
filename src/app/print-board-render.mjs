// Geometria de papel, solução calculada e representação SVG, inclusive formatos originais.
import { solveDeduction } from '../logic/deductions.mjs';
import { solveTandem } from '../logic/tandem.mjs';
import { extraGames, printGameIds } from './print-catalog.mjs';

const cell = (index, width) => [index % width, Math.floor(index / width)];

const line = (x1, y1, x2, y2, weight = 1.2) =>
  '<line x1="' +
  x1 +
  '" y1="' +
  y1 +
  '" x2="' +
  x2 +
  '" y2="' +
  y2 +
  '" stroke="#000" stroke-width="' +
  weight +
  '"/>';

const mark = (x, y, r, fill = '#000', stroke = 'none') =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="1.2"/>';

const textAt = (x, y, n, size = 12) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" dy=".34em" text-anchor="middle" font-size="' +
  size +
  '">' +
  n +
  '</text>';

const size = 32;

const point = (index, width, offset = size / 2) => cell(index, width).map((n) => n * size + offset);

function grid(width) {
  const end = width * size;
  return Array.from({ length: width + 1 }, (_, i) => {
    const p = i * size,
      weight = i === 0 || i === width ? 1.2 : 0.45;
    return line(0, p, end, p, weight) + line(p, 0, p, end, weight);
  }).join('');
}

function slantBoard(level, solution) {
  const diagonals =
    solution
      ?.map((v, i) => {
        const [x, y] = point(i, level.w, 0);
        return line(x, y + (v ? size : 0), x + size, y + (v ? 0 : size), 1.7);
      })
      .join('') ?? '';
  const clues = Object.entries(level.c)
    .map(([i, n]) => {
      const [x, y] = point(+i, level.w + 1, 0);
      return mark(x, y, 6.5, '#fff', '#000') + textAt(x, y, n, 8.5);
    })
    .join('');
  return diagonals + clues;
}

function sightBoard(level, solution) {
  const clues = Object.entries(level.c)
    .map(([i, [direction, count]]) => {
      const [x, y] = point(+i, level.w);
      // A seta vetorial mantém a direção mesmo sem instalar fontes ou imprimir cores.
      const arrow =
        '<path d="M -4 0 H 4 M 1 -3 L 4 0 L 1 3" transform="translate(' +
        (x - 7) +
        ' ' +
        y +
        ') rotate(' +
        direction * 45 +
        ')" fill="none" stroke="#000" stroke-width="1.1"/>';
      return arrow + textAt(x + 5, y, count);
    })
    .join('');
  const dots =
    solution
      ?.map((v, i) => (v === 1 && !Object.hasOwn(level.c, i) ? mark(...point(i, level.w), 4) : ''))
      .join('') ?? '';
  return clues + dots;
}

function tandemBoard(level, solution) {
  const borders = level.z
    .map((region, i) => {
      const [x, y] = point(i, level.w, 0);
      return (
        (i % level.w < level.w - 1 && region !== level.z[i + 1]
          ? line(x + size, y, x + size, y + size, 2)
          : '') +
        (i + level.w < level.z.length && region !== level.z[i + level.w]
          ? line(x, y + size, x + size, y + size, 2)
          : '')
      );
    })
    .join('');
  const pairs =
    solution?.map(([a, b]) => line(...point(a, level.w), ...point(b, level.w), 1.35)).join('') ??
    '';
  const dots = [...new Set((solution?.flat() ?? []).concat(level.g))]
    .map((i) => {
      const pos = point(i, level.w);
      return (level.g.includes(i) ? mark(...pos, 6, '#fff', '#000') : '') + mark(...pos, 4);
    })
    .join('');
  return borders + pairs + dots;
}

const drawGame = Object.freeze({ '25': slantBoard, '27': sightBoard, '28': tandemBoard });

const solvedBoards = new Map();

export function solutionForPrint(id, level) {
  if (!printGameIds.includes(id) || !level) return null;
  if (!solvedBoards.has(id)) solvedBoards.set(id, new WeakMap());
  const cache = solvedBoards.get(id);
  if (cache.has(level)) return cache.get(level);
  // Revisitar um PDF não recalcula a solução do mesmo tabuleiro imutável.
  const solution = extraGames[id]
    ? extraGames[id].solve(level)
    : ((id === '28'
        ? solveTandem(level, [], { limit: 1 })
        : solveDeduction(id, level, undefined, { limit: 1 })
      ).solutions[0] ?? null);
  cache.set(level, solution);
  return solution;
}

export function drawBoard(id, level, solution) {
  if (extraGames[id]) return extraGames[id].draw(level, solution);
  const end = level.w * size + 20;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 ' +
    end +
    ' ' +
    end +
    '" aria-hidden="true" fill="#000" font-family="Arial,sans-serif">' +
    grid(level.w) +
    drawGame[id](level, solution) +
    '</svg>'
  );
}
