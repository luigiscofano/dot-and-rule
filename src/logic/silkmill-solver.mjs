// Busca, validação de vitória e deduções do tabuleiro.
import { normalize, geometry, paths, model } from './silkmill-core.mjs';

export function solveSilkMill(
  level,
  moves = {},
  { limit = 2, budget = 100000, editableTiles } = {}
) {
  const prepared = model(level, moves, editableTiles),
    solutions = [];
  let nodes = 0,
    branches = 0,
    deductions = 0,
    passes = 0,
    exhausted = false;
  const result = () => ({
    solutions,
    nodes,
    branches,
    deductions,
    passes,
    exhaustive: !exhausted && solutions.length < limit
  });
  if (!prepared) return result();
  const { placed, network, graph, allowed } = prepared;
  function visit() {
    if (exhausted || solutions.length >= limit) return;
    if (++nodes > budget) {
      exhausted = true;
      return;
    }
    const start = network.checkpoint(),
      forced = [];
    try {
      let choice = -1,
        domain;
      // Propaga as peças cuja alternativa local quebraria um fio já
      // conhecido. Quando nenhuma for obrigatória, divide a menor escolha.
      while (true) {
        passes++;
        choice = -1;
        domain = null;
        let single = -1;
        for (let index = 0; index < placed.length; index++)
          if (!placed[index]) {
            const options = network.legal(graph.cells[index], allowed);
            if (!options.length) return;
            if (options.length === 1) {
              single = index;
              domain = options;
              break;
            }
            if (!domain || options.length < domain.length) {
              choice = index;
              domain = options;
            }
          }
        if (single < 0) break;
        const t = domain[0];
        network.tile(graph.cells[single], t);
        placed[single] = t;
        forced.push(single);
        deductions++;
      }
      if (choice < 0) {
        solutions.push(placed.slice());
        return;
      }
      branches++;
      const checkpoint = network.checkpoint();
      for (const t of domain) {
        if (!network.tile(graph.cells[choice], t)) continue;
        placed[choice] = t;
        visit();
        placed[choice] = 0;
        network.rollback(checkpoint);
        if (exhausted || solutions.length >= limit) break;
      }
    } finally {
      forced.forEach((index) => {
        placed[index] = 0;
      });
      network.rollback(start);
    }
  }
  visit();
  return result();
}

// Mostra somente margens ligadas de fato, inclusive duas do mesmo lado.
// Nunca inventa conexões que ainda passam por uma casa vazia.
export function silkMillFlow(level, moves = {}) {
  const data = normalize(level, moves);
  if (!data) return { cells: [], matched: [], conflicts: [], valid: false };
  const { w: width, h: height, inp: inputSymbols, out: outputSymbols, placed } = data,
    graph = geometry(width, height),
    network = paths(graph, [...inputSymbols, ...outputSymbols]),
    conflicts = [];
  for (let index = 0; index < placed.length; index++)
    if (placed[index] && !network.tile(graph.cells[index], placed[index])) conflicts.push(index);
  const cells = graph.cells.map((edges, index) => ({
    tile: placed[index],
    ports: edges.map((edge) => network.symbol(edge) || null),
    conflict: conflicts.includes(index)
  }));
  return {
    cells,
    matched: graph.margin.map((edge) => network.matched(edge)),
    conflicts,
    valid: !conflicts.length
  };
}

export function silkMillVictory(level, moves = {}) {
  const data = normalize(level, moves);
  if (!data || data.placed.some((value) => !value)) return false;
  const flow = silkMillFlow(level, moves);
  return flow.valid && flow.matched.every(Boolean);
}

export function silkMillDeduction(level, moves = {}, { localOnly = false, budget = 100000 } = {}) {
  const data = normalize(level, moves);
  if (!data) return { code: 'silk-fixed-conflict' };
  const prepared = model(level, moves);
  if (!prepared) return { code: 'silk-flow-conflict', cells: silkMillFlow(level, moves).conflicts };
  const domains = new Map();
  for (let index = 0; index < prepared.placed.length; index++)
    if (!prepared.placed[index]) {
      const legal = prepared.network.legal(prepared.graph.cells[index], prepared.allowed);
      domains.set(index, legal);
      if (!legal.length) return { code: 'silk-border-conflict', cells: [index] };
    }
  for (const [cell, options] of domains)
    if (options.length === 1) return { code: 'silk-wire-constraint', cell, tile: options[0] };
  if (localOnly || !domains.size) return { code: 'silk-wire-constraint' };
  const proof = solveSilkMill(level, moves, { limit: 2, budget });
  if (!proof.solutions.length)
    return { code: proof.exhaustive ? 'silk-border-conflict' : 'silk-wire-constraint' };
  if (proof.exhaustive && proof.solutions.length === 1) {
    const [cell] = [...domains.keys()];
    return { code: 'silk-global-constraint', cell, tile: proof.solutions[0][cell] };
  }
  // Só recomenda uma escolha se todas as outras estiverem comprovadamente
  // impossíveis. Interromper a busca por limite nunca é uma prova.
  for (const [cell, options] of domains) {
    const tile = proof.solutions[0][cell];
    if (
      options
        .filter((value) => value !== tile)
        .every((value) => {
          const alternative = solveSilkMill(
            level,
            { ...moves, [cell]: value },
            { limit: 1, budget }
          );
          return alternative.exhaustive && !alternative.solutions.length;
        })
    )
      return { code: 'silk-global-constraint', cell, tile };
  }
  return { code: 'silk-wire-constraint' };
}
export const silkMillHint = (level, moves, options) =>
  silkMillDeduction(level, moves, options).code;
