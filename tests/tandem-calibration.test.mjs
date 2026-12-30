import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { campaign } from '../src/app/campaign.mjs';
import {
  campaignRevision,
  getLevel,
  newSession,
  readSave,
  writeSave,
  won
} from '../src/app/session.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { solveTandem } from '../src/logic/tandem.mjs';
import { dailyFromKey } from '../src/app/daily-menu.mjs';
import { printablePhase, solutionForPrint } from '../src/app/print-phase.mjs';
import { dailyFingerprint } from '../tools/daily-fingerprint.mjs';
import { measure, compare } from '../tools/campaign-metrics.mjs';
import { tandemProofProfile } from '../tools/tandem-calibration-metrics.mjs';

test('Tandem mantém os 100 IDs, os dez fáceis e prova todas as novas fases', () => {
  const current = campaignLevels('28');
  const old = current.map(({ number }) => originalCampaignEntry('28', number));
  assert.equal(
    createHash('sha256').update(JSON.stringify(old)).digest('hex'),
    '9703d9d92b5a06ef2d494fc5c43c786136e6faa35d6e97f54101668686c78a00'
  );
  assert.deepEqual(current.slice(0, 10), old.slice(0, 10));
  assert.equal(current.length, 100);
  assert.equal(new Set(current.map(({ number }) => number)).size, 100);
  const all = new Set(old.map(({ data }) => dailyFingerprint('28', data)));
  let previous;
  for (const [i, entry] of current.entries()) {
    const { data, number, difficulty } = entry;
    assert.equal(
      difficulty,
      i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
    );
    const measured = measure('28', data);
    if (previous) assert(compare(previous, measured) < 0, 'progressão ' + (i + 1));
    previous = measured;
    const profile = tandemProofProfile(data);
    assert(profile.unique, 'solução única ' + (i + 1));
    if (i >= 10) {
      assert(!all.has(dailyFingerprint('28', data)), 'mapa repetido ' + (i + 1));
      all.add(dailyFingerprint('28', data));
      assert(measured[0] > measure('28', old[i].data)[0], 'aumento real ' + (i + 1));
      const minimum = i < 25 ? 2 : i < 50 ? 4 : i < 75 ? 5 : 6;
      assert(profile.layers >= minimum, 'camadas de dedução ' + (i + 1));
      assert.equal(campaignRevision('28:' + number), (old[i].revision ?? 1) + 1);
    }
    const solution = solutionForPrint('28', data);
    const session = newSession(data);
    assert.equal(boardHint('28', data, session).status, 'next');
    assert(!won('28', data, session));
    session.board.dots = solution.flat().filter((cell) => !data.g.includes(cell));
    assert(won('28', data, session), 'gabarito jogável ' + (i + 1));
    for (let locale = 0; locale < 4; locale++) {
      const html = printablePhase('28:' + number, data, locale);
      assert.equal((html.match(/<article class="paper-print-sheet">/g) ?? []).length, 2);
    }
  }
  const final = current.at(-1).data,
    proof = solveTandem(final, [], { limit: 2 });
  assert(final.w >= 15 && new Set(final.z).size >= 50 && final.g.length <= 5);
  assert(proof.branches >= 1 && proof.nodes > 1);
});

test('recalibração conserva créditos e diários, mas não carrega jogadas de outra grade', () => {
  const entries = campaignLevels('28');
  const kept = entries[0],
    changed = entries[99];
  const old = originalCampaignEntry('28', changed.number);
  const a = '28:' + kept.number,
    b = '28:' + changed.number;
  const oldSession = { ...newSession(old.data), campaignRevision: old.revision ?? 1 };
  oldSession.board.dots = [0];
  oldSession.undo.push(structuredClone(oldSession.board));
  let raw = JSON.stringify({
    version: 1,
    active: b,
    sessions: {
      [a]: { ...newSession(kept.data), campaignRevision: kept.revision ?? 1 },
      [b]: oldSession
    },
    completed: { [a]: 'assisted', [b]: 'unassisted' },
    lastCampaign: { '28': changed.number }
  });
  const storage = {
    getItem: () => raw,
    setItem: (_, v) => {
      raw = v;
    }
  };
  const save = readSave(storage);
  assert.equal(save.completed[a], 'assisted');
  assert.equal(save.completed[b], 'unassisted');
  assert.equal(save.active, b);
  assert.equal(save.sessions[b], undefined);
  assert.equal(campaignRevision(b), changed.revision);
  writeSave(storage, save);
  assert.deepEqual(readSave(storage), save);
  for (let t = Date.UTC(2026, 0, 1); t < Date.UTC(2027, 0, 1); t += 86400000) {
    const key = '28:daily:' + new Date(t).toISOString().slice(0, 10),
      daily = dailyFromKey(key);
    if (!daily?.phase) continue;
    const original = campaign
      .find((game) => game.id === '28')
      .levels.find((e) => e.number === daily.phase);
    assert.deepEqual(getLevel(key), original.data);
    assert.equal(campaignRevision(key), original.revision ?? 1);
  }
});

test('sementes da recalibração reproduzem o catálogo', () => {
  execFileSync(process.execPath, ['tools/build-tandem-calibration.mjs', '--check']);
});
