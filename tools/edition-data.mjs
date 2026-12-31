import { games, languages, legacyDifficulties, newSession } from '../src/app/session.mjs';
import { usesExclusionMark } from '../src/app/cell-cycles.mjs';
import { campaign } from '../src/app/campaign.mjs';
import { campaignEntry } from '../src/app/campaign-order.mjs';
import { copy } from '../src/app/strings.mjs';
import { technique, tutorialCopy } from '../src/app/tutorial-copy.mjs';
import { tutorials } from '../src/app/tutorial-data.mjs';
import { makeTutorialFrames } from '../src/app/tutorial-frames.mjs';
import { renderBoard } from '../src/app/boards.mjs';
import { signals } from './difficulty-signals.mjs';
import { layoutSize } from '../src/logic/placement.mjs';
import { games01to10 } from '../docs/edition/game-notes-first.mjs';
import { games11to20 } from '../docs/edition/games-11-20.mjs';
import { games21to29 } from '../docs/edition/game-notes-last.mjs';
import { newGameNotes } from '../docs/edition/new-game-notes.mjs';
import { backbeatNotes } from '../docs/edition/backbeat-notes.mjs';
import { tactics } from '../docs/edition/tactics.mjs';

// As fichas leem campanhas, geradores e tutoriais canônicos; não copiam respostas.
const dimensions = (id, level) => {
  if (['12', '20', '31'].includes(id)) return { w: level.w, h: null, geometry: 'ring' };
  if (id === '08') return { w: level.w, h: null, geometry: 'triangle' };
  if (id === '16') {
    const [w, h] = layoutSize(id, level);
    return { w, h };
  }
  return { w: level.w, h: level.h ?? level.w };
};
const result = games.map(({ id, title, group, generate }) => {
  const { seed, level, steps } = tutorials[id];
  const frames = makeTutorialFrames(id, level, steps);
  if (!frames.at(-1).complete) throw new Error('Exemplo editorial não termina: ' + title);
  const originals = campaign.find((g) => g.id === id).levels;
  const levels = (id === '29' ? originals.map((e) => campaignEntry(id, e.number)) : originals).map(
    ({ number, data, originalLevel, rebalance }) => ({
      number,
      anchor: originalLevel !== undefined && !rebalance,
      ...dimensions(id, data),
      metrics: signals(id, data),
      ...(id === '30' ? { model: data } : {}),
      ...([1, 5, 10].includes(number)
        ? { markup: renderBoard(id, data, newSession(data), (key) => copy[key]?.[0] ?? key, false) }
        : {})
    })
  );
  const random = legacyDifficulties.map((difficulty) => {
    const { level } = generate(2026, difficulty);
    return {
      difficulty,
      ...dimensions(id, level),
      ...(id === '30' ? { model: level } : {}),
      metrics: signals(id, level),
      markup: renderBoard(id, level, newSession(level), (key) => copy[key]?.[0] ?? key, false)
    };
  });
  const notes = {
    ...games01to10,
    ...games11to20,
    ...games21to29,
    '30': backbeatNotes,
    ...newGameNotes
  }[id];
  const translations = languages.map((language, i) => {
    const t = (key) => copy[key]?.[i];
    const rule = t('rule-' + id),
      guide = t('guide-' + id),
      initial = technique[id]?.[i];
    const controls =
      guide && (id === '10' || (usesExclusionMark(id) && id !== '28'))
        ? t('exclusion-cycle') + ' ' + guide
        : guide;
    if ([rule, controls, initial, t(group)].some((s) => !s))
      throw new Error('Tradução canônica ausente: ' + id + ' ' + language);
    const fields = ['skill', 'symbols', 'error', 'growth'];
    for (const field of fields)
      if (!notes[field]?.[i])
        throw new Error('Nota editorial ausente: ' + id + ' ' + language + ' ' + field);
    const authored = Object.fromEntries(Object.entries(notes).map(([k, v]) => [k, v[i]]));
    return {
      language,
      rule,
      controls,
      initial,
      ...authored,
      advanced: tactics[id]?.[i] ?? authored.advanced,
      group: t(group)
    };
  });
  const t = (key) => copy[key]?.[0] ?? key;
  // Documenta os gestos reais separadamente das ações efetivas no jogo.
  const captions = frames.map((frame, j) => {
    let key = 'tutorial-start';
    if (frame.complete) key = 'tutorial-done';
    else if (j) {
      const kinds = steps[j - 1].moves.map(([kind]) => kind);
      if (kinds.includes('align')) key = 'tutorial-align';
      else if (kinds.includes('shape')) key = 'tutorial-place';
      else if (id === '12') key = 'tutorial-pulse';
      else if (id === '26') key = 'tutorial-track';
      else if (id === '14') key = 'tutorial-turn';
      else if (['05', '11', '18', '23'].includes(id)) key = 'tutorial-move';
      else if (['06', '13', '20', '22', '24'].includes(id)) key = 'tutorial-link';
      else key = 'tutorial-mark';
    }
    return {
      caption: tutorialCopy[key],
      markup: renderBoard(id, level, frame.session, t, frame.complete),
      ...(id === '30' ? { shapes: frame.session.board.shapes } : {}),
      focus: frame.focus
    };
  });
  const first = renderBoard(id, level, frames[0].session, t, false);
  const last = renderBoard(id, level, frames.at(-1).session, t, true);
  return {
    id,
    title,
    group,
    levels,
    random,
    translations,
    tutorial: {
      seed,
      count: steps.length,
      level,
      frames: captions,
      board: frames.at(-1).session.board,
      first,
      last
    }
  };
});
console.log(JSON.stringify(result));
