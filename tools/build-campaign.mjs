import { generateHistoricalSplitVote } from './split-vote-historical.mjs';
import { generateRings } from '../src/logic/rings.mjs';
import { generateCovers } from '../src/logic/covers.mjs';
import { generateRotation, misprintLevel } from '../src/logic/rotation-prints.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { generateTandem, generateInflow } from '../src/logic/generate.mjs';

import { generateMirror, generateBlackout } from '../src/logic/prints.mjs';

import { generateDeduction } from '../src/logic/deductions.mjs';

import { generatePlacement } from '../src/logic/placement.mjs';
import { generatePattern } from '../src/logic/pattern-grids.mjs';

import { generateRigid } from '../src/logic/rigid-line.mjs';
import { generateStride, generateHalfway } from '../src/logic/paired-routes.mjs';

import { generateTrail } from '../src/logic/trails.mjs';

const reference = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const configurations = [
  ['01', generateMirror, [10278608, 136623684, 23618368, 944211, 31657]],
  ['02', generateBlackout, [82157945, 41352, 870149, 701935, 16157]],
  [
    '03',
    (...a) => generateDeduction('03', ...a),
    [2761825116, 2165020945, 3539522568, 379706503, 4022721067]
  ],
  ['04', generateRigid, [385487396, 2857075423, 3061504606, 3118007264, 778541]],
  ['06', generateInflow, [2218450904, 2923162320, 50957616, 3649455185, 3579612767]],
  [
    '07',
    (...a) => generateCovers('07', ...a),
    [3458872105, 403819667, 1439305342, 503485223, 1686897423]
  ],
  [
    '08',
    (...a) => generateDeduction('08', ...a),
    [2540901008, 2422797621, 3797299244, 3052568548, 3652516337]
  ],
  ['10', (...a) => generateRotation('10', ...a), [1198683319, 389208276, 63315, 218277, 632809]],
  [
    '11',
    (...a) => generateTrail('11', ...a),
    [1098417407, 1894552690, 1050156438, 980314020, 3656331230]
  ],
  [
    '12',
    (...a) => generateRings('12', ...a),
    [1047613176, 1876715215, 438658410, 1802963891, 1195963578]
  ],
  [
    '13',
    (...a) => generateCovers('13', ...a),
    [1779851866, 4158061573, 2093377459, 1134021438, 3455728487]
  ],
  [
    '14',
    (...a) => generateRotation('14', ...a),
    [1019485546, 2383791027, 1515858873, 2344960912, 2364587908]
  ],
  [
    '17',
    (...a) => generatePlacement('17', ...a),
    [2261613802, 1839415676, 1212788367, 3297099477, 3888805577]
  ],
  [
    '20',
    (...a) => generateRings('20', ...a),
    [1061447732, 2482255871, 1705747584, 1908222314, 4267149710]
  ],
  [
    '21',
    (...a) => generatePattern('21', ...a),
    [3328531197, 1051358309, 3405451785, 1212353664, 1011409755]
  ],
  [
    '22',
    (...a) => generateCovers('22', ...a),
    [2138648195, 1714495616, 51331, 1014116983, 3335693741]
  ],
  ['23', generateStride, [455801516, 2355310439, 2888559428, 3091034158, 2906231971]],
  ['24', generateHalfway, [4229752884, 672463760, 818435832, 7006336, 984034900]],
  [
    '25',
    (...a) => generateDeduction('25', ...a),
    [3931592423, 771776358, 3160182207, 535569584, 3914307479]
  ],
  [
    '26',
    (...a) => generatePattern('26', ...a),
    [307218383, 2577237092, 2124068882, 2738232447, 629209093]
  ],
  [
    '27',
    (...a) => generateDeduction('27', ...a),
    [436834248, 3360443539, 3481690544, 3842287941, 3724184554]
  ],
  ['28', generateTandem, [3563399793, 3732907767, 771387122, 1839686080, 1933217873]],
  ['29', generateHistoricalSplitVote, [788035344, 3703402946, 1309899026, 944203558, 4246848077]]
];
const difficulty = ['easy', 'easy', 'medium', 'medium', 'hard'];
// Faixas intermediárias sob medida apenas na campanha, sem alterar as sementes aleatórias existentes.
const campaignOptions = {
  '26:2': { 'width': 3, 'tracks': 4 },
  '26:4': { 'width': 4, 'tracks': 7 },
  '26:6': { 'width': 5, 'tracks': 9 },
  '26:8': { 'width': 6, 'tracks': 12 },
  '26:10': { 'width': 7, 'tracks': 15 },

  '21:2': { 'width': 4, 'open': 8 },
  '21:4': { 'width': 5, 'open': 14 },
  '21:6': { 'width': 5, 'open': 21 },
  '21:8': { 'width': 7, 'open': 32 },
  '21:10': { 'width': 8, 'open': 44 },

  '20:2': { 'width': 6 },
  '20:4': { 'width': 6 },
  '20:6': { 'width': 10 },
  '20:8': { 'width': 12 },

  '14:2': { 'width': 3, 'clues': 10 },
  '14:4': { 'clues': 6 },
  '14:6': { 'width': 4, 'clues': 12 },
  '14:8': { 'width': 5, 'clues': 11 },
  '14:10': { 'width': 5, 'clues': 3 },

  '12:2': { 'clues': 11 },
  '12:4': { 'clues': 8 },
  '12:6': { 'clues': 7 },
  '12:8': { 'clues': 6 },
  '12:10': { 'clues': 4 },

  '28:2': { width: 4, regions: 3, minimumOpen: 4, targetOpen: 5 },
  '28:4': { width: 5, regions: 4, minimumOpen: 6, targetOpen: 8 },
  '28:6': { width: 7, regions: 7, minimumOpen: 10, targetOpen: 14 },
  '28:8': { width: 7, regions: 9, minimumOpen: 14, targetOpen: 18 },
  '28:10': { width: 8, regions: 13, minimumOpen: 19, targetOpen: 26 },
  '29:2': { width: 4, minimumOpen: 6, targetOpen: 7 },
  '29:4': { width: 4, minimumOpen: 10, targetOpen: 11 },
  '29:6': { width: 5, minimumOpen: 14, targetOpen: 16 },
  '29:8': { width: 6, minimumOpen: 24, targetOpen: 26 },
  '29:10': { width: 7, minimumOpen: 36, targetOpen: 39 },
  '03:2': { width: 4, minClues: 3, dotsCount: 3 },
  '03:4': { width: 5, minClues: 4, dotsCount: 3 },
  '03:6': { width: 5, minClues: 6, dotsCount: 4 },
  '03:8': { width: 6, minClues: 8, dotsCount: 4 },
  '03:10': { width: 6, minClues: 10, dotsCount: 5 },
  '08:2': { width: 4, minClues: 5 },
  '08:4': { width: 4, minClues: 4 },
  '08:6': { width: 5, minClues: 5 },
  '08:8': { width: 7, minClues: 10 },
  '08:10': { width: 8, minClues: 8 },
  '25:2': { width: 3, minClues: 4 },
  '25:4': { width: 4, minClues: 7 },
  '25:6': { width: 5, minClues: 12 },
  '25:8': { width: 6, minClues: 17 },
  '25:10': { width: 7, minClues: 24 },
  '27:2': { width: 3, minClues: 3, dotsCount: 2 },
  '27:4': { width: 4, minClues: 4, dotsCount: 3 },
  '27:6': { width: 5, minClues: 9, dotsCount: 4 },
  '27:8': { width: 5, minClues: 11, dotsCount: 6 },
  '27:10': { width: 6, minClues: 10, dotsCount: 7 },
  '06:2': { 'width': 3, 'height': 3, 'extra': 3, 'clues': 2 },
  '06:4': { 'width': 4, 'height': 3, 'extra': 3, 'clues': 5 },
  '06:6': { 'width': 4, 'height': 4, 'extra': 3, 'clues': 5 },
  '06:8': { 'width': 5, 'height': 4, 'extra': 8, 'clues': 5 },
  '06:10': { 'width': 6, 'height': 5, 'extra': 10, 'clues': 6 },
  '07:2': { 'width': 3 },
  '07:4': { 'width': 4 },
  '07:6': { 'width': 5 },
  '07:8': { 'width': 7 },
  '07:10': { 'width': 8 },

  '13:2': { width: 6, height: 2, removalTrials: 2 },
  '13:4': { width: 4, height: 4 },
  '13:8': { width: 6, height: 6, removalTrials: 10 },
  '13:10': { width: 6, height: 6, removalTrials: 19 },
  '22:2': { width: 4, rectangles: 5 },
  '22:4': { width: 5, rectangles: 5 },
  '22:8': { width: 7, rectangles: 10 },
  '22:10': { width: 8, rectangles: 14 },
  '23:4': { width: 4, points: 7 },
  '23:6': { width: 6, points: 11 },
  '23:8': { width: 7, points: 14 },
  '23:10': { width: 8, points: 18 },
  '24:4': { width: 4, pairs: 5 },
  '24:6': { width: 6, pairs: 9 },
  '24:8': { width: 6, pairs: 10 },
  '24:10': { width: 8, pairs: 15 },
  '04:2': { width: 5, height: 3, stripes: 4 },
  '04:4': { width: 6, height: 5, stripes: 8 },
  '04:6': { width: 7, height: 5, stripes: 8 },
  '04:8': { width: 7, height: 6, stripes: 8 },
  '17:2': { size: 4, clues: 5 },
  '17:4': { size: 5, clues: 6 },
  '17:6': { size: 6, clues: 6 },
  '17:8': { size: 7, clues: 10 },
  '17:10': { size: 8, clues: 12 },
  '01:8': { width: 7, count: 11 },
  '10:8': { width: 6 },
  '11:2': { width: 4, steps: 5 },
  '11:4': { width: 5, steps: 8 },
  '11:6': { width: 6, steps: 12 },
  '11:8': { width: 7, steps: 16 },
  '11:10': { width: 8, steps: 23 }
};
const revisedEntries = new Set([
  '26:2',
  '26:4',
  '26:6',
  '26:8',
  '26:10',
  '21:2',
  '21:4',
  '21:6',
  '21:8',
  '21:10',
  '19:2',
  '19:4',
  '19:6',
  '19:8',
  '19:10',
  '20:2',
  '20:4',
  '20:6',
  '20:8',
  '20:10',
  '14:2',
  '14:4',
  '14:6',
  '14:8',
  '14:10',
  '12:2',
  '12:4',
  '12:6',
  '12:8',
  '12:10',

  '28:2',
  '28:4',
  '28:6',
  '28:8',
  '28:10',
  '29:2',
  '29:4',
  '29:6',
  '29:8',
  '29:10',

  '03:2',
  '03:4',
  '03:6',
  '03:8',
  '03:10',
  '08:2',
  '08:4',
  '08:6',
  '08:8',
  '08:10',
  '25:2',
  '25:4',
  '25:6',
  '25:8',
  '25:10',
  '27:2',
  '27:4',
  '27:6',
  '27:8',
  '27:10',
  '06:2',
  '06:4',
  '06:6',
  '06:8',
  '06:10',
  '07:2',
  '07:4',
  '07:6',
  '07:8',
  '07:10',
  '01:2',
  '01:4',
  '01:6',
  '01:8',
  '02:2',
  '10:2',
  '10:4',
  '10:8',
  '05:2',
  '05:4',
  '05:6',
  '05:8',
  '05:10',
  '11:2',
  '11:4',
  '11:6',
  '11:8',
  '11:10',
  '18:2',
  '18:4',
  '18:6',
  '18:8',
  '18:10',
  '04:2',
  '04:4',
  '04:6',
  '04:8',
  '09:2',
  '09:4',
  '09:8',
  '16:10',
  '16:2',
  '16:4',
  '16:6',
  '16:8',
  '17:10',
  '17:2',
  '17:4',
  '17:6',
  '17:8',
  '13:2',
  '13:4',
  '13:6',
  '13:8',
  '13:10',
  '22:2',
  '22:4',
  '22:8',
  '22:10',
  '23:2',
  '23:4',
  '23:6',
  '23:8',
  '23:10',
  '24:2',
  '24:4',
  '24:6',
  '24:8',
  '24:10'
]);
const result = configurations.map(([id, generate, seeds]) => ({
  id,
  levels: reference
    .find((game) => game.id === id)
    .levels.flatMap(({ originalLevel, data: value }, i) => {
      const { sol, g, sourceLevel, ...data } = value;
      const original =
        id === '22'
          ? {
              ...data,
              solid: sol.map((pair) => pair[0]).sort((a, b) => a - b),
              hollow: sol.map((pair) => pair[1]).sort((a, b) => a - b)
            }
          : id === '10'
            ? misprintLevel(value)
            : id === '23'
              ? { ...data, start: sol[0], points: [...sol].sort((a, b) => a - b) }
              : id === '24'
                ? {
                    ...data,
                    solid: sol.map((p) => p[0]).sort((a, b) => a - b),
                    hollow: sol.map((p) => p[1]).sort((a, b) => a - b)
                  }
                : ['08', '19', '21', '29'].includes(id)
                  ? { ...data, givens: Object.fromEntries(g.map((cell) => [cell, sol[cell]])) }
                  : ['03', '27'].includes(id)
                    ? { ...data, count: sol.length }
                    : ['01', '09', '16', '17', '26', '28'].includes(id)
                      ? { ...data, ...(g === undefined ? {} : { g }) }
                      : data;
      const seed = seeds[i];
      const key = id + ':' + originalLevel * 2;
      const options = campaignOptions[key];
      const generated = generate(seed, difficulty[i], options);
      return [
        { number: originalLevel * 2 - 1, originalLevel, data: original },
        {
          number: originalLevel * 2,
          seed,
          difficulty: difficulty[i],
          ...(revisedEntries.has(key) ? { revision: 2 } : {}),
          ...(options ? { options } : {}),
          ...generated,
          data: generated.level
        }
      ].map(({ level, ...entry }) => entry);
    })
}));
const backbeat = JSON.parse(
  readFileSync(new URL('../docs/edition/30-backbeat/campaign-source.json', import.meta.url))
);
result.push({ id: '30', levels: backbeat });
const output = new URL('../src/app/campaign.mjs', import.meta.url);
const content =
  "import {crownwakeCampaign} from './campaign-crownwake.mjs';\nimport {silkMillCampaign} from './campaign-silkmill.mjs';\nexport const campaign = " +
  JSON.stringify(result, null, 2).replace(
    '[\n',
    '[\n  {id:"31",levels:crownwakeCampaign},\n  {id:"32",levels:silkMillCampaign},\n'
  ) +
  ';\n';
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== content)
    throw new Error('Campaign differs from its reproducible source');
} else writeFileSync(output, content);
