import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  difficulties,
  games,
  gameFor,
  getLevel,
  newSession,
  readSave,
  won
} from '../src/app/session.mjs';
import {
  evaluateCandidate,
  pickCalibrated,
  randomAttempts,
  randomCuts,
  randomScore,
  scoreFits,
  profileFits
} from '../src/logic/random-bands.mjs';

import { difficultyPressure, puzzleProof } from '../src/logic/expert-profile.mjs';
import { boardArea, expertBenchmark } from '../src/logic/expert-levels.mjs';
import { extremeCalibration } from '../src/logic/extreme-random.mjs';
import { expertCuts } from '../src/logic/expert-cuts.mjs';

test('as 80 faixas são distintas, selecionáveis e reabrem o mapa pela semente guardada', () => {
  assert.deepEqual(
    Object.keys(randomCuts).sort(),
    [...games.map((g) => g.id), '02', '04', '10', '11', '12', '17', '23'].sort()
  );
  assert.deepEqual(
    Object.keys(expertCuts).sort(),
    [...games.map((g) => g.id), '02', '04', '10', '11', '12', '17', '23'].sort()
  );
  assert.deepEqual(difficulties, ['easy', 'medium', 'hard', 'expert', 'extreme']);
  for (const game of games) {
    const [a, b] = randomCuts[game.id];
    assert.ok(a >= 0 && b > a);
    assert.equal(scoreFits(game.id, 'medium', a), false);
    assert.equal(scoreFits(game.id, 'hard', b), false);
    for (const difficulty of difficulties) {
      const valid = (l) => won(game.id, l, newSession(l));
      const accepted = pickCalibrated(game, difficulty, 4294967295, valid);
      assert.ok(accepted, game.id + ' ' + difficulty);
      assert.ok(accepted.attempts <= randomAttempts);
      assert.deepEqual(pickCalibrated(game, difficulty, 4294967295, valid), accepted);
      assert.equal(randomScore(game.id, accepted.level), accepted.score);
      assert.ok(scoreFits(game.id, difficulty, accepted.score));
      assert.ok(profileFits(game.id, difficulty, accepted));
      assert.ok(puzzleProof(game.id, accepted.level).unique);
      assert.equal(accepted.pressure, difficultyPressure(game.id, accepted.level));
      if (game.id === '06' && !['expert', 'extreme'].includes(difficulty))
        assert.match(accepted.seed, /^v2-\d+$/);
      if (difficulty === 'expert') {
        assert.match(accepted.seed, /^v3-\d+$/);
        assert.equal(profileFits(game.id, 'hard', accepted), false);
        const baseline = expertBenchmark(game.id, game.finalLevel);
        assert.ok(accepted.campaignPressure >= baseline.pressure, game.title);
        assert.ok(boardArea(game.id, accepted.level) >= baseline.area, game.title);
      }
      if (difficulty === 'extreme') {
        assert.match(accepted.seed, /^vx1-\d+$/);
        assert.ok(accepted.campaignPressure > extremeCalibration[game.id].cut);
        assert.equal(game.isPublishedLevel(accepted.level), false);
      }
      assert.deepEqual(getLevel(game.id + ':' + difficulty + ':' + accepted.seed), accepted.level);
    }
  }
});

test('esgotar as tentativas nunca devolve fase resolvida ou fora da faixa', () => {
  const game = gameFor('01'),
    seeds = [];
  const invalid = {
    id: game.id,
    generate(seed) {
      seeds.push(seed);
      return game.generate(seed, 'easy');
    }
  };
  assert.equal(
    pickCalibrated(invalid, 'hard', 0xffffffff, () => false),
    null
  );
  assert.equal(seeds.length, randomAttempts);
  assert.equal(new Set(seeds).size, randomAttempts);
  assert.ok(seeds.every((seed) => seed >= 0 && seed <= 0xffffffff));
  assert.equal(
    pickCalibrated(game, 'hard', 30, () => true),
    null
  );
});

test('uma partida legada fora da faixa nova é restaurada sem troca de semente ou perda de rascunho', () => {
  const game = gameFor('01'),
    difficulty = 'expert',
    seed = 6;
  // Uma semente anterior à calibração v3 pode abrir mesmo abaixo da fase 10.
  assert.ok(
    difficultyPressure(game.id, game.generate(seed, difficulty).level) <
      expertBenchmark(game.id, game.finalLevel).pressure
  );
  const key = game.id + ':' + difficulty + ':' + seed,
    level = game.generate(seed, difficulty).level;
  const s = newSession(level);
  s.board.dots = [1];
  const data = { version: 1, active: key, sessions: { [key]: s }, completed: {} };
  const saved = readSave({ getItem: () => JSON.stringify(data) });
  assert.equal(saved.active, key);
  assert.deepEqual(saved.sessions[key].board.dots, s.board.dots);
  assert.deepEqual(getLevel(saved.active), level);
});

test('reserva extrema certificada: níveis independentes, únicos e fora da campanha e do calendário', () => {
  for (const game of games) {
    const config = extremeCalibration[game.id],
      seen = new Set();
    assert.ok(config.reserve.length >= 10);
    for (const seed of config.reserve) {
      const candidate = evaluateCandidate(game, 'extreme', seed, (l) =>
        won(game.id, l, newSession(l))
      );
      assert.ok(candidate, game.title);
      const level = candidate.level;
      assert.ok(candidate.campaignPressure > config.cut);
      const key = game.id + ':extreme:' + candidate.seed;
      const saved = readSave({
        getItem: () =>
          JSON.stringify({ version: 1, active: key, sessions: { [key]: newSession(level) } })
      });
      assert.equal(saved.active, key);
      assert.deepEqual(getLevel(key), level);
      const proof = puzzleProof(game.id, level);
      assert.ok(proof.unique, game.title);
      assert.ok(!won(game.id, level, newSession(level)), game.title);
      assert.ok(!game.isPublishedLevel(level), game.title);
      assert.equal(seen.has(JSON.stringify(level)), false, game.title);
      seen.add(JSON.stringify(level));
    }
  }
});
