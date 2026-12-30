import test from 'node:test';
import assert from 'node:assert/strict';
import {
  silkMillConnections,
  solveSilkMill,
  silkMillFlow,
  silkMillVictory,
  silkMillDeduction,
  silkMillEvidence,
  generateSilkMill,
  silkMillFingerprint,
  silkMillSolutionFingerprint
} from '../src/logic/silkmill.mjs';
import { silkMillCampaign } from '../src/app/campaign-silkmill.mjs';
import { silkMillDaily } from '../src/app/daily-silkmill.mjs';
import { dailyStock } from '../src/app/daily-stock.mjs';
import { scheduledTier } from '../tools/daily-schedule.mjs';
import { migrateSilkDailyLedger } from '../tools/silk-daily-revision.mjs';
import { evaluateCandidate, pickCalibrated } from '../src/logic/random-bands.mjs';
import { reserveSeeds } from '../src/logic/random-reserve.mjs';
import { extremeCalibration } from '../src/logic/extreme-random.mjs';
import {
  campaignRevision,
  getLevel,
  newSession,
  readSave,
  writeSave,
  gameFor,
  won
} from '../src/app/session.mjs';
import { playMove } from '../src/app/assist.mjs';

// Oráculo independente: portas distintas de cada célula e percurso de cada
// componente por travessia do grafo. Não usa a união de caminhos do solver.
const PAIR = { 1: [2, 3, 0, 1], 2: [1, 0, 3, 2], 3: [3, 2, 1, 0] };
function oracle({ w, h, inp, out, givens = {}, tiles = [1, 2, 3] }, moves = {}, limit = 2) {
  const n = w * h,
    assigned = Array(n).fill(0),
    neighbor = Array(n * 4),
    border = Array(n * 4).fill(0);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / w),
      c = i % w;
    for (let side = 0; side < 4; side++) {
      const j = [i - w, i + 1, i + w, i - 1][side],
        outside = [r === 0, c === w - 1, r === h - 1, c === 0][side],
        p = i * 4 + side;
      if (outside) {
        neighbor[p] = -1;
        border[p] = [inp[c], out[w + r], out[c], inp[w + r]][side];
      } else neighbor[p] = j * 4 + ((side + 2) % 4);
    }
  }
  for (const marks of [givens, moves])
    for (const [key, value] of Object.entries(marks)) {
      if (!value) continue;
      const i = +key;
      if (!tiles.includes(value) || (assigned[i] && assigned[i] !== value)) return [];
      assigned[i] = value;
    }
  function valid() {
    const seen = new Uint8Array(n * 4);
    for (let start = 0; start < n * 4; start++)
      if (!seen[start]) {
        let label = 0,
          edgeTwice = 0,
          count = 0;
        const queue = [start];
        seen[start] = 1;
        while (queue.length) {
          const p = queue.pop(),
            i = p >> 2,
            d = p % 4,
            v = border[p];
          count++;
          if (v) {
            if (label && label !== v) return false;
            label = v;
          }
          const partners = [neighbor[p], assigned[i] ? i * 4 + PAIR[assigned[i]][d] : -1];
          for (const next of partners)
            if (next >= 0) {
              edgeTwice++;
              if (!seen[next]) {
                seen[next] = 1;
                queue.push(next);
              }
            }
        }
        if (edgeTwice === 2 * count) return false; // Todo vértice tem grau dois: ciclo.
      }
    return true;
  }
  const result = [];
  if (!valid()) return result;
  function visit() {
    if (result.length >= limit) return;
    let choice = -1,
      domain;
    for (let i = 0; i < n; i++)
      if (!assigned[i]) {
        const ok = [];
        for (const tile of tiles) {
          assigned[i] = tile;
          if (valid()) ok.push(tile);
        }
        assigned[i] = 0;
        if (!ok.length) return;
        if (!domain || ok.length < domain.length) {
          choice = i;
          domain = ok;
        }
        if (ok.length === 1) break;
      }
    if (choice < 0) {
      result.push(assigned.slice());
      return;
    }
    for (const tile of domain) {
      assigned[choice] = tile;
      visit();
      assigned[choice] = 0;
      if (result.length >= limit) return;
    }
  }
  visit();
  return result;
}

