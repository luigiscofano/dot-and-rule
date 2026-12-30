import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import { orthogonal } from './search.mjs';

export const coverIds = ['07', '13', '22'];
const area = (l) => l.w * (l.h ?? l.w);
export const underpassTerms = (l, i) =>
  [i - 1, i + 1, i - l.w, i + l.w]
    .filter((j) => j >= 0 && j < area(l) && orthogonal(i, j, l.w) && !Object.hasOwn(l.c, j))
    .map((j) => [j, +(Math.abs(j - i) === l.w)]);
export const underpassClue = (l, shapes, i) => {
  const terms = underpassTerms(l, i);
  return {
    count: terms.filter(([j, v]) => shapes[j] === v).length,
    open: terms.filter(([j]) => shapes[j] === undefined).length
  };
};
const blank = (l) => range(area(l)).filter((i) => !Object.hasOwn(l.c, i));

function solveUnderpass(l, placed, limit) {
  const cells = blank(l),
    equations = Object.entries(l.c).map(([i, n]) => [underpassTerms(l, +i), n]);
  if (Object.entries(placed).some(([j, v]) => !cells.includes(+j) || ![0, 1].includes(v)))
    return [];
  const result = [];
  function search(input) {
    if (result.length >= limit) return;
    let changed = true;
    const value = { ...input };
    while (changed) {
      changed = false;
      for (const [terms, n] of equations) {
        const open = terms.filter(([j]) => value[j] === undefined);
        const missing = n - terms.filter(([j, v]) => value[j] === v).length;
        if (missing < 0 || missing > open.length) return;
        if (open.length && (missing === 0 || missing === open.length)) {
          for (const [j, v] of open) value[j] = missing ? v : 1 - v;
          changed = true;
        }
      }
    }
    const j = cells.find((i) => value[i] === undefined);
    if (j === undefined) {
      result.push(value);
      return;
    }
    for (const v of [0, 1]) search({ ...value, [j]: v });
  }
  search(placed);
  return result;
}

export const rect = (w, a, b) => {
  const x = Math.min(a % w, b % w),
    y = Math.min(Math.floor(a / w), Math.floor(b / w));
  return {
    x,
    y,
    w: Math.abs((a % w) - (b % w)) + 1,
    h: Math.abs(Math.floor(a / w) - Math.floor(b / w)) + 1
  };
};
const boxCells = (w, b) =>
  range(b.h).flatMap((y) => range(b.w).map((x) => (b.y + y) * w + b.x + x));
export const seamCells = (w, y, x) => [
  y * w + x,
  y * w + x + 1,
  (y + 1) * w + x,
  (y + 1) * w + x + 1
];
export const seamCount = (w, pairs, y, x) => {
  const cells = seamCells(w, y, x);
  return pairs.filter(([a, b]) => cells.includes(a) && cells.includes(b)).length;
};
function pieces(id, l) {
  if (id === '13') {
    return range(area(l)).flatMap((a) =>
      [a + 1, a + l.w]
        .filter((b) => b < area(l) && orthogonal(a, b, l.w))
        .map((b) => ({ a, b, cells: [a, b] }))
    );
  }
  const marks = new Set([...l.solid, ...l.hollow]);
  return l.solid.flatMap((a) =>
    l.hollow.flatMap((b) => {
      const cells = boxCells(l.w, rect(l.w, a, b));
      return cells.filter((i) => marks.has(i)).length === 2 ? [{ a, b, cells }] : [];
    })
  );
}
function solveCover(id, l, placed, limit) {
  const all = pieces(id, l),
    active = Array(area(l)).fill(false),
    result = [];
  const byCell = active.map((_, i) => all.filter((p) => p.cells.includes(i)));
  const fit = (p) => p.cells.every((i) => !active[i]);
  const add = (p, occupied) =>
    p.cells.forEach((i) => {
      active[i] = occupied;
    });
  const initial = [];
  for (const [a, b] of Object.entries(placed)) {
    const p = all.find((p) => p.a === +a && p.b === b);
    if (!p || !fit(p)) return [];
    add(p, true);
    initial.push(p);
  }
  const blocks = id === '13' ? l.c.map(([y, x, n]) => [seamCells(l.w, y, x), n]) : [];
  function search(chosen) {
    if (result.length >= limit) return;
    // Só contam pares completos; casas não ocupadas dão um limite superior seguro.
    for (const [cells, n] of blocks) {
      const count = chosen.filter((p) => cells.includes(p.a) && cells.includes(p.b)).length;
      if (count > n || count + Math.floor(cells.filter((i) => !active[i]).length / 2) < n) return;
    }
    let options;
    for (const i of range(active.length)) {
      if (active[i]) continue;
      const available = byCell[i].filter(fit);
      if (!available.length) return;
      if (!options || options.length > available.length) options = available;
    }
    if (!options) {
      result.push(Object.fromEntries(chosen.map(({ a, b }) => [a, b])));
      return;
    }
    for (const p of options) {
      add(p, true);
      chosen.push(p);
      search(chosen);
      chosen.pop();
      add(p, false);
      if (result.length >= limit) return;
    }
  }
  search(initial);
  return result;
}

