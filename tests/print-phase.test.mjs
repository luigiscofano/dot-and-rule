import assert from 'node:assert/strict';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { games, getLevel, newSession, won } from '../src/app/session.mjs';
import {
  canPrintPhase,
  printablePhase,
  printPhase,
  printPhaseLabel,
  solutionForPrint,
  magazineKeys,
  printableMagazine,
  printableBooklet
} from '../src/app/print-phase.mjs';

test('o catálogo No Papel inclui as campanhas ativas e exclui diário, aleatório e legado', () => {
  for (const { id } of campaign) {
    assert.equal(
      canPrintPhase(id + ':1'),
      games.some((game) => game.id === id)
    );
    assert.equal(canPrintPhase(id + ':hard:123'), false);
    assert.equal(canPrintPhase(id + ':daily-v3:2026-12-22'), false);
  }
  for (const { id } of games) {
    assert.equal(canPrintPhase(id + ':11'), true);
    assert.equal(canPrintPhase(id + ':50'), true);
    assert.equal(canPrintPhase(id + ':100'), true);
  }
  for (const key of [null, '', '25:0', '27:101', '28:01']) assert.equal(canPrintPhase(key), false);
});

function winningBoard(id, level, solution) {
  const session = newSession(level);
  if (id === '06') session.board.links = solution;
  else if (id === '24') session.board.shapes = Object.fromEntries(solution);
  else if (id === '28') session.board.dots = solution.flat().filter((i) => !level.g.includes(i));
  else if (id === '03' || id === '27')
    session.board.dots = solution.flatMap((v, i) => (v === 1 ? [i] : []));
  else if (id === '23') session.board.dots = solution.slice(1);
  else if (['01', '02', '26'].includes(id)) session.board.dots = solution;
  else if (['08', '21', '29', '30', '32'].includes(id))
    session.board.shapes = Object.fromEntries(
      Object.entries(solution).filter(([cell]) => !Object.hasOwn(level.givens, cell))
    );
  else session.board.shapes = { ...solution };
  return session;
}

test('as 1800 fases têm tabuleiro, texto legível e gabarito separado', () => {
  let checked = 0;
  for (const { id, title } of games) {
    for (const [index, { number }] of campaignLevels(id).entries()) {
      const key = id + ':' + number;
      const level = getLevel(key);
      const solution = solutionForPrint(id, level);
      assert.notEqual(solution, null, key + ' sem gabarito');
      assert.notEqual(solution, undefined, key + ' sem gabarito');
      assert.equal(
        won(id, level, winningBoard(id, level, solution)),
        true,
        key + ' gabarito inválido'
      );
      for (let language = 0; language < 4; language++) {
        const html = printablePhase(key, level, language);
        assert.ok(html, key + ' / ' + language);
        const sheets = html.match(/<article class="paper-print-sheet">[\s\S]*?<\/article>/g);
        assert.equal(sheets.length, 2, key);
        assert.match(sheets[0], new RegExp(title + ' · .+ ' + (index + 1) + '</h1>'));
        assert.equal((html.match(/<svg /g) ?? []).length, 2, key);
        assert.doesNotMatch(
          html,
          /\{count\}|undefined|NaN|<button|<script|data-action|#a52f1b/,
          key
        );
        assert.notEqual(
          sheets[0].split('<svg ')[1],
          sheets[1].split('<svg ')[1],
          key + ' mostra gabarito no desafio'
        );
      }
      checked++;
    }
  }
  assert.equal(checked, 1800);
});

test('a ação e os títulos da folha são traduzidos', () => {
  assert.deepEqual([0, 1, 2, 3].map(printPhaseLabel), [
    'Print level',
    'Imprimir fase',
    'Imprimir nivel',
    'Imprimer le niveau'
  ]);
  const level = campaign.find((g) => g.id === '27').levels[0].data;
  const localized = [
    'One valid solution',
    'Uma solução válida',
    'Una solución válida',
    'Une solution valide'
  ];
  for (const [language, title] of localized.entries()) {
    assert.ok(printablePhase('27:1', level, language).includes(title));
  }
});

