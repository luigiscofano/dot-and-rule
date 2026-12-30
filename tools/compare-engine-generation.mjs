import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const reference = process.argv[2];
assert.ok(reference, 'Uso: node tools/compare-engine-generation.mjs DIRETORIO_BASE');
const legacyDifficulties = ['easy', 'medium', 'hard'];
const currentDifficulties = [...legacyDifficulties, 'expert', 'extreme'];
const specifications = [
  { engine: 'covers', generate: 'generateCovers', ids: ['07', '13', '22'] },
  { engine: 'deductions', generate: 'generateDeduction', ids: ['03', '08', '25', '27'] },
  { engine: 'trails', generate: 'generateTrail', ids: ['05', '11', '18'] },
  { engine: 'pattern-grids', generate: 'generatePattern', ids: ['19', '21', '26'] },
  { engine: 'crownwake', generate: 'generateCrownwake' },
  { engine: 'silkmill', generate: 'generateSilkMill' }
];

function outcome(generate, arguments_) {
  try {
    return { level: generate(...arguments_) };
  } catch (error) {
    return { error: error.name, message: error.message };
  }
}

let cases = 0;
let generated = 0;
for (const { engine, generate, ids } of specifications) {
  const before = await import(pathToFileURL(resolve(reference, 'src/logic', engine + '.mjs')));
  const after = await import(new URL('../src/logic/' + engine + '.mjs', import.meta.url));
  assert.deepEqual(Object.keys(after), Object.keys(before), 'API ' + engine);
  for (const key of Object.keys(before)) {
    if (typeof before[key] === 'function') {
      assert.equal(after[key].name, before[key].name, key + ': nome');
      assert.equal(after[key].length, before[key].length, key + ': assinatura');
    } else assert.deepEqual(after[key], before[key], key);
  }
  let familySuccesses = 0;
  // A mesma semente deve produzir os mesmos dados (inclusive gabarito) ou
  // a mesma falha documentada de busca limitada. Nunca troca a semente.
  for (const id of ids ?? [null]) {
    for (const difficulty of ids ? legacyDifficulties : currentDifficulties) {
      const args = id ? [id, 20261230, difficulty] : [20261230, difficulty];
      const expected = outcome(before[generate], args);
      const actual = outcome(after[generate], args);
      assert.deepEqual(actual, expected, [engine, id, difficulty].join(' / '));
      cases++;
      if (actual.level) {
        familySuccesses++;
        generated++;
      }
    }
  }
  assert.ok(familySuccesses > 0, 'Nenhuma fase gerada para ' + engine);
  console.log(engine + ': ' + familySuccesses + ' fases geradas idênticas');
}
console.log(JSON.stringify({ cases, generated, matchingFailures: cases - generated }));
