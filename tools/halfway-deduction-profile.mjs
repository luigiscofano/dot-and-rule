import { halfwayOptions, halfwayLinksCross } from '../src/logic/paired-routes.mjs';

// Uma ligação candidata consome uma ponta cheia, uma vazia e um losango.
// Resolve usando domínios unitários e exclui alternativas que bloqueariam
// um símbolo inteiro; não utiliza busca por tentativas.
export function halfwayDeductionProfile(level) {
  const remaining = [
    ...level.solid.map((x) => 'a:' + x),
    ...level.hollow.map((x) => 'b:' + x),
    ...level.c.map((_, i) => 'd:' + i)
  ];
  let edges = level.solid.flatMap((a) =>
    halfwayOptions(level, a).map(({ b, diamond }) => ({
      pair: [a, b],
      keys: ['a:' + a, 'b:' + b, 'd:' + diamond]
    }))
  );
  const total = edges.length,
    maxChoices = Math.max(
      ...remaining.map((key) => edges.filter((e) => e.keys.includes(key)).length)
    );
  const conflicts = (a, b) =>
    a.keys.some((key) => b.keys.includes(key)) ||
    Boolean(level.noCrossings && halfwayLinksCross(a.pair, b.pair, level.w));
  let comparisons = 0,
    steps = 0;
  while (remaining.length) {
    const domains = remaining.map((k) => edges.filter((e) => e.keys.includes(k)));
    if (domains.some((d) => d.length === 0)) break;
    const only = domains.find((d) => d.length === 1)?.[0];
    if (only) {
      for (const key of only.keys) remaining.splice(remaining.indexOf(key), 1);
      edges = edges.filter((e) => !conflicts(e, only));
      steps++;
      continue;
    }
    const impossible = edges.find((e) =>
      domains.some((domain) => !domain.includes(e) && domain.every((f) => conflicts(e, f)))
    );
    if (!impossible) break;
    edges = edges.filter((e) => e !== impossible);
    comparisons++;
  }
  return { solved: remaining.length === 0, steps, comparisons, candidates: total, maxChoices };
}
