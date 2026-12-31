import { difficultyIndex, generateInflow, range, seeded, shuffle } from './generate.mjs';
import { flowChannels, solveInflow } from './inflow.mjs';

// Semente V2: mantém todas as sementes numéricas antigas no gerador
// original, inclusive os níveis que tinham mais de uma orientação válida.
export const inflowSeedPrefix = 'v2-';

function witnessDistances(level) {
  const graph = flowChannels(level),
    { root } = level;
  const distances = Array(graph.length).fill(-1);
  distances[root] = 0;
  const queue = [root];
  for (const from of queue)
    for (const to of graph[from]) {
      if (distances[to] !== -1) continue;
      distances[to] = distances[from] + 1;
      queue.push(to);
    }
  return distances;
}
const key = (a, b) => a + ':' + b;
function oneSolution(level, budget = 2200) {
  const proof = solveInflow(level, { limit: 2, budget });
  return !proof.exhausted && proof.solutions?.length === 1;
}

export function generateInflowSeeded(seed, difficulty, geometry) {
  const rank = difficultyIndex(difficulty === 'expert' ? 'hard' : difficulty),
    random = seeded(seed);
  // Usa a árvore antiga como testemunha. Uma aresta nova deve unir
  // distâncias não consecutivas para ser excluída pelas pistas originais.
  const base = generateInflow(seed, ['easy', 'medium', 'hard'][rank], {
    ...geometry,
    extra: 0,
    clues: 0
  }).level;
  const { w, h, root } = base,
    n = w * h,
    depth = witnessDistances(base);
  const used = new Set(base.channels.map(([a, b]) => key(a, b)));
  const possible = range(n).flatMap((a) =>
    [a % w < w - 1 ? a + 1 : -1, a + w < n ? a + w : -1]
      .filter((b) => b >= 0 && !used.has(key(a, b)) && Math.abs(depth[a] - depth[b]) > 1)
      .map((b) => [a, b])
  );
  const extra = shuffle(possible, random).slice(
    0,
    geometry ? 8 + random(5) : [1, 3, 4 + random(4)][rank]
  );
  const clueCells = new Set(extra.flat().filter((i) => i !== root));
  // Pelo menos uma pista deve descrever a travessia inteira, inclusive
  // para uma semente cuja árvore não admite arestas enganosas.
  if (!clueCells.size) clueCells.add(depth.indexOf(Math.max(...depth)));
  const clues = Object.fromEntries([...clueCells].map((i) => [i, depth[i]]));
  const level = {
    ...base,
    channels: [...base.channels, ...extra].sort(([a, b], [c, d]) => a - c || b - d),
    clues
  };
  let removed = 0;
  const limit = geometry ? 4 + random(5) : rank === 0 ? 0 : rank === 1 ? 1 : 1 + random(3);
  for (const i of shuffle([...clueCells], random)) {
    if (removed === limit || Object.keys(clues).length < 2) break;
    delete clues[i];
    if (oneSolution(level)) removed++;
    else clues[i] = depth[i];
  }
  if (!oneSolution(level, 14000)) throw Error('Semente V2 sem prova de uma única orientação');
  return { level };
}
