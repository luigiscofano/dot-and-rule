// Modelo e operações compartilhadas pelo motor.
import { range } from './generate.mjs';

const mod = (index, count) => ((index % count) + count) % count;
const mask = (index) => 1 << index;
const countBits = (bits) => {
  let count = 0;
  while (bits) {
    bits &= bits - 1;
    count++;
  }
  return count;
};

// Cada aresta pertence ao arco entre as primeiras coroas encontradas
// nos dois lados. Os extremos contam como assentos, a pista conta passos.
export function crownwakeDistance(state, edge) {
  const count = state.length;
  let left = 0,
    right = 1;
  while (left < count && state[mod(edge - left, count)] !== 1) left++;
  while (right <= count && state[mod(edge + right, count)] !== 1) right++;
  return left + right < count ? left + right : null;
}

const boardCells = (board, count) =>
  Array.isArray(board)
    ? board
    : (board?.cells ?? range(count).map((index) => board?.shapes?.[index] ?? 0));
const validLevel = (level) =>
  Number.isInteger(level.size) &&
  level.size >= 3 &&
  level.size <= 24 &&
  Number.isInteger(level.crowns) &&
  level.crowns >= 2 &&
  level.crowns < level.size &&
  Array.isArray(level.clues) &&
  new Set(level.clues.map((clue) => clue.edge)).size === level.clues.length &&
  level.clues.every(
    ({ edge, value }) =>
      Number.isInteger(edge) &&
      edge >= 0 &&
      edge < level.size &&
      Number.isInteger(value) &&
      value >= 1 &&
      value < level.size
  );
function compile(level) {
  return level.clues.map(({ edge, value }) => ({
    edge,
    value,
    options: range(value).map((offset) => {
      const start = mod(edge - offset, level.size);
      const yes = mask(start) | mask(mod(start + value, level.size));
      let no = 0;
      for (let distance = 1; distance < value; distance++)
        no |= mask(mod(start + distance, level.size));
      return { yes, no };
    })
  }));
}
const toMasks = (cells, count) => {
  if (cells.length !== count || cells.some((value) => ![0, 1, 2].includes(value))) return null;
  let yes = 0,
    no = 0;
  cells.forEach((value, index) => {
    if (value === 1) yes |= mask(index);
    if (value === 2) no |= mask(index);
  });
  return { yes, no };
};
const expand = (yes, count) => range(count).map((index) => (yes & mask(index) ? 1 : 2));

// Propagação da contagem total e dos arcos possíveis de cada pista.
// Posições comuns a todos os arcos viáveis são obrigatórias.
function propagate(level, clues, initial, { trace = false, metrics } = {}) {
  let { yes, no } = initial;
  const all = (1 << level.size) - 1,
    steps = [];
  let changed = true;
  function force(first, second, reason, clueEdges = []) {
    if (trace && (first & ~yes || second & ~no))
      steps.push({ yes: first & ~yes, no: second & ~no, reason, clueEdges });
    if (metrics) metrics.forced += countBits(first & ~yes) + countBits(second & ~no);
    yes |= first;
    no |= second;
  }
  while (changed) {
    if (metrics) metrics.rounds++;
    const before = yes | no,
      crownCount = countBits(yes),
      emptyCount = countBits(no);
    if (yes & no || crownCount > level.crowns || emptyCount > level.size - level.crowns)
      return { valid: false, steps };
    if (crownCount === level.crowns) force(0, all & ~yes, 'crown-count');
    if (emptyCount === level.size - level.crowns) force(all & ~no, 0, 'crown-count');
    for (const clue of clues) {
      const surviving = clue.options.filter(
        (option) =>
          !(option.yes & (no | option.no)) &&
          !(option.no & yes) &&
          countBits(yes | option.yes) <= level.crowns &&
          countBits(no | option.no) <= level.size - level.crowns
      );
      if (!surviving.length) return { valid: false, steps };
      force(
        surviving.reduce((maskValue, option) => maskValue & option.yes, all),
        surviving.reduce((maskValue, option) => maskValue & option.no, all),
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
  const order = range(level.size).sort((first, second) =>
    clues.reduce(
      (s, clue) =>
        s +
        clue.options.filter((option) => (option.yes | option.no) & mask(second)).length -
        clue.options.filter((option) => (option.yes | option.no) & mask(first)).length,
      0
    )
  );
  function search(state) {
    if (solutions.length >= limit) return;
    const p = propagate(level, clues, state);
    if (!p.valid) return;
    if ((p.yes | p.no) === all) {
      const values = expand(p.yes, level.size);
      if (level.clues.every((clue) => crownwakeDistance(values, clue.edge) === clue.value))
        solutions.push(values);
      return;
    }
    const bit = mask(order.find((index) => !((p.yes | p.no) & mask(index))));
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
    level.clues.every((clue) => crownwakeDistance(cells, clue.edge) === clue.value)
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
    for (const index of range(level.size)) {
      const bit = mask(index);
      if ((state.yes | state.no) & bit) continue;
      const first = propagate(level, clues, { yes: state.yes | bit, no: state.no });
      const second = propagate(level, clues, { yes: state.yes, no: state.no | bit });
      trials += 2;
      if (!first.valid && !second.valid)
        return { solved: false, steps, contradictions, trials, rounds: metrics.rounds };
      if (!first.valid || !second.valid) {
        const yes = !second.valid ? bit : 0,
          no = !first.valid ? bit : 0;
        steps.push({
          yes,
          no,
          reason: 'clue-contradiction',
          clueEdges: clues
            .filter((clue) => clue.options.some((option) => (option.yes | option.no) & bit))
            .map((clue) => clue.edge)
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
      level.clues.reduce((sum, clue) => sum + clue.value, 0)
  };
}

export function crownwakeHint(level, board) {
  const cells = boardCells(board, level.size);
  if (crownwakeWon(level, cells)) return null;
  if (!solveCrownwake(level, { placed: cells, limit: 1 }).length) {
    // Reduz o conjunto incompatível; não chama de erro uma marca isolada
    // que ainda admite uma continuação, e não revela o gabarito inteiro.
    const core = [...cells];
    for (const index of range(level.size)) {
      if (!core[index]) continue;
      const value = core[index];
      core[index] = 0;
      if (solveCrownwake(level, { placed: core, limit: 1 }).length) core[index] = value;
    }
    const seats = range(level.size).filter((index) => core[index]);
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
    const seat = range(level.size).find(
      (index) => cells[index] === 0 && (step.yes | step.no) & mask(index)
    );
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
