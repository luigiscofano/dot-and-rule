// Tear: todo fio conecta duas pontas iguais da borda, sem direção, sem
// mistura e sem ciclos internos. Os números identificam símbolos e peças.
const VALUES = [1, 2, 3];
const PAIRS = [
  null,
  [
    [0, 2],
    [1, 3]
  ],
  [
    [0, 1],
    [2, 3]
  ],
  [
    [0, 3],
    [2, 1]
  ]
]; // N, E, S, W
export const silkMillTiles = (level) => level.tiles ?? VALUES;
export const silkMillConnections = (tile) => PAIRS[tile]?.map((pair) => pair.slice()) ?? null;

function normalize(level, moves = {}) {
  const { w, h, inp, out, givens = {}, tiles = VALUES } = level;
  if (
    !Number.isInteger(w) ||
    !Number.isInteger(h) ||
    w < 1 ||
    h < 1 ||
    w * h > 100 ||
    inp?.length !== w + h ||
    out?.length !== w + h ||
    [...inp, ...out].some((v) => !VALUES.includes(v)) ||
    !Array.isArray(tiles) ||
    !tiles.length ||
    new Set(tiles).size !== tiles.length ||
    tiles.some((v) => !VALUES.includes(v))
  )
    return null;
  const placed = Array(w * h).fill(0);
  for (const [i, value] of Object.entries(givens)) {
    if (!Number.isInteger(+i) || +i < 0 || +i >= placed.length || !tiles.includes(value))
      return null;
    placed[i] = value;
  }
  for (const [i, value] of Object.entries(moves)) {
    if (value === 0 || value === undefined || value === null) continue;
    if (
      !Number.isInteger(+i) ||
      +i < 0 ||
      +i >= placed.length ||
      !tiles.includes(value) ||
      (placed[i] && placed[i] !== value)
    )
      return null;
    placed[i] = value;
  }
  return { w, h, inp, out, givens, tiles, placed };
}

// Uma aresta interna é compartilhada pelas duas células; cada margem é
// um vértice de grau um, rotulado com o símbolo que não pode mudar.
function geometry(w, h) {
  const v = (r, c) => r * w + c;
  const offset = w * (h + 1),
    x = (r, c) => offset + r * (w + 1) + c;
  const cells = Array.from({ length: w * h }, (_, i) => {
    const r = Math.floor(i / w),
      c = i % w;
    return [v(r, c), x(r, c + 1), v(r + 1, c), x(r, c)];
  });
  const top = Array.from({ length: w }, (_, c) => v(0, c)),
    left = Array.from({ length: h }, (_, r) => x(r, 0)),
    bottom = Array.from({ length: w }, (_, c) => v(h, c)),
    right = Array.from({ length: h }, (_, r) => x(r, w));
  return { cells, margin: [...top, ...left, ...bottom, ...right], count: offset + h * (w + 1) };
}

// União reversível de caminhos incompletos. A cada união é proibido fechar
// um circuito, conectar rótulos diferentes ou absorver uma terceira ponta.
function paths(graph, labels = []) {
  const parent = Int16Array.from({ length: graph.count }, (_, i) => i);
  const size = new Uint16Array(graph.count).fill(1),
    symbols = new Uint8Array(graph.count),
    ends = new Uint8Array(graph.count);
  for (const [i, edge] of graph.margin.entries()) {
    symbols[edge] = labels[i] ?? 0;
    ends[edge] = 1;
  }
  const log = [];
  function root(edge) {
    while (parent[edge] !== edge) edge = parent[edge];
    return edge;
  }
  function join(a, b) {
    a = root(a);
    b = root(b);
    if (a === b || (symbols[a] && symbols[b] && symbols[a] !== symbols[b]) || ends[a] + ends[b] > 2)
      return false;
    if (size[a] < size[b]) [a, b] = [b, a];
    log.push([a, b, size[a], symbols[a], ends[a]]);
    parent[b] = a;
    size[a] += size[b];
    symbols[a] ||= symbols[b];
    ends[a] += ends[b];
    return true;
  }
  function rollback(at) {
    while (log.length > at) {
      const [a, b, s, v, n] = log.pop();
      parent[b] = b;
      size[a] = s;
      symbols[a] = v;
      ends[a] = n;
    }
  }
  function tile(cell, t) {
    const at = log.length;
    for (const [a, b] of PAIRS[t])
      if (!join(cell[a], cell[b])) {
        rollback(at);
        return false;
      }
    return true;
  }
  function legal(cell, tiles) {
    const at = log.length,
      result = [];
    for (const value of tiles)
      if (tile(cell, value)) {
        result.push(value);
        rollback(at);
      }
    return result;
  }
  return {
    root,
    tile,
    legal,
    rollback,
    checkpoint: () => log.length,
    symbol: (edge) => symbols[root(edge)],
    matched: (edge) => ends[root(edge)] === 2
  };
}