export function solveCovers(id, l, { placed = {}, limit = 2 } = {}) {
  return id === '07' ? solveUnderpass(l, placed, limit) : solveCover(id, l, placed, limit);
}
export function coversWon(id, l, shapes) {
  if (id === '07')
    return (
      Object.keys(shapes).length === blank(l).length && solveUnderpass(l, shapes, 1).length === 1
    );
  const covered = Object.entries(shapes).reduce((n, [a, b]) => {
    if (id === '13') return n + 2;
    const bounds = rect(l.w, +a, b);
    return n + bounds.w * bounds.h;
  }, 0);
  return covered === area(l) && solveCover(id, l, shapes, 1).length === 1;
}
export function coversHint(id, l, shapes) {
  if (!solveCovers(id, l, { placed: shapes, limit: 1 }).length) return 'cover-conflict';
  if (id === '07') {
    const open = Object.keys(l.c).map((i) => [l.c[i], underpassClue(l, shapes, +i)]);
    if (open.some(([target, { count, open }]) => open && target === count)) return 'underpass-full';
    if (open.some(([target, { count, open }]) => open && target === count + open))
      return 'underpass-all';
    return 'underpass-share';
  }
  if (id === '13') return l.c.some(([, , n]) => n === 0 || n === 2) ? 'seams-edge' : 'seams-count';
  return 'perforate-edge';
}
export function chooseCoverPair(id, l, selected, i, shapes, { free = false } = {}) {
  const a = id === '22' ? (l.solid.includes(selected) ? selected : i) : Math.min(selected, i);
  const b = a === selected ? i : selected;
  const piece = pieces(id, l).find((p) => p.a === a && p.b === b);
  if (!piece) return { error: id === '13' ? 'seams-neighbor' : 'perforate-rect' };
  if (
    Object.entries(shapes).some(([j, k]) =>
      piece.cells.some((cell) =>
        id === '13' ? cell === +j || cell === k : boxCells(l.w, rect(l.w, +j, k)).includes(cell)
      )
    )
  )
    return { error: 'cover-overlap' };
  const next = { ...shapes, [a]: b };
  return free || solveCovers(id, l, { placed: next, limit: 1 }).length
    ? { next }
    : { error: 'cover-conflict' };
}

// Arrasto só cria peças entre duas marcas livres de tipos opostos. Uma
// soltura inválida não é um toque: não seleciona nem remove uma peça.
export function perforateDragPair(level, shapes, from, to, { free = false } = {}) {
  const opposite =
    (level.solid.includes(from) && level.hollow.includes(to)) ||
    (level.hollow.includes(from) && level.solid.includes(to));
  if (
    !opposite ||
    Object.entries(shapes).some(([a, b]) => [from, to].includes(+a) || [from, to].includes(b))
  )
    return null;
  return chooseCoverPair('22', level, from, to, shapes, { free });
}

