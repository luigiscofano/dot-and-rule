import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parse } from 'acorn';
import * as css from 'css-tree';
import prettier from 'prettier';

const paths = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter((file) => /\.(mjs|cjs|js|css|html|py|sh|ya?ml)$/.test(file))
  .sort();
const records = [];

function inspectJavaScript(source, file, offset = 0) {
  const ast = parse(source, {
    ecmaVersion: 'latest',
    sourceType: file.endsWith('.mjs') ? 'module' : 'script',
    locations: true,
    allowHashBang: true
  });
  const functions = [];
  const stack = [];
  function visit(node, parent = null) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach((child) => visit(child, parent));
      return;
    }
    if (!node.type) return;
    const callable = [
      'FunctionDeclaration',
      'FunctionExpression',
      'ArrowFunctionExpression'
    ].includes(node.type);
    if (callable) {
      const name =
        node.id?.name ??
        (parent?.type === 'VariableDeclarator' ? parent.id.name : parent?.key?.name) ??
        (parent?.type === 'CallExpression' ? 'callback' : 'anônima');
      const record = {
        name,
        line: node.loc.start.line + offset,
        lines: node.loc.end.line - node.loc.start.line + 1,
        decisions: 0
      };
      functions.push(record);
      stack.push(record);
    }
    if (
      stack.length &&
      [
        'IfStatement',
        'ConditionalExpression',
        'SwitchCase',
        'ForStatement',
        'ForInStatement',
        'ForOfStatement',
        'WhileStatement',
        'DoWhileStatement',
        'CatchClause'
      ].includes(node.type)
    )
      stack.at(-1).decisions++;
    for (const child of Object.values(node)) visit(child, node);
    if (callable) stack.pop();
  }
  visit(ast);
  return functions;
}

// O inventário mede estrutura, não atribui nota subjetiva nem promete que
// funções densas são defeitos. Um algoritmo de busca pode exigir complexidade.
function inspectCss(source) {
  const ast = css.parse(source, { parseCustomProperty: true });
  let rules = 0;
  let declarations = 0;
  css.walk(ast, (node) => {
    if (node.type === 'Rule') rules++;
    if (node.type === 'Declaration') declarations++;
  });
  return { rules, declarations };
}

for (const file of paths) {
  const source = readFileSync(file, 'utf8');
  const lines = source.split('\n').length - (source.endsWith('\n') ? 1 : 0);
  const info = await prettier.getFileInfo(file, { ignorePath: '.prettierignore' });
  const archived = file.startsWith('docs/');
  const generated =
    info.ignored && !archived && (file.startsWith('src/') || file === 'offline-assets.js');
  const category = archived ? 'referência histórica' : generated ? 'gerado' : 'mantido';
  const record = { file, category, lines };
  if (!archived && !generated) {
    if (/\.(mjs|cjs|js)$/.test(file)) record.functions = inspectJavaScript(source, file);
    else if (file.endsWith('.css')) Object.assign(record, inspectCss(source));
    else if (file.endsWith('.py')) {
      record.functions = JSON.parse(
        execFileSync('python3', ['tools/audit-python-functions.py'], {
          input: source,
          encoding: 'utf8'
        })
      );
    } else if (file.endsWith('.html')) {
      record.functions = [];
      for (const match of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
        if (!match[1].trim()) continue;
        const offset = source.slice(0, match.index).split('\n').length - 1;
        record.functions.push(...inspectJavaScript(match[1], file, offset));
      }
      for (const match of source.matchAll(/<style(?:\s[^>]*)?>([\s\S]*?)<\/style>/g))
        Object.assign(record, inspectCss(match[1]));
    } else if (/\.ya?ml$/.test(file)) {
      record.steps = source.match(/^\s+- (?:run|uses|name):/gm)?.length ?? 0;
    }
  }
  records.push(record);
}

if (process.argv.includes('--json')) console.log(JSON.stringify(records, null, 2));
else {
  const quote = (value) => '"' + String(value ?? '').replaceAll('"', '""') + '"';
  console.log(
    'arquivo,categoria,linhas,funcao,linha_inicio,linhas_funcao,decisoes,regras_css,declaracoes_css,etapas_ci'
  );
  for (const record of records)
    for (const fn of record.functions?.length ? record.functions : [{}])
      console.log(
        [
          record.file,
          record.category,
          record.lines,
          fn.name,
          fn.line,
          fn.lines,
          fn.decisions,
          record.rules,
          record.declarations,
          record.steps
        ]
          .map(quote)
          .join(',')
      );
}