function model(level, moves, editableTiles) {
  const data = normalize(level, moves);
  if (!data) return null;
  const { w, h, inp, out, placed, tiles, givens } = data,
    graph = geometry(w, h),
    network = paths(graph, [...inp, ...out]);
  const allowed = editableTiles ? tiles.filter((v) => editableTiles.includes(v)) : tiles;
  if (placed.some((v, i) => v && !Object.hasOwn(givens, i) && !allowed.includes(v))) return null;
  for (let i = 0; i < placed.length; i++)
    if (placed[i] && !network.tile(graph.cells[i], placed[i])) return null;
  return { ...data, graph, network, allowed };
}

export function solveSilkMill(
  level,
  moves = {},
  { limit = 2, budget = 100000, editableTiles } = {}
) {
  const m = model(level, moves, editableTiles),
    solutions = [];
  let nodes = 0,
    branches = 0,
    deductions = 0,
    passes = 0,
    exhausted = false;
  const result = () => ({
    solutions,
    nodes,
    branches,
    deductions,
    passes,
    exhaustive: !exhausted && solutions.length < limit
  });
  if (!m) return result();
  const { placed, network, graph, allowed } = m;
  function visit() {
    if (exhausted || solutions.length >= limit) return;
    if (++nodes > budget) {
      exhausted = true;
      return;
    }
    const start = network.checkpoint(),
      forced = [];
    try {
      let choice = -1,
        domain;
      // Propaga as peças cuja alternativa local quebraria um fio já
      // conhecido. Quando nenhuma for obrigatória, divide a menor escolha.
      while (true) {
        passes++;
        choice = -1;
        domain = null;
        let single = -1;
        for (let i = 0; i < placed.length; i++)
          if (!placed[i]) {
            const options = network.legal(graph.cells[i], allowed);
            if (!options.length) return;
            if (options.length === 1) {
              single = i;
              domain = options;
              break;
            }
            if (!domain || options.length < domain.length) {
              choice = i;
              domain = options;
            }
          }
        if (single < 0) break;
        const t = domain[0];
        network.tile(graph.cells[single], t);
        placed[single] = t;
        forced.push(single);
        deductions++;
      }
      if (choice < 0) {
        solutions.push(placed.slice());
        return;
      }
      branches++;
      const at = network.checkpoint();
      for (const t of domain) {
        if (!network.tile(graph.cells[choice], t)) continue;
        placed[choice] = t;
        visit();
        placed[choice] = 0;
        network.rollback(at);
        if (exhausted || solutions.length >= limit) break;
      }
    } finally {
      forced.forEach((i) => {
        placed[i] = 0;
      });
      network.rollback(start);
    }
  }
  visit();
  return result();
}

// Mostra somente margens ligadas de fato, inclusive duas do mesmo lado.
// Nunca inventa conexões que ainda passam por uma casa vazia.
export function silkMillFlow(level, moves = {}) {
  const data = normalize(level, moves);
  if (!data) return { cells: [], matched: [], conflicts: [], valid: false };
  const { w, h, inp, out, placed } = data,
    graph = geometry(w, h),
    network = paths(graph, [...inp, ...out]),
    conflicts = [];
  for (let i = 0; i < placed.length; i++)
    if (placed[i] && !network.tile(graph.cells[i], placed[i])) conflicts.push(i);
  const cells = graph.cells.map((edges, i) => ({
    tile: placed[i],
    ports: edges.map((edge) => network.symbol(edge) || null),
    conflict: conflicts.includes(i)
  }));
  return {
    cells,
    matched: graph.margin.map((edge) => network.matched(edge)),
    conflicts,
    valid: !conflicts.length
  };
}

export function silkMillVictory(level, moves = {}) {
  const data = normalize(level, moves);
  if (!data || data.placed.some((v) => !v)) return false;
  const flow = silkMillFlow(level, moves);
  return flow.valid && flow.matched.every(Boolean);
}

