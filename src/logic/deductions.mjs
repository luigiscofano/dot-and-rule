import { rippleMinimum, normalizeRipple } from './ripple-minimum.mjs';
import { search } from './search.mjs';
import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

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
export const distance = (a, b, w) =>
  Math.abs((a % w) - (b % w)) + Math.abs(Math.floor(a / w) - Math.floor(b / w));
export const childShape = (a, b) => (a === b ? (a + 1) % 3 : 3 - a - b);
const trios = values.flatMap((a) => values.map((b) => [a, b, childShape(a, b)]));
export const cascadeTrios = (w) => {
  const ret = [];
  for (let r = 1, start = w; r < w; start += w - r, r++)
    for (let j = 0; j < w - r; j++)
      ret.push([start - (w - r + 1) + j, start - (w - r) + j, start + j]);
  return ret;
};

export function cornerTerms(w, q) {
  const x = q % (w + 1),
    y = Math.floor(q / (w + 1)),
    terms = [];
  for (const r of [y - 1, y])
    for (const c of [x - 1, x])
      if (r >= 0 && r < w && c >= 0 && c < w)
        terms.push([r * w + c, Number((r === y) !== (c === x))]);
  return terms;
}
export function sightRay(w, q, k, clues) {
  const [dx, dy] = directions[k],
    ray = [];
  for (
    let x = (q % w) + dx, y = Math.floor(q / w) + dy;
    x >= 0 && x < w && y >= 0 && y < w;
    x += dx, y += dy
  )
    if (!Object.hasOwn(clues, x + y * w)) ray.push(x + y * w);
  return ray;
}
const sum = (cells, n) => ({ terms: cells.map((i) => [i, 1]), lo: n, hi: n });
const cache = new WeakMap(),
  legacyCache = new WeakMap();
function constraints(id, l, legacy = false) {
  const modelCache = legacy && id === '03' ? legacyCache : cache;
  if (modelCache.has(l)) return modelCache.get(l);
  const w = l.w,
    count = id === '08' ? (w * (w + 1)) / 2 : w * w,
    dots = dotGames.includes(id);
  const positions = range(count).filter((i) => !dots || !Object.hasOwn(l.c, i));
  const givens = id === '08' ? l.givens : {};
  const tables = id === '08' ? cascadeTrios(w) : [];
  const sums = [],
    blocked = new Set();
  const target = id === '03' && !legacy ? rippleMinimum(l).count : l.count;
  if (id === '25')
    for (const [q, n] of Object.entries(l.c))
      sums.push({ terms: cornerTerms(w, +q), lo: n, hi: n });
  if (dots) {
    sums.push({ ...sum(positions, target), total: true });
    for (const [q, clue] of Object.entries(l.c)) {
      if (id === '03') {
        positions.filter((i) => distance(i, +q, w) < clue).forEach((i) => blocked.add(i));
        sums.push({
          terms: positions.filter((i) => distance(i, +q, w) === clue).map((i) => [i, 1]),
          lo: 1,
          hi: count
        });
      } else sums.push(sum(sightRay(w, +q, clue[0], l.c), clue[1]));
    }
  }
  const result = { count, positions, givens, tables, sums, blocked, target };
  modelCache.set(l, result);
  return result;
}

