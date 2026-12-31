import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'acorn';
import { analyze } from 'eslint-scope';
import { compareFormat } from './check-format-equivalence.mjs';

const ref = process.argv[2];
if (!ref) throw Error('Uso: node tools/check-modular-equivalence.mjs commit-base');
const readOld = (path) => execFileSync('git', ['show', ref + ':' + path], { encoding: 'utf8' });
const readNext = (path) => readFileSync(path, 'utf8');
const parseModule = (source) =>
  parse(source, {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ranges: true
  });
const sourceFor = (source, node) => source.slice(node.start, node.end);
const app = (name) => 'src/app/' + name + '.mjs';

function walk(node, visitor, parent = null) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    node.forEach((child) => walk(child, visitor, parent));
    return;
  }
  if (typeof node.type === 'string') {
    visitor(node, parent);
    parent = node;
  }
  for (const value of Object.values(node)) walk(value, visitor, parent);
}

function declarations(source) {
  const map = new Map();
  for (const statement of parseModule(source).body) {
    const node = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement;
    if (!node) continue;
    if (node.type === 'FunctionDeclaration') map.set(node.id.name, sourceFor(source, node));
    if (node.type === 'VariableDeclaration') {
      assert.equal(node.declarations.length, 1, 'Declaração de topo inesperada');
      map.set(node.declarations[0].id.name, sourceFor(source, node));
    }
  }
  return map;
}

function movedDeclarations(files) {
  const result = new Map();
  for (const file of files)
    for (const [name, source] of declarations(readNext(app(file)))) {
      assert.ok(!result.has(name), 'Declaração duplicada: ' + name);
      result.set(name, source);
    }
  return result;
}

function callable(source) {
  const node = parseModule(source).body[0];
  if (node.type === 'FunctionDeclaration') return node;
  if (node.type === 'VariableDeclaration') {
    const init = node.declarations[0].init;
    if (['ArrowFunctionExpression', 'FunctionExpression'].includes(init?.type)) return init;
  }
  return null;
}

function patch(source, edits) {
  const unique = new Map(edits.map((edit) => [edit.start, edit]));
  for (const edit of [...unique.values()].sort((a, b) => b.start - a.start))
    source = source.slice(0, edit.start) + edit.text + source.slice(edit.end);
  return source;
}

// Reverte apenas mudanças de nomes de parâmetros pela ligação léxica real.
// Não ignora identificadores, literais, operadores nem propriedades arbitrárias.
function restoreParameterNames(candidate, expectedParams) {
  const fn = callable(candidate);
  if (!fn) {
    assert.equal(expectedParams, null);
    return candidate;
  }
  assert.equal(fn.params.length, expectedParams.length, 'Assinatura alterada');
  const tree = parseModule(candidate);
  const callableNode =
    tree.body[0].type === 'FunctionDeclaration' ? tree.body[0] : tree.body[0].declarations[0].init;
  const scope = analyze(tree, { ecmaVersion: 2024, sourceType: 'module' }).scopes.find(
    (item) => item.type === 'function' && item.block === callableNode
  );
  const parents = new Map();
  walk(tree, (node, parent) => parents.set(node, parent));
  const edits = [];
  for (const [index, parameter] of callableNode.params.entries()) {
    const previous = expectedParams[index];
    const param = parameter.type === 'AssignmentPattern' ? parameter.left : parameter;
    const expected = previous.type === 'AssignmentPattern' ? previous.left : previous;
    if (
      param.type !== 'Identifier' ||
      expected.type !== 'Identifier' ||
      param.name === expected.name
    )
      continue;
    const variable = scope.variables.find((item) => item.name === param.name);
    assert.ok(variable, 'Parâmetro sem vínculo: ' + param.name);
    for (const id of [
      ...variable.identifiers,
      ...variable.references.map((ref) => ref.identifier)
    ]) {
      const parent = parents.get(id);
      if (
        parent?.type === 'Property' &&
        !parent.computed &&
        parent.value === id &&
        parent.key.name === expected.name &&
        !parent.shorthand
      ) {
        edits.push({ start: parent.start, end: parent.end, text: expected.name });
      } else {
        edits.push({ start: id.start, end: id.end, text: expected.name });
      }
    }
  }
  return patch(candidate, edits);
}

let declarationsChecked = 0;
function checkDeclaration(before, after, label) {
  const expected = callable(before)?.params ?? null;
  const restored = restoreParameterNames(after, expected);
  compareFormat(before, restored, label + '.mjs');
  declarationsChecked++;
}

const sessionFiles = [
  'session-catalog',
  'session-storage',
  'session-evaluation',
  'session-moves',
  'session-history',
  'session-tandem',
  'session-pairing',
  'session-cell-actions'
];
const boardFiles = [
  'boards',
  'board-primitives',
  'board-position',
  'board-patterns',
  'board-connections',
  'board-rotations',
  'board-circular'
];
const oldSession = declarations(readOld(app('session')));
const nextSession = movedDeclarations(sessionFiles);
const oldBoards = declarations(readOld(app('boards')));
const nextBoards = movedDeclarations(boardFiles);

