import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { repairedInflowNumbers } from '../src/app/campaign-inflow-repairs.mjs';
import { dailyFromKey } from '../src/app/daily-menu.mjs';
import { puzzleProof } from '../src/logic/expert-profile.mjs';
import {
  campaignLevels,
  campaignNeighbor,
  campaignPosition,
  originalCampaignEntry
} from '../src/app/campaign-order.mjs';
import {
  campaignRevision,
  games,
  getLevel,
  newSession,
  readSave,
  writeSave
} from '../src/app/session.mjs';

test('audita 100 fases por jogo, pistas inéditas, faixas e progressão', () => {
  const output = execFileSync(process.execPath, ['tools/audit-campaign-expansion.mjs'], {
    encoding: 'utf8'
  });
  assert.equal((output.match(/100 OK/g) ?? []).length, games.length);
});

test('tabuleiros publicados preservam chave, revisão e conteúdo histórico (inclusive os cinco corrigidos)', () => {
  const baseline = JSON.parse(
    readFileSync(new URL('./campaign-baseline-50.json', import.meta.url), 'utf8')
  );
  const active = new Set(games.map((game) => game.id));
  for (const [id, { count, sha256 }] of Object.entries(baseline)) {
    const entries = Array.from({ length: count }, (_, i) => {
      const n = i + 1,
        key = id + ':' + n;
      const previous =
        id === '06' && repairedInflowNumbers.includes(n)
          ? campaign.find((game) => game.id === id).levels.find((entry) => entry.number === n).data
          : originalCampaignEntry(id, n).data;
      return [n, previous, originalCampaignEntry(id, n).revision ?? 1];
    });
    assert.equal(createHash('sha256').update(JSON.stringify(entries)).digest('hex'), sha256, id);
    assert.equal(campaignLevels(id).length, active.has(id) ? 100 : count, id);
  }
});

test('tabuleiros, revisões, progresso e rascunhos não mudam de identidade com a ordem', () => {
  let raw;
  const storage = {
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    }
  };
  for (const { id } of games) {
    const levels = campaignLevels(id);
    const complete = Object.create(null);
    const sessions = Object.create(null);
    for (const { number, data, revision } of levels) {
      const key = id + ':' + number;
      assert.equal(getLevel(key), data);
      assert.equal(campaignRevision(key), revision ?? 1);
      complete[key] = number % 2 ? 'unassisted' : 'assisted';
      sessions[key] = { ...newSession(data), campaignRevision: revision ?? 1 };
    }
    for (const [i, { number }] of levels.entries()) {
      assert.equal(campaignPosition(id, number), i + 1);
      assert.equal(campaignNeighbor(id, number, -1), levels[i - 1]?.number);
      assert.equal(campaignNeighbor(id, number, 1), levels[i + 1]?.number);
    }
    const n = levels.at(-1).number,
      k = id + ':' + n;
    complete[k] = 'assisted';
    sessions[k] = { ...newSession(getLevel(k)), campaignRevision: campaignRevision(k) };
    raw = JSON.stringify({
      version: 1,
      active: k,
      sessions,
      completed: complete,
      lastCampaign: { [id]: n }
    });
    const save = readSave(storage);
    assert.equal(save.active, k);
    assert.equal(save.lastCampaign[id], n);
    assert.deepEqual({ ...save.completed }, { ...complete });
    writeSave(storage, save);
    assert.deepEqual(readSave(storage), save);
  }
});

test('correção de Inflow torna as cinco fases únicas sem alterar mapas diários ou apagar o progresso', () => {
  const original = campaign.find((game) => game.id === '06').levels;
  for (const number of repairedInflowNumbers) {
    const key = '06:' + number,
      old = original.find((entry) => entry.number === number).data,
      level = getLevel(key);
    assert.equal(puzzleProof('06', level).unique, true, key);
    assert.notDeepEqual(level, old, key);
    assert.equal(level.root, old.root);
    assert.equal(level.w, old.w);
    assert.equal(level.h, old.h);
    for (const [cell, clue] of Object.entries(old.clues)) assert.equal(level.clues[cell], clue);
    // Um diário v1 com esta fase preserva o mapa canônico; nem todas
    // as fases da campanha apareceram na rotação histórica.
    for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2027, 0, 1); t += 86400000) {
      const dailyKey = '06:daily:' + new Date(t).toISOString().slice(0, 10);
      if (dailyFromKey(dailyKey)?.phase !== number) continue;
      assert.equal(getLevel(dailyKey), old);
      break;
    }
    const session = { ...newSession(old), campaignRevision: campaignRevision(key) };
    const allowed = level.channels.map((edge) => edge.join(':'));
    const removed = old.channels.filter((edge) => !allowed.includes(edge.join(':')));
    if (removed.length) {
      const [from, to] = removed[0];
      session.board.links[from] = to;
      session.undo.push(structuredClone(session.board));
      session.redo.push(structuredClone(session.board));
    }
    const storage = {
      getItem: () =>
        JSON.stringify({
          version: 1,
          active: key,
          sessions: { [key]: session },
          completed: { [key]: 'unassisted' },
          lastCampaign: { '06': number }
        })
    };
    const save = readSave(storage);
    assert.equal(save.completed[key], 'unassisted');
    assert.equal(save.lastCampaign['06'], number);
    assert.equal(save.active, key);
    for (const [from] of removed) {
      assert.equal(save.sessions[key].board.links[from], -1);
      assert.ok(save.sessions[key].undo.every((board) => board.links[from] === -1));
      assert.ok(save.sessions[key].redo.every((board) => board.links[from] === -1));
    }
  }
});
