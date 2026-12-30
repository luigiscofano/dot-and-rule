import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLevel, hint, newSession, languages } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { solveTrail, trailNext } from '../src/logic/trails.mjs';

const cases = [['11', 1, [1]]];
for (const [id, compareLevel, blocked, blockedLevel = 1] of cases) {
  test(
    id + ' distingue ramo impossível de rota bloqueada sem alterar estado ou fornecer casa',
    () => {
      const sample = getLevel(id + ':' + compareLevel);
      const start = sample.start ?? 0;
      const solve = (...args) => solveTrail(id, ...args);
      const options = trailNext(id, sample, [start]);
      const results = options.map((next) => solve(sample, [next]));
      assert.ok(results.some((analysis) => analysis.exhaustive && !analysis.solutions.length));
      assert.ok(results.some((analysis) => analysis.solutions.length));
      assertHint(sample, [], 'route-' + id + '-compare');
      const first = getLevel(id + ':' + blockedLevel);
      const failed = solve(first, blocked);
      assert.equal(failed.exhaustive, true);
      assert.equal(failed.solutions.length, 0);
      assertHint(first, blocked, 'route-' + id + '-blocked');

      function assertHint(level, moves, expected) {
        const s = newSession(level);
        s.board.dots = moves;
        const before = structuredClone(s);
        assert.equal(hint(id, level, s), expected);
        assert.equal(hint(id, level, s), expected);
        assert.deepEqual(s, before);
        assert.equal(copy[expected].length, languages.length);
        assert.ok(copy[expected].every((text) => !/[0-9]/.test(text)));
      }
    }
  );
}
