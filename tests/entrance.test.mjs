import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  campaignSeal,
  catalogNumbers,
  entranceCopy,
  gameFromHash,
  gameMenu,
  themeIcon,
  wordmark
} from '../src/app/entrance.mjs';
import { campaignKey, games, getLevel, newSession, readSave } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { progressCount } from '../src/app/hub-extras.mjs';
import { renderBoard } from '../src/app/boards.mjs';

test('menu é a rota padrão e só aceita rotas de jogos do catálogo', () => {
  for (const value of ['', '#play', '#game-00', '#game-33', '#game-01-extra'])
    assert.equal(gameFromHash(value), null);
  for (const { id } of games) assert.equal(gameFromHash('#game-' + id), id);
});
test('o menu exibe todos os jogos em ordem editorial, em três seções de categoria', () => {
  const groups = ['position', 'lines', 'patterns'];
  const numbers = catalogNumbers(groups, games);
  assert.deepEqual(
    [...numbers.values()],
    Array.from({ length: games.length }, (_, i) => String(i + 1).padStart(2, '0'))
  );
  const html = gameMenu({
    groups,
    games,
    numbers,
    t: (k) => k,
    action: (id, label, options) => `<button id="${id}" ${options.attrs ?? ''}>${label}</button>`,
    completed: () => 0
  });
  assert.equal((html.match(/id="g\d+"/g) ?? []).length, games.length);
  assert.deepEqual(
    [...html.matchAll(/id="g(\d+)"/g)].map((match) => match[1]),
    [
      '28',
      '27',
      '24',
      '01',
      '03',
      '31',
      '25',
      '07',
      '06',
      '13',
      '21',
      '26',
      '30',
      '22',
      '29',
      '08',
      '20',
      '32'
    ]
  );
  assert.equal(games.find((game) => game.id === '21').group, 'lines');
  assert.equal(games.find((game) => game.id === '22').group, 'patterns');
  assert.doesNotMatch(html, /catalog-intro|catalog-filters|catalog-tagline/);
  for (const group of groups) {
    assert.ok(html.includes(`class="guide-shelf" data-category="${group}"`));
  }
  for (const game of games) {
    assert.ok(
      html.includes(
        `id="g${game.id}" data-category="${game.group}" data-catalog-index="${numbers.get(game.id)}"`
      )
    );
  }
});
test('textos de entrada são completos nos quatro idiomas e a marca é invariável', () => {
  for (let lang = 0; lang < 4; lang++)
    for (const key of ['menu-settings', 'progress', 'heading', 'hub-games'])
      assert.ok(entranceCopy(key, lang));
  assert.ok(wordmark().includes('aria-label="Dot and Rule."'));
});

test('sol e lua são vetores decorativos de traço monocromático', () => {
  for (const kind of ['sun', 'moon']) {
    assert.match(themeIcon(kind), new RegExp('^<svg class="theme-icon theme-icon--' + kind + '"'));
    assert.match(themeIcon(kind), /aria-hidden="true".*stroke="currentColor"/);
  }
});

test('os tabuleiros não exibem a legenda redundante de alternância', () => {
  for (const { id } of games) {
    const level = getLevel(campaignKey(id, 1));
    const html = renderBoard(id, level, newSession(level), (key) => key, false);
    assert.doesNotMatch(html, /exclusion-guide|exclusion-cycle/, id);
  }
});

test('ambas as vistas exibem nome e progresso sem mudar seus destinos', () => {
  const groups = ['position', 'lines', 'patterns'];
  for (const compact of [false, true]) {
    const html = gameMenu({
      groups,
      games,
      numbers: catalogNumbers(groups, games),
      t: (k) => k,
      compact,
      action: (id, label, { label: name }) =>
        `<button id="${id}" aria-label="${name ?? ''}">${label}</button>`,
      completed: () => 3
    });
    const cards = [
      ...html.matchAll(/<button id="g(\d+)" aria-label="([^"]+)">([\s\S]+?)<\/button>/g)
    ];
    assert.equal(cards.length, games.length);
    for (const [, id, name, contents] of cards) {
      const { title } = games.find((game) => game.id === id);
      assert.equal(name, `${title} · menu-daily`);
      assert.ok(contents.includes(`<span class="catalog-title">${title}</span>`));
      assert.ok(contents.includes('<small class="guide-progress">3/10</small>'));
      assert.match(contents, /<svg.*aria-hidden="true"/);
    }
  }
});