const approved = {
  w: 3,
  h: 3,
  inp: [3, 3, 1, 3, 1, 2],
  out: [3, 2, 2, 2, 1, 1],
  givens: { 0: 2, 4: 2, 5: 1 },
  solution: [2, 3, 3, 1, 2, 1, 1, 2, 1],
  kind: 'silkmill',
  tiles: [1, 2, 3]
};

test('as três peças são independentes: cruz, curva e curva espelhada, sem transformação', () => {
  assert.deepEqual([1, 2, 3].map(silkMillConnections), [
    [
      [0, 2],
      [1, 3]
    ],
    [
      [0, 1],
      [2, 3]
    ],
    [
      [0, 3],
      [2, 1]
    ]
  ]);
  const crossing = { w: 1, h: 1, inp: [1, 2], out: [1, 2], givens: {} };
  assert.ok(silkMillVictory(crossing, { 0: 1 }));
  assert.equal(silkMillVictory(crossing, { 0: 2 }), false);
  const equal = { w: 1, h: 1, inp: [1, 1], out: [1, 1], givens: {} };
  assert.ok([1, 2, 3].every((v) => silkMillVictory(equal, { 0: v })));
  const different = { w: 1, h: 1, inp: [1, 1], out: [2, 2], givens: {} };
  assert.deepEqual(solveSilkMill(different).solutions, [[3]]); // As duas margens de cada tipo ligam-se sem mudança.
  assert.deepEqual(solveSilkMill({ ...different, out: [2, 1] }).solutions, []);
});

test('duas pontas do mesmo lado podem ligar-se; laço interno é inválido mesmo com todas as margens iguais', () => {
  const sameSide = { w: 2, h: 1, inp: [1, 1, 2], out: [2, 3, 3], givens: {} };
  assert.ok(silkMillVictory(sameSide, { 0: 2, 1: 3 }));
  assert.ok(silkMillFlow(sameSide, { 0: 2, 1: 3 }).matched.every(Boolean));
  assert.deepEqual(silkMillFlow(sameSide, { 0: 2 }).matched, [
    false,
    false,
    true,
    true,
    false,
    false
  ]);
  const loop = { w: 2, h: 2, inp: [1, 1, 1, 1], out: [1, 1, 1, 1], givens: {} };
  const moves = { 0: 3, 1: 2, 2: 2, 3: 3 };
  assert.equal(silkMillVictory(loop, moves), false);
  assert.deepEqual(oracle(loop, moves), []);
  assert.deepEqual(solveSilkMill(loop, moves).solutions, []);
  assert.ok(silkMillFlow(loop, moves).conflicts.length);
});

test('exemplo 3×3 aprovado tem uma solução com as duas espelhadas obrigatórias', () => {
  assert.deepEqual(oracle(approved), [approved.solution]);
  assert.deepEqual(solveSilkMill(approved).solutions, [approved.solution]);
  assert.deepEqual(solveSilkMill({ ...approved, solution: [0] }).solutions, [approved.solution]);
  const proof = solveSilkMill(approved, {}, { editableTiles: [1, 2] });
  assert.equal(proof.exhaustive, true);
  assert.deepEqual(proof.solutions, []);
  const moves = Object.fromEntries(approved.solution.map((v, i) => [i, v]));
  assert.ok(silkMillVictory(approved, moves));
  assert.equal(silkMillVictory(approved, { ...moves, 1: 2 }), false);
  assert.equal(silkMillVictory(approved, {}), false);
  assert.equal(silkMillDeduction(approved, { 0: 1 }).code, 'silk-fixed-conflict');
  assert.equal(solveSilkMill(approved, {}, { budget: 0 }).exhaustive, false);
});

const unique = (level, boards, solutions) => {
  const boardKey = silkMillFingerprint(level),
    solutionKey = silkMillSolutionFingerprint(level);
  assert.ok(!boards.has(boardKey), 'Tabuleiro simétrico repetido');
  assert.ok(!solutions.has(solutionKey), 'Arranjo simétrico repetido');
  boards.add(boardKey);
  solutions.add(solutionKey);
};

