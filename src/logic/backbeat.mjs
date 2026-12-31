import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';

const BEAT = 0,
  EMPTY = 1;
const isBeat = (value) => Number(value === BEAT);
const sum = (values) => values.reduce((a, b) => a + b, 0);

// Uma chave ausente é indecisa; 0 é ponto e 1 é ×, segundo a convenção do app.
export function beatPatterns(w) {
  return range(w).flatMap((start) =>
    range(Math.floor((w - start - 1) / 2)).map((d) => {
      const gap = d + 1;
      return range(w).map((c) =>
        [start, start + gap, start + 2 * gap].includes(c) ? BEAT : EMPTY
      );
    })
  );
}
function startDomains({ w, h, givens }, shapes) {
  const patterns = beatPatterns(w);
  return range(h).map((r) =>
    patterns.filter((pattern) =>
      pattern.every((v, c) => {
        const i = r * w + c;
        return (
          (givens[i] === undefined || givens[i] === v) &&
          (shapes[i] === undefined || shapes[i] === v)
        );
      })
    )
  );
}

// Cada coluna só elimina um padrão quando não pode chegar à cota, mesmo
// considerando a melhor possibilidade entre todas as demais linhas.
function propagate(quotas, domains) {
  if (domains.some((d) => !d.length)) return false;
  for (let changed = true; changed; ) {
    changed = false;
    for (let c = 0; c < quotas.length; c++) {
      const forced = domains.map((d) => Number(d.every((p) => p[c] === BEAT)));
      const possible = domains.map((d) => Number(d.some((p) => p[c] === BEAT)));
      const min = sum(forced),
        max = sum(possible);
      if (quotas[c] < min || quotas[c] > max) return false;
      for (let r = 0; r < domains.length; r++) {
        const next = domains[r].filter(
          (p) =>
            min - forced[r] + isBeat(p[c]) <= quotas[c] &&
            max - possible[r] + isBeat(p[c]) >= quotas[c]
        );
        if (!next.length) return false;
        if (next.length !== domains[r].length) {
          domains[r] = next;
          changed = true;
        }
      }
    }
  }
  return true;
}

export function solveBackbeat(level, shapes = {}, { limit = 2, budget = 15000 } = {}) {
  const domains = startDomains(level, shapes),
    solutions = [];
  let nodes = 0,
    stopped = false,
    unresolved = 0;
  function visit(rows) {
    if (++nodes > budget) {
      stopped = true;
      return;
    }
    if (!propagate(level.quotas, rows)) return;
    if (nodes === 1) unresolved = sum(rows.map((d) => d.length - 1));
    const row = rows.reduce(
      (best, opts, r) =>
        opts.length > 1 && (best < 0 || opts.length < rows[best].length) ? r : best,
      -1
    );
    if (row < 0) {
      solutions.push(rows.flatMap((d) => d[0]));
      return;
    }
    for (const p of rows[row]) {
      const next = rows.slice();
      next[row] = [p];
      visit(next);
      if (stopped || solutions.length >= limit) {
        stopped = true;
        return;
      }
    }
  }
  visit(domains);
  return { solutions, nodes, exhaustive: !stopped, unresolved };
}
export function backbeatWon({ w, h, givens, quotas }, shapes) {
  if (Object.entries(givens).some(([i, v]) => shapes[i] !== undefined && shapes[i] !== v))
    return false;
  const values = range(w * h).map((i) => givens[i] ?? shapes[i]);
  if (values.some((v) => v !== BEAT && v !== EMPTY)) return false;
  for (let r = 0; r < h; r++) {
    const beats = range(w).filter((c) => values[r * w + c] === BEAT);
    if (beats.length !== 3 || beats[1] - beats[0] !== beats[2] - beats[1]) return false;
  }
  return quotas.every((q, c) => sum(range(h).map((r) => isBeat(values[r * w + c]))) === q);
}
export function backbeatHint(level, shapes) {
  const domains = startDomains(level, shapes);
  if (domains.some((row) => !row.length)) return 'backbeat-spacing';
  if (!propagate(level.quotas, domains)) return 'backbeat-capacity';
  const proof = solveBackbeat(level, shapes, { limit: 1 });
  if (!proof.solutions.length && proof.exhaustive) return 'backbeat-conflict';
  if (
    domains.some(
      (row, r) =>
        row.length === 1 &&
        row[0].some((_, c) => {
          const i = r * level.w + c;
          return level.givens[i] === undefined && shapes[i] === undefined;
        })
    )
  )
    return 'backbeat-fixed-row';
  return 'backbeat-overlap';
}
export function backbeatMetrics(level, proof = solveBackbeat(level)) {
  return {
    open: level.w * level.h - Object.keys(level.givens).length,
    rows: level.h,
    columns: level.w,
    unresolved: proof.unresolved,
    nodes: proof.nodes
  };
}
export const backbeatScore = (x) => 3 * x.rows + 2 * x.columns + x.open;
export const backbeatPressure = (x) => 4 * x.unresolved + 2 * x.nodes + x.open;

export function generateBackbeat(seed, difficulty, options = {}) {
  const band = options.expert ? 3 : difficultyIndex(difficulty),
    random = seeded(seed);
  const w = options.width ?? [5, 6, 8, 11][band],
    h = options.height ?? [3, 4, 5, 7][band],
    target = options.targetOpen ?? [8, 16, 32, 65][band];
  const patterns = beatPatterns(w),
    count = w * h;
  for (let attempt = 0; attempt < 28; attempt++) {
    const answer = range(h).flatMap(() => patterns[random(patterns.length)]);
    const quotas = range(w).map((c) => sum(range(h).map((r) => isBeat(answer[r * w + c]))));
    if (band >= 2 && quotas.filter((q) => !q).length > 1) continue;
    const givens = Object.fromEntries(answer.entries()),
      level = { w, h, quotas, givens };
    let open = 0;
    for (const i of shuffle(range(count), random)) {
      delete givens[i];
      const proof = solveBackbeat(level);
      if (!proof.exhaustive || proof.solutions.length !== 1) givens[i] = answer[i];
      else if (++open === target) break;
    }
    const proof = solveBackbeat(level);
    if (open < (options.minimumOpen ?? target - 2) || (band === 3 && proof.unresolved < 3))
      continue;
    return { level, evidence: backbeatMetrics(level, proof) };
  }
  throw new Error('Não foi possível provar uma fase Backbeat única na faixa solicitada.');
}
