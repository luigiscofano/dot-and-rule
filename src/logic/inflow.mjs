import { orthogonal } from './search.mjs';

export function flowChannels(level) {
  const { w, h, root, channels, clues } = level;
  const size = w * h;
  if (![w, h, root].every(Number.isInteger) || w < 1 || h < 1 || root < 0 || root >= size)
    throw new RangeError('Invalid Inflow grid');
  const graph = Array.from({ length: size }, () => []);
  for (const [a, b] of channels) {
    if (!graph[a] || !graph[b] || !orthogonal(a, b, w) || graph[a].includes(b))
      throw new RangeError('Invalid Inflow channel');
    graph[a].push(b);
    graph[b].push(a);
  }
  for (const [cell, distance] of Object.entries(clues)) {
    if (!graph[cell] || Number(cell) === root || !Number.isInteger(distance) || distance < 1 || distance >= size)
      throw new RangeError('Invalid Inflow clue');
  }
  return graph.map((neighbors, i) => [i - w, i + 1, i + w, i - 1].filter(cell => neighbors.includes(cell)));
}

export function checkInflow(level, links) {
  const graph = flowChannels(level), { root, clues } = level;
  if (links.length !== graph.length || links[root] !== -1)
    return { valid: false, reason: 'flow-channel-conflict' };
  let pending = false;
  for (let start = 0; start < links.length; start++) {
    if (start === root) continue;
    const seen = new Set();
    let node = start;
    while (node !== root && links[node] !== -1) {
      if (seen.has(node)) return { valid: false, reason: 'flow-cycle' };
      seen.add(node);
      if (!graph[node].includes(links[node])) return { valid: false, reason: 'flow-channel-conflict' };
      node = links[node];
    }
    if (node !== root) pending = true;
    else if (Object.hasOwn(clues, start) && seen.size !== clues[start])
      return { valid: false, reason: 'flow-distance-conflict' };
  }
  return { valid: !pending, reason: pending ? 'flow-pending' : null };
}

export function inflowHint(level, links) {
  const report = checkInflow(level, links);
  if (report.reason !== 'flow-pending') return report.reason;
  const graph = flowChannels(level);
  if (graph.some((neighbors, i) => i !== level.root && links[i] === -1 && neighbors.length === 1))
    return 'flow-single-channel';
  if (Object.keys(level.clues).some(i => links[i] === -1)) return 'flow-count-edges';
  return 'flow-join-routes';
}

// Toda rota válida admite uma rotulagem por distâncias decrescentes até zero.
// Cada nó só precisa de um vizinho com distância exatamente uma unidade menor.
export function solveInflow(level, { budget = 100000, fixed } = {}) {
  const graph = flowChannels(level), { root, clues } = level;
  if(fixed && ![null,'flow-pending'].includes(checkInflow(level,fixed).reason))
    return {links:null,nodes:0,exhausted:false};
  const outgoing = graph.map((neighbors,i) => fixed?.[i]>=0 ? [fixed[i]] : neighbors);
  const minimum = Array(graph.length).fill(Infinity);
  minimum[root] = 0;
  const queue = [root];
  for (const i of queue) for (const next of graph[i]) {
    if (minimum[next] !== Infinity) continue;
    minimum[next] = minimum[i] + 1;
    queue.push(next);
  }
  if (queue.length !== graph.length) return { links: null, nodes: 0, exhausted: false };
  const domains = minimum.map((m, i) => i === root ? [0] : Object.hasOwn(clues, i)
    ? (m <= clues[i] ? [clues[i]] : [])
    : Array.from({ length: graph.length - m }, (_, d) => d + m));
  let nodes = 0, exhausted = false;
  function visit(input) {
    if (exhausted) return null;
    if (++nodes > budget) { exhausted = true; return null; }
    let changed;
    do {
      changed = false;
      for (let i = 0; i < input.length; i++) {
        if (i === root) continue;
        const viable = input[i].filter(distance => outgoing[i].some(j => input[j].includes(distance - 1)));
        if (!viable.length) return null;
        if (viable.length !== input[i].length) { changed = true; input[i] = viable; }
        // Uma seta fixa também restringe a distância da casa de destino.
        if(fixed?.[i]>=0){
          const to=fixed[i], tail=input[to].filter(distance=>viable.includes(distance+1));
          if(!tail.length) return null;
          if(tail.length!==input[to].length){changed=true;input[to]=tail;}
        }
      }
    } while (changed);
    let cell = -1;
    for (let i = 0; i < input.length; i++)
      if (input[i].length > 1 && (cell < 0 || input[i].length < input[cell].length)) cell = i;
    if (cell < 0) return input.map(([value], i) =>
      i === root ? -1 : outgoing[i].find(j => input[j][0] === value - 1));
    for (const value of input[cell]) {
      const next = input.slice();
      next[cell] = [value];
      const links = visit(next);
      if (links || exhausted) return links;
    }
    return null;
  }
  return { links: visit(domains), nodes, exhausted };
}
