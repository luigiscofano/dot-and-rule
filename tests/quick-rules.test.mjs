import assert from 'node:assert/strict';
import { test } from 'node:test';
import { quickRules } from '../src/app/quick-rules.mjs';
import { quickRuleExample, quickRuleCopy } from '../src/app/quick-rule-data.mjs';
import { seamCount, coversWon, solveCovers } from '../src/logic/covers.mjs';
import { ruleExamples, ruleBoard, ruleLabels } from '../src/app/rule-examples.mjs';
import { won } from '../src/app/session.mjs';
import { revealHintNotice } from '../src/app/hint-viewport.mjs';
import { games } from '../src/app/session.mjs';
import { copy } from '../src/app/strings.mjs';
import { childShape } from '../src/logic/deductions.mjs';
import { newRules } from '../src/app/new-game-copy.mjs';
import { editionRules } from '../src/app/print-edition.mjs';

test('regras rápidas mostram a configuração resolvida e o contraste, sem controles', () => {
  for (const { id } of games)
    for (const [i, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
      const t = (key) => copy[key]?.[i] ?? '';
      const html = quickRules(id, lang, t);
      assert.ok(html.includes(ruleLabels[2][i]) && html.includes(ruleLabels[1][i]), id);
      assert.match(html, /quick-example-caption/);
      assert.equal((html.match(/class="quick-rule-plate"/g) || []).length, 2);
      for (const label of quickRuleCopy(id, lang).filter(Boolean))
        assert.ok(html.includes(label), id + ' ' + lang + ' ' + label);
      assert.match(html, /rule-example-good/);
      assert.match(html, /rule-example-bad/);
      assert.doesNotMatch(html, /<button|data-action=/, id);
      assert.equal((html.match(/class="quick-illustration"/g) || []).length, 2);
      if (['31', '32'].includes(id))
        assert.equal((html.match(/class="quick-change"/g) || []).length, id === '31' ? 3 : 2);
    }
});

test('cada contraste tem solução válida e configuração inválida certificadas pelo motor', () => {
  let count = 0;
  for (const { id } of games) {
    const examples = ruleExamples(id);
    assert.ok(examples.length >= 2, id);
    for (const { level, good, bad, focus, badFocus, copy: captions } of examples) {
      ++count;
      assert.equal(won(id, level, good), true, id);
      assert.equal(won(id, level, bad), false, id);
      assert.ok(focus.length && badFocus.length, id);
      assert.equal(captions.length, 4);
      assert.ok(
        captions.every((s) => s.length > 15),
        id
      );
      assert.notDeepEqual(good.board, bad.board, id);
      for (const [i] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
        const t = (key) => copy[key]?.[i] ?? '';
        assert.doesNotMatch(
          ruleBoard(id, level, bad, t, { focus: badFocus, kind: 'bad' }),
          /<button|data-action=/
        );
      }
    }
  }
  assert.ok(count >= 38);
});

test('Cascade ensina as duas combinações de símbolos', () => {
  assert.equal(childShape(1, 1), 2);
  const [different, equal] = ruleExamples('08');
  assert.match(different.copy[1], /Pais diferentes/);
  assert.match(equal.copy[1], /Pais iguais/);
  assert.equal(different.good.board.shapes[4], 0);
  assert.equal(equal.good.board.shapes[9], 2);
});

test('abrir dica mantém texto e marca juntos sem rolar quando já estão visíveis', () => {
  const shifts = [];
  const note = {
    getBoundingClientRect: () => ({ top: 50, bottom: 110 }),
    scrollIntoView: (opts) => shifts.push(['note', opts.block])
  };
  const target = {
    getBoundingClientRect: () => ({ top: 10, bottom: 30 }),
    scrollIntoView: (opts) => shifts.push(['target', opts.block])
  };
  const root = {
    querySelector: (selector) =>
      selector === '[data-active-hint]' ? note : selector.includes('primary') ? target : null,
    querySelectorAll: () => [target]
  };
  revealHintNotice(root, { top: 0, bottom: 120 });
  assert.deepEqual(shifts, []);
  revealHintNotice(root, { top: 10, bottom: 110 });
  assert.deepEqual(shifts, []);
  revealHintNotice(root, { top: 8, bottom: 108 });
  assert.deepEqual(shifts, [['note', 'nearest']]);
});

test('cartão abaixo de uma grade alta sobe para perto da casa, sem botão nem sobreposição', () => {
  let moved = false;
  const shifts = [];
  const note = {
    getBoundingClientRect: () => (moved ? { top: 0, bottom: 50 } : { top: 700, bottom: 760 }),
    scrollIntoView: (opts) => shifts.push(['note', opts.block]),
    nextSibling: null
  };
  const target = {
    getBoundingClientRect: () => (moved ? { top: 70, bottom: 100 } : { top: 0, bottom: 30 }),
    scrollIntoView: (opts) => shifts.push(['target', opts.block])
  };
  const layout = {
    classList: {
      add: () => {
        moved = true;
      },
      remove: () => {
        moved = false;
      }
    },
    insertBefore: () => {
      moved = true;
    }
  };
  const field = { parentElement: layout };
  note.parentElement = {
    insertBefore: () => {
      moved = false;
    }
  };
  const root = {
    querySelector: (selector) =>
      selector === '[data-active-hint]' ? note : selector.includes('primary') ? target : field,
    querySelectorAll: () => [target]
  };
  revealHintNotice(root, { top: 200, bottom: 540 });
  assert.ok(moved);
  assert.deepEqual(shifts, [['note', 'nearest']]);
});

test('as prévias aprovadas usam solução válida e um contraste específico para todos os jogos', () => {
  for (const { id } of games) {
    const ex = quickRuleExample(id);
    assert.ok(won(id, ex.level, ex.good), id);
    assert.ok(!won(id, ex.level, ex.bad), id);
    assert.notDeepEqual(ex.good.board, ex.bad.board, id);
  }
  const seam = quickRuleExample('13'),
    pairs = (s) => Object.entries(s.board.shapes).map(([a, b]) => [+a, b]);
  assert.equal(seamCount(4, pairs(seam.good), 0, 1), 1);
  assert.equal(seamCount(4, pairs(seam.bad), 0, 1), 2);
  const perforate = quickRuleExample('22');
  assert.equal(perforate.level.w, 3);
  assert.equal(perforate.level.h, 2);
  assert.ok(coversWon('22', perforate.level, perforate.good.board.shapes));
  assert.equal(
    solveCovers('22', perforate.level, { placed: perforate.bad.board.shapes, limit: 1 }).length,
    0
  );
  const ripple = quickRuleExample('03');
  assert.equal(ripple.good.board.dots.length, 1);
  assert.ok(
    !won('03', ripple.level, { ...ripple.good, board: { ...ripple.good.board, dots: [] } })
  );
});

test('Crownwake e Silk Mill mantêm a explicação clara no app e nas duas folhas de regras', () => {
  for (const [i, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
    const edition = editionRules(i);
    for (const id of ['31', '32']) {
      assert.equal(quickRuleCopy(id, lang)[0], newRules[id][i]);
      assert.ok(edition.includes(newRules[id][i]), id + ' ' + lang);
    }
  }
  const crown = newRules['31'][1];
  assert.match(crown, /trecho entre duas coroas consecutivas/);
  assert.match(crown, /número em uma aresta/);
  const silk = newRules['32'][1];
  assert.match(silk, /dois fios independentes/);
  assert.match(silk, /curvas espelhadas \(cima–esquerda, baixo–direita\)/);
  assert.match(silk, /símbolos iguais nas bordas, sem ciclos internos/);
  assert.doesNotMatch(silk, /losango|transforma/i);
  assert.doesNotMatch(quickRuleCopy('32', 'pt-BR', true)[0], /espelhadas/);
});