test('progresso anterior de outros jogos continua disponível ao retirar Quarter Turn', () => {
  const state = {
    version: 1,
    active: '14:1',
    sessions: {
      '14:1': newSession(getLevel('14:1')),
      '06:1': newSession(getLevel('06:1'))
    },
    completed: { '14:1': 'assisted', '06:1': 'unassisted' },
    lastGroup: { patterns: '14', lines: '06' }
  };
  const saved = readSave({ getItem: () => JSON.stringify(state) });
  assert.equal(saved.active, '28:1');
  assert.equal(saved.lastGroup.patterns, '29');
  assert.equal(saved.completed['14:1'], undefined);
  assert.deepEqual(saved.sessions['06:1'], state.sessions['06:1']);
  assert.equal(saved.completed['06:1'], 'unassisted');
});

test('a grade compacta usa um símbolo decorativo e texto nos quatro idiomas', () => {
  const groups = ['position', 'lines', 'patterns'];
  for (let language = 0; language < 4; language++) {
    const html = gameMenu({
      groups,
      games,
      numbers: catalogNumbers(groups, games),
      t: (key) => key,
      action: (id, label) => `<button id="${id}">${label}</button>`,
      completed: () => 0,
      compact: true,
      language
    });
    const icons = [...html.matchAll(/<span class="guide-emblem">(<svg.*?<\/svg>)<\/span>/g)].map(
      (match) => match[1]
    );
    assert.equal(icons.length, games.length);
    assert.equal(new Set(icons).size, games.length);
    assert.ok(icons.every((icon) => icon.includes('aria-hidden="true"')));
    assert.equal((html.match(/class="guide-description">[^<]+</g) ?? []).length, games.length);
  }
});

test('o título acessível continua localizado sem criar um bloco acima dos jogos', () => {
  const groups = ['position', 'lines', 'patterns'];
  const expected = ['Choose a game', 'Escolha um jogo', 'Elige un juego', 'Choisissez un jeu'];
  for (const [language, label] of expected.entries()) {
    const html = gameMenu({
      groups,
      games,
      numbers: catalogNumbers(groups, games),
      t: (key) => entranceCopy(key, language) ?? key,
      action: () => '',
      completed: () => 0,
      language
    });
    assert.ok(html.includes(`<h1 class="visually-hidden" tabindex="-1">${label}</h1>`));
    assert.doesNotMatch(html, /catalog-overline|catalog-intro|catalog-filters/);
  }
});

test('selos dependem das 100 fases oficiais, da melhor conclusão e não de desafios diários', () => {
  for (const { id } of games) {
    const levels = campaignLevels(id);
    const complete = Object.fromEntries(
      levels.map(({ number }) => [campaignKey(id, number), 'unassisted'])
    );
    const first = campaignKey(id, levels[0].number);
    // A antiga coroa de 50 conclusões deve ceder lugar ao progresso parcial.
    const former = Object.fromEntries(
      levels
        .filter(({ number }) => number <= 50)
        .map(({ number }) => [campaignKey(id, number), 'unassisted'])
    );
    assert.equal(progressCount(former, id, levels).solved, 50);
    assert.equal(campaignSeal(progressCount(former, id, levels)), null);
    const records = { ...complete, [id + ':daily-v3:2026-12-22']: 'assisted' };
    assert.equal(campaignSeal(progressCount(records, id, levels)), 'solo');
    records[first] = 'assisted';
    assert.equal(campaignSeal(progressCount(records, id, levels)), 'help');
    records[first] = true;
    assert.equal(campaignSeal(progressCount(records, id, levels)), 'legacy');
    delete records[first];
    assert.equal(campaignSeal(progressCount(records, id, levels)), null);
  }
  assert.equal(campaignSeal({ total: 0, solved: 0, solo: 0, help: 0 }), null);
});

