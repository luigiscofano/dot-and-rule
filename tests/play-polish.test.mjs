import test from 'node:test';
import assert from 'node:assert/strict';
import {
  boardWidth,
  directKey,
  firstCampaign,
  shareText,
  playPolishCopy
} from '../src/app/play-polish.mjs';

test('tabuleiros pequenos não são esticados como os avançados', () => {
  assert.equal(boardWidth({ w: 4 }), 350);
  assert.equal(boardWidth({ w: 16 }), 660);
  assert.ok(boardWidth({ w: 6 }) > boardWidth({ w: 4 }));
});
test('atalho marca ou apaga nas mesmas opções do ciclo, sem transformar ligações', () => {
  assert.equal(directKey('28', '1'), 0);
  assert.equal(directKey('28', '2'), 1);
  assert.equal(directKey('28', '3'), undefined);
  assert.equal(directKey('08', '3'), 2);
  assert.equal(directKey('06', '0'), undefined);
  assert.equal(directKey('28', '0'), null);
});
test('atalho inicial considera só as fases da campanha, não o desafio diário', () => {
  const levels = [{ number: 1 }, { number: 8 }];
  const save = { sessions: { '28:daily-v3:2026-12-23': { undo: [{}] } }, completed: {} };
  assert.ok(firstCampaign(save, '28', levels));
  save.sessions['28:8'] = { undo: [{}] };
  assert.equal(firstCampaign(save, '28', levels), false);
});
test('resultado compartilhável não inclui o tabuleiro ou dados do navegador', () => {
  assert.equal(
    shareText({
      game: { title: 'Tandem' },
      phase: 'Fase 1',
      mode: 'Sem ajuda',
      link: 'https://example.com/',
      board: { secret: true }
    }),
    'Dot and Rule. · Tandem\nFase 1\nSem ajuda\nhttps://example.com/'
  );
  for (let i = 0; i < 4; i++)
    for (const key of ['try-first', 'share-result', 'keys-help']) assert.ok(playPolishCopy(key, i));
});

import { mixedMagazine, mixedMagazineIds } from '../src/app/print-phase.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
test('edições temáticas têm quantidade correta e fases oficiais distintas', () => {
  const counts = [36, 28, 36];
  for (let i = 0; i < mixedMagazineIds.length; i++) {
    const edition = mixedMagazine(mixedMagazineIds[i], 1, campaignLevels);
    assert.equal(edition.keys.length, counts[i]);
    assert.equal(new Set(edition.keys).size, counts[i]);
    assert.match(edition.description, new RegExp(`^${counts[i]}\\b`));
  }
});
