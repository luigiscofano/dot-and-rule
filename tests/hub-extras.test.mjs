import test from 'node:test';
import assert from 'node:assert/strict';
import { hubPages, hubHashes } from '../src/app/hub-navigation.mjs';
import { hubExtraCopy, progressCount } from '../src/app/hub-extras.mjs';
import { printableBooklet } from '../src/app/print-phase.mjs';
import { getLevel } from '../src/app/session.mjs';

test('ordem e URLs das quatro páginas', () => {
  assert.deepEqual(hubPages, ['menu', 'progress', 'paper', 'settings']);
  assert.equal(new Set(Object.values(hubHashes)).size, 4);
  assert.equal(Object.values(hubHashes).includes('#collections'), false);
});
test('contagem separa assistência e não inclui diários nem fase fora do filtro', () => {
  const records = {
    '25:1': 'unassisted',
    '25:2': 'assisted',
    '25:3': true,
    '25:4': 'unassisted',
    '25:daily-v2:2026-12-21': 'unassisted'
  };
  assert.deepEqual(
    progressCount(
      records,
      '25',
      [1, 2, 3].map((number) => ({ number }))
    ),
    { total: 3, solved: 3, solo: 1, help: 1, legacy: 1 }
  );
});
test('caderno real coloca desafios antes dos gabaritos e não mostra soluções na prévia', () => {
  const entries = ['25:1', '28:4', '27:7'].map((key) => ({ key, level: getLevel(key) }));
  const complete = printableBooklet(entries, 1),
    preview = printableBooklet(entries, 1, true);
  assert.equal(complete.match(/<article/g).length, 6);
  assert.equal(preview.match(/<article/g).length, 3);
  assert.ok(complete.indexOf('Uma solução válida') > complete.lastIndexOf('Folha de jogo'));
  assert.doesNotMatch(preview, /Uma solução válida/);
});

test('cada caderno mantém suas fases, filtro e diagramação ao recarregar', async () => {
  const { activeBook, addPaperPhase, createBooklet, includedPhases, readBooklets, writeBooklets } =
    await import('../src/app/paper-booklets.mjs');
  let raw = null;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const state = readBooklets(storage);
  const other = createBooklet(state);
  other.name = 'Férias';
  other.layout = 4;
  assert.equal(addPaperPhase(other, '25:1'), true);
  assert.equal(addPaperPhase(other, '25:2'), true);
  assert.equal(addPaperPhase(other, '28:3'), true);
  assert.equal(addPaperPhase(other, '25:2'), false);
  assert.equal(addPaperPhase(other, '25:100'), true);
  assert.equal(addPaperPhase(other, '06:1'), true);
  assert.equal(addPaperPhase(other, '04:1'), false);
  other.filter = '25';
  assert.deepEqual(includedPhases(other), ['25:1', '25:2', '25:100']);
  assert.equal(writeBooklets(storage, state), true);
  const reloaded = readBooklets(storage);
  assert.deepEqual(activeBook(reloaded), other);
  assert.equal(reloaded.books[0].keys.length, 3);
  const badStorage = {
    getItem: () => '{',
    setItem() {
      throw Error();
    }
  };
  assert.equal(readBooklets(badStorage).books.length, 1);
  assert.equal(writeBooklets(badStorage, state), false);
});

test('separação de gabaritos funciona com páginas parcialmente preenchidas', () => {
  const entries = ['25:1', '25:2', '25:3', '28:4', '27:7'].map((key) => ({
    key,
    level: getLevel(key)
  }));
  for (const perPage of [1, 2, 4]) {
    const full = printableBooklet(entries, 1, false, perPage);
    const pages = full.split('<div class="paper-print-page magazine-page ').slice(1);
    const puzzles = Math.ceil(5 / perPage);
    assert.equal(pages.length, puzzles + Math.ceil(5 / 4));
    assert.ok(
      pages
        .slice(0, puzzles)
        .every(
          (page) =>
            (page.match(/<article/g) ?? []).length <= perPage &&
            !page.includes('Uma solução válida')
        )
    );
    assert.ok(
      pages
        .slice(puzzles)
        .every(
          (page) => (page.match(/<article/g) ?? []).length <= 4 && !page.includes('Folha de jogo')
        )
    );
  }
});

test('excluir cadernos mantém os demais e uma biblioteca vazia continua vazia após recarregar', async () => {
  const { activeBook, createBooklet, deleteBooklet, readBooklets, writeBooklets } = await import(
    '../src/app/paper-booklets.mjs'
  );
  let raw = null;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const state = readBooklets(storage);
  const second = createBooklet(state),
    third = createBooklet(state);
  second.name = 'Treino';
  state.active = second.id;
  assert.equal(deleteBooklet(state, 999), false);
  assert.equal(deleteBooklet(state, 1), true);
  assert.equal(activeBook(state), second);
  assert.equal(deleteBooklet(state, second.id), true);
  assert.equal(activeBook(state), third);
  assert.equal(deleteBooklet(state, third.id), true);
  assert.equal(state.active, null);
  assert.equal(writeBooklets(storage, state), true);
  const reloaded = readBooklets(storage);
  assert.deepEqual(reloaded, { active: null, books: [] });
  assert.deepEqual(createBooklet(reloaded).keys, []);
});

test('introdução No Papel menciona a impressão nos quatro idiomas', () => {
  const expected = ['print', 'imprimir', 'imprimir', 'imprimer'];
  expected.forEach((word, index) => assert.ok(hubExtraCopy('paper-intro', index).includes(word)));
});
