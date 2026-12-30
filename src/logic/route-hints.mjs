import { solveTrail, trailHint, trailNext } from './trails.mjs';

// Um ramo incerto não é contradição: o orçamento só autoriza excluir
// caminhos cuja busca terminou sem nenhuma solução.
function excludes(result) {
  return result.exhaustive && result.solutions.length === 0;
}

function probe(prefix, options, solve) {
  if (!options.length) return 'dead-end';
  let rejected = 0;
  for (const option of options) {
    if (excludes(solve([...prefix, option]))) rejected++;
  }
  if (rejected === options.length) return 'dead-end';
  return rejected > 0 ? 'choice' : options.length === 1 ? 'single' : 'strategy';
}

export function routeHint(id, level, dots) {
  const prefix = [level.start ?? 0, ...dots];
  const options = trailNext(id, level, prefix);
  const solve = (path) => solveTrail(id, level, path.slice(1), { limit: 1, budget: 3000 });
  const result = probe(prefix, options, solve);
  if (result === 'dead-end') return 'route-' + id + '-blocked';
  if (result === 'choice') return 'route-' + id + '-compare';
  return trailHint(id, level, dots);
}
