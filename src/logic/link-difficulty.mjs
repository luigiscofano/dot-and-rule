import { rect, seamCells } from './covers.mjs';
import { halfwayOptions, solveStride, strideOptions } from './paired-routes.mjs';

const sum = (list) => list.reduce((total, value) => total + value, 0);

export function seamMetrics(l) {
  // Uma pista zero elimina todas as arestas internas do seu bloco.
  const forbidden = new Set();
  for (const [y, x, value] of l.c) {
    if (value !== 0) continue;
    const [a, b, c, d] = seamCells(l.w, y, x);
    for (const [i, j] of [
      [a, b],
      [a, c],
      [b, d],
      [c, d]
    ])
      forbidden.add(i + ':' + j);
  }
  const edges = (l.w - 1) * l.h + (l.h - 1) * l.w;
  return { candidateEdges: edges - forbidden.size, clueGaps: (l.w - 1) * (l.h - 1) - l.c.length };
}

export function rectangleMetrics(l) {
  const marks = [...l.solid, ...l.hollow];
  const domains = l.solid.map((a) =>
    l.hollow.flatMap((b) => {
      const box = rect(l.w, a, b);
      const cells = new Set();
      for (let y = box.y; y < box.y + box.h; y++)
        for (let x = box.x; x < box.x + box.w; x++) cells.add(y * l.w + x);
      return marks.filter((i) => cells.has(i)).length === 2 ? [cells] : [];
    })
  );
  let overlaps = 0;
  for (const [i, first] of domains.entries()) {
    for (const second of domains.slice(i + 1)) {
      for (const a of first)
        for (const b of second) {
          if ([...a].some((cell) => b.has(cell))) overlaps++;
        }
    }
  }
  return { candidates: sum(domains.map((domain) => domain.length)), overlaps };
}

export function strideMetrics(l) {
  const { solutions, nodes } = solveStride(l);
  const path = solutions[0] ?? [];
  let forks = 0;
  for (let i = 1; i < path.length; i++)
    forks += Math.max(0, strideOptions(l, path.slice(0, i)).length - 1);
  return { steps: l.c.length, forks, maxGap: Math.max(...l.c), searchNodes: nodes };
}

export function halfwayMetrics(l) {
  const domains = l.solid.map((a) => halfwayOptions(l, a));
  const uses = new Map();
  for (const domain of domains)
    for (const diamond of new Set(domain.map((edge) => edge.diamond))) {
      uses.set(diamond, (uses.get(diamond) ?? 0) + 1);
    }
  return {
    pairs: l.solid.length,
    candidates: sum(domains.map((domain) => domain.length)),
    contestedMidpoints: [...uses.values()].filter((count) => count > 1).length
  };
}

// Carga editorial dentro de cada jogo; não é tempo medido em jogadores.
export const linkProfile = {
  '13': (x) => 2 * x.pairs + x.clueGaps + x.candidateEdges,
  '22': (x) => 2 * x.rectangles + x.candidates + x.overlaps,
  '23': (x) => 2 * x.steps + x.maxGap + 2 * x.forks,
  '24': (x) => 2 * x.pairs + x.candidates + x.contestedMidpoints
};
