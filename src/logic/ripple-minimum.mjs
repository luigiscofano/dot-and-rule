// Ripple é um problema de cobertura mínima: cada ponto permitido cobre
// exatamente as pistas cuja distância coincide com a distância ao ponto.
// Uma casa mais próxima de qualquer pista jamais pode receber um ponto.
const cache = new WeakMap();
const distance = (a, b, w) =>
  Math.abs((a % w) - (b % w)) + Math.abs(Math.floor(a / w) - Math.floor(b / w));
const bit = (i) => 1n << BigInt(i);
const covers = (mask, i) => (mask & bit(i)) !== 0n;
export function rippleMinimum(level) {
  if (cache.has(level)) return cache.get(level);
  const { w, c } = level,
    clues = Object.entries(c).map(([q, n]) => [+q, n]);
  const full = (1n << BigInt(clues.length)) - 1n;
  const masks = new Map();
  for (let p = 0; p < w * w; p++) {
    if (Object.hasOwn(c, p) || clues.some(([q, n]) => distance(q, p, w) < n)) continue;
    let mask = 0n;
    clues.forEach(([q, n], i) => {
      if (distance(q, p, w) === n) mask |= bit(i);
    });
    if (mask !== 0n && !masks.has(mask)) masks.set(mask, p);
  }
  // Para encontrar apenas o cardinal mínimo, coberturas dominadas podem
  // ser eliminadas. O solver de jogo ainda enumera todas as casas reais.
  const maximal = [...masks].filter(
    ([a]) => ![...masks.keys()].some((b) => a !== b && (a & b) === a)
  );
  const options = clues.map((_, i) => maximal.filter(([m]) => covers(m, i)));
  const memo = new Map([[0n, 0]]);
  let nodes = 0;
  function minimum(remaining) {
    if (memo.has(remaining)) return memo.get(remaining);
    nodes++;
    let candidates;
    for (let i = 0; i < clues.length; i++)
      if (covers(remaining, i)) {
        const group = options[i];
        if (!candidates || group.length < candidates.length) candidates = group;
      }
    let best = Infinity;
    // Cada ramo remove ao menos uma pista; o mínimo sobre todos os ramos
    // prova que nenhum conjunto de pontos menor pode satisfazer as pistas.
    for (const [m] of candidates ?? []) best = Math.min(best, 1 + minimum(remaining & ~m));
    memo.set(remaining, best);
    return best;
  }
  const count = minimum(full);
  if (!Number.isFinite(count)) throw new RangeError('Ripple: pistas sem cobertura possível');
  const result = { count, nodes };
  cache.set(level, result);
  return result;
}

export function normalizeRipple(level) {
  const { count } = rippleMinimum(level);
  if (level.count === count) return level;
  const normalized = { ...level, count };
  cache.set(normalized, cache.get(level));
  return normalized;
}
