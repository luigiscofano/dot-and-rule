import { readFileSync, writeFileSync } from 'node:fs';
import { generateTandem, generateSplitVote, generateInflow } from '../src/logic/generate.mjs';

import { generateMirror, generateBlackout } from '../src/logic/prints.mjs';

import { generateDeduction } from '../src/logic/deductions.mjs';

const reference = JSON.parse(readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url)));
const configurations = [
  ['01', generateMirror, [4211, 31726, 245106, 944211, 31657]],
  ['02', generateBlackout, [9751, 41352, 870149, 701935, 16157]],
  ['03', (...a) => generateDeduction('03',...a), [147,2952,43851,751935,91657]],
  ['06', generateInflow, [4491, 227585, 710125, 401946, 36157]],
  ['08', (...a) => generateDeduction('08',...a), [731,4163,27659,855823,624037]],
  ['25', (...a) => generateDeduction('25',...a), [477,9173,92451,672219,208617]],
  ['27', (...a) => generateDeduction('27',...a), [328,3347,11269,96517,848137]],
  ['28', generateTandem, [1873, 41767, 130573, 22861, 703001]],
  ['29', generateSplitVote, [3223, 72469, 109561, 169087, 884789]],
];
const difficulty = ['easy', 'easy', 'medium', 'medium', 'hard'];
const result = configurations.map(([id, generate, seeds]) => ({
  id,
  levels: reference.find(game => game.id === id).levels.flatMap(({originalLevel, data: value}, i) => {
    const {sol, g, sourceLevel, ...data} = value;
    const original = ['08','29'].includes(id)
      ? {...data, givens:Object.fromEntries(g.map(cell => [cell, sol[cell]]))}
      : ['03','27'].includes(id) ? {...data,count:sol.length}
      : ['01','28'].includes(id) ? {...data, g} : data;
    const seed = seeds[i];
    const generated = generate(seed, difficulty[i]);
    return [
      {number: originalLevel * 2 - 1, originalLevel, data: original},
      {number: originalLevel * 2, seed, difficulty: difficulty[i], ...generated, data: generated.level},
    ].map(({level, ...entry}) => entry);
  }),
}));
const output = new URL('../src/app/campaign.mjs', import.meta.url);
const content = 'export const campaign = ' + JSON.stringify(result, null, 2) + ';\n';
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== content) throw new Error('Campaign differs from its reproducible source');
} else writeFileSync(output, content);
