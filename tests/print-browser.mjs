import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const origin = process.env.APP_URL ?? 'http://127.0.0.1:8765';
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    // Exercita a ação real e mantém a folha montada para testar o PDF sem abrir o seletor do sistema.
    await page.addInitScript(() => {
      window.print = () => {
        window.printRequests = (window.printRequests ?? 0) + 1;
      };
    });
    for (const id of ['25', '27', '28']) {
      await page.goto(origin + '/?paper=' + id + '#game-' + id);
      const button = page.getByRole('button', { name: 'Print level', exact: true });
      await button.waitFor();
      const before = await page.locator('.field').innerHTML();
      await button.click();
      assert.equal(await page.evaluate(() => window.printRequests), 1);
      const sheets = page.locator('.paper-print-sheet');
      assert.equal(await sheets.count(), 2);
      assert.match(await sheets.nth(0).textContent(), /Worksheet/);
      assert.match(await sheets.nth(1).textContent(), /One valid solution/);
      assert.equal(await sheets.first().isVisible(), false, 'A folha não aparece no jogo');
      if (width === 1440) {
        const pdf = await page.pdf({ format: 'A4' });
        assert.equal(
          (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length,
          2,
          'O tabuleiro e a solução ocupam exatamente duas páginas'
        );
      }
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      assert.equal(await sheets.count(), 0);
      assert.equal(await page.locator('.field').innerHTML(), before);
    }
    await page.goto(origin + '/#game-06');
    await page.locator('.field').waitFor();
    assert.equal(await page.locator('[data-action="print-phase"]').count(), 0);
    await page.goto(origin + '/#paper');
    assert.equal(await page.locator('#paper-add-game option').count(), 18);
    assert.equal(await page.locator('#paper-filter option').count(), 19);

    const displayOrder = [
      '28',
      '27',
      '24',
      '01',
      '03',
      '31',
      '25',
      '07',
      '06',
      '13',
      '21',
      '26',
      '30',
      '22',
      '29',
      '08',
      '20',
      '32'
    ];
    assert.deepEqual(
      await page
        .locator('#paper-add-game option')
        .evaluateAll((options) => options.map((o) => o.value)),
      displayOrder
    );
    assert.deepEqual(
      await page
        .locator('#paper-filter option')
        .evaluateAll((options) => options.map((o) => o.value).filter(Boolean)),
      displayOrder
    );
    await page.locator('.paper-ready-link').click();
    assert.equal(await page.locator('.paper-magazine-grid .paper-magazine-card').count(), 18);
    assert.deepEqual(
      await page
        .locator('.paper-magazine-grid .paper-magazine-card')
        .evaluateAll((cards) => cards.map((c) => c.dataset.action.slice(-2))),
      displayOrder
    );
    for (const [id, category] of [
      ['21', 'lines'],
      ['22', 'patterns']
    ]) {
      assert.equal(
        await page
          .locator('[data-action=paper-magazine-' + id + '] .paper-mini-cover')
          .getAttribute('data-category'),
        category
      );
    }
    assert.equal(await page.locator('.paper-mixed-grid .paper-magazine-card').count(), 3);
    await page.locator('[data-action="paper-magazine-28"]').click();
    const magazine = page.locator('.paper-preview-dialog');
    const verifyEdition = async (dialog) => {
      assert.equal(await dialog.locator('.magazine-cover').count(), 1);
      assert.deepEqual(
        await dialog
          .locator('.magazine-rules')
          .evaluateAll((sheets) =>
            sheets.map((sheet) => sheet.querySelectorAll('[data-print-rule]').length)
          ),
        [9, 9]
      );
      const ids = await dialog
        .locator('[data-print-rule]')
        .evaluateAll((items) => items.map((el) => el.dataset.printRule));
      assert.equal(new Set(ids).size, 18);
      assert.ok(
        await dialog
          .locator('.paper-print-page, .paper-print-sheet, .paper-print-sheet svg')
          .evaluateAll((items) =>
            items.every((el) => getComputedStyle(el).backgroundColor === 'rgb(255, 255, 255)')
          )
      );
      assert.equal(await dialog.locator('article .paper-print-rules').count(), 0);
      assert.equal(await dialog.locator('.edition-rule-diagrams svg').count(), 36);
      assert.ok(
        await dialog.locator('.edition-rule-diagrams svg').evaluateAll((items) =>
          items.every((el) => {
            const b = el.getBoundingClientRect(),
              p = el.closest('figure').getBoundingClientRect();
            return b.width > 0 && b.height > 0 && b.left >= p.left - 1 && b.right <= p.right + 1;
          })
        )
      );
    };
    await verifyEdition(magazine);
    assert.equal(await magazine.locator('article').count(), 40);
    assert.equal(await magazine.locator('.magazine-cover').count(), 1);
    await magazine.locator('[data-magazine-layout]').selectOption('2');
    assert.equal(await magazine.locator('.magazine-puzzles').count(), 20);
    if (width === 1440) {
      await magazine.locator('[data-print-booklet]').click();
      assert.equal(await page.locator('body > .paper-print .magazine-answers').count(), 10);
      const pdf = await page.pdf({ format: 'A4' });
      assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, 33);
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    }
    await magazine.locator('form button').click();
    await page.locator('.paper-tabs [data-action=paper-tab-mine]').click();
    await page.locator('[data-action="paper-new"]').click();
    await page.locator('#paper-name').fill('Training <puzzles>');
    // Intervalos seguem a posição da fase na campanha, não sua chave estável.
    const firstTwo = await page
      .locator('#paper-add-level option')
      .evaluateAll((options) => options.slice(0, 2).map((o) => o.value));
    await page.locator('#paper-add-level').selectOption(firstTwo[0]);
    await page.locator('#paper-add-end').selectOption(firstTwo[1]);
    await page.locator('[data-action="paper-add"]').click();
    assert.equal(await page.locator('.extra-paper-row').count(), 2);
    await page.locator('#paper-add-level').selectOption(firstTwo[1]);
    await page.locator('[data-action="paper-add"]').click();
    assert.match(await page.locator('#paper-status').textContent(), /already in the booklet/);
    await page.locator('#paper-add-game').selectOption('28');
    await page.locator('#paper-add-level').selectOption('1');
    await page.locator('[data-action="paper-add"]').click();
    await page.locator('[data-action=paper-layout-4]').click();
    await page.locator('#paper-filter').selectOption('25');
    const shelf = async () => {
      if (await page.locator('[data-action=paper-back]').isVisible())
        await page.locator('[data-action=paper-back]').click();
    };
    const openBook = async (id) => {
      await shelf();
      await page.locator('[data-action=paper-open-' + id + ']').click();
    };
    await openBook(1);
    assert.equal(await page.locator('.extra-paper-row').count(), 3);
    await openBook(2);
    await page.reload();
    await openBook(2);
    assert.equal(await page.locator('#paper-name').inputValue(), 'Training <puzzles>');
    assert.equal(
      await page.locator('[data-action=paper-layout-4]').getAttribute('aria-pressed'),
      'true'
    );
    assert.equal(await page.locator('#paper-filter').inputValue(), '25');
    assert.equal(await page.locator('.extra-paper-row').count(), 3);
    const previewButton = page.locator('[data-action="preview-paper"]');
    const preview = page.locator('.paper-preview-dialog');
    for (const [filter, layout, count, pages] of [
      ['25', '4', 2, 5],
      ['', '2', 3, 6],
      ['', '1', 3, 7]
    ]) {
      await page.locator('#paper-filter').selectOption(filter);
      await page.locator('[data-action=paper-layout-' + layout + ']').click();
      await previewButton.click();
      await verifyEdition(preview);
      assert.equal(await preview.locator('article').count(), count);
      assert.match(await preview.locator('form h2').textContent(), /Training <puzzles>/);
      assert.doesNotMatch(await preview.textContent(), /One valid solution/);
      await preview.locator('[data-print-booklet]').click();
      if (width === 1440) {
        const pdf = await page.pdf({ format: 'A4' });
        assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, pages);
      }
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
    }
    if (width === 1440) {
      // Cinco fases exercitam a grade 2×2 completa e a última folha parcial.
      await page.locator('#paper-add-game').selectOption('28');
      await page.locator('#paper-add-level').selectOption('2');
      await page.locator('[data-action="paper-add"]').click();
      await page.locator('#paper-add-game').selectOption('08');
      await page.locator('#paper-add-level').selectOption({ index: 99 });
      await page.locator('[data-action="paper-add"]').click();
      await page.locator('#language').selectOption('fr');
      await page.locator('[data-action=paper-layout-4]').click();
      await previewButton.click();
      assert.deepEqual(
        await preview
          .locator('.magazine-puzzles')
          .evaluateAll((sheets) => sheets.map((sheet) => sheet.querySelectorAll('article').length)),
        [4, 1]
      );
      await preview.locator('[data-print-booklet]').click();
      const printed = page.locator('body > .paper-print > .magazine-page');
      assert.deepEqual(
        await printed.evaluateAll((sheets) =>
          sheets.map((sheet) =>
            [...sheet.querySelectorAll('.paper-print-kicker')].map(
              (label) => label.textContent.split(' / ')[1]
            )
          )
        ),
        [
          Array(4).fill('Grille de jeu'),
          ['Grille de jeu'],
          Array(4).fill('Une solution valide'),
          ['Une solution valide']
        ]
      );
      const pdf = await page.pdf({ format: 'A4' });
      assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length, 7);
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
      // Um caderno misto reúne a fase mais difícil de cada jogo em A4.
      await shelf();
      await page.locator('[data-action="paper-new"]').click();
      const selector = page.locator('#paper-add-game');
      const ids = await selector
        .locator('option')
        .evaluateAll((options) => options.map((option) => option.value));
      for (const id of ids) {
        await selector.selectOption(id);
        await page.locator('#paper-add-level').selectOption({ index: 99 });
        await page.locator('[data-action="paper-add"]').click();
      }
      await page.locator('[data-action=paper-layout-4]').click();
      await previewButton.click();
      assert.equal(ids.length, 18);
      assert.equal(await preview.locator('article').count(), ids.length);
      assert.ok(
        await preview.locator('article svg').evaluateAll((boards) =>
          boards.every((board) => {
            const bounds = board.getBoundingClientRect(),
              page = board.closest('article').getBoundingClientRect();
            return (
              bounds.width > 0 &&
              bounds.height > 0 &&
              bounds.left >= page.left - 1 &&
              bounds.right <= page.right + 1
            );
          })
        )
      );
      await preview.locator('[data-print-booklet]').click();
      const bookPdf = await page.pdf({ format: 'A4' });
      // Capa, duas páginas de regras, folhas de jogos e de gabaritos.
      assert.equal(
        (bookPdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length,
        3 + 2 * Math.ceil(ids.length / 4)
      );
      await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
    }
    // Cancelar mantém os cadernos; excluir um caderno não mexe nos demais.
    const deleteDialog = page.locator('.paper-delete-dialog');
    const deleteButton = (id) => page.locator(`[data-action=paper-delete-${id}]`);
    await shelf();
    const initial = await page.locator('.paper-library-row').count();
    await deleteButton(1).click();
    await deleteDialog.locator('[value=cancel]').click();
    await deleteDialog.waitFor({ state: 'detached' });
    assert.equal(await page.locator('.paper-library-row').count(), initial);
    await deleteButton(1).click();
    await deleteDialog.locator('[value=delete]').click();
    await deleteDialog.waitFor({ state: 'detached' });
    assert.equal(await page.locator('.paper-library-row').count(), initial - 1);
    assert.equal(await deleteButton(1).count(), 0);
    await openBook(2);
    assert.equal(await page.locator('#paper-name').inputValue(), 'Training <puzzles>');
    await shelf();
    await deleteButton(2).click();
    await deleteDialog.locator('[value=delete]').click();
    await deleteDialog.waitFor({ state: 'detached' });
    if (initial === 3) {
      assert.equal(
        await page.locator('[data-action=paper-open-3]').getAttribute('aria-pressed'),
        'true'
      );
      await deleteButton(3).click();
      await deleteDialog.locator('[value=delete]').click();
      await deleteDialog.waitFor({ state: 'detached' });
    }
    await page.reload();
    assert.equal(await page.locator('.paper-library-row').count(), 0);
    assert.equal(await page.locator('#paper-name').count(), 0);
    await page.locator('[data-action="paper-new"]').click();
    assert.equal(await page.locator('.paper-library-row').count(), 1);
    assert.equal(await page.locator('.extra-paper-row').count(), 0);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
  }
  // A estante de revistas é separada; cada caderno personalizado é uma
  // única superfície contínua, mesmo em 320px, no tema escuro e com textos longos.
  for (const width of [320, 390, 1440]) {
    for (const lang of ['en', 'pt-BR', 'es', 'fr']) {
      for (const theme of ['light', 'dark']) {
        const page = await browser.newPage({
          viewport: { width, height: 844 },
          hasTouch: width < 500,
          reducedMotion: 'reduce',
          serviceWorkers: 'block',
          colorScheme: theme
        });
        await page.addInitScript(
          (lang) =>
            localStorage.setItem('dot-and-rule.save.v1', JSON.stringify({ version: 1, lang })),
          lang
        );
        await page.goto(origin + '/#paper');
        const workspace = page.locator('.paper-workspace');
        const geometry = () =>
          workspace.evaluate((el) => {
            const bounds = el.getBoundingClientRect(),
              editor = el.querySelector('.paper-editor');
            const blocks = [...editor.querySelectorAll(':scope > .paper-block')];
            return (
              blocks.every(
                (block) => getComputedStyle(block).backgroundColor === 'rgba(0, 0, 0, 0)'
              ) &&
              [...el.querySelectorAll('button,input,select')]
                .filter((control) => control.getClientRects().length)
                .every((control) => {
                  const c = control.getBoundingClientRect();
                  return (
                    c.left >= bounds.left - 1 &&
                    c.right <= bounds.right + 1 &&
                    c.width > 0 &&
                    c.height >= 43
                  );
                }) &&
              document.documentElement.scrollWidth <= innerWidth + 1
            );
          });
        await page.locator('.paper-ready-link').click();
        assert.equal(await page.locator('.paper-magazines .paper-magazine-card').count(), 21);
        await page.locator('[data-action=paper-category-lines]').click();
        assert.equal(await page.locator('.paper-magazine-grid .paper-magazine-card').count(), 5);
        await page.locator('.paper-tabs [data-action=paper-tab-mine]').click();
        assert.equal(await workspace.locator('.paper-magazines').count(), 0);
        assert.equal(await page.locator('.paper-editor').isVisible(), false);
        assert.ok(await geometry(), width + ' ' + lang + ' ' + theme + ': estante sem corte');
        await page.locator('[data-action=paper-new]').click();
        await page
          .locator('#paper-name')
          .fill('Caderno pessoal · 0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        await page.locator('#paper-add-game').selectOption('28');
        await page.locator('#paper-add-level').selectOption('1');
        await page.locator('[data-action=paper-add]').click();
        await page.locator('#paper-add-level').selectOption('2');
        await page.locator('[data-action=paper-add]').click();
        assert.equal(await workspace.locator('.extra-paper-row').count(), 2);
        await workspace.locator('[data-action="paper-up-28:2"]').click();
        assert.ok(
          await workspace
            .locator('.extra-paper-row')
            .first()
            .locator('[data-action="paper-remove-28:2"]')
            .count()
        );
        assert.ok(await geometry(), `${width}px ${lang} ${theme}: conteúdo e controles sem corte`);
        for (const layout of ['1', '2', '4']) {
          await page.locator('[data-action=paper-layout-' + layout + ']').click();
          await workspace.locator('[data-action=preview-paper]').click();
          const preview = page.locator('.paper-preview-dialog');
          assert.equal(await preview.locator('article').count(), 2);
          await preview.locator('form button').click();
        }
        await workspace.locator('[data-action=paper-back]').click();
        await workspace.locator('[data-action=paper-open-1]').click();
        assert.equal(await workspace.locator('.extra-paper-row').count(), 3);
        await workspace.locator('[data-action=paper-back]').click();
        await workspace.locator('[data-action=paper-open-2]').click();
        assert.equal(
          await page.locator('[data-action=paper-layout-4]').getAttribute('aria-pressed'),
          'true'
        );
        await workspace.locator('[data-action=paper-back]').click();
        await workspace.locator('[data-action=paper-delete-2]').click();
        await page.locator('.paper-delete-dialog [value=delete]').click();
        await page.locator('.paper-delete-dialog').waitFor({ state: 'detached' });
        assert.equal(await workspace.locator('.paper-library-row').count(), 1);
        await workspace.locator('[data-action=paper-delete-1]').click();
        await page.locator('.paper-delete-dialog [value=delete]').click();
        await page.locator('.paper-delete-dialog').waitFor({ state: 'detached' });
        await workspace.locator('.paper-editor').waitFor({ state: 'detached' });
        assert.equal(await workspace.locator('.paper-editor').count(), 0);
        assert.ok(
          await workspace.evaluate((el) => el.classList.contains('paper-workspace--empty'))
        );
        await workspace.locator('[data-action=paper-new]').click();
        assert.ok(await geometry(), `${width}px ${lang} ${theme}: recriação`);
        await page.close();
        console.log(`Caderno unificado: ${width}px · ${lang} · ${theme}`);
      }
    }
  }
} finally {
  await browser.close();
}
