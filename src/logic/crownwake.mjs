import { seeded, shuffle, range } from './generate.mjs';

const mod = (i, n) => ((i % n) + n) % n;
const mask = (i) => 1 << i;
const countBits = (x) => {
  let n = 0;
  while (x) {
    x &= x - 1;
    n++;
  }
  return n;
};
const ranks = ['easy', 'medium', 'hard', 'expert', 'extreme'];
const profile = [
  { sizes: [8, 9], crowns: [3, 4], density: 0.72 },
  { sizes: [10, 11], crowns: [4, 5], density: 0.61 },
  { sizes: [12, 13, 14], crowns: [5, 6], density: 0.52 },
  { sizes: [15, 16, 17], crowns: [6, 7], density: 0.46 },
  { sizes: [18, 19, 20], crowns: [7, 8], density: 0.4 }
];

// Cada aresta pertence ao arco entre as primeiras coroas encontradas
// nos dois lados. Os extremos contam como assentos, a pista conta passos.
export function crownwakeDistance(state, edge) {
  const n = state.length;
  let left = 0,
    right = 1;
  while (left < n && state[mod(edge - left, n)] !== 1) left++;
  while (right <= n && state[mod(edge + right, n)] !== 1) right++;
  return left + right < n ? left + right : null;
}

const boardCells = (board, n) =>
  Array.isArray(board) ? board : (board?.cells ?? range(n).map((i) => board?.shapes?.[i] ?? 0));
const validLevel = (l) =>
  Number.isInteger(l.size) &&
  l.size >= 3 &&
  l.size <= 24 &&
  Number.isInteger(l.crowns) &&
  l.crowns >= 2 &&
  l.crowns < l.size &&
  Array.isArray(l.clues) &&
  new Set(l.clues.map((c) => c.edge)).size === l.clues.length &&
  l.clues.every(
    ({ edge, value }) =>
      Number.isInteger(edge) &&
      edge >= 0 &&
      edge < l.size &&
      Number.isInteger(value) &&
      value >= 1 &&
      value < l.size
  );
function compile(level) {
  return level.clues.map(({ edge, value }) => ({
    edge,
    value,
    options: range(value).map((offset) => {
      const start = mod(edge - offset, level.size);
      const yes = mask(start) | mask(mod(start + value, level.size));
      let no = 0;
      for (let d = 1; d < value; d++) no |= mask(mod(start + d, level.size));
      return { yes, no };
    })
  }));
}
const toMasks = (cells, n) => {
  if (cells.length !== n || cells.some((v) => ![0, 1, 2].includes(v))) return null;
  let yes = 0,
    no = 0;
  cells.forEach((v, i) => {
    if (v === 1) yes |= mask(i);
    if (v === 2) no |= mask(i);
  });
  return { yes, no };
};
const expand = (yes, n) => range(n).map((i) => (yes & mask(i) ? 1 : 2));

// Propagação da contagem total e dos arcos possíveis de cada pista.
// Posições comuns a todos os arcos viáveis são obrigatórias.
function propagate(level, clues, initial, { trace = false, metrics } = {}) {
  let { yes, no } = initial;
  const all = (1 << level.size) - 1,
    steps = [];
  let changed = true;
  function force(a, b, reason, clueEdges = []) {
    if (trace && (a & ~yes || b & ~no))
      steps.push({ yes: a & ~yes, no: b & ~no, reason, clueEdges });
    if (metrics) metrics.forced += countBits(a & ~yes) + countBits(b & ~no);
    yes |= a;
    no |= b;
  }
  while (changed) {
    if (metrics) metrics.rounds++;
    const before = yes | no,
      cy = countBits(yes),
      cn = countBits(no);
    if (yes & no || cy > level.crowns || cn > level.size - level.crowns)
      return { valid: false, steps };
    if (cy === level.crowns) force(0, all & ~yes, 'crown-count');
    if (cn === level.size - level.crowns) force(all & ~no, 0, 'crown-count');
    for (const clue of clues) {
      const surviving = clue.options.filter(
        (o) =>
          !(o.yes & (no | o.no)) &&
          !(o.no & yes) &&
          countBits(yes | o.yes) <= level.crowns &&
          countBits(no | o.no) <= level.size - level.crowns
      );
      if (!surviving.length) return { valid: false, steps };
      force(
        surviving.reduce((m, o) => m & o.yes, all),
        surviving.reduce((m, o) => m & o.no, all),
        surviving.length === 1 ? 'clue-segment' : 'clue-common',
        [clue.edge]
      );
    }
    changed = before !== (yes | no);
  }
  return {
    valid:
      !(yes & no) && countBits(yes) <= level.crowns && countBits(no) <= level.size - level.crowns,
    yes,
    no,
    steps
  };
}

