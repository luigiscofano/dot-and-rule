import assert from 'node:assert/strict';
import { games } from '../src/app/session.mjs';
import { dailyPuzzleForStamp } from '../src/app/daily-menu.mjs';
import { entranceCopy } from '../src/app/entrance.mjs';

export async function checkOficinaMenu(browser, origin) {
  const languages = ['en', 'pt-BR', 'es', 'fr'];
  const available = games.filter((game) => dailyPuzzleForStamp('2026-12-25', game.id));
  for (const width of [320, 390, 844, 920, 1024, 1440])
    for (const compact of [false, true]) {
      const page = await browser.newPage({
        viewport: { width, height: 844 },
        serviceWorkers: 'block',
        reducedMotion: 'reduce',
        colorScheme: 'light'
      });
      try {
        await page.clock.install({ time: new Date('2026-12-25T20:00:00Z') });
        await page.addInitScript(
          ({ compact }) =>
            localStorage.setItem(
              'dot-and-rule.save.v1',
              JSON.stringify({ version: 1, lang: 'pt-BR', theme: 'light', compact })
            ),
          { compact }
        );
        await page.goto(origin);
        await page.locator('.catalog').waitFor();
        assert.equal(await page.locator('.guide-card').count(), games.length);
        assert.equal(
          await page.locator('.oficina-home-hero p').textContent(),
          entranceCopy('catalog-featured-description', 1).replace('{n}', available.length)
        );
        assert.equal(await page.locator('.catalog-control-label').count(), games.length * 2);
        const cards = await page.locator('.guide-card').evaluateAll((nodes) =>
          nodes.map((node) => {
            const { width, height } = node.getBoundingClientRect();
            const contained = [...node.querySelectorAll('button')].every((button) => {
              const b = button.getBoundingClientRect();
              return (
                b.width >= 43.9 && b.height >= 43.9 && button.scrollWidth <= button.clientWidth + 1
              );
            });
            return { width, height, contained };
          })
        );
        assert.ok(
          cards.every((card) => card.contained),
          JSON.stringify({ width, compact, cards })
        );
        if (width >= 920) {
          // As dimensões são iguais nas três categorias, inclusive na última linha incompleta.
          assert.ok(
            cards.every(
              (card) =>
                Math.abs(card.width - cards[0].width) < 1 &&
                Math.abs(card.height - cards[0].height) < 1
            ),
            JSON.stringify({ width, compact, cards })
          );
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        if (width === 320 && compact) {
          // O rótulo longo em espanhol não pode invadir a faixa de ações.
          await page.locator('#language').selectOption('es');
          assert.ok(
            await page.locator('.catalog-guide-card').evaluateAll((cards) =>
              cards.every((card) => {
                const bounds = card.getBoundingClientRect(),
                  copy = card.querySelector('.guide-copy').getBoundingClientRect();
                return copy.bottom <= bounds.bottom - 2 && copy.right <= bounds.right;
              })
            )
          );
        }
        if (width === 390 && !compact) {
          for (const [index, lang] of languages.entries()) {
            await page.locator('#language').selectOption(lang);
            assert.equal(
              await page.locator('.oficina-catalog-head h2').textContent(),
              entranceCopy('catalog-all', index)
            );
            assert.equal(
              await page.locator('.oficina-hero-kicker').textContent(),
              '● ' + entranceCopy('catalog-featured', index)
            );
            assert.equal(
              await page.locator('.catalog-control-label').first().textContent(),
              entranceCopy('catalog-calendar-label', index)
            );
            assert.equal(
              await page.locator('.oficina-shelf-note').first().textContent(),
              entranceCopy('catalog-position-note', index)
            );
          }
          await page.locator('[data-action="view-settings"]').click();
          await page.locator('#settings-page').waitFor();
          assert.equal(
            await page.locator('[data-action="view-settings"]').getAttribute('aria-current'),
            'page'
          );
          await page.locator('[data-action="view-menu"]').click();
          const cta = page.locator('.oficina-hero-cta');
          const id = (await cta.getAttribute('data-action')).slice(-2);
          await cta.click();
          await page.locator('.play-heading').waitFor();
          assert.equal(
            await page.locator('.play-heading h1').textContent(),
            games.find((game) => game.id === id).title
          );
          await page.locator('[data-action="menu"]').click();
          await page.locator('.catalog').waitFor();
        }
      } finally {
        await page.close();
      }
    }
}
