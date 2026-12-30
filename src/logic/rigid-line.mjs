import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

export function solveRigid(l, dots = [], { limit = 2 } = {}) {
  const { w, h, d, count, blocks } = l;
  const blocked = new Set(blocks),
    fixed = new Map(),
    solutions = [];
  let nodes = 0;
  for (const i of dots) {
    if (!Number.isInteger(i) || i < 0 || i >= w * h || blocked.has(i) || fixed.has(i % w))
      return { solutions, nodes };
    fixed.set(i % w, Math.floor(i / w));
  }
  const remaining = count.slice(),
    available = range(w).map((x) =>
      range(h).filter((y) => !blocked.has(y * w + x) && (fixed.get(x) ?? y) === y)
    );
  const path = [];
  function visit(x) {
    if (solutions.length >= limit) return;
    nodes++;
    if (x === w) {
      if (remaining.every((n) => n === 0)) solutions.push(path.map((y, i) => y * w + i));
      return;
    }
    // Linhas que ainda precisam de pontos têm de caber nas colunas restantes.
    if (remaining.some((n, y) => n > available.slice(x).filter((rows) => rows.includes(y)).length))
      return;
    for (const y of available[x]) {
      if (!remaining[y] || (x > 0 && Math.abs(path[x - 1] - y) !== d[x - 1])) continue;
      path.push(y);
      remaining[y]--;
      visit(x + 1);
      remaining[y]++;
      path.pop();
    }
  }
  visit(0);
  return { solutions, nodes };
}

export function rigidHint(l, dots) {
  if (!solveRigid(l, dots, { limit: 1 }).solutions.length) return 'rigid-conflict';
  const used = range(l.h).map((y) => dots.filter((i) => Math.floor(i / l.w) === y).length),
    free = range(l.w).filter((x) => !dots.some((i) => i % l.w === x));
  if (
    free.some(
      (x) => used.filter((n, y) => n < l.count[y] && !l.blocks.includes(y * l.w + x)).length === 1
    )
  )
    return 'rigid-height';
  return l.d.some((n) => n === 0) ? 'rigid-zero' : 'rigid-gap';
}

export function generateRigid(seed, difficulty, { width, height, stripes } = {}) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed),
    w = width ?? [4, 6, 8][rank],
    h = height ?? [3, 5, 6][rank];
  for (let trial = 0; trial < 50; trial++) {
    const rows = range(w).map(() => random(h));
    const witness = rows.map((y, x) => y * w + x);
    const count = range(h).map((y) => rows.filter((n) => n === y).length);
    if (count.filter(Boolean).length < Math.min(w - 1, h - 1)) continue;
    const d = rows.slice(1).map((y, x) => Math.abs(y - rows[x]));
    const pool = shuffle(
      range(w * h).filter((i) => !witness.includes(i)),
      random
    );
    const blocks = pool.slice(0, stripes ?? [4, 6, 9][rank]);
    const level = { w, h, d, count, blocks };
    let proof = solveRigid(level);
    for (const cell of pool.slice(blocks.length)) {
      if (proof.solutions.length === 1) break;
      // Só adiciona uma listra quando distingue as duas soluções comparadas.
      if (!proof.solutions.some((path) => path.includes(cell))) continue;
      blocks.push(cell);
      proof = solveRigid(level);
    }
    if (proof.solutions.length === 1) {
      blocks.sort((a, b) => a - b);
      return { level, assessment: { unique: true, nodes: proof.nodes, rows: h } };
    }
  }
  throw new Error('No validated Rigid Line board for this seed');
}