export function solveCrownwake(level, { placed = [], limit = 2 } = {}) {
  if (!validLevel(level) || limit < 1) return [];
  const cells = placed.length ? placed : Array(level.size).fill(0),
    initial = toMasks(cells, level.size);
  if (!initial) return [];
  const clues = compile(level),
    solutions = [],
    all = (1 << level.size) - 1;
  // Prioriza posições que participam de mais pistas, sem depender do gabarito.
  const order = range(level.size).sort((a, b) =>
    clues.reduce(
      (s, c) =>
        s +
        c.options.filter((o) => (o.yes | o.no) & mask(b)).length -
        c.options.filter((o) => (o.yes | o.no) & mask(a)).length,
      0
    )
  );
  function search(state) {
    if (solutions.length >= limit) return;
    const p = propagate(level, clues, state);
    if (!p.valid) return;
    if ((p.yes | p.no) === all) {
      const values = expand(p.yes, level.size);
      if (level.clues.every((c) => crownwakeDistance(values, c.edge) === c.value))
        solutions.push(values);
      return;
    }
    const bit = mask(order.find((i) => !((p.yes | p.no) & mask(i))));
    search({ yes: p.yes | bit, no: p.no });
    search({ yes: p.yes, no: p.no | bit });
  }
  search(initial);
  return solutions;
}

export function crownwakeWon(level, board) {
  if (!validLevel(level)) return false;
  const cells = boardCells(board, level.size),
    state = toMasks(cells, level.size);
  return (
    !!state &&
    countBits(state.yes) === level.crowns &&
    level.clues.every((c) => crownwakeDistance(cells, c.edge) === c.value)
  );
}

// A certificação de dedutibilidade usa propagação e contradição de uma
// hipótese de cada vez. Não precisa consultar uma solução pré-gravada.
export function crownwakeDeduction(level, board) {
  if (!validLevel(level)) return { solved: false, steps: [], contradictions: 0 };
  const initial = toMasks(boardCells(board, level.size), level.size);
  if (!initial) return { solved: false, steps: [], contradictions: 0 };
  const clues = compile(level),
    all = (1 << level.size) - 1,
    steps = [],
    metrics = { rounds: 0, forced: 0 };
  let state = initial,
    contradictions = 0,
    trials = 0;
  while ((state.yes | state.no) !== all) {
    const p = propagate(level, clues, state, { trace: true, metrics });
    if (!p.valid) return { solved: false, steps, contradictions, trials, rounds: metrics.rounds };
    steps.push(...p.steps);
    state = p;
    if ((state.yes | state.no) === all) break;
    let found = false;
    for (const i of range(level.size)) {
      const bit = mask(i);
      if ((state.yes | state.no) & bit) continue;
      const a = propagate(level, clues, { yes: state.yes | bit, no: state.no });
      const b = propagate(level, clues, { yes: state.yes, no: state.no | bit });
      trials += 2;
      if (!a.valid && !b.valid)
        return { solved: false, steps, contradictions, trials, rounds: metrics.rounds };
      if (!a.valid || !b.valid) {
        const yes = !b.valid ? bit : 0,
          no = !a.valid ? bit : 0;
        steps.push({
          yes,
          no,
          reason: 'clue-contradiction',
          clueEdges: clues
            .filter((c) => c.options.some((o) => (o.yes | o.no) & bit))
            .map((c) => c.edge)
        });
        state = { yes: state.yes | yes, no: state.no | no };
        contradictions++;
        found = true;
        break;
      }
    }
    if (!found) return { solved: false, steps, contradictions, trials, rounds: metrics.rounds };
  }
  const solution = expand(state.yes, level.size);
  return {
    solved: crownwakeWon(level, solution),
    steps,
    solution,
    contradictions,
    trials,
    rounds: metrics.rounds,
    score:
      level.size * 10000 +
      contradictions * 300 +
      trials * 20 +
      metrics.rounds * 5 +
      (level.size - level.clues.length) * 10 +
      level.clues.reduce((sum, c) => sum + c.value, 0)
  };
}

