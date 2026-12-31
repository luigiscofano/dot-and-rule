import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { parse } from 'acorn';
import * as css from 'css-tree';
import prettier from 'prettier';

// A comparação de árvores sintáticas é deliberadamente independente da apresentação.
// Preserva a ordem das operações, os literais e o conteúdo cru dos templates.
function normalizeJavaScript(node) {
  if (Array.isArray(node)) return node.map(normalizeJavaScript);
  if (!node || typeof node !== 'object') return node;

  if (node.type === 'LogicalExpression') {
    const operands = [];
    // Reagrupar uma cadeia do mesmo operador mantém a avaliação em curto-circuito
    // da esquerda para a direita, inclusive quando há efeitos colaterais.
    function flatten(child) {
      if (child.type === 'LogicalExpression' && child.operator === node.operator) {
        flatten(child.left);
        flatten(child.right);
      } else operands.push(normalizeJavaScript(child));
    }
    flatten(node);
    return { type: node.type, operator: node.operator, operands };
  }

  return Object.fromEntries(
    Object.entries(node)
      .filter(
        ([key]) => !['start', 'end'].includes(key) && !(key === 'raw' && node.type === 'Literal')
      )
      .map(([key, value]) => [key, normalizeJavaScript(value)])
  );
}

function javaScriptTree(source, path) {
  return normalizeJavaScript(
    parse(source, {
      ecmaVersion: 'latest',
      sourceType: path.endsWith('.mjs') ? 'module' : 'script',
      allowHashBang: true
    })
  );
}

function cssTree(source) {
  const tree = css.parse(source, { parseCustomProperty: true });
  css.walk(tree, (node) => {
    // O formatador pode escrever .5 como 0.5 ou [x=a] como [x='a'].
    // Normaliza apenas esses valores equivalentes, sem ordenar seletores ou declarações.
    if (['Number', 'Percentage', 'Dimension'].includes(node.type)) {
      node.value = String(Number(node.value));
    }
    if (
      node.type === 'AttributeSelector' &&
      node.value?.type === 'String' &&
      /^[\w-]+$/.test(node.value.value)
    ) {
      node.value = { type: 'Identifier', loc: null, name: node.value.value };
    }
  });
  return css.toPlainObject(tree);
}

export function compareFormat(before, after, path) {
  const tree = path.endsWith('.css') ? cssTree : javaScriptTree;
  assert.deepEqual(tree(after, path), tree(before, path), path);
}

async function main() {
  const ref = process.argv[2];
  const runtimeOnly = process.argv.includes('--runtime');
  if (!ref)
    throw new Error('Uso: node tools/check-format-equivalence.mjs <commit-base> [--runtime]');
  const files = execFileSync(
    'git',
    ['ls-tree', '-r', '--name-only', ref, 'src', 'tools', 'tests', 'sw.js'],
    { encoding: 'utf8' }
  )
    .trim()
    .split('\n')
    .filter((path) => /\.(mjs|js|css)$/.test(path))
    .filter((path) => !runtimeOnly || path.startsWith('src/') || path === 'sw.js');
  let checked = 0;
  let generated = 0;
  const errors = [];
  for (const path of files) {
    const before = execFileSync('git', ['show', ref + ':' + path], { encoding: 'utf8' });
    const info = await prettier.getFileInfo(path, { ignorePath: '.prettierignore' });
    if (info.ignored) {
      assert.equal(readFileSync(path, 'utf8'), before, 'Dado gerado modificado: ' + path);
      generated++;
      continue;
    }
    const after = readFileSync(path, 'utf8');
    try {
      compareFormat(before, after, path);
      checked++;
    } catch (error) {
      errors.push(path + ': ' + error.message.split('\n').slice(0, 20).join('\n'));
    }
  }
  const beforeHtml = execFileSync('git', ['show', ref + ':index.html'], { encoding: 'utf8' });
  const afterHtml = readFileSync('index.html', 'utf8');
  for (const [tag, suffix] of [
    ['style', 'css'],
    ['script', 'js']
  ]) {
    const source = (html) => html.match(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>'))[1];
    compareFormat(source(beforeHtml), source(afterHtml), 'index.' + suffix);
  }
  console.log(JSON.stringify({ checked, generated, inline: 2, errors }, null, 2));
  if (errors.length) process.exitCode = 1;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) await main();
