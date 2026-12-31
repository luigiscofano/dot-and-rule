import { solveTandem, tandemDomains } from '../src/logic/tandem.mjs';
import { orthogonal } from '../src/logic/search.mjs';

// Cada rodada simultânea mede uma camada de inferência: as regiões consultam
// somente as possibilidades da rodada anterior. Não é uma nota humana.
export function tandemLayers(level) {
  let domains = tandemDomains(level);
  const compatible = (a, b) => a.every((x) => b.every((y) => !orthogonal(x, y, level.w)));
  const neighbors = domains.map((domain, i) =>
    domains.flatMap((other, j) =>
      i !== j && domain.some((a) => other.some((b) => !compatible(a, b))) ? [j] : []
    )
  );
  const initial = domains.reduce((total, d) => total + d.length, 0);
  let layers = 0;
  while (true) {
    const next = domains.map((d, i) =>
      d.filter((pair) => neighbors[i].every((j) => domains[j].some((b) => compatible(pair, b))))
    );
    if (next.some((d) => !d.length))
      return { layers, remaining: 0, eliminations: initial, contradiction: true };
    if (next.every((d, i) => d.length === domains[i].length)) break;
    layers++;
    domains = next;
  }
  return {
    layers,
    remaining: domains.filter((d) => d.length > 1).length,
    eliminations: initial - domains.reduce((total, d) => total + d.length, 0)
  };
}
export function tandemProofProfile(level) {
  const p = solveTandem(level, [], { limit: 2 });
  return {
    ...tandemLayers(level),
    nodes: p.nodes,
    branches: p.branches,
    unique: p.exhaustive && p.solutions.length === 1
  };
}
