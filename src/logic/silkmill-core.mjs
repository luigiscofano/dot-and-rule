// Modelo e operações compartilhadas pelo motor.

// Tear: todo fio conecta duas pontas iguais da borda, sem direção, sem
// mistura e sem ciclos internos. Os números identificam símbolos e peças.
export const VALUES = [1, 2, 3];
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

export function normalize(level, moves = {}) {
  const {
    w: width,
    h: height,
    inp: inputSymbols,
    out: outputSymbols,
    givens = {},
    tiles = VALUES
  } = level;
  if (
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width < 1 ||
    height < 1 ||
    width * height > 100 ||
    inputSymbols?.length !== width + height ||
    outputSymbols?.length !== width + height ||
    [...inputSymbols, ...outputSymbols].some((value) => !VALUES.includes(value)) ||
    !Array.isArray(tiles) ||
    !tiles.length ||
    new Set(tiles).size !== tiles.length ||
    tiles.some((value) => !VALUES.includes(value))
  )
    return null;
  const placed = Array(width * height).fill(0);
  for (const [index, value] of Object.entries(givens)) {
    if (
      !Number.isInteger(+index) ||
      +index < 0 ||
      +index >= placed.length ||
      !tiles.includes(value)
    )
      return null;
    placed[index] = value;
  }
  for (const [index, value] of Object.entries(moves)) {
    if (value === 0 || value === undefined || value === null) continue;
    if (
      !Number.isInteger(+index) ||
      +index < 0 ||
      +index >= placed.length ||
      !tiles.includes(value) ||
      (placed[index] && placed[index] !== value)
    )
      return null;
    placed[index] = value;
  }
  return { w: width, h: height, inp: inputSymbols, out: outputSymbols, givens, tiles, placed };
}

// Uma aresta interna é compartilhada pelas duas células; cada margem é
// um vértice de grau um, rotulado com o símbolo que não pode mudar.
export function geometry(width, height) {
  const value = (rowIndex, columnIndex) => rowIndex * width + columnIndex;
  const offset = width * (height + 1),
    x = (rowIndex, columnIndex) => offset + rowIndex * (width + 1) + columnIndex;
  const cells = Array.from({ length: width * height }, (_, index) => {
    const rowIndex = Math.floor(index / width),
      columnIndex = index % width;
    return [
      value(rowIndex, columnIndex),
      x(rowIndex, columnIndex + 1),
      value(rowIndex + 1, columnIndex),
      x(rowIndex, columnIndex)
    ];
  });
  const top = Array.from({ length: width }, (_, columnIndex) => value(0, columnIndex)),
    left = Array.from({ length: height }, (_, rowIndex) => x(rowIndex, 0)),
    bottom = Array.from({ length: width }, (_, columnIndex) => value(height, columnIndex)),
    right = Array.from({ length: height }, (_, rowIndex) => x(rowIndex, width));
  return {
    cells,
    margin: [...top, ...left, ...bottom, ...right],
    count: offset + height * (width + 1)
  };
}

// União reversível de caminhos incompletos. A cada união é proibido fechar
// um circuito, conectar rótulos diferentes ou absorver uma terceira ponta.
export function paths(graph, labels = []) {
  const parent = Int16Array.from({ length: graph.count }, (_, index) => index);
  const size = new Uint16Array(graph.count).fill(1),
    symbols = new Uint8Array(graph.count),
    ends = new Uint8Array(graph.count);
  for (const [index, edge] of graph.margin.entries()) {
    symbols[edge] = labels[index] ?? 0;
    ends[edge] = 1;
  }
  const log = [];
  function root(edge) {
    while (parent[edge] !== edge) edge = parent[edge];
    return edge;
  }
  function join(first, second) {
    first = root(first);
    second = root(second);
    if (
      first === second ||
      (symbols[first] && symbols[second] && symbols[first] !== symbols[second]) ||
      ends[first] + ends[second] > 2
    )
      return false;
    if (size[first] < size[second]) [first, second] = [second, first];
    log.push([first, second, size[first], symbols[first], ends[first]]);
    parent[second] = first;
    size[first] += size[second];
    symbols[first] ||= symbols[second];
    ends[first] += ends[second];
    return true;
  }
  function rollback(checkpoint) {
    while (log.length > checkpoint) {
      const [first, second, s, value, count] = log.pop();
      parent[second] = second;
      size[first] = s;
      symbols[first] = value;
      ends[first] = count;
    }
  }
  function tile(cell, t) {
    const checkpoint = log.length;
    for (const [first, second] of PAIRS[t])
      if (!join(cell[first], cell[second])) {
        rollback(checkpoint);
        return false;
      }
    return true;
  }
  function legal(cell, tiles) {
    const checkpoint = log.length,
      result = [];
    for (const value of tiles)
      if (tile(cell, value)) {
        result.push(value);
        rollback(checkpoint);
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

export function model(level, moves, editableTiles) {
  const data = normalize(level, moves);
  if (!data) return null;
  const {
      w: width,
      h: height,
      inp: inputSymbols,
      out: outputSymbols,
      placed,
      tiles,
      givens
    } = data,
    graph = geometry(width, height),
    network = paths(graph, [...inputSymbols, ...outputSymbols]);
  const allowed = editableTiles ? tiles.filter((value) => editableTiles.includes(value)) : tiles;
  if (
    placed.some(
      (value, index) => value && !Object.hasOwn(givens, index) && !allowed.includes(value)
    )
  )
    return null;
  for (let index = 0; index < placed.length; index++)
    if (placed[index] && !network.tile(graph.cells[index], placed[index])) return null;
  return { ...data, graph, network, allowed };
}
