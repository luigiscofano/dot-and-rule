import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const baseline = process.argv[2];
if (!baseline) throw Error('Uso: node tools/compare-print-format.mjs pasta-da-referencia');
const candidate = fileURLToPath(new URL('../', import.meta.url));
async function modules(directory) {
  const [session, campaign, print, pages] = await Promise.all(
    ['session', 'campaign-order', 'print-phase', 'hub-extras'].map(
      (file) => import(pathToFileURL(resolve(directory, 'src/app/' + file + '.mjs')))
    )
  );
  return { session, campaign, print, pages };
}
const [old, next] = await Promise.all([modules(baseline), modules(candidate)]);
assert.deepEqual(Object.keys(next.print), Object.keys(old.print), 'API pública de impressão');
assert.deepEqual(Object.keys(next.pages), Object.keys(old.pages), 'API pública do hub');
const entries = (version, keys) =>
  keys.map((key) => ({ key, level: version.session.getLevel(key) }));
let publications = 0;
function compare(before, after, label) {
  assert.ok(before, 'Publicação ausente: ' + label);
  assert.equal(after, before, label);
  publications++;
}

for (const gameId of old.print.printGameIds) {
  const keys = old.print.magazineKeys(gameId, old.campaign.campaignLevels(gameId));
  assert.deepEqual(next.print.magazineKeys(gameId, next.campaign.campaignLevels(gameId)), keys);
  for (let language = 0; language < old.session.languages.length; language++) {
    for (const layout of [1, 2, 4]) {
      compare(
        old.print.printableMagazine(entries(old, keys), language, true, layout),
        next.print.printableMagazine(entries(next, keys), language, true, layout),
        gameId + ' revista ' + language + ' / ' + layout
      );
    }
    // Folha com solução calculada e todos os textos/editoriais intactos.
    compare(
      old.print.printablePhase(keys[0], old.session.getLevel(keys[0]), language),
      next.print.printablePhase(keys[0], next.session.getLevel(keys[0]), language),
      gameId + ' folha e resolução ' + language
    );
  }
}
for (const id of old.print.mixedMagazineIds) {
  for (let language = 0; language < old.session.languages.length; language++) {
    const previous = old.print.mixedMagazine(id, language, old.campaign.campaignLevels);
    const current = next.print.mixedMagazine(id, language, next.campaign.campaignLevels);
    assert.deepEqual(current, previous);
    for (const layout of [1, 2, 4])
      compare(
        old.print.printableMagazine(entries(old, previous.keys), language, true, layout, previous),
        next.print.printableMagazine(entries(next, current.keys), language, true, layout, current),
        id + ' revista temática ' + language + ' / ' + layout
      );
  }
}
const bookKeys = old.print.printGameIds.map((gameId) =>
  old.session.campaignKey(gameId, old.campaign.campaignLevels(gameId)[0].number)
);
for (let language = 0; language < old.session.languages.length; language++) {
  for (const layout of [1, 2, 4])
    compare(
      old.print.printableBooklet(
        entries(old, bookKeys),
        language,
        true,
        layout,
        'Caderno de teste'
      ),
      next.print.printableBooklet(
        entries(next, bookKeys),
        language,
        true,
        layout,
        'Caderno de teste'
      ),
      'caderno pessoal ' + language + ' / ' + layout
    );
}
console.log(JSON.stringify({ publications }));