test('100 fases: 10/15/25/25/25, raridade das espelhadas e dificuldade crescente, sem repetições', () => {
  assert.equal(silkMillCampaign.length, 100);
  const boards = new Set(),
    solutions = new Set(),
    counts = {},
    byTier = [];
  let previous = 0,
    previousMirrors = 0;
  for (const [i, entry] of silkMillCampaign.entries()) {
    const { number, seed, difficulty, data, evidence } = entry;
    assert.equal(number, i + 1);
    assert.equal(entry.revision, 2);
    const tier = i < 10 ? 0 : i < 25 ? 1 : i < 50 ? 2 : i < 75 ? 3 : 4;
    const expected = ['easy', 'medium', 'hard', 'expert', 'extreme'][tier];
    assert.equal(difficulty, expected);
    counts[difficulty] = (counts[difficulty] ?? 0) + 1;
    assert.deepEqual(generateSilkMill(seed, difficulty), data);
    assert.deepEqual(silkMillEvidence(data), evidence);
    assert.equal(evidence.unique, true);
    assert.equal(evidence.solved, true);
    assert.ok(evidence.score > previous);
    previous = evidence.score;
    assert.ok(evidence.mirrors >= previousMirrors);
    previousMirrors = evidence.mirrors;
    assert.ok(evidence.openMirrors >= [0, 1, 2, 3, 4][tier]);
    assert.ok(evidence.open >= [4, 6, 8, 10, 12][tier]);
    assert.equal(evidence.local + evidence.global, evidence.open);
    assert.deepEqual(data.tiles, tier === 0 ? [1, 2] : [1, 2, 3]);
    assert.deepEqual(oracle(data), [data.solution]);
    if (tier === 0) assert.ok(!data.solution.includes(3));
    else {
      const two = solveSilkMill(data, {}, { editableTiles: [1, 2] });
      assert.equal(two.exhaustive, true);
      assert.deepEqual(two.solutions, [], 'Espelhada editável obrigatória em ' + number);
    }
    assert.ok(silkMillVictory(data, Object.fromEntries(data.solution.map((v, i) => [i, v]))));
    unique(data, boards, solutions);
    (byTier[tier] ??= []).push(evidence);
  }
  assert.deepEqual(counts, { easy: 10, medium: 15, hard: 25, expert: 25, extreme: 25 });
  const mean = (arr, key) => arr.reduce((sum, e) => sum + e[key], 0) / arr.length;
  for (let i = 1; i < byTier.length; i++) {
    assert.ok(mean(byTier[i], 'open') > mean(byTier[i - 1], 'open'));
    assert.ok(mean(byTier[i], 'openMirrors') > mean(byTier[i - 1], 'openMirrors'));
  }
});

test('dicas são jogadas comprovadas pelo oráculo e nunca se baseiam no gabarito', () => {
  for (const { data: source } of silkMillCampaign) {
    const data = { ...source, solution: undefined },
      moves = {};
    for (let i = 0; i < data.w * data.h && !silkMillVictory(data, moves); i++) {
      const hint = silkMillDeduction(data, moves);
      assert.ok(Number.isInteger(hint.cell));
      assert.equal(hint.tile, source.solution[hint.cell]);
      for (const tile of data.tiles.filter((x) => x !== hint.tile))
        assert.deepEqual(oracle(data, { ...moves, [hint.cell]: tile }, 1), []);
      moves[hint.cell] = hint.tile;
    }
    assert.ok(silkMillVictory(data, moves));
  }
});

test('60 diários seguem o calendário e o estoque publicado, sem mapas repetidos', () => {
  const boards = new Set(),
    solutions = new Set();
  for (const { data } of silkMillCampaign) unique(data, boards, solutions);
  assert.equal(Object.keys(silkMillDaily).length, 60);
  Object.entries(silkMillDaily).forEach(([stamp, [difficulty, data]], i) => {
    assert.equal(stamp, new Date(Date.UTC(2026, 11, 25 + i)).toISOString().slice(0, 10));
    assert.equal(difficulty, scheduledTier(stamp, '32'));
    assert.deepEqual(oracle(data), [data.solution]);
    assert.equal(silkMillEvidence(data).solved, true);
    if (dailyStock['32'][stamp]) assert.deepEqual(dailyStock['32'][stamp], [difficulty, data]);
    unique(data, boards, solutions);
  });
});