export function silkMillDeduction(level, moves = {}, { localOnly = false, budget = 100000 } = {}) {
  const data = normalize(level, moves);
  if (!data) return { code: 'silk-fixed-conflict' };
  const m = model(level, moves);
  if (!m) return { code: 'silk-flow-conflict', cells: silkMillFlow(level, moves).conflicts };
  const domains = new Map();
  for (let i = 0; i < m.placed.length; i++)
    if (!m.placed[i]) {
      const legal = m.network.legal(m.graph.cells[i], m.allowed);
      domains.set(i, legal);
      if (!legal.length) return { code: 'silk-border-conflict', cells: [i] };
    }
  for (const [cell, options] of domains)
    if (options.length === 1) return { code: 'silk-wire-constraint', cell, tile: options[0] };
  if (localOnly || !domains.size) return { code: 'silk-wire-constraint' };
  const proof = solveSilkMill(level, moves, { limit: 2, budget });
  if (!proof.solutions.length)
    return { code: proof.exhaustive ? 'silk-border-conflict' : 'silk-wire-constraint' };
  if (proof.exhaustive && proof.solutions.length === 1) {
    const [cell] = [...domains.keys()];
    return { code: 'silk-global-constraint', cell, tile: proof.solutions[0][cell] };
  }
  // Só recomenda uma escolha se todas as outras estiverem comprovadamente
  // impossíveis. Interromper a busca por limite nunca é uma prova.
  for (const [cell, options] of domains) {
    const tile = proof.solutions[0][cell];
    if (
      options
        .filter((v) => v !== tile)
        .every((v) => {
          const alternative = solveSilkMill(level, { ...moves, [cell]: v }, { limit: 1, budget });
          return alternative.exhaustive && !alternative.solutions.length;
        })
    )
      return { code: 'silk-global-constraint', cell, tile };
  }
  return { code: 'silk-wire-constraint' };
}
export const silkMillHint = (level, moves, options) =>
  silkMillDeduction(level, moves, options).code;

