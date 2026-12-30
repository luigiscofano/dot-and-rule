import assert from 'node:assert/strict';
import { test } from 'node:test';
import { copy } from '../src/app/strings.mjs';
import { gameFor, getLevel, newSession, readSave, won } from '../src/app/session.mjs';
import { solveInflow } from '../src/logic/inflow.mjs';
import { generateInflowSeeded } from '../src/logic/inflow-seeded.mjs';
import { puzzleProof, difficultyPressure } from '../src/logic/expert-profile.mjs';
import { pickCalibrated } from '../src/logic/random-bands.mjs';

test('Inflow conta duas orientações distintas com as mesmas distâncias', () => {
  const grid = {
    w: 2,
    h: 2,
    root: 0,
    channels: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3]
    ],
    clues: { 1: 1, 2: 1, 3: 2 }
  };
  const proof = solveInflow(grid, { limit: 2 });
  assert.equal(proof.solutions.length, 2);
  assert.notDeepEqual(proof.solutions[0], proof.solutions[1]);
  assert.equal(puzzleProof('06', grid).unique, false);
  assert.equal(solveInflow(grid, { limit: 2, budget: 0 }).exhausted, true);
});

test('Inflow preserva partidas antigas e salva as fases únicas com uma semente versionada', () => {
  const oldKey = '06:hard:347849';
  const current = pickCalibrated(gameFor('06'), 'expert', 2026, (l) => won('06', l, newSession(l)));
  assert.ok(current);
  assert.match(current.seed, /^v3-/);
  const newKey = '06:expert:' + current.seed;
  const before = getLevel(oldKey);
  assert.deepEqual(before, gameFor('06').generate(347849, 'hard').level);
  assert.deepEqual(getLevel(newKey), current.level);
  const lastInflowSeed = 3069310871;
  assert.deepEqual(
    getLevel('06:expert:v2-' + lastInflowSeed),
    generateInflowSeeded(lastInflowSeed, 'expert').level
  );
  assert.deepEqual(
    getLevel('01:expert:713459448'),
    gameFor('01').generate(713459448, 'hard').level
  );
  const sessions = { [oldKey]: newSession(before), [newKey]: newSession(current.level) };
  const loaded = readSave({
    getItem: () => JSON.stringify({ version: 1, active: newKey, sessions })
  });
  assert.equal(loaded.active, newKey);
  assert.deepEqual(Object.keys(loaded.sessions), [oldKey, newKey]);
  assert.deepEqual(getLevel(oldKey), before);
});

test('pressão visual distingue duas estampas de mesma geometria e marcas iguais em número', () => {
  const close = {
    w: 4,
    v: [
      [0, 1, 5, 7],
      [0, 4, 5, 6]
    ]
  };
  const dispersed = {
    w: 4,
    v: [
      [0, 2, 5, 15],
      [0, 5, 9, 11]
    ]
  };
  assert.equal(close.v[0].length, dispersed.v[0].length);
  assert.notEqual(difficultyPressure('02', close), difficultyPressure('02', dispersed));
});

test('o quarto patamar tem os quatro nomes localizados', () => {
  assert.deepEqual(copy.expert, ['Very hard', 'Muito difícil', 'Muy difícil', 'Très difficile']);
});
