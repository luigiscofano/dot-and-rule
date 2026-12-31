// Identidade canônica das fases e evidências para certificação.
import { solveSilkMill, silkMillVictory, silkMillDeduction } from './silkmill-solver.mjs';

// Normaliza as oito simetrias geométricas, trocando as duas curvas quando
// refletimos apenas um eixo. Os nomes dos símbolos também são canônicos.
function canonical(level, board = true) {
  const {
      w: width,
      h: height,
      inp: inputSymbols,
      out: outputSymbols,
      givens = {},
      solution
    } = level,
    signatures = [];
  const boundary = [
    ...Array.from({ length: width }, (_, columnIndex) => [
      0,
      columnIndex,
      0,
      inputSymbols[columnIndex]
    ]),
    ...Array.from({ length: height }, (_, rowIndex) => [
      rowIndex,
      0,
      3,
      inputSymbols[width + rowIndex]
    ]),
    ...Array.from({ length: width }, (_, columnIndex) => [
      height - 1,
      columnIndex,
      2,
      outputSymbols[columnIndex]
    ]),
    ...Array.from({ length: height }, (_, rowIndex) => [
      rowIndex,
      width - 1,
      1,
      outputSymbols[width + rowIndex]
    ])
  ];
  for (const transpose of [false, true])
    for (const flipX of [false, true])
      for (const flipY of [false, true]) {
        const W = transpose ? height : width,
          H = transpose ? width : height;
        function point(rowIndex, columnIndex) {
          if (transpose) [rowIndex, columnIndex] = [columnIndex, rowIndex];
          return [flipY ? H - 1 - rowIndex : rowIndex, flipX ? W - 1 - columnIndex : columnIndex];
        }
        const transformTile = (value) => (flipX !== flipY && value !== 1 ? 5 - value : value);
        const mapped = Array(width * height);
        if (board) {
          const edges = Array(2 * (W + H));
          for (let [rowIndex, columnIndex, d, value] of boundary) {
            [rowIndex, columnIndex] = point(rowIndex, columnIndex);
            if (transpose) d = [3, 2, 1, 0][d];
            if (flipX) d = [0, 3, 2, 1][d];
            if (flipY) d = [2, 1, 0, 3][d];
            edges[
              d === 0
                ? columnIndex
                : d === 3
                  ? W + rowIndex
                  : d === 2
                    ? W + H + columnIndex
                    : 2 * W + H + rowIndex
            ] = value;
          }
          const names = new Map();
          const symbols = edges.map((value) => {
            if (!names.has(value)) names.set(value, names.size + 1);
            return names.get(value);
          });
          for (const [index, value] of Object.entries(givens)) {
            const [rowIndex, columnIndex] = point(Math.floor(+index / width), +index % width);
            mapped[rowIndex * W + columnIndex] = transformTile(value);
          }
          signatures.push(JSON.stringify([W, H, symbols, mapped]));
        } else if (solution) {
          solution.forEach((value, index) => {
            const [rowIndex, columnIndex] = point(Math.floor(index / width), index % width);
            mapped[rowIndex * W + columnIndex] = transformTile(value);
          });
          signatures.push(JSON.stringify([W, H, mapped]));
        }
      }
  return signatures.sort()[0] ?? '';
}
export const silkMillFingerprint = (level) => canonical(level);
export const silkMillSolutionFingerprint = (level) => canonical(level, false);

export function silkMillEvidence(level) {
  const proof = solveSilkMill(level),
    moves = {},
    steps = [],
    fixed = Object.keys(level.givens).length;
  for (let index = 0; index < level.w * level.h; index++) {
    const hint = silkMillDeduction(level, moves);
    if (hint.cell === undefined) break;
    moves[hint.cell] = hint.tile;
    steps.push(hint.code);
  }
  const global = steps.filter((s) => s === 'silk-global-constraint').length,
    local = steps.length - global,
    open = level.w * level.h - fixed;
  const answer = proof.solutions[0] ?? [],
    mirrors = answer.filter((value) => value === 3).length,
    openMirrors = answer.filter(
      (value, index) => value === 3 && !Object.hasOwn(level.givens, index)
    ).length;
  const bends = answer.filter((value) => value === 2).length;
  const score =
    level.w * level.h * 100000000 +
    mirrors * 1000000 +
    global * 100000 +
    open * 1000 +
    bends * 50 +
    Math.min(49, proof.branches);
  return {
    unique: proof.exhaustive && proof.solutions.length === 1,
    solved: silkMillVictory(level, moves),
    nodes: proof.nodes,
    branches: proof.branches,
    deductions: proof.deductions,
    passes: proof.passes,
    fixed,
    open,
    local,
    global,
    mirrors,
    openMirrors,
    bends,
    score
  };
}
