import assert from 'node:assert/strict';
import test from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { copy } from '../src/app/strings.mjs';
import { solveInflow } from '../src/logic/inflow.mjs';
import { solveTandem } from '../src/logic/tandem.mjs';
import { solveSplitVote } from '../src/logic/split-vote.mjs';
import {
  getLevel,
  newSession,
  chooseCell,
  chooseShape,
  undo,
  redo,
  hint,
  won,
  campaignRevision,
  readSave,
  writeSave
} from '../src/app/session.mjs';

test('Inflow percorre canais em sentido horário, desfaz, refaz e aceita uma rota válida', () => {
  const l = getLevel('06:1'),
    s = newSession(l);
  assert.equal(chooseCell('06', l, s, 0), null);
  assert.equal(s.board.links[0], 1);
  chooseCell('06', l, s, 0);
  assert.equal(s.board.links[0], 3);
  chooseCell('06', l, s, 0);
  assert.equal(s.board.links[0], -1);
  undo(s);
  assert.equal(s.board.links[0], 3);
  redo(s);
  assert.equal(s.board.links[0], -1);
  const { links } = solveInflow(l);
  s.tool = 'link';
  links.forEach((to, i) => {
    if (to < 0) return;
    chooseCell('06', l, s, i);
    chooseCell('06', l, s, to);
  });
  assert.equal(won('06', l, s), true);
});

test('Tandem anota hipóteses e permite completar sem consultar um gabarito fixo', () => {
  const l = getLevel('28:1'),
    s = newSession(l);
  const dots = solveTandem(l)
    .solutions[0].flat()
    .filter((i) => !l.g.includes(i));
  s.tool = 'cross';
  chooseCell('28', l, s, dots[0]);
  assert.deepEqual(s.board.notes, [dots[0]]);
  undo(s);
  assert.deepEqual(s.board.notes, []);
  s.tool = 'dot';
  dots.forEach((i) => chooseCell('28', l, s, i));
  assert.equal(won('28', l, s), true);
});

test('Split Vote permite preencher, desfazer, apagar e sinaliza violações da contagem', () => {
  const l = getLevel('29:1'),
    s = newSession(l);
  const answer = solveSplitVote(l).solutions[0];
  const free = answer.map((_, i) => i).filter((i) => !Object.hasOwn(l.givens, i));
  const i = free[0];
  chooseCell('29', l, s, i);
  chooseShape(l, s, 1 - answer[i]);
  assert.equal(s.board.shapes[i], 1 - answer[i]);
  undo(s);
  assert.equal(Object.hasOwn(s.board.shapes, i), false);
  free.forEach((i) => {
    chooseCell('29', l, s, i);
    chooseShape(l, s, answer[i]);
  });
  assert.equal(won('29', l, s), true);
  chooseCell('29', l, s, i);
  chooseShape(l, s, null);
  assert.equal(won('29', l, s), false);
});

test('Preferências, campanha e modo aleatório sobrevivem à serialização separados', () => {
  let raw;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  const save = readSave(storage);
  assert.equal(save.active, '28:1');
  save.lang = 'fr';
  save.theme = 'dark';
  for (const k of ['28:1', '28:easy:15']) save.sessions[k] = newSession(getLevel(k));
  save.sessions['28:1'].board.notes.push(0);
  save.active = '28:easy:15';
  assert.ok(writeSave(storage, save));
  assert.deepEqual(readSave(storage), save);
  assert.deepEqual(getLevel(save.active), getLevel(save.active));
  raw = '{';
  assert.equal(readSave(storage).lang, 'en');
});

test('Dicas estáveis, com cópia nos quatro idiomas e sem coordenadas ou mutação', () => {
  for (const { id, levels } of campaign)
    for (const { data } of levels) {
      const s = newSession(data),
        before = JSON.stringify(s);
      const clue = hint(id, data, s);
      assert.equal(hint(id, data, s), clue);
      assert.equal(JSON.stringify(s), before);
      assert.equal(copy[clue].length, 4);
    }
  Object.values(copy).forEach((values) => assert.ok(values.length === 4 && values.every(Boolean)));
});

test('retirar jogos do catálogo não renumera fases nem descarta progresso dos demais', () => {
  const retired = ['05', '09', '15', '16', '18', '19'];
  const kept = '06:1',
    random = '27:hard:36';
  const sessions = Object.fromEntries(retired.map((id) => [id + ':1', newSession(getLevel(kept))]));
  sessions[kept] = newSession(getLevel(kept));
  sessions[random] = newSession(getLevel(random));
  sessions[kept].board.notes = [1];
  const raw = {
    version: 1,
    active: '05:1',
    lang: 'pt-BR',
    theme: 'dark',
    assisted: true,
    sessions,
    completed: { [kept]: 'unassisted', '05:1': 'assisted' },
    lastCampaign: { '06': 6, '05': 10 },
    lastGroup: { lines: '05', position: '27', patterns: '19' }
  };
  const saved = readSave({ getItem: () => JSON.stringify(raw) });
  assert.equal(saved.active, '28:1');
  assert.deepEqual(Object.keys(saved.sessions), [kept, random]);
  assert.deepEqual(saved.sessions[kept], sessions[kept]);
  assert.deepEqual(saved.sessions[random], sessions[random]);
  assert.deepEqual(saved.completed, { [kept]: 'unassisted' });
  assert.equal(saved.lastCampaign['06'], 6);
  assert.deepEqual(saved.lastGroup, { position: '27', lines: '06', patterns: '29' });
  assert.equal(saved.theme, 'dark');
  assert.equal(saved.lang, 'pt-BR');
  assert.equal(saved.assisted, true);
});

test('sessões e conclusões podem usar o ID estável 100 sem aceitar chaves inválidas', () => {
  const keys = ['25:50', '25:51', '25:100', '25:101', '25:010', '02:100'];
  const sessions = Object.fromEntries(
    keys.map((key) => [
      key,
      { ...newSession(getLevel('25:1')), campaignRevision: campaignRevision(key) }
    ])
  );
  const completed = Object.fromEntries(keys.map((key) => [key, 'unassisted']));
  const storage = {
    getItem: () =>
      JSON.stringify({
        version: 1,
        active: '25:100',
        sessions,
        completed,
        lastCampaign: { '25': 100 }
      })
  };
  const save = readSave(storage);
  assert.equal(save.active, '25:100');
  assert.equal(save.lastCampaign['25'], 100);
  assert.deepEqual(Object.keys(save.sessions), keys.slice(0, 3));
  assert.deepEqual(Object.keys(save.completed), keys.slice(0, 3));
});
