import { trackCells } from './pattern-grids.mjs';
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const neighbours = (i, w) =>
  [(i % w) + 1 < w ? i + 1 : -1, i + w < w * w ? i + w : -1].filter((j) => j >= 0);

// Conta apenas dependências que ainda exigem uma decisão no tabuleiro inicial.
export function coreDependencies({ w, givens, c }) {
  const participation = Array(w * w).fill(0);
  const openWindows = c.map(([y, x]) => {
    const a = y * w + x;
    const cells = [a, a + 1, a + w, a + w + 1].filter((i) => !Object.hasOwn(givens, i));
    if (cells.length > 1) for (const i of cells) participation[i]++;
    return cells;
  });
  return {
    coupled: participation.filter((n) => n >= 2).length,
    unresolvedClues: openWindows.filter((xs) => xs.length >= 2).length
  };
}

export function waveDependencies({ w, givens, c }) {
  const open = (i) => !Object.hasOwn(givens, i);
  return {
    unsettledEdges: sum(
      range(w * w)
        .filter(open)
        .map((i) => neighbours(i, w).filter(open).length)
    ),
    mixedLines: c.filter((n) => n > 0 && n < w - 1).length
  };
}

export function trackDependencies({ w, g }) {
  const incidences = range(w * w).map(() => []);
  for (const [j, direction] of g.entries())
    for (const cell of trackCells(w, direction)) incidences[cell].push(j);
  let lanes = incidences,
    layers = 0;
  const active = new Set(g.map((_, i) => i));
  while (active.size) {
    const isolated = new Set(lanes.filter((xs) => xs.length === 1).map(([i]) => i));
    if (!isolated.size) break;
    layers++;
    for (const i of isolated) active.delete(i);
    lanes = lanes.map((xs) => xs.filter((i) => !isolated.has(i)));
  }
  return {
    tracks: g.length,
    intersections: incidences.filter((xs) => xs.length >= 2).length,
    triples: incidences.filter((xs) => xs.length === 3).length,
    layers,
    eliminationRemainder: active.size
  };
}

// Cada pontuação pertence a uma mecânica, não a uma escala entre jogos.
export const patternProfile = {
  '19': (x) => 3 * x.open + 2 * x.coupled + x.unresolvedClues,
  '21': (x) => 2 * x.open + x.unsettledEdges + x.mixedLines,
  '26': (x) => 2 * x.tracks + x.intersections + x.triples + x.layers + x.eliminationRemainder
};

// Exclui tabuleiros que diferem apenas por rotação/reflexão.
// Em Wave, também exclui a troca global de traços verticais e horizontais.
export function patternFingerprint(id, l) {
  const { w } = l,
    variants = [];
  const laneCells = (i) => range(w).map((j) => (i < w ? i * w + j : j * w + i - w));
  const numeric = (a, b) => a - b;
  for (let turn = 0; turn < 4; turn++)
    for (const reflected of [false, true]) {
      const map = (i) => {
        let x = i % w,
          y = Math.floor(i / w);
        if (reflected) x = w - 1 - x;
        for (let i = 0; i < turn; i++) [x, y] = [w - 1 - y, x];
        return y * w + x;
      };
      if (id === '26') {
        const values = Object.entries(l.v)
          .filter(([, v]) => !v)
          .map(([i]) => map(+i))
          .sort(numeric);
        const arrows = l.g.map((a) => trackCells(w, a).map(map).sort(numeric).join(',')).sort();
        variants.push(JSON.stringify([w, values, arrows]));
        continue;
      }
      for (const flip of id === '21' ? [false, true] : [false]) {
        const fixed = Object.entries(l.givens)
          .map(([i, v]) => [map(+i), flip ? 1 - v : v])
          .sort((a, b) => a[0] - b[0]);
        const clues =
          id === '21'
            ? l.c.map((n, i) => [laneCells(i).map(map).sort(numeric).join(','), n])
            : l.c.map(([y, x, n]) => [
                [y * w + x, y * w + x + 1, (y + 1) * w + x, (y + 1) * w + x + 1]
                  .map(map)
                  .sort(numeric)
                  .join(','),
                n
              ]);
        clues.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
        variants.push(JSON.stringify([w, fixed, clues]));
      }
    }
  return variants.sort()[0];
}
