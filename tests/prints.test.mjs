import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { campaign } from '../src/app/campaign.mjs';
import {
  generateMirror,
  generateBlackout,
  solveMirror,
  solveBlackout,
  reflect
} from '../src/logic/prints.mjs';
import { chooseCell, newSession, hint, won } from '../src/app/session.mjs';

const reference = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url))
);
const sorted = (values) => [...values].sort((a, b) => a - b);
for (const [id, solve, generate] of [
  ['01', solveMirror, generateMirror],
  ['02', solveBlackout, generateBlackout]
]) {
  test(`${id}: reproduz as cinco soluções de referência sem ler o gabarito no motor`, () => {
    for (const {
      data: { sol, ...level }
    } of reference.find((g) => g.id === id).levels)
      assert.deepEqual(solve(level), sorted(sol));
  });
  test(`${id}: dez tabuleiros, alterações reversíveis sempre que incompletos e vitória`, () => {
    const levels = campaign.find((g) => g.id === id).levels;
    assert.equal(levels.length, 10);
    assert.equal(new Set(levels.map((l) => JSON.stringify(l.data))).size, 10);
    for (const { data: l } of levels) {
      const solution = solve(l),
        s = newSession(l);
      assert.ok(solution.length);
      assert.equal(won(id, l, s), false);
      const wrong = Array.from({ length: l.w * l.w }, (_, i) => i).find(
        (i) => !solution.includes(i) && !l.g?.includes(i)
      );
      assert.ok(chooseCell(id, l, s, wrong)?.endsWith('-conflict'));
      assert.ok(hint(id, l, s)?.endsWith('-conflict'));
      chooseCell(id, l, s, wrong);
      solution.forEach((i) => chooseCell(id, l, s, i));
      assert.equal(won(id, l, s), true);
    }
  });
  test(`${id}: 300 gerações determinísticas e diversas, resolúveis por regra`, () => {
    for (const difficulty of ['easy', 'medium', 'hard']) {
      const unique = new Set();
      for (let seed = 0; seed < 100; seed++) {
        const { level } = generate(seed, difficulty);
        assert.deepEqual(level, generate(seed, difficulty).level);
        unique.add(JSON.stringify(level));
        const solution = solve(level);
        assert.ok(solution.length > 0);
        if (id === '01') {
          assert.ok(solution.every((i) => !level.g.includes(i)));
          assert.ok(solution.every((i) => level.g.includes(reflect(i, level.w, level.axis))));
        } else {
          assert.ok(solution.every((i) => level.v[0].includes(i) !== level.v[1].includes(i)));
        }
      }
      assert.ok(unique.size >= 95, `Too little variety: ${unique.size}/100 at ${difficulty}`);
    }
  });
}
