import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('./offline-assets.js', root);
const entries = ['./', './index.html', './manifest.webmanifest', './sw.js'];
for (const directory of ['assets', 'src/app', 'src/logic']) {
  const files = await readdir(new URL(directory + '/', root), { withFileTypes: true });
  entries.push(
    ...files
      .filter((e) => e.isFile() && /\.(mjs|css|svg|png)$/.test(e.name))
      .map((e) => './' + directory + '/' + e.name)
  );
}
entries.sort();
const hash = createHash('sha256');
// Inclui cada nome e seus bytes para atualizar o cache com alterações reais.
for (const path of entries) {
  hash.update(path + '\0');
  if (path !== './') hash.update(await readFile(new URL(path, root)));
  hash.update('\0');
}
const version = hash.digest('hex').slice(0, 16);
const source =
  '// Gerado por tools/build-offline.mjs.\nself.DOT_AND_RULE_ASSETS = ' +
  JSON.stringify({ version, entries }, null, 2) +
  ';\n';
if (process.argv.includes('--check')) {
  if ((await readFile(output, 'utf8')) !== source)
    throw new Error('Offline manifest is out of date');
} else await writeFile(output, source);