function step(domains, { tables, sums }, forced) {
  // Os limites contam opções obrigatórias e possíveis; a poda não usa um gabarito.
  for (const { terms, lo, hi, total } of sums) {
    let min = 0,
      max = 0;
    const free = [];
    for (const [i, v] of terms)
      if (domains[i].includes(v)) {
        max++;
        if (domains[i].length === 1) min++;
        else free.push([i, v]);
      }
    if (min > hi || max < lo) return false;
    if (free.length && (min === hi || max === lo)) {
      forced.add((total ? 'total-' : '') + (min === hi ? 'exclude' : 'require'));
      for (const [i, v] of free) domains[i] = min === hi ? domains[i].filter((a) => a !== v) : [v];
    }
  }
  for (const ids of tables) {
    const rows = trios.filter((row) => ids.every((i, k) => domains[i].includes(row[k])));
    if (!rows.length) return false;
    const [left, right, lower] = ids.map((i) => domains[i].length === 1);
    ids.forEach((i, k) => {
      const allowed = domains[i].filter((v) => rows.some((row) => row[k] === v));
      if (allowed.length < domains[i].length)
        forced.add(
          k === 2 && left && right ? 'trio-down' : k !== 2 && lower ? 'trio-up' : 'trio-link'
        );
      domains[i] = allowed;
    });
  }
  return true;
}
function iterate(domains, model, forced) {
  for (;;) {
    const size = domains.reduce((n, d) => n + d.length, 0);
    if (!step(domains, model, forced)) return false;
    if (size === domains.reduce((n, d) => n + d.length, 0)) return true;
  }
}
function domainsFor(id, m, board = {}, complete = false) {
  return range(m.count).map((i) => {
    if (dotGames.includes(id))
      return board.dots?.includes(i)
        ? [1]
        : complete || m.blocked.has(i) || !m.positions.includes(i)
          ? [0]
          : [0, 1];
    const v = m.givens[i] ?? board.shapes?.[i];
    return v === undefined ? (id === '08' ? values : [0, 1]) : [v];
  });
}
function validInput(id, m, board) {
  if (dotGames.includes(id)) {
    const dots = board.dots ?? [];
    return (
      new Set(dots).size === dots.length &&
      dots.every((i) => m.positions.includes(i) && !m.blocked.has(i))
    );
  }
  return Object.entries(board.shapes ?? {}).every(
    ([i, v]) =>
      String(Number(i)) === i &&
      m.positions.includes(+i) &&
      (id === '08' ? values : [0, 1]).includes(v) &&
      !Object.hasOwn(m.givens, i)
  );
}
// Ondas simultâneas: uma conclusão desta rodada só alimenta a próxima.
export function deductionWaves(id, l) {
  const { sums, tables, ...model } = constraints(id, l);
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
      for (let i = 0; i < branch.length; i++) {
        if (branch[i] !== state[i]) next[i] = next[i].filter((v) => branch[i].includes(v));
      }
    }
    if (next.some((d) => !d.length) || next.every((d, i) => d.length === state[i].length)) break;
    if (rounds === 0) immediate = anyOpen(state) - anyOpen(next);
    state = next;
    rounds++;
  }
  return { rounds, immediate, remaining: anyOpen(state) };
}
function solveModel(id, l, board = { dots: [], shapes: {} }, options = {}, legacy = false) {
  const m = constraints(id, l, legacy);
  if (!validInput(id, m, board)) return { solutions: [], exhaustive: true };
  return search(domainsFor(id, m, board), (d) => iterate(d, m, new Set()), {
    budget: 16000,
    ...options
  });
}
export function solveDeduction(id, l, board, options) {
  return solveModel(id, l, board, options);
}
// Uma pista separadora mantém a solução mínima escolhida e elimina pelo
// menos uma alternativa. Nunca retiramos uma pista existente nem elevamos o total.
export function certifyRipple(input) {
  let level = normalizeRipple(input);
  for (;;) {
    const proof = solveDeduction('03', level, undefined, { limit: 2, budget: 240000 });
    if (proof.exhaustive && proof.solutions.length === 1) return { level, proof };
    if (proof.solutions.length !== 2) throw new Error('Prova de unicidade inconclusiva');
    const [a, b] = proof.solutions.map((s) => s.flatMap((v, i) => (v ? [i] : [])));
    const clue = b.find((i) => !a.includes(i) && !Object.hasOwn(level.c, i));
    if (clue === undefined) throw new Error('Não há pista separadora');
    const next = {
      ...level,
      c: { ...level.c, [clue]: Math.min(...a.map((i) => distance(i, clue, level.w))) }
    };
    if (rippleMinimum(next).count !== level.count)
      throw new Error('Pista separadora alterou o mínimo');
    level = next;
  }
}
export function deductionStatus(id, l, board) {
  const m = constraints(id, l);
  if (!validInput(id, m, board)) return 'conflict';
  const full = dotGames.includes(id)
    ? (board.dots?.length ?? 0) >= m.target
    : m.positions.every((i) => Object.hasOwn(m.givens, i) || Object.hasOwn(board.shapes ?? {}, i));
  return !iterate(domainsFor(id, m, board, full), m, new Set())
    ? 'conflict'
    : full
      ? 'complete'
      : 'pending';
}
export function deductionHint(id, l, board) {
  const m = constraints(id, l),
    forced = new Set();
  if (deductionStatus(id, l, board) === 'conflict') return 'reason-' + id + '-conflict';
  const domains = domainsFor(id, m, board);
  // A primeira poda é explicável pelas marcas atuais, sem sugerir uma casa.
  step(domains, m, forced);
  const proof = search(domains, (d) => iterate(d, m, new Set()), { limit: 1, budget: 500 });
  if (proof.exhaustive && !proof.solutions.length) return 'reason-' + id + '-conflict';
  return 'reason-' + id + '-' + (forced.values().next().value ?? 'compare');
}
export function isRippleBlocked(l, i) {
  return constraints('03', l).blocked.has(i);
}