test('os dois selos são decorativos e anunciam a conclusão nos quatro idiomas', () => {
  const groups = ['position', 'lines', 'patterns'];
  for (const compact of [false, true])
    for (let language = 0; language < 4; language++) {
      const html = gameMenu({
        groups,
        games,
        numbers: catalogNumbers(groups, games),
        language,
        compact,
        t: (key) => entranceCopy(key, language) ?? key,
        action: (id, label, options) =>
          `<button id="${id}" aria-label="${options.label ?? ''}">${label}</button>`,
        campaignProgress: (id) => ({
          solved: id === '28' || id === '25' || id === '26' ? 100 : 99,
          total: 100,
          solo: id === '28' ? 100 : 99,
          help: id === '25' ? 1 : 0
        })
      });
      for (const kind of ['solo', 'help', 'legacy']) {
        assert.equal((html.match(new RegExp('campaign-badge--' + kind, 'g')) || []).length, 1);
        assert.ok(html.includes(entranceCopy('campaign-complete-' + kind, language)));
        assert.match(html, new RegExp('campaign-badge--' + kind + '" aria-hidden="true"'));
      }
    }
});

test('o contador de todas as fases aparece em todos os cartões, inclusive com zero', () => {
  const groups = ['position', 'lines', 'patterns'];
  for (const compact of [false, true]) {
    const html = gameMenu({
      groups,
      games,
      numbers: catalogNumbers(groups, games),
      t: (k) => k,
      compact,
      action: (id, label) => `<button id="${id}">${label}</button>`,
      campaignProgress: (id) => ({
        total: campaignLevels(id).length,
        solved: id === '28' ? 2 : 0,
        solo: id === '28' ? 2 : 0,
        help: 0
      })
    });
    assert.equal((html.match(/class="guide-progress">0\/100<\/small>/g) || []).length, 17);
    assert.equal((html.match(/class="guide-progress">2\/100<\/small>/g) || []).length, 1);
  }
});

test('calendário e fases conservam geometria e referência de degradê exclusiva por categoria', () => {
  const groups = ['position', 'lines', 'patterns'],
    numbers = catalogNumbers(groups, games);
  const render = (compact) =>
    gameMenu({
      groups,
      games,
      numbers,
      t: (key) => key,
      compact,
      action: (id, body, options) =>
        `<button id="${id}" aria-label="${options.label ?? ''}">${body}</button>`,
      completed: () => 0,
      dailyStatus: () => ({ solved: true, streak: 2 })
    });
  const both = render(false) + render(true),
    ids = [...both.matchAll(/<linearGradient id="(catalog-control-gradient-\d+)"/g)].map(
      (match) => match[1]
    );
  assert.equal(ids.length, 72);
  assert.equal(new Set(ids).size, 72);
  for (const id of ids) assert.ok(both.includes('stroke="url(#' + id + ')"'));
  for (const game of games) {
    for (const [action, shape, width] of [
      ['daily-calendar-', 'M3 9h14M7 3v4m6-4v4m-5 5h4', '1.5'],
      ['catalog-levels-', 'M4 14.5h4v-4h4v-4h4M4 17h12', '1.45']
    ]) {
      const button = both.split('id="' + action + game.id + '"')[1].split('</button>')[0];
      assert.ok(button.includes('data-control-category="' + game.group + '"'));
      assert.ok(button.includes('stroke-width="' + width + '"'));
      assert.ok(button.includes('viewBox="0 0 20 20"'));
      assert.ok(button.includes('fill="none"'));
      assert.ok(button.includes(shape));
      assert.ok(button.includes('aria-hidden="true"'));
      if (action === 'daily-calendar-')
        assert.ok(button.includes('catalog-daily-mark') && button.includes('streak-flame'));
    }
  }
});
