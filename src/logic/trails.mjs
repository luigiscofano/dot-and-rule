import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export const trailIds = ['05', '11', '18'];
const row = (i, w) => Math.floor(i / w),
  col = (i, w) => i % w;
function around(i, w, h, s = 1) {
  const x = col(i, w),
    y = row(i, w);
  return [
    y >= s ? i - s * w : -1,
    x + s < w ? i + s : -1,
    y + s < h ? i + s * w : -1,
    x >= s ? i - s : -1
  ].filter((n) => n >= 0);
}
export function trailNext(id, l, path) {
  const { w, h = w } = l,
    tail = path.at(-1),
    previous = path.at(-2),
    end = l.end ?? w * h - 1;
  if (tail === end) return [];
  const step = id === '11' ? 1 + ((path.length - 1) % 2) : 1;
  const blocked = new Set(path);
  if (id === '11')
    for (let k = 2; k < path.length; k += 2) blocked.add((path[k] + path[k - 1]) / 2);
  return around(tail, w, h, step).filter((i) => {
    if (blocked.has(i) || (id === '05' && Object.hasOwn(l.c, i))) return false;
    if (id === '11' && step === 2) {
      const mid = (tail + i) / 2;
      if (blocked.has(mid) || mid === end || l.stars.includes(mid)) return false;
    }
    if (previous === undefined || id === '05') return true;
    const vertical = col(previous, w) === col(tail, w),
      nextVertical = col(i, w) === col(tail, w);
    if (id === '18' && l.v[previous] === l.v[tail]) return i - tail === tail - previous;
    return vertical !== nextVertical;
  });
}

function beaconFeasible(l, path, final) {
  const { w, h } = l,
    end = w * h - 1,
    visits = new Set(path);
  visits.add(end); // A chegada contribui mesmo antes de ser alcançada.
  for (const [i, n] of Object.entries(l.c)) {
    const neighbors = around(+i, w, h);
    const hit = neighbors.filter((j) => visits.has(j)).length;
    const possible = neighbors.filter((j) => !Object.hasOwn(l.c, j)).length;
    if (hit > n || possible < n || (final && hit !== n)) return false;
  }
  return true;
}

export function solveTrail(id, l, played = [], { limit = 2, budget = 240000 } = {}) {
  const path = [l.start ?? 0],
    solutions = [],
    end = l.end ?? l.w * (l.h ?? l.w) - 1;
  let nodes = 0,
    cut = false;
  function allowed() {
    return id !== '05' || beaconFeasible(l, path, path.at(-1) === end);
  }
  function result() {
    return { solutions, nodes, exhaustive: !cut && solutions.length < limit };
  }
  for (const i of played) {
    if (!trailNext(id, l, path).includes(i)) return result();
    path.push(i);
    if (!allowed()) return result();
  }
  function visit() {
    if (cut || solutions.length >= limit) return;
    if (++nodes > budget) {
      cut = true;
      return;
    }
    if (!allowed()) return;
    if (path.at(-1) === end) {
      if (id !== '11' || l.stars.every((s) => path.includes(s))) solutions.push([...path]);
      return;
    }
    for (const j of trailNext(id, l, path)) {
      path.push(j);
      visit();
      path.pop();
    }
  }
  visit();
  return result();
}

export function trailHint(id, l, dots) {
  const path = [l.start ?? 0, ...dots],
    a = path.at(-1),
    b = path.at(-2),
    options = trailNext(id, l, path);
  if (id === '05') {
    const occupied = new Set([...path, l.w * l.h - 1]);
    return Object.entries(l.c).some(
      ([i, n]) => around(+i, l.w, l.h).filter((j) => occupied.has(j)).length === n
    )
      ? 'beacon-full'
      : 'beacon-count';
  }
  if (!options.length) return 'trail-deadend';
  if (id === '11') return (path.length - 1) % 2 ? 'skip-long' : 'skip-short';
  if (b === undefined) return 'reverse-start';
  return l.v[b] === l.v[a] ? 'reverse-straight' : 'reverse-turn';
}

function boardPath(id, l, random, minMoves, accept = () => true, cap = 2500) {
  const end = l.w * (l.h ?? l.w) - 1,
    path = [0];
  let nodes = 0;
  function visit() {
    if (++nodes > cap) return;
    if (path.at(-1) === end) return path.length > minMoves && accept(path) ? [...path] : undefined;
    for (const j of shuffle(trailNext(id, l, path), random)) {
      path.push(j);
      const solved = visit();
      path.pop();
      if (solved) return solved;
    }
  }
  return visit();
}

// Amplia uma rota até o comprimento desejado trocando um passo
// por três, sempre em casas novas. Evita buscas cegas no mapa maior.
function detouredPath(w, h, steps, random) {
  const path = [0];
  for (const n of shuffle([...Array(w - 1).fill(1), ...Array(h - 1).fill(w)], random))
    path.push(path.at(-1) + n);
  for (let i = 0; path.length < steps + 1 && i < w * h; i++) {
    const occupied = new Set(path);
    const detours = [];
    for (let j = 1; j < path.length; j++) {
      const a = path[j - 1],
        b = path[j];
      for (const c of around(a, w, h)) {
        const d = c + (b - a);
        if (
          occupied.has(c) ||
          occupied.has(d) ||
          !around(c, w, h).includes(d) ||
          !around(d, w, h).includes(b)
        )
          continue;
        detours.push([j, c, d]);
      }
    }
    if (!detours.length) return null;
    const [j, c, d] = detours[random(detours.length)];
    path.splice(j, 0, c, d);
  }
  return path.length === steps + 1 ? path : null;
}