function makeCandidate(id, w, random, rank, dotsCount) {
  const cells = range(w * w),
    order = shuffle(cells, random);
  if (id === '08') {
    const filled = range(w).map(() => random(3));
    for (const [a, b] of cascadeTrios(w)) filled.push(childShape(filled[a], filled[b]));
    return { w, givens: Object.fromEntries(filled.map((v, i) => [i, v])) };
  }
  if (id === '25') {
    const filled = cells.map(() => random(2));
    return {
      w,
      c: Object.fromEntries(
        range((w + 1) ** 2).map((i) => [
          i,
          cornerTerms(w, i).filter(([a, b]) => filled[a] === b).length
        ])
      )
    };
  }
  const count = dotsCount ?? [3, 4, 6][rank],
    dots = order.slice(0, count),
    remaining = order.slice(count);
  if (id === '03')
    return {
      w,
      count,
      c: Object.fromEntries(
        remaining.map((i) => [i, Math.min(...dots.map((j) => distance(i, j, w)))])
      )
    };
  const c = Object.fromEntries(remaining.map((i) => [i, [0, 0]]));
  for (const i of remaining) {
    const rays = shuffle(range(8), random).map((k) => [k, sightRay(w, i, k, c).length]);
    // Escolhe uma pista que realmente cruza ao menos um ponto, quando existe.
    const [k, n] = rays.find(([, v]) => v > 0) ?? rays[0];
    c[i] = [k, n];
  }
  return { w, count, c };
}
export function generateDeduction(id, seed, difficulty, { width, minClues, dotsCount } = {}) {
  seeded(seed);
  const rank = difficultyIndex(difficulty);
  // Mistura sementes vizinhas antes de escolher a primeira casa.
  let x = Math.imul((seed ^ 0x6d2b79f5) >>> 0, 0x7feb352d);
  x = Math.imul(x ^ (x >>> 16), 0x846ca68b);
  const random = seeded((x ^ (x >>> 16)) >>> 0);
  // Só fases fixas especificam ajustes, sem mudar o aleatório por semente.
  const w = width ?? (id === '08' ? [4, 5, 7] : id === '25' ? [3, 4, 5] : [4, 5, 6])[rank];
  for (let attempt = 0; attempt < 6; attempt++) {
    const candidate = makeCandidate(id, w, random, rank, dotsCount),
      key = id === '08' ? 'givens' : 'c';
    const clues = candidate[key],
      indices = shuffle(Object.keys(clues), random);
    const minimum =
      minClues ?? (id === '08' ? [5, 6, 8] : id === '25' ? [7, 11, 16] : [5, 8, 11])[rank];
    let result = solveModel(id, candidate, undefined, undefined, true);
    if (!result.exhaustive || result.solutions.length !== 1) continue;
    let level = candidate;
    for (const i of indices) {
      if (Object.keys(level[key]).length <= minimum) break;
      const next = { ...level, [key]: { ...level[key] } };
      delete next[key][i];
      const tested = solveModel(id, next, undefined, undefined, true);
      if (tested.exhaustive && tested.solutions.length === 1) {
        level = next;
        result = tested;
      }
    }
    if (id === '03') {
      const certified = certifyRipple(level);
      level = certified.level;
      result = certified.proof;
    }
    return {
      level,
      evidence: {
        clues: Object.keys(level[key]).length,
        nodes: result.nodes,
        branches: result.branches,
        unique: result.exhaustive && result.solutions.length === 1
      }
    };
  }
  throw new Error('Não foi possível certificar um tabuleiro único');
}
