import { orthogonal, search } from './search.mjs';

function touching(first, second, width) {
  return first.some((a) => second.some((b) => orthogonal(a, b, width)));
}

export function tandemDomains({ w, z, g }, dots = []) {
  const regions = new Map();
  const fixed = new Set([...g, ...dots]);
  z.forEach((region, cell) => {
    if (!regions.has(region)) regions.set(region, []);
    regions.get(region).push(cell);
  });
  return [...regions.values()].map((cells) => {
    const required = cells.filter((cell) => fixed.has(cell));
    return cells.flatMap((a) =>
      cells
        .filter((b) => b > a && orthogonal(a, b, w))
        .map((b) => [a, b])
        .filter((pair) => required.every((cell) => pair.includes(cell)))
    );
  });
}

// Somente regiões com uma fronteira ortogonal podem interferir.
// A grade é imutável durante a partida; memorizar a vizinhança evita
// comparar todas as duplas em cada dica de um mapa grande.
const neighborCache = new WeakMap();
function regionNeighbors(level) {
  if (neighborCache.has(level)) return neighborCache.get(level);
  const index = new Map();
  for (const label of level.z) if (!index.has(label)) index.set(label, index.size);
  const neighbors = Array.from({ length: index.size }, () => new Set());
  for (const [i, label] of level.z.entries()) {
    const a = index.get(label);
    for (const j of [i + 1, i + level.w]) {
      if (j >= level.z.length || !orthogonal(i, j, level.w)) continue;
      const b = index.get(level.z[j]);
      if (a !== b) {
        neighbors[a].add(b);
        neighbors[b].add(a);
      }
    }
  }
  const lists = neighbors.map((row) => [...row].sort((a, b) => a - b));
  neighborCache.set(level, lists);
  return lists;
}

function prune(level, domains) {
  const neighbors = regionNeighbors(level);
  const compatible = (a, b) => !touching(a, b, level.w);
  let changed;
  do {
    changed = false;
    for (let i = 0; i < domains.length; i++) {
      const next = domains[i].filter((pair) =>
        neighbors[i].every((j) => domains[j].some((candidate) => compatible(pair, candidate)))
      );
      if (!next.length) return false;
      if (next.length !== domains[i].length) {
        changed = true;
        domains[i] = next;
      }
    }
  } while (changed);
  return true;
}

export function solveTandem(level, dots, options) {
  return search(tandemDomains(level, dots), (domains) => prune(level, domains), options);
}

export function tandemHint(level, dots, notes = []) {
  const raw = tandemDomains(level, dots),
    domains = raw.slice();
  if (raw.some((domain) => !domain.length)) return 'tandem-region-conflict';
  if (!prune(level, domains)) return 'tandem-border-conflict';
  const proof = search(domains, (d) => prune(level, d), { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'tandem-border-conflict';

  // Riscos são hipóteses do jogador, nunca restrições para vencer.
  const crossed = new Set(notes);
  if (domains.some((domain) => !domain.some((pair) => pair.every((i) => !crossed.has(i)))))
    return 'tandem-note-review';
  if (domains.some((domain, i) => domain.length < raw[i].length))
    return 'tandem-border-elimination';
  const placed = new Set([...level.g, ...dots]);
  if (domains.some((domain) => domain.length === 1 && domain[0].some((i) => !placed.has(i))))
    return 'tandem-pair-constrained';
  return 'tandem-compare-regions';
}

export function tandemVictory(level, dots) {
  const placed = new Set([...level.g, ...dots]);
  if (placed.size !== 2 * new Set(level.z).size) return false;
  return solveTandem(level, dots, { limit: 1 }).solutions.length === 1;
}