function makeBeacon(rank, random, options = {}) {
  const w = options.width ?? [4, 5, 6][rank],
    h = options.height ?? (rank === 0 ? 4 + random(2) : [4, 5, 6][rank]),
    end = w * h - 1;
  const c = {};
  const l = { w, h, c };
  if (options.expert) {
    const target = detouredPath(w, h, options.steps + 2 * random(3), random);
    if (!target) return null;
    const used = new Set(target);
    const off = shuffle(
      range(end).filter((i) => !used.has(i)),
      random
    );
    for (const i of off) c[i] = around(i, w, h).filter((j) => used.has(j)).length;
    const unique = () => {
      const p = solveTrail('05', l, [], { budget: 12000 });
      return p.exhaustive && p.solutions.length === 1;
    };
    if (!unique()) return null;
    // Abre espaço para rotas tentadoras sem perder a solução única.
    for (const i of off) {
      const clue = c[i];
      delete c[i];
      if (!unique()) c[i] = clue;
    }
    return { level: l };
  }
  const maxLength = (options.steps ?? [11, 17, 23][rank] - 1) + 1;
  const target = boardPath(
    '05',
    l,
    random,
    options.steps ?? [6, 9, 12][rank],
    (p) => p.length <= maxLength,
    options.steps ? 3500 : 700
  );
  if (!target) return null;
  const off = shuffle(
    range(end).filter((i) => !target.includes(i)),
    random
  );
  for (const i of off) {
    c[i] = around(i, w, h).filter((j) => target.includes(j)).length;
    if (Object.keys(c).length < [4, 6, 8][rank]) continue;
    const proof = solveTrail('05', l);
    if (!proof.exhaustive || proof.solutions.length !== 1) continue;
    if (Object.keys(c).length > [6, 10, 15][rank]) return null;
    return { level: l, assessment: { unique: true, nodes: proof.nodes, steps: target.length - 1 } };
  }
  return null;
}

function makeSkip(rank, random, options = {}) {
  const w = options.width ?? [5, 6, 7][rank],
    length = options.steps ?? [5, 8, 12][rank] + random(3),
    start = random(w * w),
    l = { w, start, end: -1, stars: [] };
  const witness = [start];
  while (witness.length <= length) {
    const moves = trailNext('11', l, witness);
    if (!moves.length) return null;
    witness.push(moves[random(moves.length)]);
  }
  l.end = witness.at(-1);
  const stops = witness.slice(1, -1);
  for (const p of shuffle(
    stops.flatMap((a, i) => stops.slice(i + 1).map((b) => [a, b])),
    random
  ).slice(0, 14)) {
    l.stars = p.sort((a, b) => a - b);
    const proof = solveTrail('11', l, [], { budget: 18000 });
    if (proof.exhaustive && proof.solutions.length === 1)
      return {
        level: l,
        assessment: { unique: true, nodes: proof.nodes, steps: witness.length - 1 }
      };
  }
  return null;
}

function makeReverse(rank, random, options = {}) {
  const w = options.width ?? [4, 5, 7][rank],
    l = { w, v: range(w * w).map(() => random(2)) };
  const increments = shuffle([...range(w - 1).map(() => 1), ...range(w - 1).map(() => w)], random);
  const target = [0];
  for (const n of increments) target.push(target.at(-1) + n);
  if (options.steps !== undefined) {
    // Monte a rota primeiro sem cores; em seguida codifique suas curvas na tinta.
    // As cores restantes conservam as bifurcações, verificadas pelo solucionador.
    target.length = 1;
    const end = w * w - 1;
    let nodes = 0;
    function walk() {
      if (++nodes > 2500) return false;
      const left = options.steps - target.length + 1,
        pos = target.at(-1);
      if (pos === end) return left === 0;
      if (left < 2 * (w - 1) - row(pos, w) - col(pos, w)) return false;
      for (const cell of shuffle(around(pos, w, w), random)) {
        if (target.includes(cell)) continue;
        target.push(cell);
        if (walk()) return true;
        target.pop();
      }
      return false;
    }
    if (!walk()) return null;
    increments.splice(0, increments.length, ...target.slice(1).map((cell, i) => cell - target[i]));
  }
  const turns = increments.slice(1).filter((n, i) => n !== increments[i]).length;
  if (turns < [1, 2, 4][rank]) return null;
  for (let i = 1; i < target.length - 1; i++) {
    const straight = target[i + 1] - target[i] === target[i] - target[i - 1];
    l.v[target[i]] = l.v[target[i - 1]] ^ !straight;
  }
  const proof = solveTrail('18', l, [], options.expert ? { budget: 12000 } : undefined);
  if (proof.exhaustive && proof.solutions.length === 1)
    return { level: l, assessment: { unique: true, nodes: proof.nodes, steps: target.length - 1 } };
  return null;
}

export function generateTrail(id, seed, difficulty, options) {
  const setup = { '05': makeBeacon, '11': makeSkip, '18': makeReverse }[id];
  if (!setup) throw new RangeError('Unknown trail');
  const rank = difficultyIndex(difficulty),
    random = seeded(seed);
  for (let trial = 0; trial < (options?.expert ? 28 : 180); trial++) {
    const result = setup(rank, random, options);
    if (result) return result;
  }
  throw new Error('No validated trail for this seed');
}
