import { underpassTerms } from './covers.mjs';
import { inflowHint } from './inflow.mjs';
import { rotate } from './rotation-prints.mjs';

function underpassEquation(level, i, n, choices) {
  const terms = underpassTerms(level, +i);
  return {
    open: terms.filter(([cell]) => choices[cell] === undefined),
    need: n - terms.filter(([cell, value]) => choices[cell] === value).length
  };
}

// Só enumera orientações das casas vizinhas a dois números, não o tabuleiro.
function sharedStatus(a, b) {
  const iA = new Map(a.open),
    iB = new Map(b.open);
  const union = [...new Set([...iA.keys(), ...iB.keys()])];
  const shared = union.filter((cell) => iA.has(cell) && iB.has(cell));
  if (!shared.length) return 'independent';
  const viable = new Set(),
    projectedA = new Set(),
    projectedB = new Set();
  for (let mask = 0; mask < 2 ** union.length; mask++) {
    let countA = 0,
      countB = 0,
      signature = 0;
    for (const [shift, cell] of union.entries()) {
      const orientation = (mask >> shift) & 1;
      countA += +(iA.get(cell) === orientation);
      countB += +(iB.get(cell) === orientation);
      if (shared.includes(cell)) signature |= orientation << shift;
    }
    if (countA === a.need) projectedA.add(signature);
    if (countB === b.need) projectedB.add(signature);
    if (countA === a.need && countB === b.need) viable.add(signature);
  }
  if (!viable.size) return 'conflict';
  if (viable.size < projectedA.size || viable.size < projectedB.size) return 'narrowed';
  return shared.some((cell) => iA.get(cell) !== iB.get(cell)) ? 'trade-off' : 'shared';
}

export function underpassReason(level, choices) {
  const equations = Object.entries(level.c).map(([i, n]) =>
    underpassEquation(level, i, n, choices)
  );
  if (equations.some(({ need, open }) => need < 0 || need > open.length))
    return 'underpass-capacity-conflict';
  const comparisons = equations.flatMap((a, i) =>
    equations.slice(i + 1).map((b) => sharedStatus(a, b))
  );
  if (comparisons.includes('conflict')) return 'underpass-shared-conflict';
  if (equations.some(({ need, open }) => open.length && need === 0)) return 'underpass-full';
  if (equations.some(({ need, open }) => open.length && need === open.length))
    return 'underpass-all';
  if (comparisons.includes('narrowed')) return 'underpass-shared-narrowed';
  if (comparisons.includes('trade-off')) return 'underpass-trade-off';
  if (comparisons.includes('shared')) return 'underpass-share';
  return 'underpass-separate';
}

export function misprintReason(level, session) {
  const { w, prints } = level;
  const chosen = Object.entries(session.board.shapes);
  const normalized = prints.map(
    (printing, i) => new Set(printing.map((cell) => rotate(cell, w, -i)))
  );
  for (const [copy, cell] of chosen) {
    if (!normalized[+copy] || !Number.isInteger(cell) || cell < 0 || cell >= w * w)
      return 'misprint-recheck';
    // Conferimos somente a casa indicada pelo jogador nas quatro cópias;
    // não enumeramos onde estão os erros que ainda não foram marcados.
    const current = normalized[+copy].has(cell);
    const agreements = normalized.filter((print) => print.has(cell) === current).length;
    if (agreements === prints.length) return 'misprint-mark-unanimous';
    if (agreements !== 1) return 'misprint-mark-majority';
  }
  if (chosen.length > 0 && chosen.length < prints.length) return 'misprint-unchecked-copy';
  if (!session.aligned && chosen.length === 0) return 'misprint-align-first';
  return 'misprint-majority';
}

export function inflowJunctionReason(level, links) {
  const fallback = inflowHint(level, links);
  // O motor original já detecta ligações ilegais, ciclos e rotas completas inconsistentes.
  if (!['flow-single-channel', 'flow-count-edges', 'flow-join-routes'].includes(fallback))
    return fallback;
  const demanded = new Map();
  for (const [i, n] of Object.entries(level.clues)) {
    let cell = +i,
      left = n;
    while (cell !== level.root) {
      if (left <= 0) return 'flow-prefix-too-long';
      if (demanded.has(cell) && demanded.get(cell) !== left) return 'flow-join-conflict';
      demanded.set(cell, left);
      if (links[cell] === -1) break;
      cell = links[cell];
      left--;
    }
  }
  return fallback;
}
