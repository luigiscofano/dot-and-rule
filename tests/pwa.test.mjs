import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
test('manifesto instalável declara orientação vertical, ícones corretos e caminhos relativos', async () => {
  const manifest = JSON.parse(await readFile(new URL('manifest.webmanifest', root), 'utf8'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.orientation, 'portrait-primary');
  assert.equal(manifest.background_color, '#FFFDF6');
  assert.equal(manifest.theme_color, '#FFFDF6');
  assert.ok(manifest.icons.some((x) => x.purpose === 'maskable' && x.sizes === '512x512'));
  for (const icon of manifest.icons) {
    const bytes = await readFile(new URL(icon.src, root));
    const [w, h] = icon.sizes.split('x').map(Number);
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [w, h]);
  }
});
test('lista offline inclui todos os módulos e acessos diretos da aplicação', async () => {
  const text = await readFile(new URL('offline-assets.js', root), 'utf8');
  const self = {};
  runInNewContext(text, { self });
  const { entries, version } = self.DOT_AND_RULE_ASSETS;
  const set = new Set(entries);
  assert.match(version, /^[0-9a-f]{16}$/);
  assert.ok(set.has('./') && set.has('./index.html') && set.has('./src/app/main.mjs'));
  for (const file of entries) {
    if (file === './') continue;
    const bytes = await readFile(new URL(file, root));
    if (!file.endsWith('.mjs')) continue;
    for (const [, path] of String(bytes).matchAll(/from ['"](\.[^'"]+)['"]/g)) {
      const resolved = new URL(path, new URL(file, root)).href.slice(root.href.length);
      assert.ok(set.has('./' + resolved), file + ' imports ' + resolved);
    }
  }
});