function rng(seed) {
  let s = Number(seed) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const randomInt = (random, n) => Math.floor(random() * n);
function shuffled(random, array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(random, i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export const SILK_SIZES = {
  easy: [3, 3],
  medium: [4, 3],
  hard: [4, 4],
  expert: [5, 4],
  extreme: [5, 5]
};
const mirrorRange = {
  easy: [0, 0],
  medium: [1, 3],
  hard: [4, 6],
  expert: [6, 9],
  extreme: [9, 12]
};
const minOpenMirror = { easy: 0, medium: 1, hard: 2, expert: 3, extreme: 4 };
const minOpen = { easy: 4, medium: 6, hard: 8, expert: 10, extreme: 12 };

function layout(w, h, mirrorCount, random) {
  const count = w * h,
    graph = geometry(w, h),
    indices = Array.from({ length: count }, (_, i) => i);
  for (let attempt = 0; attempt < 100; attempt++) {
    const mirror = new Set(shuffled(random, indices).slice(0, mirrorCount));
    const solution = indices.map((i) => (mirror.has(i) ? 3 : randomInt(random, 2) + 1));
    if (!solution.includes(1) || !solution.includes(2)) continue;
    const network = paths(graph);
    if (!solution.every((tile, i) => network.tile(graph.cells[i], tile))) continue;
    const roots = [...new Set(graph.margin.map(network.root))];
    const labels = shuffled(
        random,
        roots.map((_, i) => 1 + (i % 3))
      ),
      byRoot = new Map(roots.map((r, i) => [r, labels[i]]));
    const boundary = graph.margin.map((edge) => byRoot.get(network.root(edge)));
    return { solution, inp: boundary.slice(0, w + h), out: boundary.slice(w + h) };
  }
  return null;
}

export function generateSilkMill(seed, difficulty = 'medium') {
  const [w, h] = SILK_SIZES[difficulty] ?? SILK_SIZES.medium,
    random = rng(seed),
    count = w * h;
  const tier = Object.hasOwn(mirrorRange, difficulty) ? difficulty : 'medium',
    range = mirrorRange[tier],
    minimum = minOpenMirror[tier];
  const indices = Array.from({ length: count }, (_, i) => i);
  // A proporção de curvas espelhadas orienta a geração, não a validação.
  // As peças abertas obrigatórias surgem da unicidade das pistas.
  for (let round = 0; round < 100; round++) {
    const mirrors = range[0] + randomInt(random, range[1] - range[0] + 1);
    const design = layout(w, h, mirrors, random);
    if (!design) continue;
    const { solution, inp, out } = design,
      tiles = tier === 'easy' ? [1, 2] : VALUES;
    const level = { w, h, inp, out, givens: {}, solution, kind: 'silkmill', tiles: tiles.slice() };
    const order = shuffled(random, indices),
      protectedMirrors = new Set(order.filter((i) => solution[i] === 3).slice(0, minimum));
    const canFix = (i) => !Object.hasOwn(level.givens, i) && !protectedMirrors.has(i);
    const initial =
      tier === 'easy'
        ? randomInt(random, 4) + 1
        : Math.max(1, Math.floor(count * 0.2) + randomInt(random, 3));
    for (const i of order.filter(canFix).slice(0, initial)) level.givens[i] = solution[i];
    for (let add = 0; add < count; add++) {
      const proof = solveSilkMill(level, {}, { limit: 2, budget: 5000 });
      if (proof.exhaustive && proof.solutions.length === 1) {
        // Reduz pistas redundantes até um limite adequado à faixa.
        for (const i of order.filter((i) => Object.hasOwn(level.givens, i))) {
          if (tier === 'easy' && Object.keys(level.givens).length <= initial) break;
          const value = level.givens[i];
          delete level.givens[i];
          const reduced = solveSilkMill(level, {}, { limit: 2, budget: 5000 });
          if (!reduced.exhaustive || reduced.solutions.length !== 1) level.givens[i] = value;
        }
        if (count - Object.keys(level.givens).length < minOpen[tier]) break;
        return level;
      }
      const alt = proof.solutions.find((s) => s.some((v, i) => v !== solution[i]));
      const next = order.find((i) => canFix(i) && (!alt || alt[i] !== solution[i]));
      if (next === undefined) break;
      level.givens[next] = solution[next];
    }
  }
  throw new Error('Não foi possível certificar um tear nesta semente.');
}

// Normaliza as oito simetrias geométricas, trocando as duas curvas quando
// refletimos apenas um eixo. Os nomes dos símbolos também são canônicos.
function canonical(level, board = true) {
  const { w, h, inp, out, givens = {}, solution } = level,
    signatures = [];
  const boundary = [
    ...Array.from({ length: w }, (_, c) => [0, c, 0, inp[c]]),
    ...Array.from({ length: h }, (_, r) => [r, 0, 3, inp[w + r]]),
    ...Array.from({ length: w }, (_, c) => [h - 1, c, 2, out[c]]),
    ...Array.from({ length: h }, (_, r) => [r, w - 1, 1, out[w + r]])
  ];
  for (const transpose of [false, true])
    for (const flipX of [false, true])
      for (const flipY of [false, true]) {
        const W = transpose ? h : w,
          H = transpose ? w : h;
        function point(r, c) {
          if (transpose) [r, c] = [c, r];
          return [flipY ? H - 1 - r : r, flipX ? W - 1 - c : c];
        }
        const transformTile = (v) => (flipX !== flipY && v !== 1 ? 5 - v : v);
        const mapped = Array(w * h);
        if (board) {
          const edges = Array(2 * (W + H));
          for (let [r, c, d, v] of boundary) {
            [r, c] = point(r, c);
            if (transpose) d = [3, 2, 1, 0][d];
            if (flipX) d = [0, 3, 2, 1][d];
            if (flipY) d = [2, 1, 0, 3][d];
            edges[d === 0 ? c : d === 3 ? W + r : d === 2 ? W + H + c : 2 * W + H + r] = v;
          }
          const names = new Map();
          const symbols = edges.map((v) => {
            if (!names.has(v)) names.set(v, names.size + 1);
            return names.get(v);
          });
          for (const [i, v] of Object.entries(givens)) {
            const [r, c] = point(Math.floor(+i / w), +i % w);
            mapped[r * W + c] = transformTile(v);
          }
          signatures.push(JSON.stringify([W, H, symbols, mapped]));
        } else if (solution) {
          solution.forEach((v, i) => {
            const [r, c] = point(Math.floor(i / w), i % w);
            mapped[r * W + c] = transformTile(v);
          });
          signatures.push(JSON.stringify([W, H, mapped]));
        }
      }
  return signatures.sort()[0] ?? '';
}
export const silkMillFingerprint = (level) => canonical(level);
export const silkMillSolutionFingerprint = (level) => canonical(level, false);

export function silkMillEvidence(level) {
  const proof = solveSilkMill(level),
    moves = {},
    steps = [],
    fixed = Object.keys(level.givens).length;
  for (let i = 0; i < level.w * level.h; i++) {
    const hint = silkMillDeduction(level, moves);
    if (hint.cell === undefined) break;
    moves[hint.cell] = hint.tile;
    steps.push(hint.code);
  }
  const global = steps.filter((s) => s === 'silk-global-constraint').length,
    local = steps.length - global,
    open = level.w * level.h - fixed;
  const answer = proof.solutions[0] ?? [],
    mirrors = answer.filter((v) => v === 3).length,
    openMirrors = answer.filter((v, i) => v === 3 && !Object.hasOwn(level.givens, i)).length;
  const bends = answer.filter((v) => v === 2).length;
  const score =
    level.w * level.h * 100000000 +
    mirrors * 1000000 +
    global * 100000 +
    open * 1000 +
    bends * 50 +
    Math.min(49, proof.branches);
  return {
    unique: proof.exhaustive && proof.solutions.length === 1,
    solved: silkMillVictory(level, moves),
    nodes: proof.nodes,
    branches: proof.branches,
    deductions: proof.deductions,
    passes: proof.passes,
    fixed,
    open,
    local,
    global,
    mirrors,
    openMirrors,
    bends,
    score
  };
}
