import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { campaign } from '../src/app/campaign.mjs';
import { newSession, chooseCell, chooseShape, won } from '../src/app/session.mjs';
import { generateDeduction, solveDeduction } from '../src/logic/deductions.mjs';
import { signals, perceptionScore } from '../tools/difficulty-signals.mjs';

const ids = ['03', '08', '25', '27'];
const references = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const digests = {
  '03': '1dee81ba5bab08624800e01a1116b515f37ca6c9d932355059645ad7693bc761',
  '08': '301eb3b0eefbb575a78412488e686753d3b5ae29f62de96e24b3eb430e0175c1',
  '25': '7da2352068189612fe3d193e372ebd0656a6463a3b7ce7606770ecd7581530e4',
  '27': 'c1465d47c4385c4541b562128482e2e36eb48896e5def0d3140b02cbffadef37'
};

function symmetryKey(id, level) {
  const { w } = level,
    clueKeys = id === '08' ? level.givens : level.c;
  const boardWidth = id === '25' ? w + 1 : w;
  const dirs = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1]
  ];
  const transforms = [];
  for (const reflect of [false, true])
    for (let spin = 0; spin < (id === '08' ? 1 : 4); spin++) {
      const apply = (x, y, max) => {
        if (reflect) x = max - x;
        for (let turn = 0; turn < spin; turn++) [x, y] = [max - y, x];
        return [x, y];
      };
      const mapped = Object.entries(clueKeys).map(([i, clue]) => {
        const c = Number(i);
        if (id === '08') {
          let start = 0,
            width = w;
          while (start + width <= c) {
            start += width;
            width--;
          }
          return [reflect ? start + width - 1 - (c - start) : c, clue];
        }
        const [x, y] = apply(c % boardWidth, Math.floor(c / boardWidth), boardWidth - 1);
        const symbol =
          id === '27'
            ? [
                dirs.findIndex((dir) => dir.join(',') === apply(...dirs[clue[0]], 0).join(',')),
                clue[1]
              ]
            : clue;
        return [y * boardWidth + x, symbol];
      });
      transforms.push(JSON.stringify([w, level.count ?? null, mapped.sort(([a], [b]) => a - b)]));
    }
  return transforms.sort()[0];
}

for (const id of ids) {
  test(id + ' progressão editorial, unicidade e vitória das dez fases sem repetir simetria', () => {
    const { levels } = campaign.find((game) => game.id === id);
    const ref = references.find((game) => game.id === id).levels;
    const profile = levels.map(({ data }) => perceptionScore[id](signals(id, data)));
    assert.equal(new Set(levels.map(({ data }) => symmetryKey(id, data))).size, 10);
    assert.ok(profile.every((value, i) => i === 0 || value >= profile[i - 1]));
    assert.ok(profile[9] > profile[8]);
    for (const { number, data, originalLevel, revision, seed, options, difficulty } of levels) {
      assert.ok(!Object.hasOwn(data, 'sol'));
      if (number % 2) {
        assert.equal(originalLevel, (number + 1) / 2);
        const { sol, g, sourceLevel, ...anchor } = ref[originalLevel - 1].data;
        if (id === '08') anchor.givens = Object.fromEntries(g.map((i) => [i, sol[i]]));
        if (id === '03' || id === '27') anchor.count = sol.length;
        assert.deepEqual(data, anchor);
      } else {
        assert.equal(revision, 2);
        assert.deepEqual(generateDeduction(id, seed, difficulty, options).level, data);
      }
      const proof = solveDeduction(id, data);
      assert.equal(proof.exhaustive, true, id + ':' + number);
      assert.equal(proof.solutions.length, 1, id + ':' + number);
      const s = newSession(data);
      assert.equal(won(id, data, s), false);
      for (const [cell, value] of proof.solutions[0].entries()) {
        if (id === '03' || id === '27') {
          if (value === 1) chooseCell(id, data, s, cell);
        } else if (!Object.hasOwn(data.givens ?? {}, cell)) {
          chooseCell(id, data, s, cell);
          chooseShape(data, s, value, id);
        }
      }
      assert.equal(won(id, data, s), true, id + ':' + number);
    }
  });
  test(id + ' mantém a geração determinística nas três faixas aleatórias', () => {
    const samples = [947, 41491, 4294967295].flatMap((seed) =>
      ['easy', 'medium', 'hard'].map((tier) => generateDeduction(id, seed, tier))
    );
    assert.equal(createHash('sha256').update(JSON.stringify(samples)).digest('hex'), digests[id]);
  });
}
