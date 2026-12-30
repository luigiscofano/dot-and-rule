import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'acorn';
import { analyze } from 'eslint-scope';
import { compareFormat } from './check-format-equivalence.mjs';

const reference = process.argv[2];
assert.ok(reference, 'Uso: node tools/check-engine-equivalence.mjs COMMIT_BASE');

const engines = ['silkmill', 'crownwake', 'deductions', 'covers', 'trails', 'pattern-grids'];
const directory = 'src/logic/';
const oldSource = (file) =>
  execFileSync('git', ['show', reference + ':' + file], { encoding: 'utf8' });
const newSource = (file) => readFileSync(file, 'utf8');
const parseModule = (source) =>
  parse(source, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });

function walk(node, callback, parent = null) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const child of node) walk(child, callback, parent);
    return;
  }
  if (node.type) {
    callback(node, parent);
    parent = node;
  }
  for (const child of Object.values(node)) walk(child, callback, parent);
}

// Normaliza somente vínculos léxicos locais, na mesma ordem de declaração.
// Uma propriedade abreviada mantém a chave original (inclusive em padrões).
// Nomes externos, strings, operadores, funções e ordem do corpo não mudam.
function canonicalBindings(source) {
  const syntax = parseModule(source);
  const scopes = analyze(syntax, { ecmaVersion: 2024, sourceType: 'module' }).scopes;
  const parents = new Map();
  walk(syntax, (node, parent) => parents.set(node, parent));
  const edits = new Map();
  let index = 0;
  for (const scope of scopes) {
    if (scope.type === 'module' || scope.type === 'global') continue;
    for (const variable of scope.variables) {
      if (
        !variable.defs.length ||
        !variable.defs.every((definition) => ['Parameter', 'Variable'].includes(definition.type))
      )
        continue;
      const name = '__local_binding_' + index++;
      assert.ok(!source.includes(name), 'Colisão de nome canônico');
      for (const node of [
        ...variable.identifiers,
        ...variable.references.map((reference) => reference.identifier)
      ]) {
        const parent = parents.get(node);
        const property =
          parent?.type === 'Property'
            ? parent
            : parent?.type === 'AssignmentPattern'
              ? parents.get(parent)
              : null;
        const abbreviated =
          property?.type === 'Property' &&
          property.shorthand &&
          (parent.type !== 'AssignmentPattern' || parent.left === node);
        edits.set(node.start, {
          start: node.start,
          end: node.end,
          text: abbreviated ? property.key.name + ': ' + name : name
        });
      }
    }
  }
  for (const edit of [...edits.values()].sort((left, right) => right.start - left.start))
    source = source.slice(0, edit.start) + edit.text + source.slice(edit.end);
  return source;
}

function declarations(source) {
  const result = new Map();
  for (const statement of parseModule(source).body) {
    if (statement.type === 'ImportDeclaration') continue;
    const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;
    if (!node) continue;
    const names =
      node.type === 'FunctionDeclaration'
        ? [node.id.name]
        : node.declarations.map((declaration) => declaration.id.name);
    assert.ok(names.every(Boolean), 'Declaração de topo inesperada');
    result.set(names.join(','), source.slice(node.start, node.end));
  }
  return result;
}

function exportsOf(source) {
  return parseModule(source)
    .body.filter((statement) => statement.type === 'ExportNamedDeclaration')
    .flatMap(({ declaration, specifiers }) => {
      if (!declaration) return specifiers.map(({ exported }) => exported.name);
      if (declaration.type === 'FunctionDeclaration') return [declaration.id.name];
      return declaration.declarations.map(({ id }) => id.name);
    })
    .sort();
}

let declarationCount = 0;
let moduleCount = 0;
for (const engine of engines) {
  const original = oldSource(directory + engine + '.mjs');
  const facade = newSource(directory + engine + '.mjs');
  assert.deepEqual(exportsOf(facade), exportsOf(original), 'API pública: ' + engine);
  const expected = declarations(original);
  const actual = new Map();
  const moduleFiles = readdirSync(directory).filter((file) =>
    new RegExp('^' + engine + '-(core|solver|generation|certification)\\.mjs$').test(file)
  );
  for (const moduleFile of moduleFiles) {
    moduleCount++;
    for (const [name, source] of declarations(newSource(directory + moduleFile))) {
      assert.ok(!actual.has(name), 'Declaração duplicada: ' + name);
      actual.set(name, source);
    }
  }
  assert.deepEqual([...actual.keys()].sort(), [...expected.keys()].sort(), 'Inventário ' + engine);
  for (const [name, before] of expected) {
    compareFormat(
      canonicalBindings(before),
      canonicalBindings(actual.get(name)),
      engine + ':' + name + '.mjs'
    );
    declarationCount++;
  }
}

// A rodada não deve tocar nenhum outro arquivo de produção, exceto o manifesto
// de cache regenerado oficialmente (fora de src). Inclui CSS, dados e mídia.
const unchanged = execFileSync(
  'git',
  ['ls-tree', '-r', '--name-only', reference, 'src', 'assets', 'data', 'index.html', 'sw.js'],
  { encoding: 'utf8' }
)
  .trim()
  .split('\n')
  .filter((file) => !engines.some((engine) => file === directory + engine + '.mjs'))
  .filter((file) => !['src/app/README.md', 'src/logic/README.md'].includes(file));
for (const file of unchanged)
  assert.deepEqual(
    readFileSync(file),
    execFileSync('git', ['show', reference + ':' + file], { maxBuffer: 50 * 1024 * 1024 }),
    'Arquivo intacto: ' + file
  );

console.log(
  JSON.stringify(
    {
      engines: engines.length,
      modules: moduleCount,
      declarations: declarationCount,
      unchanged: unchanged.length
    },
    null,
    2
  )
);
