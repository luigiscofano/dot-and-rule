import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getLevel, hint, newSession, languages } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { solveGrid, solveTracks, trackCells, trackDots } from '../src/logic/pattern-grids.mjs';
import { solveBlackout, solveMirror } from '../src/logic/prints.mjs';

function expectHint(id, level, s, key) {
  const before = structuredClone(s);
  assert.equal(hint(id, level, s), key);
  assert.equal(hint(id, level, s), key);
  assert.deepEqual(s, before);
  assert.equal(copy[key]?.length, languages.length, key);
  assert.ok(
    copy[key].every((text) => text.length > 12 && !/\d/.test(text)),
    key
  );
}

test('Mirror Line diferencia pistas em ambos os lados de um ponto copiado no lado original', () => {
  const level = { w: 4, axis: 'v', g: [0, 6, 8, 9] },
    s = newSession(level);
  expectHint('01', level, s, 'mirror-both-sides');
  s.board.dots = [5];
  expectHint('01', level, s, 'mirror-distance');
  s.board.dots = [3, 5, 10];
  expectHint('01', level, s, 'mirror-unpaired');
  s.board.dots = [6];
  expectHint('01', level, s, 'mirror-same-side-conflict');
});

test('Blackout compara diferenças restantes da linha e distingue sobreposição de espaço em branco', () => {
  const level = {
      w: 3,
      v: [
        [0, 2],
        [1, 2]
      ]
    },
    s = newSession(level);
  expectHint('02', level, s, 'blackout-two-ways');
  s.board.dots = [0];
  expectHint('02', level, s, 'blackout-partial-line');
  s.board.dots = [0, 2];
  expectHint('02', level, s, 'blackout-cancelled-conflict');
  s.board.dots = [0, 3];
  expectHint('02', level, s, 'blackout-unprinted-conflict');
});

test('Wave responde ao número de trocas que as marcas atuais ainda permitem', () => {
  const level = getLevel('21:1'),
    s = newSession(level);
  expectHint('21', level, s, 'pattern-21-no-changes-left');
  s.board.shapes = { 0: 0 };
  expectHint('21', level, s, 'pattern-21-all-change');
  s.board.shapes = { 0: 0, 3: 1, 6: 0 };
  expectHint('21', level, s, 'pattern-21-narrow-line');
  const fixture = { w: 3, c: [2, 1, 1, 1, 1, 1], givens: {} };
  s.board.shapes = { 0: 0, 1: 0 };
  expectHint('21', fixture, s, 'pattern-21-conflict');
});

test('Odd Tracks fundamenta o cancelamento no estado atual sem escolher qual faixa alternar', () => {
  const level = getLevel('26:3'),
    s = newSession(level);
  const rem = trackDots(level, s.board.dots);
  const supports = rem.map((_, i) =>
    level.g.map((d, j) => (trackCells(level.w, d).includes(i) ? j : -1)).filter((j) => j >= 0)
  );
  const compare = (i, j) =>
    rem[i] !== rem[j] &&
    supports[i].some((x) => supports[j].includes(x)) &&
    supports[i].filter((x) => !supports[j].includes(x)).length +
      supports[j].filter((x) => !supports[i].includes(x)).length ===
      1;
  assert.ok(rem.some((_, i) => rem.some((_, j) => compare(i, j))));
  expectHint('26', level, s, 'pattern-26-cancel-shared');
  s.board.dots = [1, 3];
  expectHint('26', level, s, 'pattern-26-parity');
});

for (const id of ['01', '02', '21', '26']) {
  test(id + ' retorna texto estável e localizado em três etapas de todas as fases', () => {
    for (let phase = 1; phase <= 10; phase++) {
      const level = getLevel(id + ':' + phase),
        s = newSession(level);
      const values =
        id === '01'
          ? solveMirror(level)
          : id === '02'
            ? solveBlackout(level)
            : id === '26'
              ? solveTracks(level).solution
              : Object.entries(solveGrid(id, level).solutions[0]).filter(
                  ([i]) => !Object.hasOwn(level.givens, i)
                );
      for (const n of [0, Math.floor(values.length / 2), values.length - 1]) {
        if (id === '19' || id === '21') s.board.shapes = Object.fromEntries(values.slice(0, n));
        else s.board.dots = values.slice(0, n);
        const key = hint(id, level, s);
        assert.ok(!key.endsWith('conflict'));
        expectHint(id, level, s, key);
      }
    }
  });
}