for (const [name, before] of oldSession)
  if (name !== 'chooseCell') {
    assert.ok(nextSession.has(name), 'Declaração da sessão ausente: ' + name);
    checkDeclaration(before, nextSession.get(name), 'session:' + name);
  }
for (const [name, before] of oldBoards) {
  assert.ok(nextBoards.has(name), 'Declaração de tabuleiro ausente: ' + name);
  checkDeclaration(before, nextBoards.get(name), 'board:' + name);
}

// Reconstitui o despachante antigo a partir de cada ação nova. Isso confere
// o teste de cada família, os argumentos e o corpo integral que executa a jogada.
const originalChoose = oldSession.get('chooseCell');
let dispatch = restoreParameterNames(
  nextSession.get('chooseCell'),
  callable(originalChoose).params
);
const branches = callable(dispatch).body.body.filter(
  (node) =>
    node.type === 'IfStatement' &&
    node.consequent.type === 'ReturnStatement' &&
    node.consequent.argument?.type === 'CallExpression' &&
    nextSession.has(node.consequent.argument.callee.name)
);
const originalBranches = callable(originalChoose).body.body.filter(
  (node) => node.type === 'IfStatement' && node.consequent.type === 'BlockStatement'
);
assert.equal(branches.length, originalBranches.length);
dispatch = patch(
  dispatch,
  branches.map((branch) => {
    const call = branch.consequent.argument;
    assert.ok(
      call.arguments.every((arg) => arg.type === 'Identifier'),
      'Argumento de despacho não é uma variável'
    );
    const restored = restoreParameterNames(nextSession.get(call.callee.name), call.arguments);
    const target = callable(restored);
    return {
      start: branch.consequent.start,
      end: branch.consequent.end,
      text: sourceFor(restored, target.body)
    };
  })
);
compareFormat(originalChoose, dispatch, 'session:chooseCell.mjs');
declarationsChecked++;

const extractions = [
  ['hub-extras', ['hub-copy', 'hub-primitives', 'progress-page', 'paper-page']],
  ['print-phase', ['print-catalog', 'print-board-render', 'print-publications', 'print-output']]
];
for (const [original, modules] of extractions) {
  const moved = movedDeclarations(modules);
  for (const [name, before] of declarations(readOld(app(original)))) {
    assert.ok(moved.has(name), 'Declaração de ' + original + ' ausente: ' + name);
    checkDeclaration(before, moved.get(name), original + ':' + name);
  }
}

// O código dos recordes usa a dependência direta, sem alterar suas funções.
const oldRecords = declarations(readOld(app('personal-bests')));
const nextRecords = declarations(readNext(app('personal-bests')));
for (const [name, before] of oldRecords)
  checkDeclaration(before, nextRecords.get(name), 'records:' + name);

// A camada de apresentação muda de módulo, não seu vocabulário visual.
// Preserva exatamente cada literal de HTML e cada parte crua de template.
const mainFiles = [
  'main',
  'ui-controls',
  'play-view',
  'hub-view',
  'paper-controller',
  'campaign-dialog',
  'hint-controller',
  'random-controller'
];
function visualLiterals(sources) {
  const values = [];
  for (const source of sources)
    walk(parseModule(source), (node) => {
      if (node.type === 'TemplateLiteral')
        values.push(JSON.stringify(node.quasis.map((part) => part.value.raw)));
      if (
        node.type === 'Literal' &&
        typeof node.value === 'string' &&
        /<\/?[A-Za-z]/.test(node.value)
      )
        values.push('HTML:' + node.value);
    });
  return values.sort();
}
const beforeVisual = visualLiterals([readOld(app('main'))]);
const afterVisual = visualLiterals(mainFiles.map((file) => readNext(app(file))));
assert.deepEqual(afterVisual, beforeVisual, 'Literais da interface alterados');

const changedModules = new Set(
  ['main', 'session', 'boards', 'personal-bests', 'hub-extras', 'print-phase'].map(app)
);
let untouched = 0;
for (const path of execFileSync(
  'git',
  [
    'ls-tree',
    '-r',
    '--name-only',
    ref,
    'src',
    'assets',
    'data',
    'index.html',
    'sw.js',
    'manifest.webmanifest'
  ],
  { encoding: 'utf8' }
)
  .trim()
  .split('\n')) {
  if (changedModules.has(path) || ['src/app/README.md', 'src/logic/README.md'].includes(path))
    continue;
  // Compara também PNG/SVG e todos os dados gerados sem decodificá-los.
  assert.deepEqual(
    readFileSync(path),
    execFileSync('git', ['show', ref + ':' + path]),
    path + ' mudou'
  );
  untouched++;
}
console.log(
  JSON.stringify(
    {
      declarationsChecked,
      dispatchedBranches: branches.length,
      visualLiterals: beforeVisual.length,
      untouched
    },
    null,
    2
  )
);
