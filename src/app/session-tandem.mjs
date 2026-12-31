// Consultas dos pares confirmados e casas bloqueadas de Tandem para jogadas e desenho.
import { tandemDomains } from '../logic/tandem.mjs';
import { orthogonal } from '../logic/search.mjs';

export function tandemPairs(level, dots) {
  const placed = [...level.g, ...dots];
  return [...new Set(level.z)].flatMap((region) => {
    const pair = placed.filter((i) => level.z[i] === region);
    return pair.length === 2 && orthogonal(...pair, level.w) ? [pair] : [];
  });
}

export function tandemBlocked(level, dots) {
  const placed = [...level.g, ...dots];
  const possible = new Set(
    tandemDomains(level, dots).flatMap((pairs) =>
      pairs
        .filter(
          (pair) =>
            !pair.some((a) =>
              placed.some((b) => level.z[a] !== level.z[b] && orthogonal(a, b, level.w))
            )
        )
        .flat()
    )
  );
  return level.z.map((_, i) => i).filter((i) => !placed.includes(i) && !possible.has(i));
}
