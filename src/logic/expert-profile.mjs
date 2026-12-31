import { solveCrownwake, crownwakeDeduction } from './crownwake.mjs';
import { solveSilkMill, silkMillEvidence } from './silkmill.mjs';
import { backbeatPressure, backbeatMetrics, solveBackbeat } from './backbeat.mjs';
import { signals } from './difficulty-signals.mjs';
import { solveInflow } from './inflow.mjs';
import { solveMirror, solveBlackout } from './prints.mjs';
import { solveDeduction } from './deductions.mjs';
import { solveRigid } from './rigid-line.mjs';
import { solveTrail, trailNext } from './trails.mjs';
import { solveStride, solveHalfway, strideOptions } from './paired-routes.mjs';
import { solvePlacement } from './placement.mjs';
import { solveCovers } from './covers.mjs';
import { solveRotation } from './rotation-prints.mjs';
import { solveRings } from './rings.mjs';
import { solveGrid, solveTracks } from './pattern-grids.mjs';
import { solveTandem } from './tandem.mjs';
import { solveSplitVote } from './split-vote.mjs';

const sum = (xs) => xs.reduce((n, v) => n + v, 0);
const ratio = (a, b) => a / Math.max(1, b);
const positions = (n) => Array.from({ length: n }, (_, i) => i);
const adjacentPairs = (w, board) =>
  board.flatMap((value, i) =>
    [(i % w) + 1 < w ? i + 1 : -1, i + w < board.length ? i + w : -1]
      .filter((j) => j >= 0)
      .map((j) => [value, board[j]])
  );

// As folhas são independentes casa a casa. A pressão aqui é visual:
// mede vizinhanças nas quais a mesma tinta esconde uma diferença próxima.
function printPressure(w, prints) {
  const masks = prints.map((print) => new Set(print));
  const cells = positions(w * w).map((i) => sum(masks.map((mask) => +mask.has(i))));
  const overlap = adjacentPairs(w, cells).filter(
    ([a, b]) => Math.min(a, b) > 0 && Math.max(a, b) === masks.length && a !== b
  ).length;
  return 100 * ratio(overlap, cells.filter((n) => n > 0).length) + ratio(sum(cells), cells.length);
}

function mirrorPressure({ w, g, axis }) {
  const dots = new Set(g);
  const board = positions(w * w).map((i) => +dots.has(i));
  const seams = adjacentPairs(w, board).filter(([a, b]) => a !== b).length;
  const offsets = g.map((i) => {
    const r = Math.floor(i / w),
      c = i % w;
    return axis === 'd'
      ? r - c
      : axis === 'a'
        ? r + c - w + 1
        : axis === 'h'
          ? 2 * r - w + 1
          : 2 * c - w + 1;
  });
  const both = Math.min(...offsets) < 0 && Math.max(...offsets) > 0;
  const depth = new Set(offsets.map(Math.abs)).size;
  return (
    30 * ratio(seams, g.length) +
    5 * depth +
    10 * Number(both) +
    10 * Number(['d', 'a'].includes(axis))
  );
}

// A unicidade já provada torna falso todo desvio da rota vencedora.
// A medição conta quantos desses desvios ainda parecem válidos depois de
// um, dois ou três passos sob as regras imediatas do movimento.
function routePressure(path, next) {
  if (!path?.length) return 0;
  let score = 0;
  function survives(prefix, lookahead) {
    return lookahead === 0 || next(prefix).some((to) => survives([...prefix, to], lookahead - 1));
  }
  for (let i = 1; i < path.length; i++) {
    const prefix = path.slice(0, i);
    for (const move of next(prefix)) {
      if (move === path[i]) continue;
      score += 1;
      for (const depth of [1, 2, 3]) {
        if (!survives([...prefix, move], depth)) break;
        score += 2 ** depth;
      }
    }
  }
  return 100 * ratio(score, path.length - 1);
}

function inflowProof(level) {
  const { solutions = [], exhausted } = solveInflow(level, { budget: 14000, limit: 2 });
  return { unique: solutions.length === 1 && !exhausted, unknown: exhausted };
}

const options = { limit: 2, budget: 90000 };
const uniqueEnumerated = (solutions) => ({ unique: solutions.length === 1 });

