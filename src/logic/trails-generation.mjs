// Geração determinística de fases e parâmetros de dificuldade.
import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import { row, col, around, trailNext, solveTrail } from './trails-core.mjs';

function boardPath(id, level, random, minMoves, accept = () => true, cap = 2500) {
  const end = level.w * (level.h ?? level.w) - 1,
    path = [0];
  let nodes = 0;
  function visit() {
    if (++nodes > cap) return;
    if (path.at(-1) === end) return path.length > minMoves && accept(path) ? [...path] : undefined;
    for (const otherIndex of shuffle(trailNext(id, level, path), random)) {
      path.push(otherIndex);
      const solved = visit();
      path.pop();
      if (solved) return solved;
    }
  }
  return visit();
}

// Amplia uma rota até o comprimento desejado trocando um passo
// por três, sempre em casas novas. Evita buscas cegas no mapa maior.
function detouredPath(width, height, steps, random) {
  const path = [0];
  for (const count of shuffle(
    [...Array(width - 1).fill(1), ...Array(height - 1).fill(width)],
    random
  ))
    path.push(path.at(-1) + count);
  for (let index = 0; path.length < steps + 1 && index < width * height; index++) {
    const occupied = new Set(path);
    const detours = [];
    for (let otherIndex = 1; otherIndex < path.length; otherIndex++) {
      const first = path[otherIndex - 1],
        second = path[otherIndex];
      for (const c of around(first, width, height)) {
        const d = c + (second - first);
        if (
          occupied.has(c) ||
          occupied.has(d) ||
          !around(c, width, height).includes(d) ||
          !around(d, width, height).includes(second)
        )
          continue;
        detours.push([otherIndex, c, d]);
      }
    }
    if (!detours.length) return null;
    const [otherIndex, c, d] = detours[random(detours.length)];
    path.splice(otherIndex, 0, c, d);
  }
  return path.length === steps + 1 ? path : null;
}

function makeBeacon(rank, random, options = {}) {
  const width = options.width ?? [4, 5, 6][rank],
    height = options.height ?? (rank === 0 ? 4 + random(2) : [4, 5, 6][rank]),
    end = width * height - 1;
  const c = {};
  const level = { w: width, h: height, c };
  if (options.expert) {
    const target = detouredPath(width, height, options.steps + 2 * random(3), random);
    if (!target) return null;
    const used = new Set(target);
    const off = shuffle(
      range(end).filter((index) => !used.has(index)),
      random
    );
    for (const index of off)
      c[index] = around(index, width, height).filter((otherIndex) => used.has(otherIndex)).length;
    const unique = () => {
      const p = solveTrail('05', level, [], { budget: 12000 });
      return p.exhaustive && p.solutions.length === 1;
    };
    if (!unique()) return null;
    // Abre espaço para rotas tentadoras sem perder a solução única.
    for (const index of off) {
      const clue = c[index];
      delete c[index];
      if (!unique()) c[index] = clue;
    }
    return { level: level };
  }
  const maxLength = (options.steps ?? [11, 17, 23][rank] - 1) + 1;
  const target = boardPath(
    '05',
    level,
    random,
    options.steps ?? [6, 9, 12][rank],
    (p) => p.length <= maxLength,
    options.steps ? 3500 : 700
  );
  if (!target) return null;
  const off = shuffle(
    range(end).filter((index) => !target.includes(index)),
    random
  );
  for (const index of off) {
    c[index] = around(index, width, height).filter((otherIndex) =>
      target.includes(otherIndex)
    ).length;
    if (Object.keys(c).length < [4, 6, 8][rank]) continue;
    const proof = solveTrail('05', level);
    if (!proof.exhaustive || proof.solutions.length !== 1) continue;
    if (Object.keys(c).length > [6, 10, 15][rank]) return null;
    return {
      level: level,
      assessment: { unique: true, nodes: proof.nodes, steps: target.length - 1 }
    };
  }
  return null;
}

function makeSkip(rank, random, options = {}) {
  const width = options.width ?? [5, 6, 7][rank],
    length = options.steps ?? [5, 8, 12][rank] + random(3),
    start = random(width * width),
    level = { w: width, start, end: -1, stars: [] };
  const witness = [start];
  while (witness.length <= length) {
    const moves = trailNext('11', level, witness);
    if (!moves.length) return null;
    witness.push(moves[random(moves.length)]);
  }
  level.end = witness.at(-1);
  const stops = witness.slice(1, -1);
  for (const p of shuffle(
    stops.flatMap((first, index) => stops.slice(index + 1).map((second) => [first, second])),
    random
  ).slice(0, 14)) {
    level.stars = p.sort((first, second) => first - second);
    const proof = solveTrail('11', level, [], { budget: 18000 });
    if (proof.exhaustive && proof.solutions.length === 1)
      return {
        level: level,
        assessment: { unique: true, nodes: proof.nodes, steps: witness.length - 1 }
      };
  }
  return null;
}

function makeReverse(rank, random, options = {}) {
  const width = options.width ?? [4, 5, 7][rank],
    level = { w: width, v: range(width * width).map(() => random(2)) };
  const increments = shuffle(
    [...range(width - 1).map(() => 1), ...range(width - 1).map(() => width)],
    random
  );
  const target = [0];
  for (const count of increments) target.push(target.at(-1) + count);
  if (options.steps !== undefined) {
    // Monte a rota primeiro sem cores; em seguida codifique suas curvas na tinta.
    // As cores restantes conservam as bifurcações, verificadas pelo solucionador.
    target.length = 1;
    const end = width * width - 1;
    let nodes = 0;
    function walk() {
      if (++nodes > 2500) return false;
      const left = options.steps - target.length + 1,
        pos = target.at(-1);
      if (pos === end) return left === 0;
      if (left < 2 * (width - 1) - row(pos, width) - col(pos, width)) return false;
      for (const cell of shuffle(around(pos, width, width), random)) {
        if (target.includes(cell)) continue;
        target.push(cell);
        if (walk()) return true;
        target.pop();
      }
      return false;
    }
    if (!walk()) return null;
    increments.splice(
      0,
      increments.length,
      ...target.slice(1).map((cell, index) => cell - target[index])
    );
  }
  const turns = increments.slice(1).filter((count, index) => count !== increments[index]).length;
  if (turns < [1, 2, 4][rank]) return null;
  for (let index = 1; index < target.length - 1; index++) {
    const straight = target[index + 1] - target[index] === target[index] - target[index - 1];
    level.v[target[index]] = level.v[target[index - 1]] ^ !straight;
  }
  const proof = solveTrail('18', level, [], options.expert ? { budget: 12000 } : undefined);
  if (proof.exhaustive && proof.solutions.length === 1)
    return {
      level: level,
      assessment: { unique: true, nodes: proof.nodes, steps: target.length - 1 }
    };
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
