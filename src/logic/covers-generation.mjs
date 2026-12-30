// Geração determinística de fases e parâmetros de dificuldade.
import { difficultyIndex, range, seeded, shuffle } from './generate.mjs';
import { orthogonal } from './search.mjs';
import { area, underpassTerms, seamCells, seamCount, solveCovers } from './covers-core.mjs';

function makeUnderpass(width, random) {
  const level = { w: width, h: width, c: {} },
    all = range(width * width),
    shapes = all.map(() => random(2));
  // Um conjunto aleatório de pistas cresce até cobrir as casas sem vizinha numerada.
  const picked = new Set(shuffle(all, random).slice(0, Math.ceil(all.length * 0.28)));
  const adjacent = (index, otherIndex) => orthogonal(index, otherIndex, width);
  for (const index of all)
    if (!picked.has(index) && ![...picked].some((otherIndex) => adjacent(index, otherIndex)))
      picked.add(index);
  for (const index of [...picked].sort((first, second) => first - second)) level.c[index] = 0;
  for (const index of picked)
    level.c[index] = underpassTerms(level, index).filter(
      ([otherIndex, second]) => shapes[otherIndex] === second
    ).length;
  return level;
}
function makeSeams(width, height, random) {
  const level = { w: width, h: height, c: [] };
  const pairs = range(height / 2).flatMap((y) =>
    range(width / 2).flatMap((x) => {
      const index = 2 * y * width + 2 * x;
      return random(2)
        ? [
            [index, index + 1],
            [index + width, index + width + 1]
          ]
        : [
            [index, index + width],
            [index + 1, index + width + 1]
          ];
    })
  );
  for (let count = 0; count < 5 * width * height; count++) {
    const y = random(height - 1),
      x = random(width - 1),
      cells = seamCells(width, y, x);
    const inside = pairs.filter((p) => p.every((index) => cells.includes(index)));
    if (inside.length !== 2) continue;
    const [first, second, c, d] = cells;
    for (const p of inside) pairs.splice(pairs.indexOf(p), 1);
    pairs.push(
      ...(inside[0][1] - inside[0][0] === 1
        ? [
            [first, c],
            [second, d]
          ]
        : [
            [first, second],
            [c, d]
          ])
    );
  }
  level.c = range(height - 1).flatMap((y) =>
    range(width - 1).map((x) => [y, x, seamCount(width, pairs, y, x)])
  );
  return level;
}
function makePerforate(width, random, rectangles = width + 2) {
  const boxes = [{ x: 0, y: 0, w: width, h: width }];
  for (let count = 0; count < width * 2; count++) {
    const choices = boxes.filter(
      ({ w: width, h: height }) =>
        width * height >= 4 &&
        ((height === 1 && width >= 4) || (width === 1 && height >= 4) || (width > 1 && height > 1))
    );
    if (!choices.length || boxes.length >= rectangles) break;
    const second = choices[random(choices.length)];
    const axes = [
      ...(second.w >= (second.h === 1 ? 4 : 2) ? ['w'] : []),
      ...(second.h >= (second.w === 1 ? 4 : 2) ? ['h'] : [])
    ];
    const first = axes[random(axes.length)],
      min = (first === 'w' ? second.h : second.w) === 1 ? 2 : 1;
    const cut = min + random(second[first] - 2 * min + 1),
      p = first === 'w' ? 'x' : 'y';
    boxes.splice(
      boxes.indexOf(second),
      1,
      { ...second, [first]: cut },
      { ...second, [first]: second[first] - cut, [p]: second[p] + cut }
    );
  }
  const solid = [],
    hollow = [];
  for (const second of boxes) {
    const x = random(2),
      y = random(2);
    const corners = [
      (second.y + y * (second.h - 1)) * width + second.x + x * (second.w - 1),
      (second.y + (1 - y) * (second.h - 1)) * width + second.x + (1 - x) * (second.w - 1)
    ];
    solid.push(corners[0]);
    hollow.push(corners[1]);
  }
  return {
    w: width,
    solid: solid.sort((first, second) => first - second),
    hollow: hollow.sort((first, second) => first - second)
  };
}
export function generateCovers(
  id,
  seed,
  difficulty,
  { width, height, removalTrials, rectangles } = {}
) {
  const rank = difficultyIndex(difficulty),
    random = seeded(seed);
  for (let count = 0; count < 400; count++) {
    const level =
      id === '07'
        ? makeUnderpass(width ?? [4, 5, 6][rank], random)
        : id === '13'
          ? makeSeams(width ?? [4, 6, 8][rank], height ?? [4, 4, 6][rank], random)
          : makePerforate(width ?? [4, 6, 8][rank], random, rectangles);
    if (solveCovers(id, level).length !== 1) continue;
    if (id === '13') {
      const trials = shuffle(level.c, random).slice(0, removalTrials ?? [4, 12, 26][rank]);
      for (const clue of trials) {
        const c = level.c.filter((x) => x !== clue);
        if (solveCovers(id, { ...level, c }).length === 1) level.c = c;
      }
    }
    return {
      level: level,
      evidence: {
        cells: area(level),
        clues: level.c ? Object.keys(level.c).length : level.solid.length,
        unique: true
      }
    };
  }
  throw new Error('Could not generate a unique coverage puzzle');
}
