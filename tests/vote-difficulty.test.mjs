import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { solveHistoricalSplitVote } from '../tools/split-vote-historical.mjs';
import { campaign } from '../src/app/campaign.mjs';
import { generateSplitVote, generateTandem } from '../src/logic/generate.mjs';
import { solveSplitVote, splitVoteVictory } from '../src/logic/split-vote.mjs';
import { solveTandem, tandemVictory } from '../src/logic/tandem.mjs';
import { splitMetrics, tandemMetrics, voteProfile } from '../tools/vote-difficulty.mjs';

const reference = JSON.parse(
  readFileSync(new URL('../docs/referencia/dados/fases.json', import.meta.url), 'utf8')
);

function transforms(width) {
  return [false, true].flatMap((mirror) =>
    Array.from({ length: 4 }, (_, turns) => (index) => {
      let x = index % width,
        y = Math.floor(index / width);
      if (mirror) x = width - 1 - x;
      for (let k = 0; k < turns; k++) [x, y] = [width - 1 - y, x];
      return y * width + x;
    })
  );
}

function canonical(id, level) {
  return transforms(level.w)
    .flatMap((transform) => {
      const { w } = level;
      if (id === '28') {
        // A numeração interna das regiões não faz parte do problema impresso.
        const z = Array(w * w),
          names = new Map();
        level.z.forEach((area, i) => (z[transform(i)] = area));
        for (const area of z) if (!names.has(area)) names.set(area, names.size);
        return JSON.stringify([
          w,
          z.map((area) => names.get(area)),
          level.g.map(transform).sort((a, b) => a - b)
        ]);
      }
      return [false, true].map((swap) => {
        const givens = Object.fromEntries(
          Object.entries(level.givens).map(([i, n]) => [transform(+i), swap ? 1 - n : n])
        );
        const q = Object.fromEntries(
          Object.entries(level.q).map(([i, n]) => {
            const a = +i;
            return [Math.min(...[a, a + 1, a + w, a + w + 1].map(transform)), swap ? 4 - n : n];
          })
        );
        return JSON.stringify([w, givens, q]);
      });
    })
    .sort()[0];
}

const checks = [
  {
    id: '28',
    generate: generateTandem,
    solve: (l) => solveTandem(l, []),
    initiallyWon: (l) => tandemVictory(l, []),
    measures: tandemMetrics,
    originalData: ({ w, z, g }) => ({ w, z, g }),
    fingerprints: [
      '9bc9dac3ea1f651b346fffd43e75034c1286cf7ce7974268dcf6f0893f4c9de6',
      'aebbdbc10eb1b8d1cd21aa3e69da86379ce4f6e1c578324986946efa83d28a4a',
      'd7ec9aec30ff30adf5b221dc1de829ea43c37088dea8495241860c13730bdb0b'
    ]
  },
  {
    id: '29',
    generate: generateSplitVote,
    solve: (l) => solveHistoricalSplitVote(l),
    initiallyWon: (l) => splitVoteVictory(l, {}),
    measures: splitMetrics,
    originalData: ({ w, q, g, sol }) => ({
      w,
      q,
      givens: Object.fromEntries(g.map((i) => [i, sol[i]]))
    }),
    fingerprints: [
      '721f304a0328b9fded3f17eeb3c685dd9b72e4ea880925406c93d4295abca6f1',
      'f65b707c1850934653ce13b39246411d4cc9676600a2269dd6676b6b489f3082',
      'b729587213fcc4db376dc8959394a1c26dc4c991521704d8690c80b33593c6f5'
    ]
  }
];

for (const { id, generate, solve, initiallyWon, measures, originalData, fingerprints } of checks) {
  test(
    id + ' preserva âncoras e oferece dez posições próprias, crescentes e de solução única',
    () => {
      const anchors = reference.find((g) => g.id === id).levels;
      const { levels } = campaign.find((g) => g.id === id);
      const first = levels.filter((l) => l.originalLevel);
      assert.deepEqual(
        first.map((l) => l.number),
        [1, 3, 5, 7, 9]
      );
      assert.deepEqual(
        first.map((l) => l.data),
        anchors.map((a) => originalData(a.data))
      );
      const scores = levels.map((l) => voteProfile[id](measures(l.data)));
      assert.ok(
        scores.every((n, i) => !i || n > scores[i - 1]),
        scores.join(',')
      );
      assert.equal(new Set(levels.map((l) => canonical(id, l.data))).size, 10);
      for (const { data, number } of levels) {
        assert.equal(initiallyWon(data), false, id + ':' + number);
        const proof = solve(data);
        assert.equal(proof.exhaustive, true, id + ':' + number);
        assert.equal(proof.solutions.length, 1, id + ':' + number);
      }
    }
  );

  test(id + ' reproduz tabuleiros atuais com sementes fixas', () => {
    for (const [index, difficulty] of ['easy', 'medium', 'hard'].entries()) {
      const boards = Array.from(
        { length: 12 },
        (_, i) => generate(Math.imul(i + 1, 2654435761) >>> 0, difficulty).level
      );
      const hash = createHash('sha256').update(JSON.stringify(boards)).digest('hex');
      assert.equal(hash, fingerprints[index], difficulty);
    }
  });
}
