import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { quickRulePlate } from '../src/app/quick-rule-plates.mjs';
import { ruleExamples } from '../src/app/rule-examples.mjs';
import { games } from '../src/app/session.mjs';

const reference = process.argv[2];
assert.ok(reference, 'Uso: node tools/compare-rule-plates.mjs DIRETORIO_BASE');
const { quickRulePlate: original } = await import(
  pathToFileURL(resolve(reference, 'src/app/quick-rule-plates.mjs'))
);

let illustrations = 0;
// Cada exemplo aprovado, variante de Silk Mill, tema semântico de acerto/erro
// e idioma deve emitir exatamente os mesmos bytes SVG, inclusive os espaços.
for (const game of games) {
  for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
    for (const kind of ['good', 'bad']) {
      for (const silkEasy of game.id === '32' ? [false, true] : [false]) {
        for (const example of ruleExamples(game.id, { silkEasy })) {
          const snapshot = structuredClone(example);
          const previous = original(game.id, example, kind, lang);
          assert.deepEqual(example, snapshot, 'A referência não pode mudar os dados');
          assert.equal(
            quickRulePlate(game.id, example, kind, lang),
            previous,
            [game.id, lang, kind, silkEasy].join(':')
          );
          assert.deepEqual(example, snapshot, 'O desenho não pode mudar os dados');
          illustrations++;
        }
      }
    }
  }
}
assert.ok(illustrations > 0);
console.log(JSON.stringify({ illustrations, games: games.length, languages: 4 }));
