import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'acorn';
import { compareFormat } from './check-format-equivalence.mjs';

const reference = process.argv[2];
assert.ok(reference, 'Uso: node tools/check-flow-equivalence.mjs COMMIT_BASE');

const file = 'src/app/main.mjs';
const before = execFileSync('git', ['show', reference + ':' + file], { encoding: 'utf8' });
const after = readFileSync(file, 'utf8');
const syntax = parse(after, { sourceType: 'module', ecmaVersion: 'latest' });
const functions = new Map(
  syntax.body
    .filter((node) => node.type === 'FunctionDeclaration')
    .map((node) => [node.id.name, node])
);
const bodySource = (node) => after.slice(node.body.start + 1, node.body.end - 1);

function patch(source, edits) {
  for (const { start, end, text } of edits.sort((left, right) => right.start - left.start))
    source = source.slice(0, start) + text + source.slice(end);
  return source;
}

function assertCall(node, expectedName, expectedArguments) {
  assert.equal(node.type, 'CallExpression');
  assert.equal(node.callee.name, expectedName);
  assert.deepEqual(
    node.arguments.map((argument) => argument.name),
    expectedArguments
  );
}

const edits = [];
const render = functions.get('render');
const hub = functions.get('renderHubScreen');
const play = functions.get('renderActiveGame');
const renderStatements = render.body.body;
const hubDispatch = renderStatements.at(-2);
const playDispatch = renderStatements.at(-1);
assert.equal(hubDispatch.test.name, 'viewingHub');
assertCall(hubDispatch.consequent.body[0].expression, 'renderHubScreen', ['mast', 'language']);
assert.equal(hubDispatch.consequent.body[1].type, 'ReturnStatement');
assertCall(playDispatch.expression, 'renderActiveGame', ['mast', 'language']);
for (const helper of [hub, play]) {
  assert.deepEqual(
    helper.params.map((param) => param.name),
    ['mast', 'language']
  );
  edits.push({ start: helper.start, end: helper.end, text: '' });
}
edits.push({
  start: hubDispatch.consequent.start,
  end: hubDispatch.consequent.end,
  text: '{' + bodySource(hub) + '}'
});
edits.push({ start: playDispatch.start, end: playDispatch.end, text: bodySource(play) });

// Os retornos booleanos só informam que uma família tratou o clique.
// Reconstrói os retornos da função original, sem tocar callbacks internos.
function restoreDispatchBody(helper) {
  const terminal = helper.body.body.at(-1);
  assert.equal(terminal.type, 'ReturnStatement');
  assert.equal(terminal.argument.value, false);

  const replacements = [];
  const offset = helper.body.start + 1;
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (
      ['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression'].includes(node.type)
    )
      return;
    if (node.type === 'ReturnStatement') {
      assert.equal(node.argument.value, true);
      replacements.push({ start: node.start - offset, end: node.end - offset, text: 'return;' });
      return;
    }
    Object.values(node).forEach(visit);
  }
  helper.body.body.slice(0, -1).forEach(visit);
  replacements.push({ start: terminal.start - offset, end: terminal.end - offset, text: '' });
  return patch(bodySource(helper), replacements);
}

const listener = syntax.body.find(
  (node) =>
    node.type === 'ExpressionStatement' &&
    node.expression?.callee?.object?.name === 'root' &&
    node.expression?.callee?.property?.name === 'addEventListener' &&
    node.expression.arguments[0]?.value === 'click'
);
const dispatches = listener.expression.arguments[1].body.body.slice(3);
const families = [
  ['handleCommonClick', ['actionId', 'event']],
  ['handleHubClick', ['actionId', 'event']],
  ['handleGameControlsClick', ['actionId', 'event', 'pressed']],
  ['handleBoardClick', ['actionId', 'event']]
];
assert.equal(dispatches.length, families.length);
for (const [index, [name, arguments_]] of families.entries()) {
  const helper = functions.get(name);
  const dispatch = dispatches[index];
  assert.deepEqual(
    helper.params.map((param) => param.name),
    arguments_
  );
  const last = index === families.length - 1;
  if (last) assertCall(dispatch.expression, name, arguments_);
  else {
    assert.equal(dispatch.consequent.type, 'ReturnStatement');
    assertCall(dispatch.test, name, arguments_);
  }
  edits.push({ start: helper.start, end: helper.end, text: '' });
  edits.push({
    start: dispatch.start,
    end: dispatch.end,
    text: last ? bodySource(helper) : restoreDispatchBody(helper)
  });
}

// Na reconstrução, toda a árvore do main é idêntica, não apenas os eventos
// extraídos. Isso inclui o posicionamento dos listeners e a ordem dos efeitos.
compareFormat(before, patch(after, edits), file);

const unchanged = execFileSync(
  'git',
  ['ls-tree', '-r', '--name-only', reference, 'src', 'assets', 'data', 'index.html', 'sw.js'],
  { encoding: 'utf8' }
)
  .trim()
  .split('\n')
  .filter((path) => ![file, 'src/app/quick-rule-plates.mjs', 'src/app/README.md'].includes(path));
for (const path of unchanged)
  assert.deepEqual(
    readFileSync(path),
    execFileSync('git', ['show', reference + ':' + path], { maxBuffer: 50 * 1024 * 1024 }),
    'Arquivo intacto: ' + path
  );
console.log(
  JSON.stringify({ renderFamilies: 2, clickFamilies: 4, unchanged: unchanged.length }, null, 2)
);
