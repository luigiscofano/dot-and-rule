import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const baselineDirectory = process.argv[2];
if (!baselineDirectory) {
  throw new Error('Uso: node tools/compare-campaign-format.mjs pasta-da-referencia');
}

// Importações isoladas evitam usar por engano os mesmos módulos nas duas versões.
async function load(directory) {
  const paths = [
    'src/app/session.mjs',
    'src/app/campaign-order.mjs',
    'src/app/boards.mjs',
    'src/app/strings.mjs'
  ];
  const [session, campaign, boards, strings] = await Promise.all(
    paths.map((path) => import(pathToFileURL(resolve(directory, path))))
  );
  return { session, campaign, boards, strings };
}
const old = await load(baselineDirectory);
const next = await load(fileURLToPath(new URL('../', import.meta.url)));
const identity = ({ id, title, group }) => ({ id, title, group });
assert.deepEqual(next.session.games.map(identity), old.session.games.map(identity));
assert.deepEqual(next.session.languages, old.session.languages);

let phases = 0;
let boards = 0;
for (const { id } of old.session.games) {
  const campaign = old.campaign.campaignLevels(id);
  assert.deepEqual(next.campaign.campaignLevels(id), campaign, 'Campanha ' + id);
  for (const entry of campaign) {
    const key = old.session.campaignKey(id, entry.number);
    const previousLevel = old.session.getLevel(key);
    const currentLevel = next.session.getLevel(key);
    assert.deepEqual(currentLevel, previousLevel, key + ' pistas');
    const previousSession = old.session.newSession(previousLevel);
    const currentSession = next.session.newSession(currentLevel);
    assert.deepEqual(currentSession, previousSession, key + ' estado inicial');
    for (let language = 0; language < old.session.languages.length; language++) {
      const tOld = (text) => old.strings.copy[text]?.[language] ?? text;
      const tNew = (text) => next.strings.copy[text]?.[language] ?? text;
      // Comparação de bytes: nenhum espaço, símbolo, pista ou atributo pode mudar.
      assert.equal(
        next.boards.renderBoard(id, currentLevel, currentSession, tNew, false),
        old.boards.renderBoard(id, previousLevel, previousSession, tOld, false),
        key + ' língua ' + old.session.languages[language]
      );
      boards++;
    }
    phases++;
  }
  console.log('Campanha ' + id + ' íntegra.');
}
console.log(JSON.stringify({ phases, boards }));
