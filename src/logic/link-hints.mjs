import { coverPieces, seamCells } from './covers.mjs';
import {
  halfwayOptions,
  strideOptions,
  halfwayCanAddLink,
  halfwayLinksCross
} from './paired-routes.mjs';

const allCells = (l) => Array.from({ length: l.w * (l.h ?? l.w) }, (_, i) => i);
const pairKey = (a, b) => a + ':' + b;

function coverState(id, level, shapes) {
  const pieces = coverPieces(id, level);
  const byPair = new Map(pieces.map((piece) => [pairKey(piece.a, piece.b), piece]));
  const occupied = new Set(),
    placed = [];
  for (const [a, b] of Object.entries(shapes)) {
    const piece = byPair.get(pairKey(a, b));
    if (!piece || piece.cells.some((i) => occupied.has(i))) return null;
    piece.cells.forEach((i) => occupied.add(i));
    placed.push(piece);
  }
  const free = allCells(level).filter((i) => !occupied.has(i));
  const options = pieces.filter((p) => p.cells.every((i) => !occupied.has(i)));
  return { placed, free, options };
}

const neighborhoods = (keys, options, has) =>
  keys.map((key) => options.filter((option) => has(option, key)));
const contains = (piece, index) => piece.cells.includes(index);

export function seamsHint(level, shapes) {
  const state = coverState('13', level, shapes);
  if (!state) return 'seams-inconsistent';
  const { placed, free } = state;
  const blocks = level.c.map(([y, x, target]) => {
    const cells = seamCells(level.w, y, x);
    const inside = (p) => cells.includes(p.a) && cells.includes(p.b);
    return { inside, target, remaining: target - placed.filter(inside).length };
  });
  if (blocks.some(({ remaining }) => remaining < 0)) return 'seams-quota-conflict';
  const options = state.options.filter(
    (p) => !blocks.some((block) => block.remaining === 0 && block.inside(p))
  );
  const open = neighborhoods(free, options, contains);
  function maximumInternal(options) {
    if (!options.length) return 0;
    return options.some((p, i) =>
      options.slice(i + 1).some((q) => q.cells.every((cell) => !p.cells.includes(cell)))
    )
      ? 2
      : 1;
  }
  const bounds = blocks.map((block) => ({
    ...block,
    possible: maximumInternal(options.filter(block.inside))
  }));
  if (bounds.some(({ remaining, possible }) => remaining > possible)) return 'seams-quota-conflict';
  if (open.some((x) => !x.length)) return 'seams-isolated';
  if (bounds.some(({ remaining, possible }) => remaining > 0 && remaining === possible))
    return 'seams-quota-tight';
  if (blocks.some((block) => !block.remaining && state.options.some(block.inside)))
    return 'seams-quota-met';
  if (open.some((x) => x.length === 1)) return 'seams-only-edge';
  return 'seams-count';
}

export function perforateHint(level, shapes) {
  const state = coverState('22', level, shapes);
  if (!state) return 'perforate-inconsistent';
  const { free, options } = state;
  const domains = neighborhoods(free, options, contains);
  if (domains.some((x) => !x.length)) return 'perforate-uncovered';
  if (domains.some((x) => x.length === 1)) return 'perforate-single-cover';
  // Testa só a próxima peça: é excluída se deixar uma casa sem cobertura.
  if (
    options.some((p) =>
      domains.some(
        (domain, i) =>
          !p.cells.includes(free[i]) &&
          domain.every((q) => q.cells.some((cell) => p.cells.includes(cell)))
      )
    )
  )
    return 'perforate-compare';
  return 'perforate-edge';
}

export function strideHint(level, dots) {
  const route = [level.start, ...dots];
  const next = strideOptions(level, route);
  if (dots.length === level.c.length && route.length === level.points.length)
    return 'stride-complete';
  if (!next.length) return 'route-23-blocked';
  // Verifica duas distâncias seguintes, sem percorrer uma fase até a solução.
  function extendsLocally(path, budget) {
    if (!budget || path.length >= level.points.length) return true;
    return strideOptions(level, path).some((i) => extendsLocally([...path, i], budget - 1));
  }
  const remaining = next.filter((i) => extendsLocally([...route, i], 2));
  if (!remaining.length) return 'stride-local-blocked';
  if (remaining.length < next.length) return 'stride-local-choice';
  return next.length === 1 ? 'stride-single' : 'stride-future';
}

export function halfwayLinkHint(level, shapes) {
  const solid = new Set(level.solid),
    hollow = new Set(level.hollow),
    diamonds = new Set(level.c.map((_, i) => i)),
    placed = [];
  for (const [index, b] of Object.entries(shapes)) {
    const a = +index,
      option = halfwayOptions(level, a).find((option) => option.b === b);
    if (
      !solid.has(a) ||
      !hollow.has(b) ||
      !option ||
      !diamonds.has(option.diamond) ||
      !halfwayCanAddLink(level, placed, [a, b])
    )
      return 'halfway-conflict';
    solid.delete(a);
    hollow.delete(b);
    diamonds.delete(option.diamond);
    placed.push([a, b]);
  }
  const candidates = [...solid].flatMap((a) =>
    halfwayOptions(level, a)
      .filter(
        ({ b, diamond }) =>
          hollow.has(b) && diamonds.has(diamond) && halfwayCanAddLink(level, placed, [a, b])
      )
      .map((e) => ({ ...e, a }))
  );
  const ends = [
    ...neighborhoods([...solid], candidates, (e, a) => e.a === a),
    ...neighborhoods([...hollow], candidates, (e, b) => e.b === b)
  ];
  const middles = neighborhoods([...diamonds], candidates, (e, d) => e.diamond === d);
  const domains = [...ends, ...middles];
  if (domains.some((x) => !x.length)) return 'halfway-no-domain';
  if (ends.some((x) => x.length === 1)) return 'halfway-single-free';
  if (middles.some((x) => x.length === 1)) return 'halfway-single-midpoint';
  const collide = (x, y) =>
    x.a === y.a ||
    x.b === y.b ||
    x.diamond === y.diamond ||
    Boolean(level.noCrossings && halfwayLinksCross([x.a, x.b], [y.a, y.b], level.w));
  if (
    candidates.some((e) =>
      domains.some((domain) => !domain.includes(e) && domain.every((f) => collide(e, f)))
    )
  )
    return 'halfway-compare';
  return 'halfway-center';
}