// Verifica a fase, não confia no índice do gerador. A busca é interrompida
// depois do segundo estado conhecido; a existência não basta.
export function puzzleProof(id, l) {
  if (id === '31') return uniqueEnumerated(solveCrownwake(l, { limit: 2 }));
  if (id === '32') {
    const r = solveSilkMill(l, {}, options);
    return {
      unique: r.solutions.length === 1 && r.exhaustive,
      solution: r.solutions[0],
      nodes: r.nodes
    };
  }
  if (id === '01') return { unique: solveMirror(l).length > 0 };
  if (id === '02') return { unique: solveBlackout(l).length > 0 };
  if (id === '06') return inflowProof(l);
  if (id === '26') {
    const r = solveTracks(l);
    return { unique: r.consistent && r.count === 1 };
  }
  if (['07', '13', '22'].includes(id)) return uniqueEnumerated(solveCovers(id, l, { limit: 2 }));
  if (['10', '14', '15'].includes(id)) return uniqueEnumerated(solveRotation(id, l, { limit: 2 }));
  if (['12', '20'].includes(id)) return uniqueEnumerated(solveRings(id, l, { limit: 2 }));
  let result;
  if (['03', '08', '25', '27'].includes(id))
    result = solveDeduction(id, l, { dots: [], shapes: {} }, options);
  else if (id === '04') result = solveRigid(l, [], options);
  else if (['05', '11', '18'].includes(id)) result = solveTrail(id, l, [], options);
  else if (['09', '16', '17'].includes(id)) result = solvePlacement(id, l, [], options);
  else if (['19', '21'].includes(id)) result = solveGrid(id, l, {}, options);
  else if (id === '23') result = solveStride(l, [], options);
  else if (id === '24') result = solveHalfway(l, [], options);
  else if (id === '28') result = solveTandem(l, [], options);
  else if (id === '30') result = solveBackbeat(l, {}, options);
  else if (id === '29') result = solveSplitVote(l, {}, options);
  else throw new RangeError('Jogo sem perfil: ' + id);
  return {
    unique: result.solutions.length === 1 && result.exhaustive !== false,
    unknown: result.solutions.length < 2 && result.exhaustive === false,
    solution: result.solutions[0],
    nodes: result.nodes
  };
}

const scores = {
  '03': (x) => 12 * x.rounds + 10 * ratio(x.remaining, x.open) + 2 * x.branches,
  '04': (x) => 100 * ratio(x.searchNodes, x.columns) + 2 * x.levelChanges,
  '06': (x) =>
    2 * x.branches + 5 * ratio(x.depth, x.open) + Math.min(12, 3 * Math.log2(x.searchNodes + 1)),
  '07': (x) => 100 * ratio(x.overlappingConstraints, x.open),
  '08': (x) => 10 * x.rounds + 20 * ratio(x.remaining, x.open) + x.branches,
  '09': (x) => 10 * x.missingClues + 3 * ratio(x.searchNodes, x.width),
  '12': (x) => 8 * x.contestedClues + 2 * x.candidateLinks + x.availableSources,
  '13': (x) => 15 * ratio(x.candidateEdges, x.pairs) + 12 * ratio(x.clueGaps, x.clues),
  '14': (x) =>
    10 * x.ambiguousLanes + 6 * x.missingClues + 35 * ratio(x.asymmetricMarks, x.visibleInk),
  '15': (x) => 100 * ratio(2 * x.twoSources + x.quotaChoices, x.positions),
  '16': (x) =>
    5 * x.distinctGaps + 5 * ratio(x.nonzero, x.width) + 4 * ratio(x.searchNodes, x.width),
  '17': (x) => 30 * ratio(x.nonzero, x.clues) + 4 * ratio(x.searchNodes, x.width),
  '19': (x) => 70 * ratio(x.coupled, x.open) + 2 * x.unresolvedClues + 2 * x.searchNodes,
  '20': (x) =>
    8 * x.repeatedTotals +
    10 * ratio(x.crossings, x.parityChoices) +
    8 * ratio(x.parityChoices, x.pairs),
  '21': (x) => 30 * ratio(x.unsettledEdges, x.open) + 3 * x.mixedLines + x.searchNodes,
  '22': (x) => 70 * ratio(x.overlaps, x.candidates) + 5 * ratio(x.candidates, x.rectangles),
  '24': (x) => 22 * x.contestedMidpoints + 30 * ratio(x.candidates, x.pairs) + x.searchNodes,
  '25': (x) => 14 * x.rounds + 70 * ratio(x.remaining, x.open) + x.branches,
  '26': (x) =>
    8 * x.layers +
    12 * x.eliminationRemainder +
    40 * ratio(x.intersections + 2 * x.triples, x.tracks),
  '27': (x) => 12 * x.rounds + 70 * ratio(x.remaining, x.open) + 2 * x.branches,
  '28': (x) => 13 * x.conflictingBorders + 4 * ratio(x.options, x.undecided) + x.searchNodes,
  '29': (x) => 90 * ratio(x.shared, x.open) + x.searchNodes
};

export function difficultyPressure(id, l, proof) {
  if (id === '31') return crownwakeDeduction(l).score;
  if (id === '32') return silkMillEvidence(l).score;
  if (id === '30') return backbeatPressure(backbeatMetrics(l));
  if (id === '01') return mirrorPressure(l);
  if (id === '02') return printPressure(l.w, l.v);
  if (id === '10') return printPressure(l.w, l.prints);
  if (['05', '11', '18', '23'].includes(id)) {
    const path = (proof ?? puzzleProof(id, l)).solution;
    return routePressure(path, (prefix) =>
      id === '23' ? strideOptions(l, prefix) : trailNext(id, l, prefix)
    );
  }
  // Sinais pertencem à regra do jogo; os pesos não são uma escala entre jogos.
  return scores[id](signals(id, l));
}
