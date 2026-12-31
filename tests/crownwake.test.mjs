import test from 'node:test';
import assert from 'node:assert/strict';
import {
  crownwakeDistance,
  crownwakeWon,
  solveCrownwake,
  crownwakeDeduction,
  crownwakeHint,
  generateCrownwake,
  crownwakeFingerprint,
  crownwakeSolutionFingerprint
} from '../src/logic/crownwake.mjs';
import { crownwakeCampaign } from '../src/app/campaign-crownwake.mjs';
import { crownwakeDaily } from '../src/app/daily-crownwake.mjs';

const example = {
  size: 8,
  w: 8,
  h: 1,
  crowns: 3,
  clues: [
    { edge: 1, value: 2 },
    { edge: 2, value: 3 }
  ],
  solution: [1, 2, 1, 2, 2, 1, 2, 2]
};
// Oráculo independente: enumera combinações de coroas e calcula a
// distância circular diretamente, sem usar máscaras ou propagação do motor.
function bruteForce(level) {
  const { size, crowns, clues } = level,
    valid = [];
  function search(start, chosen) {
    if (chosen.length === crowns) {
      const set = new Set(chosen);
      const gaps = Array(size);
      chosen.forEach((a, i) => {
        const b = chosen[(i + 1) % chosen.length],
          length = (b - a + size) % size;
        for (let j = 0; j < length; j++) gaps[(a + j) % size] = length;
      });
      const okay = clues.every(({ edge, value }) => gaps[edge] === value);
      if (okay) valid.push(Array.from({ length: size }, (_, i) => (set.has(i) ? 1 : 2)));
      return;
    }
    for (let i = start; i <= size - (crowns - chosen.length); i++) search(i + 1, [...chosen, i]);
  }
  search(0, []);
  return valid;
}

test('Crownwake usa os trechos entre coroas e o exemplo aprovado tem solução única', () => {
  assert.deepEqual(solveCrownwake(example), [example.solution]);
  assert.deepEqual(bruteForce(example), [example.solution]);
  assert(crownwakeWon(example, example.solution));
  assert.deepEqual(
    example.solution.map((_, i) => crownwakeDistance(example.solution, i)),
    [2, 2, 3, 3, 3, 3, 3, 3]
  );
  assert.equal(crownwakeDistance([1, 0, 0, 0], 0), null);
  const rotated = [...example.solution.slice(1), example.solution[0]];
  assert.equal(crownwakeDistance(rotated, 0), 2);
  assert.deepEqual(solveCrownwake({ ...example, clues: [{ seat: 1, value: 2 }] }), []);
});
test('100 fases + 60 diários têm solução única independente, dedução e identidade distintas', () => {
  const all = [
    ...crownwakeCampaign.map((e) => e.data),
    ...Object.values(crownwakeDaily).map((e) => e[1])
  ];
  assert.equal(crownwakeCampaign.length, 100);
  assert.equal(Object.keys(crownwakeDaily).length, 60);
  const keys = new Set(all.map(crownwakeFingerprint)),
    solutions = new Set(all.map(crownwakeSolutionFingerprint));
  assert.equal(keys.size, 160);
  assert.equal(solutions.size, 160);
  for (const level of all) {
    assert.deepEqual(solveCrownwake(level), [level.solution]);
    assert.deepEqual(bruteForce(level), [level.solution]);
    assert(crownwakeWon(level, level.solution));
    assert(
      crownwakeWon(
        level,
        level.solution.map((v) => (v === 1 ? 1 : 0))
      )
    );
    const proof = crownwakeDeduction(level);
    assert(proof.solved);
    assert.deepEqual(proof.solution, level.solution);
    const board = Array(level.size).fill(0);
    let iterations = 0;
    while (!crownwakeWon(level, board) && iterations++ < level.size) {
      const hint = crownwakeHint(level, board);
      assert.equal(hint?.kind, 'deduction');
      assert.equal(board[hint.seat], 0);
      assert.equal(hint.value, level.solution[hint.seat]);
      const opposite = [...board];
      opposite[hint.seat] = hint.value === 1 ? 2 : 1;
      assert.equal(solveCrownwake(level, { placed: opposite }).length, 0);
      board[hint.seat] = hint.value;
    }
    assert(crownwakeWon(level, board));
  }
});

