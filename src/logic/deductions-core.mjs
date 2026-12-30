// Modelo e operações compartilhadas pelo motor.
import { rippleMinimum, normalizeRipple } from './ripple-minimum.mjs';
import { search } from './search.mjs';
import { range } from './generate.mjs';

const values = [0, 1, 2];
export const deductionIds = ['03', '08', '25', '27'];
export const dotGames = ['03', '27'];
export const arrowGlyphs = ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'];
const directions = [
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [-1, -1],
  [0, -1],
  [1, -1]
];
export const distance = (first, second, width) =>
  Math.abs((first % width) - (second % width)) +
  Math.abs(Math.floor(first / width) - Math.floor(second / width));
export const childShape = (first, second) =>
  first === second ? (first + 1) % 3 : 3 - first - second;
const trios = values.flatMap((first) =>
  values.map((second) => [first, second, childShape(first, second)])
);
export const cascadeTrios = (width) => {
  const ret = [];
  for (let r = 1, start = width; r < width; start += width - r, r++)
    for (let otherIndex = 0; otherIndex < width - r; otherIndex++)
      ret.push([
        start - (width - r + 1) + otherIndex,
        start - (width - r) + otherIndex,
        start + otherIndex
      ]);
  return ret;
};

export function cornerTerms(width, q) {
  const x = q % (width + 1),
    y = Math.floor(q / (width + 1)),
    terms = [];
  for (const r of [y - 1, y])
    for (const c of [x - 1, x])
      if (r >= 0 && r < width && c >= 0 && c < width)
        terms.push([r * width + c, Number((r === y) !== (c === x))]);
  return terms;
}
export function sightRay(width, q, k, clues) {
  const [dx, dy] = directions[k],
    ray = [];
  for (
    let x = (q % width) + dx, y = Math.floor(q / width) + dy;
    x >= 0 && x < width && y >= 0 && y < width;
    x += dx, y += dy
  )
    if (!Object.hasOwn(clues, x + y * width)) ray.push(x + y * width);
  return ray;
}
const sum = (cells, count) => ({ terms: cells.map((index) => [index, 1]), lo: count, hi: count });
const cache = new WeakMap(),
  legacyCache = new WeakMap();
function constraints(id, level, legacy = false) {
  const modelCache = legacy && id === '03' ? legacyCache : cache;
  if (modelCache.has(level)) return modelCache.get(level);
  const width = level.w,
    count = id === '08' ? (width * (width + 1)) / 2 : width * width,
    dots = dotGames.includes(id);
  const positions = range(count).filter((index) => !dots || !Object.hasOwn(level.c, index));
  const givens = id === '08' ? level.givens : {};
  const tables = id === '08' ? cascadeTrios(width) : [];
  const sums = [],
    blocked = new Set();
  const target = id === '03' && !legacy ? rippleMinimum(level).count : level.count;
  if (id === '25')
    for (const [q, count] of Object.entries(level.c))
      sums.push({ terms: cornerTerms(width, +q), lo: count, hi: count });
  if (dots) {
    sums.push({ ...sum(positions, target), total: true });
    for (const [q, clue] of Object.entries(level.c)) {
      if (id === '03') {
        positions
          .filter((index) => distance(index, +q, width) < clue)
          .forEach((index) => blocked.add(index));
        sums.push({
          terms: positions
            .filter((index) => distance(index, +q, width) === clue)
            .map((index) => [index, 1]),
          lo: 1,
          hi: count
        });
      } else sums.push(sum(sightRay(width, +q, clue[0], level.c), clue[1]));
    }
  }
  const result = { count, positions, givens, tables, sums, blocked, target };
  modelCache.set(level, result);
  return result;
}