test('a ação imprime no próprio navegador e limpa a folha temporária', () => {
  let paper,
    afterPrint,
    printed = false;
  const classes = new Set();
  const level = campaign.find((g) => g.id === '25').levels[0].data;
  const original = { document: globalThis.document, window: globalThis.window };
  globalThis.document = {
    querySelector: () => paper,
    createElement: () => ({
      remove() {
        paper = null;
      }
    }),
    body: {
      append(el) {
        paper = el;
      },
      classList: {
        add(v) {
          classes.add(v);
        },
        remove(v) {
          classes.delete(v);
        }
      }
    }
  };
  globalThis.window = {
    addEventListener(type, callback, options) {
      assert.equal(type, 'afterprint');
      assert.equal(options.once, true);
      afterPrint = callback;
    },
    print() {
      printed = true;
      assert.ok(paper.innerHTML.includes('break-before:page'));
      assert.ok(classes.has('paper-print-active'));
    }
  };
  try {
    assert.equal(printPhase('04:1', level, 1), false);
    assert.ok(!printed);
    assert.equal(printPhase('25:1', level, 1), true);
    assert.ok(printed);
    assert.ok(paper.innerHTML.includes('Folha de jogo'));
    afterPrint();
    assert.equal(paper, null);
    assert.equal(classes.size, 0);
  } finally {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  }
});

test('revistas prontas contêm 40 chaves estáveis por jogo e quatro dificuldades', () => {
  for (const { id } of games) {
    const levels = campaignLevels(id);
    const keys = magazineKeys(id, levels);
    assert.equal(keys.length, 40);
    assert.equal(new Set(keys).size, 40);
    const tiers = keys.map(
      (key) => levels.find((e) => e.number === Number(key.split(':')[1])).difficulty
    );
    assert.deepEqual(
      tiers,
      ['easy', 'medium', 'hard', 'expert'].flatMap((tier) => Array(10).fill(tier))
    );
  }
});
test('revista: capa localizada, 40 desafios e respostas menores em dez folhas próprias', () => {
  const keys = magazineKeys('28', campaignLevels('28'));
  const entries = keys.map((key) => ({ key, level: getLevel(key) }));
  for (const language of [0, 1, 2, 3]) {
    const preview = printableMagazine(entries, language, true, 2);
    assert.equal((preview.match(/<article /g) ?? []).length, 40);
    assert.doesNotMatch(preview, /magazine-answers/);
    const booklet = printableMagazine(entries, language, false, 2);
    assert.equal((booklet.match(/<article /g) ?? []).length, 80);
    assert.equal((booklet.match(/magazine-page magazine-puzzles/g) ?? []).length, 20);
    assert.equal((booklet.match(/magazine-page magazine-answers/g) ?? []).length, 10);
    assert.ok(booklet.indexOf('magazine-answers') > booklet.lastIndexOf('magazine-puzzles'));
    assert.doesNotMatch(booklet.slice(booklet.indexOf('magazine-answers')), /paper-print-rules/);
  }
  assert.equal(printableMagazine(entries.slice(0, 39), 1), null);
});

test('qualquer caderno começa com uma capa e exatamente duas referências dos 18 jogos, sem regras repetidas', () => {
  const entries = ['03:1', '27:1'].map((key) => ({ key, level: getLevel(key) }));
  for (const language of [0, 1, 2, 3]) {
    for (const layout of [1, 2, 4]) {
      const html = printableBooklet(entries, language, false, layout, 'Meu <caderno>');
      assert.equal((html.match(/class="paper-print-page magazine-cover"/g) ?? []).length, 1);
      const rules = html.split('data-rules-page="').slice(1);
      assert.deepEqual(
        rules.map((sheet) => (sheet.match(/data-print-rule="/g) ?? []).length),
        [9, 9]
      );
      assert.deepEqual(
        [...html.matchAll(/data-print-rule="(\d+)"/g)].map((m) => m[1]).sort(),
        games.map((g) => g.id).sort()
      );
      assert.equal((html.match(/class="paper-puzzle-count"/g) ?? []).length, 4);
      assert.doesNotMatch(html, /class="paper-print-rules"|Meu <caderno>/);
      assert.ok(html.includes('Meu &lt;caderno&gt;'));
      assert.match(
        html,
        [
          'fewest possible dots',
          'menor número possível de pontos',
          'menor cantidad posible de puntos',
          'moins de points possible'
        ].map((value) => new RegExp(value))[language]
      );
      assert.ok(html.indexOf('magazine-cover') < html.indexOf('magazine-rules'));
      assert.ok(html.lastIndexOf('magazine-rules') < html.indexOf('magazine-puzzles'));
    }
  }
});