test('dificuldade progressiva por tamanho, densidade média de pistas e esforço dedutivo', () => {
  const bands = ['easy', 'medium', 'hard', 'expert', 'extreme'];
  assert.deepEqual(
    bands.map((d) => crownwakeCampaign.filter((e) => e.difficulty === d).length),
    [10, 15, 25, 25, 25]
  );
  const density = [];
  for (const d of bands) {
    const entries = crownwakeCampaign.filter((e) => e.difficulty === d);
    density.push(
      entries.reduce((a, e) => a + e.data.clues.length / e.data.size, 0) / entries.length
    );
  }
  assert(density.every((v, i) => i === 0 || v < density[i - 1]));
  for (const [i, e] of crownwakeCampaign.entries()) {
    assert.equal(e.number, i + 1);
    assert.equal(e.evidence.score, crownwakeDeduction(e.data).score);
    if (i > 0) assert(e.evidence.score > crownwakeCampaign[i - 1].evidence.score);
  }
});

test('marcação incorreta e conflito não dependem de consultar a resposta guardada', () => {
  const l = example,
    cells = Array(l.size).fill(0);
  cells[1] = 1; // O assento 1 deve ficar vazio.
  const data = { ...l };
  delete data.solution;
  assert(!crownwakeWon(data, cells));
  const h = crownwakeHint(data, cells);
  assert.equal(h.kind, 'conflict');
  assert.deepEqual(h.seats, [1]);
  assert.equal(h.value, 0);
  const shapes = Object.fromEntries(l.solution.map((v, i) => [i, v]));
  assert(crownwakeWon(data, { shapes }));
});

test('geração determinística nas cinco faixas com exclusão de campanha', () => {
  const exclude = crownwakeCampaign.map(({ data }) => crownwakeFingerprint(data));
  const excludeSolutions = crownwakeCampaign.map(({ data }) => crownwakeSolutionFingerprint(data));
  for (const d of ['easy', 'medium', 'hard', 'expert', 'extreme']) {
    const a = generateCrownwake(3125, d, { exclude, excludeSolutions });
    const b = generateCrownwake(3125, d, { exclude, excludeSolutions });
    assert.deepEqual(a, b);
    assert(!exclude.includes(crownwakeFingerprint(a.level)));
    assert(!excludeSolutions.includes(crownwakeSolutionFingerprint(a.level)));
    assert.deepEqual(bruteForce(a.level), [a.level.solution]);
  }
});

test('revisão 2 invalida rascunhos antigos de campanha, diário e aleatório sem apagar créditos', async () => {
  const { campaignRevision, getLevel, readSave, newSession } = await import(
    '../src/app/session.mjs'
  );
  const keys = ['31:1', '31:daily-v3:2026-12-25', '31:easy:123'];
  const sessions = Object.fromEntries(
    keys.map((key) => {
      const session = newSession(getLevel(key));
      session.campaignRevision = 1;
      session.board.shapes[0] = 1;
      return [key, session];
    })
  );
  const completed = Object.fromEntries(
    keys.map((key, i) => [key, i % 2 ? 'assisted' : 'unassisted'])
  );
  const raw = JSON.stringify({ version: 1, sessions, completed, active: keys[0] });
  const save = readSave({ getItem: () => raw });
  for (const key of keys) {
    assert.equal(campaignRevision(key), 2);
    assert.equal(save.sessions[key], undefined);
    assert.equal(save.completed[key], completed[key]);
  }
  const { dailyStock } = await import('../src/app/daily-stock.mjs');
  for (const [date, [difficulty, level]] of Object.entries(dailyStock['31']))
    assert.deepEqual([difficulty, level], crownwakeDaily[date]);
});
