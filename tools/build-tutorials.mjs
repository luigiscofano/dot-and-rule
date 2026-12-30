import { solveBackbeat } from '../src/logic/backbeat.mjs';
import { games, getLevel } from '../src/app/session.mjs';
import { solveMirror, solveBlackout } from '../src/logic/prints.mjs';
import { solveDeduction } from '../src/logic/deductions.mjs';
import { solvePlacement } from '../src/logic/placement.mjs';
import { solveRigid } from '../src/logic/rigid-line.mjs';
import { solveTrail } from '../src/logic/trails.mjs';
import { solveInflow } from '../src/logic/inflow.mjs';
import { solveCovers } from '../src/logic/covers.mjs';
import { solveRotation } from '../src/logic/rotation-prints.mjs';
import { solveRings } from '../src/logic/rings.mjs';
import { solveGrid, solveTracks } from '../src/logic/pattern-grids.mjs';
import { solveStride, solveHalfway } from '../src/logic/paired-routes.mjs';
import { solveTandem } from '../src/logic/tandem.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';

import { readFile, writeFile } from 'node:fs/promises';
import { makeTutorialFrames } from '../src/app/tutorial-frames.mjs';
import { pulseTargets } from '../src/logic/rings.mjs';

const list = (arr) => arr.map((i) => ({ moves: [['cell', i]], focus: [i] }));
const pairs = (entries) =>
  entries.map(([a, b]) => ({
    moves: [
      ['cell', +a],
      ['cell', b]
    ],
    focus: [+a, b]
  }));
const marks = (v, g = {}) =>
  v.flatMap((shape, i) =>
    Object.hasOwn(g, i)
      ? []
      : [
          {
            moves: [
              ['cell', i],
              ['shape', shape]
            ],
            focus: [i]
          }
        ]
  );
const solved = (result) => result.solutions[0];

// As sementes são reservadas para demonstração. Jogadas exportadas são
// reexecutadas no motor normal; os solucionadores não alimentam as dicas.
function steps(id, l) {
  switch (id) {
    case '01':
      return list(solveMirror(l));
    case '02':
      return list(solveBlackout(l));
    case '03':
    case '27':
      return list(solved(solveDeduction(id, l)).flatMap((x, i) => (x ? [i] : [])));
    case '04':
      return list(solved(solveRigid(l)));
    case '05':
    case '11':
    case '18':
      return list(solved(solveTrail(id, l)).slice(1));
    case '06': {
      const links = solveInflow(l).links;
      const distance = (i) => (i === l.root ? 0 : 1 + distance(links[i]));
      return links
        .map((_, i) => i)
        .filter((i) => i !== l.root)
        .sort((a, b) => distance(a) - distance(b))
        .map((i, j) => ({
          moves: [...(j === 0 ? [['link', true]] : []), ['cell', i], ['cell', links[i]]],
          focus: [i, links[i]]
        }));
    }
    case '07': {
      const shapes = solveCovers(id, l)[0];
      return marks(
        Array.from({ length: l.w * l.h }, (_, i) => shapes[i]),
        l.c
      );
    }
    case '08':
    case '25':
      return marks(solved(solveDeduction(id, l)), l.givens);
    case '09':
    case '16':
    case '17':
      return list(solved(solvePlacement(id, l)).filter((i) => !l.g?.includes(i)));
    case '10':
      return [
        { moves: [['align', true]], focus: [] },
        ...list(solveRotation(id, l)[0].map((i, j) => j * l.w * l.w + i))
      ];
    case '12':
      return solveRings(id, l)[0].map((i) => ({
        moves: [['cell', i]],
        focus: [i, ...pulseTargets(i)]
      }));
    case '13':
    case '22':
      return pairs(Object.entries(solveCovers(id, l)[0]));
    case '14':
      return solveRotation(id, l)[0].flatMap((turns, i) =>
        Array.from({ length: turns }, () => ({ moves: [['cell', i]], focus: [i] }))
      );
    case '19':
    case '21':
      return marks(solved(solveGrid(id, l)), l.givens);
    case '20':
      return pairs(Object.entries(solveRings(id, l)[0]));
    case '23':
      return list(solved(solveStride(l)).slice(1));
    case '24':
      return pairs(solved(solveHalfway(l)));
    case '26':
      return list(solveTracks(l).solution);
    case '28':
      return list(
        solved(solveTandem(l))
          .flat()
          .filter((i) => !l.g.includes(i))
      );
    case '30':
      return marks(solved(solveBackbeat(l)), l.givens);
    case '29':
      return marks(solved(solveSplitVote(l)), l.givens);
    default:
      throw new Error(id);
  }
}

const tutorials = Object.fromEntries(
  games
    .filter(({ id }) => !['31', '32'].includes(id))
    .map(({ id, generate }) => {
      // Ripple precisa mostrar mais de uma marca para ensinar a cobertura mínima.
      const seed = id === '03' ? 347848 : 347843 + Number(id);
      // Exemplo muda de semente se algum tabuleiro oficial coincidir com ele.
      const level = generate(seed, 'easy').level;
      for (let stage = 1; stage <= 10; stage++) {
        if (JSON.stringify(level) === JSON.stringify(getLevel(id + ':' + stage)))
          throw new Error(id + ' repete fase ' + stage);
      }
      const demonstration = steps(id, level),
        frames = makeTutorialFrames(id, level, demonstration);
      if (!frames.at(-1).complete || frames.slice(0, -1).some((f) => f.complete))
        throw new Error(id + ' não termina no primeiro estado de vitória');
      return [id, { seed, level, steps: demonstration }];
    })
);
const url = new URL('../src/app/tutorial-data.mjs', import.meta.url);
const rows = Object.entries(tutorials).map(
  ([id, data]) => '  ' + JSON.stringify(id) + ': ' + JSON.stringify(data)
);
const code =
  "// Gerado por node tools/build-tutorials.mjs. Não edite manualmente.\nimport {newTutorials} from './new-game-tutorials.mjs';\nexport const tutorials = {\n  ...newTutorials,\n" +
  rows.join(',\n') +
  '\n};\n';
if (process.argv.includes('--check')) {
  if ((await readFile(url, 'utf8')) !== code)
    throw new Error('Atualize os exemplos dos tutoriais.');
} else await writeFile(url, code);