export function crownwakeHint(level, board) {
  const cells = boardCells(board, level.size);
  if (crownwakeWon(level, cells)) return null;
  if (!solveCrownwake(level, { placed: cells, limit: 1 }).length) {
    // Reduz o conjunto incompatível; não chama de erro uma marca isolada
    // que ainda admite uma continuação, e não revela o gabarito inteiro.
    const core = [...cells];
    for (const i of range(level.size)) {
      if (!core[i]) continue;
      const value = core[i];
      core[i] = 0;
      if (solveCrownwake(level, { placed: core, limit: 1 }).length) core[i] = value;
    }
    const seats = range(level.size).filter((i) => core[i]);
    return {
      kind: 'conflict',
      seat: seats[0],
      seats,
      value: 0,
      reason: 'conflicting-marks',
      clueEdges: []
    };
  }
  const deduction = crownwakeDeduction(level, cells);
  for (const step of deduction.steps) {
    const seat = range(level.size).find((i) => cells[i] === 0 && (step.yes | step.no) & mask(i));
    if (seat !== undefined)
      return {
        kind: 'deduction',
        seat,
        value: step.yes & mask(seat) ? 1 : 2,
        reason: step.reason,
        clueEdges: step.clueEdges
      };
  }
  return null;
}

const rotations = (a) => a.map((_, i) => a.slice(i).concat(a.slice(0, i)).join(','));
export function crownwakeFingerprint(level) {
  const clues = Array(level.size).fill(0);
  level.clues.forEach((c) => (clues[c.edge] = c.value));
  return [
    level.size,
    level.crowns,
    rotations(clues)
      .concat(rotations([...clues].reverse()))
      .sort()[0]
  ].join(':');
}
export function crownwakeSolutionFingerprint(level) {
  const solution = level.solution ?? solveCrownwake(level, { limit: 1 })[0];
  return solution
    ? [
        level.size,
        level.crowns,
        rotations(solution)
          .concat(rotations([...solution].reverse()))
          .sort()[0]
      ].join(':')
    : null;
}
export function generateCrownwake(
  seed,
  difficulty,
  { exclude = [], size, crowns, minClues, excludeSolutions = [] } = {}
) {
  const rank = ranks.indexOf(difficulty);
  if (rank < 0) throw new RangeError('Dificuldade inválida para Crownwake');
  const random = seeded(seed),
    p = profile[rank],
    excluded = new Set(exclude),
    blockedSolutions = new Set(excludeSolutions);
  for (let attempt = 0; attempt < 250; attempt++) {
    const n = size ?? p.sizes[random(p.sizes.length)],
      k = crowns ?? p.crowns[random(p.crowns.length)];
    const solution = Array(n).fill(2);
    shuffle(range(n), random)
      .slice(0, k)
      .forEach((i) => (solution[i] = 1));
    const full = range(n).map((edge) => ({ edge, value: crownwakeDistance(solution, edge) }));
    const level = { type: 'crownwake', size: n, w: n, h: 1, crowns: k, clues: [...full], solution };
    if (blockedSolutions.has(crownwakeSolutionFingerprint(level))) continue;
    if (solveCrownwake(level).length !== 1) continue;
    const target = minClues ?? Math.max(2, Math.ceil(n * p.density) + (random(3) - 1));
    for (const clue of shuffle(full, random)) {
      if (level.clues.length <= target) break;
      const previous = level.clues;
      level.clues = previous.filter((c) => c.edge !== clue.edge);
      if (solveCrownwake(level).length !== 1 || !crownwakeDeduction(level).solved)
        level.clues = previous;
    }
    const proof = crownwakeDeduction(level);
    if (!proof.solved || excluded.has(crownwakeFingerprint(level))) continue;
    return {
      level,
      evidence: {
        unique: true,
        deducible: true,
        seats: n,
        clues: level.clues.length,
        contradictions: proof.contradictions,
        trials: proof.trials,
        rounds: proof.rounds,
        score: proof.score
      }
    };
  }
  throw new Error('Não foi possível certificar um Crownwake novo');
}