function makeUnderpass(w, random) {
  const level = { w, h: w, c: {} },
    all = range(w * w),
    shapes = all.map(() => random(2));
  // Um conjunto aleatório de pistas cresce até cobrir as casas sem vizinha numerada.
  const picked = new Set(shuffle(all, random).slice(0, Math.ceil(all.length * 0.28)));
  const adjacent = (i, j) => orthogonal(i, j, w);
  for (const i of all)
    if (!picked.has(i) && ![...picked].some((j) => adjacent(i, j))) picked.add(i);
  for (const i of [...picked].sort((a, b) => a - b)) level.c[i] = 0;
  for (const i of picked)
    level.c[i] = underpassTerms(level, i).filter(([j, b]) => shapes[j] === b).length;
  return level;
}
function makeSeams(w, h, random) {
  const l = { w, h, c: [] };
  const pairs = range(h / 2).flatMap((y) =>
    range(w / 2).flatMap((x) => {
      const i = 2 * y * w + 2 * x;
      return random(2)
        ? [
            [i, i + 1],
            [i + w, i + w + 1]
          ]
        : [
            [i, i + w],
            [i + 1, i + w + 1]
          ];
    })
  );
  for (let n = 0; n < 5 * w * h; n++) {
    const y = random(h - 1),
      x = random(w - 1),
      cells = seamCells(w, y, x);
    const inside = pairs.filter((p) => p.every((i) => cells.includes(i)));
    if (inside.length !== 2) continue;
    const [a, b, c, d] = cells;
    for (const p of inside) pairs.splice(pairs.indexOf(p), 1);
    pairs.push(
      ...(inside[0][1] - inside[0][0] === 1
        ? [
            [a, c],
            [b, d]
          ]
        : [
            [a, b],
            [c, d]
          ])
    );
  }
  l.c = range(h - 1).flatMap((y) => range(w - 1).map((x) => [y, x, seamCount(w, pairs, y, x)]));
  return l;
}
function makePerforate(w, random, rectangles = w + 2) {
  const boxes = [{ x: 0, y: 0, w, h: w }];
  for (let n = 0; n < w * 2; n++) {
    const choices = boxes.filter(
      ({ w, h }) => w * h >= 4 && ((h === 1 && w >= 4) || (w === 1 && h >= 4) || (w > 1 && h > 1))
    );
    if (!choices.length || boxes.length >= rectangles) break;
    const b = choices[random(choices.length)];
    const axes = [
      ...(b.w >= (b.h === 1 ? 4 : 2) ? ['w'] : []),
      ...(b.h >= (b.w === 1 ? 4 : 2) ? ['h'] : [])
    ];
    const a = axes[random(axes.length)],
      min = (a === 'w' ? b.h : b.w) === 1 ? 2 : 1;
    const cut = min + random(b[a] - 2 * min + 1),
      p = a === 'w' ? 'x' : 'y';
    boxes.splice(
      boxes.indexOf(b),
      1,
      { ...b, [a]: cut },
      { ...b, [a]: b[a] - cut, [p]: b[p] + cut }
    );
  }
  const solid = [],
    hollow = [];
  for (const b of boxes) {
    const x = random(2),
      y = random(2);
    const corners = [
      (b.y + y * (b.h - 1)) * w + b.x + x * (b.w - 1),
      (b.y + (1 - y) * (b.h - 1)) * w + b.x + (1 - x) * (b.w - 1)
    ];
    solid.push(corners[0]);
    hollow.push(corners[1]);
  }
  return { w, solid: solid.sort((a, b) => a - b), hollow: hollow.sort((a, b) => a - b) };
}
export function generateCovers(
  id,
  seed,
  difficulty,
  { width, height, removalTrials, rectangles } = {}
) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed);
  for (let n = 0; n < 400; n++) {
    const l =
      id === '07'
        ? makeUnderpass(width ?? [4, 5, 6][rank], random)
        : id === '13'
          ? makeSeams(width ?? [4, 6, 8][rank], height ?? [4, 4, 6][rank], random)
          : makePerforate(width ?? [4, 6, 8][rank], random, rectangles);
    if (solveCovers(id, l).length !== 1) continue;
    if (id === '13') {
      const trials = shuffle(l.c, random).slice(0, removalTrials ?? [4, 12, 26][rank]);
      for (const clue of trials) {
        const c = l.c.filter((x) => x !== clue);
        if (solveCovers(id, { ...l, c }).length === 1) l.c = c;
      }
    }
    return {
      level: l,
      evidence: {
        cells: area(l),
        clues: l.c ? Object.keys(l.c).length : l.solid.length,
        unique: true
      }
    };
  }
  throw new Error('Could not generate a unique coverage puzzle');
}

// Os candidatos geométricos também fundamentam deduções locais da interface.
export { pieces as coverPieces };
