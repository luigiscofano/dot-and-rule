import { solveCrownwake, generateCrownwake } from '../logic/crownwake.mjs';
import { generateSilkMill } from '../logic/silkmill.mjs';
// As etapas utilizam o ciclo real de toques, do tabuleiro vazio até a conclusão.
const create = (entry) => {
  const { data: level, seed } = entry;
  const moves = level.solution.flatMap((v, i) =>
    Object.hasOwn(level.givens ?? {}, i)
      ? []
      : [{ moves: Array.from({ length: v }, () => ['cell', i]), focus: [i] }]
  );
  return { level, seed, steps: moves };
};
const crownExample = {
  type: 'crownwake',
  size: 8,
  w: 8,
  h: 1,
  crowns: 3,
  clues: [
    { edge: 1, value: 2 },
    { edge: 2, value: 3 }
  ]
};
crownExample.solution = solveCrownwake(crownExample)[0];
// Exemplo de três peças aprovado: as duas curvas espelhadas são necessárias.
const silkExample = {
  w: 3,
  h: 3,
  inp: [3, 3, 1, 3, 1, 2],
  out: [3, 2, 2, 2, 1, 1],
  givens: { 0: 2, 4: 2, 5: 1 },
  solution: [2, 3, 3, 1, 2, 1, 1, 2, 1],
  kind: 'silkmill',
  tiles: [1, 2, 3]
};
const silkEasyExample = generateSilkMill(347875, 'easy');
export const newTutorials = {
  '31': create({ seed: 347874, data: generateCrownwake(347874, 'easy').level }),
  '32': create({ seed: 'SM-EX-01', data: silkExample })
};
export function newRuleExample(id, variant = 0, silkEasy = false) {
  const level = id === '31' ? crownExample : silkEasy ? silkEasyExample : newTutorials[id].level,
    shapes = Object.fromEntries(
      level.solution.map((v, i) => [i, v]).filter(([i]) => !Object.hasOwn(level.givens ?? {}, i))
    );
  const bad = { ...shapes };
  let i = +Object.keys(bad)[variant],
    badFocus = [i];
  if (id === '31') {
    // Desloque uma coroa e mantenha a quantidade correta para ilustrar
    // especificamente um erro de comprimento, e não só de contagem.
    i = 0;
    const j = 1;
    bad[i] = 2;
    bad[j] = 1;
    badFocus = [i, j];
  } else bad[i] = (bad[i] % (silkEasy ? 2 : 3)) + 1;
  const session = (shapes) => ({
    board: { dots: [], notes: [], links: [], shapes },
    undo: [],
    redo: [],
    selected: null
  });
  return { level, good: session(shapes), bad: session(bad), focus: [i], badFocus };
}