test('ciclo fácil de duas peças e Médio de três continuam reversíveis; revisão invalida rascunhos, não créditos', () => {
  for (const [key, expected] of [
    ['32:1', [1, 2, null]],
    ['32:11', [1, 2, 3, null]]
  ]) {
    const level = getLevel(key),
      s = newSession(level),
      cell = Array.from({ length: level.w * level.h }, (_, i) => i).find(
        (i) => !Object.hasOwn(level.givens, i)
      );
    for (const mark of expected) {
      assert.equal(playMove('32', level, s, 'cycle', cell).reason, null);
      assert.equal(s.board.shapes[cell] ?? null, mark);
    }
    if (expected.length === 3) {
      playMove('32', level, s, 'direct', cell, { mark: 3 });
      assert.equal(s.board.shapes[cell], undefined);
    }
    assert.equal(s.undo.length, expected.length);
  }
  const keys = ['32:1', '32:11', '32:daily-v3:2026-12-25', '32:medium:12345'];
  let raw = JSON.stringify({
    version: 1,
    active: '32:1',
    completed: Object.fromEntries(keys.map((key) => [key, 'unassisted'])),
    sessions: Object.fromEntries(
      keys.map((key) => [key, { ...newSession(getLevel(key)), campaignRevision: 1 }])
    )
  });
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const save = readSave(storage);
  for (const key of keys) {
    assert.equal(save.sessions[key], undefined);
    assert.equal(save.completed[key], 'unassisted');
    assert.equal(campaignRevision(key), 2);
  }
  save.sessions['32:1'] = { ...newSession(getLevel('32:1')), campaignRevision: 2 };
  writeSave(storage, save);
  assert.deepEqual(readSave(storage).sessions['32:1'], save.sessions['32:1']);
});

test('acervo remoto da revisão 1 migra uma única vez sem alterar outras datas ou jogos', () => {
  const dates = Object.keys(silkMillDaily).slice(0, 5),
    legacy = Object.fromEntries(
      dates.map((date) => {
        const [difficulty, level] = silkMillDaily[date];
        const { tiles, ...old } = level;
        return [date, { difficulty, level: old, seed: 'old' }];
      })
    );
  const untouched = { note: 'outro jogo' },
    original = { version: 1, games: { '28': { '2026-12-29': untouched }, '32': legacy } };
  const before = structuredClone(original),
    revision = migrateSilkDailyLedger(original);
  assert.deepEqual(original, before);
  assert.equal(revision.games['28'], original.games['28']);
  for (const date of dates) {
    const e = revision.games['32'][date];
    assert.equal(e.difficulty, legacy[date].difficulty);
    assert.deepEqual(e.level, silkMillDaily[date][1]);
    assert.equal(silkMillEvidence(e.level).unique, true);
  }
  assert.equal(migrateSilkDailyLedger(revision), revision);
});

test('reserva e 100 tabuleiros aleatórios mantêm unicidade e as cinco faixas', () => {
  const game = gameFor('32'),
    solved = (l) => won('32', l, newSession(l));
  for (const [tier, seeds] of Object.entries({
    ...reserveSeeds['32'],
    extreme: extremeCalibration['32'].reserve
  })) {
    for (const seed of seeds)
      assert.ok(evaluateCandidate(game, tier, seed, solved), tier + ' ' + seed);
    const min = { easy: 0, medium: 1, hard: 2, expert: 3, extreme: 4 }[tier];
    for (let i = 0; i < 20; i++) {
      const choice = pickCalibrated(game, tier, (i * 2654435761) >>> 0, solved);
      assert.ok(choice);
      assert.ok(!game.isPublishedLevel(choice.level));
      const evidence = silkMillEvidence(choice.level);
      assert.equal(evidence.unique, true);
      assert.equal(choice.level.tiles.length, tier === 'easy' ? 2 : 3);
      assert.ok(evidence.openMirrors >= min);
      if (tier === 'easy') assert.equal(evidence.mirrors, 0);
    }
  }
});
