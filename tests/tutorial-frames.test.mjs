import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeTutorialFrames } from '../src/app/tutorial-frames.mjs';
import { generateRings } from '../src/logic/rings.mjs';
import { getLevel } from '../src/app/session.mjs';

test('quadros usam sessão independente e preservam o efeito da jogada', () => {
  const { level } = generateRings('12', 347843, 'easy');
  const campaign = JSON.stringify(getLevel('12:1'));
  const actions = [
    { moves: [['cell', 0]], focus: [0, 1, 2, level.w / 2] },
    { moves: [['cell', 0]] }
  ];
  const frames = makeTutorialFrames('12', level, actions);
  assert.deepEqual(
    frames.map((x) => x.session.board.dots),
    [[], [0], []]
  );
  assert.deepEqual(frames[1].focus, [0, 1, 2, level.w / 2]);
  assert.equal(JSON.stringify(getLevel('12:1')), campaign);
  assert.throws(() => makeTutorialFrames('12', level, [{ moves: [['cell', -1]] }]), /sem efeito/);
  assert.throws(
    () => makeTutorialFrames('12', level, [{ moves: [['invalid', 0]] }]),
    /desconhecido/
  );
});

import { games, languages } from '../src/app/session.mjs';
import { tutorials } from '../src/app/tutorial-data.mjs';
import { tutorialDetail } from '../src/app/tutorial-detail.mjs';
import { technique, tutorialCopy } from '../src/app/tutorial-copy.mjs';
import { copy } from '../src/app/strings.mjs';
import { renderBoard } from '../src/app/boards.mjs';

for (const { id, title, generate } of games)
  test(`tutorial de ${title} termina em vitória e não usa fase oficial`, () => {
    const { seed, level, steps } = tutorials[id];
    if (id === '32') {
      assert.equal(seed, 'SM-EX-01');
      assert.deepEqual(level.solution, [2, 3, 3, 1, 2, 1, 1, 2, 1]);
    } else assert.deepEqual(generate(seed, 'easy').level, level);
    for (let i = 1; i <= 10; i++) assert.notDeepEqual(level, getLevel(id + ':' + i));
    const frames = makeTutorialFrames(id, level, steps);
    assert.ok(frames.length >= 3);
    assert.equal(frames.at(-1).complete, true);
    assert.ok(
      frames.some((frame) => frame.focus.length),
      'Precisa mostrar uma jogada destacada'
    );
    assert.ok(frames.slice(0, -1).every((f) => !f.complete));
    for (const [i, lang] of languages.entries()) {
      const t = (key) => (copy[key] ?? tutorialCopy[key])?.[i] ?? '';
      assert.ok(technique[id][i] && t('rule-' + id) && t('guide-' + id), lang);
      assert.ok(tutorialDetail[id]?.[i]?.length > 80, `Exemplo detalhado ausente: ${id}/${lang}`);
      for (const key of ['goal', 'actions', 'example', 'before', 'after'])
        assert.ok(t('tutorial-' + key), lang);
      for (const frame of frames) {
        const html = renderBoard(id, level, frame.session, t, frame.complete);
        for (const j of frame.focus) assert.ok(html.includes(`data-action="c${j}"`), `${id}:${j}`);
      }
    }
  });