function step(domains, { tables, sums }, forced) {
  // Os limites contam opções obrigatórias e possíveis; a poda não usa um gabarito.
  for (const { terms, lo, hi, total } of sums) {
    let min = 0,
      max = 0;
    const free = [];
    for (const [index, value] of terms)
      if (domains[index].includes(value)) {
        max++;
        if (domains[index].length === 1) min++;
        else free.push([index, value]);
      }
    if (min > hi || max < lo) return false;
    if (free.length && (min === hi || max === lo)) {
      forced.add((total ? 'total-' : '') + (min === hi ? 'exclude' : 'require'));
      for (const [index, value] of free)
        domains[index] = min === hi ? domains[index].filter((first) => first !== value) : [value];
    }
  }
  for (const ids of tables) {
    const rows = trios.filter((row) => ids.every((index, k) => domains[index].includes(row[k])));
    if (!rows.length) return false;
    const [left, right, lower] = ids.map((index) => domains[index].length === 1);
    ids.forEach((index, k) => {
      const allowed = domains[index].filter((value) => rows.some((row) => row[k] === value));
      if (allowed.length < domains[index].length)
        forced.add(
          k === 2 && left && right ? 'trio-down' : k !== 2 && lower ? 'trio-up' : 'trio-link'
        );
      domains[index] = allowed;
    });
  }
  return true;
}
function iterate(domains, model, forced) {
  for (;;) {
    const size = domains.reduce((count, d) => count + d.length, 0);
    if (!step(domains, model, forced)) return false;
    if (size === domains.reduce((count, d) => count + d.length, 0)) return true;
  }
}
function domainsFor(id, m, board = {}, complete = false) {
  return range(m.count).map((index) => {
    if (dotGames.includes(id))
      return board.dots?.includes(index)
        ? [1]
        : complete || m.blocked.has(index) || !m.positions.includes(index)
          ? [0]
          : [0, 1];
    const value = m.givens[index] ?? board.shapes?.[index];
    return value === undefined ? (id === '08' ? values : [0, 1]) : [value];
  });
}
function validInput(id, m, board) {
  if (dotGames.includes(id)) {
    const dots = board.dots ?? [];
    return (
      new Set(dots).size === dots.length &&
      dots.every((index) => m.positions.includes(index) && !m.blocked.has(index))
    );
  }
  return Object.entries(board.shapes ?? {}).every(
    ([index, value]) =>
      String(Number(index)) === index &&
      m.positions.includes(+index) &&
      (id === '08' ? values : [0, 1]).includes(value) &&
      !Object.hasOwn(m.givens, index)
  );
}
// Ondas simultâneas: uma conclusão desta rodada só alimenta a próxima.
export function deductionWaves(id, level) {
  const { sums, tables, ...model } = constraints(id, level);
  const rules = [
    ...sums.map((rule) => ({ sums: [rule], tables: [] })),
    ...tables.map((rule) => ({ sums: [], tables: [rule] }))
  ];
  let state = domainsFor(id, model),
    rounds = 0,
    immediate = 0;
  const anyOpen = (domains) => domains.filter((d) => d.length > 1).length;
  for (;;) {
    const next = state.slice();
    for (const rule of rules) {
      const branch = state.slice();
      if (!step(branch, rule, new Set())) return { rounds, immediate, remaining: anyOpen(state) };
      for (let index = 0; index < branch.length; index++) {
        if (branch[index] !== state[index])
          next[index] = next[index].filter((value) => branch[index].includes(value));
      }
    }
    if (next.some((d) => !d.length) || next.every((d, index) => d.length === state[index].length))
      break;
    if (rounds === 0) immediate = anyOpen(state) - anyOpen(next);
    state = next;
    rounds++;
  }
  return { rounds, immediate, remaining: anyOpen(state) };
}
export function solveModel(
  id,
  level,
  board = { dots: [], shapes: {} },
  options = {},
  legacy = false
) {
  const m = constraints(id, level, legacy);
  if (!validInput(id, m, board)) return { solutions: [], exhaustive: true };
  return search(domainsFor(id, m, board), (d) => iterate(d, m, new Set()), {
    budget: 16000,
    ...options
  });
}
export function solveDeduction(id, level, board, options) {
  return solveModel(id, level, board, options);
}
// Uma pista separadora mantém a solução mínima escolhida e elimina pelo
// menos uma alternativa. Nunca retiramos uma pista existente nem elevamos o total.
export function certifyRipple(input) {
  let level = normalizeRipple(input);
  for (;;) {
    const proof = solveDeduction('03', level, undefined, { limit: 2, budget: 240000 });
    if (proof.exhaustive && proof.solutions.length === 1) return { level, proof };
    if (proof.solutions.length !== 2) throw new Error('Prova de unicidade inconclusiva');
    const [first, second] = proof.solutions.map((s) =>
      s.flatMap((value, index) => (value ? [index] : []))
    );
    const clue = second.find((index) => !first.includes(index) && !Object.hasOwn(level.c, index));
    if (clue === undefined) throw new Error('Não há pista separadora');
    const next = {
      ...level,
      c: { ...level.c, [clue]: Math.min(...first.map((index) => distance(index, clue, level.w))) }
    };
    if (rippleMinimum(next).count !== level.count)
      throw new Error('Pista separadora alterou o mínimo');
    level = next;
  }
}
export function deductionStatus(id, level, board) {
  const m = constraints(id, level);
  if (!validInput(id, m, board)) return 'conflict';
  const full = dotGames.includes(id)
    ? (board.dots?.length ?? 0) >= m.target
    : m.positions.every(
        (index) => Object.hasOwn(m.givens, index) || Object.hasOwn(board.shapes ?? {}, index)
      );
  return !iterate(domainsFor(id, m, board, full), m, new Set())
    ? 'conflict'
    : full
      ? 'complete'
      : 'pending';
}
export function deductionHint(id, level, board) {
  const m = constraints(id, level),
    forced = new Set();
  if (deductionStatus(id, level, board) === 'conflict') return 'reason-' + id + '-conflict';
  const domains = domainsFor(id, m, board);
  // A primeira poda é explicável pelas marcas atuais, sem sugerir uma casa.
  step(domains, m, forced);
  const proof = search(domains, (d) => iterate(d, m, new Set()), { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'reason-' + id + '-conflict';
  return 'reason-' + id + '-' + (forced.values().next().value ?? 'compare');
}
export function isRippleBlocked(level, index) {
  return constraints('03', level).blocked.has(index);
}
