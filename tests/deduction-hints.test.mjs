import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copy } from '../src/app/strings.mjs';
import { getLevel, hint, languages, newSession } from '../src/app/session.mjs';
import { solveDeduction } from '../src/logic/deductions.mjs';
import { solveTandem, tandemVictory } from '../src/logic/tandem.mjs';
import { solveSplitVote, splitVoteHint } from '../src/logic/split-vote.mjs';

const ids = ['03', '08', '25', '27', '28', '29'];
const isDots = (id) => id === '03' || id === '27';
const findSolution = (id, level) => {
  if (id === '28') return solveTandem(level, []).solutions[0];
  if (id === '29') return solveSplitVote(level).solutions[0];
  return solveDeduction(id, level).solutions[0];
};
for (const id of ids) {
  test(id + ' oferece dicas estáveis e traduzidas no início, durante e no fim da fase', () => {
    for (let phase = 1; phase <= 10; phase++) {
      const level = getLevel(id + ':' + phase);
      const s = newSession(level),
        solution = findSolution(id, level);
      assert.ok(solution);
      const dots =
        id === '28'
          ? solution.flat().filter((i) => !level.g.includes(i))
          : isDots(id)
            ? solution.flatMap((v, i) => (v === 1 ? [i] : []))
            : null;
      const entries =
        dots ?? Object.entries(solution).filter(([i]) => !Object.hasOwn(level.givens ?? {}, i));
      for (const n of [0, Math.floor(entries.length / 2), entries.length - 1]) {
        if (dots) s.board.dots = entries.slice(0, n);
        else s.board.shapes = Object.fromEntries(entries.slice(0, n));
        const before = structuredClone(s),
          tag = hint(id, level, s);
        assert.equal(typeof tag, 'string');
        assert.ok(!tag.endsWith('conflict'), id + ':' + phase);
        assert.equal(hint(id, level, s), tag);
        assert.deepEqual(s, before);
        assert.equal(copy[tag]?.length, languages.length, tag);
        assert.ok(
          copy[tag].every((text) => text.length > 12 && !/\d/.test(text)),
          tag
        );
      }
    }
  });
}

test('Cascade distingue dedução para cima, para baixo e um trio contraditório', () => {
  const s = newSession({ w: 2 });
  assert.equal(hint('08', { w: 2, givens: { 0: 0, 2: 2 } }, s), 'reason-08-trio-up');
  assert.equal(hint('08', { w: 2, givens: { 0: 0, 1: 1 } }, s), 'reason-08-trio-down');
  s.board.shapes[2] = 1;
  assert.equal(hint('08', { w: 2, givens: { 0: 0, 1: 1 } }, s), 'reason-08-conflict');
});

test('Ripple prova exclusão pela distância e não pela ausência no gabarito', () => {
  const level = { w: 3, count: 1, c: { 0: 2 } };
  const s = newSession(level);
  s.board.dots = [1];
  assert.equal(hint('03', level, s), 'reason-03-conflict');
  for (const legal of [2, 4, 6]) {
    s.board.dots = [legal];
    assert.ok(!hint('03', level, s).includes('conflict'));
  }
});

test('Sight Line separa o total de pontos de uma contagem impossível em um raio', () => {
  const level = { w: 3, count: 1, c: { 0: [0, 0] } };
  const s = newSession(level);
  s.board.dots = [3];
  assert.equal(hint('27', level, s), 'reason-27-total-exclude');
  s.board.dots = [1];
  assert.equal(hint('27', level, s), 'reason-27-conflict');
});

test('Slantwise contrasta uma diagonal viável com uma ponta a mais no vértice', () => {
  const level = { w: 2, c: { 0: 0 } };
  const s = newSession(level);
  assert.equal(hint('25', level, s), 'reason-25-exclude');
  s.board.shapes[0] = 0;
  assert.equal(hint('25', level, s), 'reason-25-conflict');
});

test('Tandem trata riscos como hipóteses e não muda a validade da partida', () => {
  const level = { w: 2, z: [0, 0, 0, 0], g: [] };
  const s = newSession(level);
  s.board.notes = [0, 1, 2, 3];
  assert.equal(hint('28', level, s), 'tandem-note-review');
  s.board.dots = [0, 1];
  assert.ok(tandemVictory(level, s.board.dots));
  s.board.dots = [0, 3];
  assert.equal(hint('28', level, s), 'tandem-region-conflict');
});

test('Split Vote deduz da interseção e não exige concluir que cada pista falha isoladamente', () => {
  const level = { w: 3, q: { 0: 1, 1: 3 }, givens: {} };
  assert.equal(splitVoteHint(level), 'split-overlap');
  assert.ok(solveSplitVote(level).solutions.length > 0);
  const moves = { 0: 1, 2: 0 };
  assert.equal(splitVoteHint(level, moves), 'split-overlap-conflict');
  assert.equal(splitVoteHint(level, moves, { localOnly: true }), 'split-capacity');
  const proof = solveSplitVote(level, moves);
  assert.ok(proof.exhaustive && !proof.solutions.length);
});
