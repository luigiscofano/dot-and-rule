import { chromium } from 'playwright';
import { games, newSession } from '../src/app/session.mjs';
import { boardHint } from '../src/logic/board-hints.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { revealPlayControl } from './play-controls.mjs';
import assert from 'node:assert/strict';
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const appUrl = process.env.APP_URL ?? 'http://127.0.0.1:8765';
// Confirma que a elevação não modifica as tintas, mesmo nas categorias preenchidas.
async function cardAppearance(button) {
  return button.evaluate((el) => {
    const style = getComputedStyle(el);
    return [
      style.color,
      style.backgroundColor,
      ...[...el.querySelectorAll('.catalog-title,.guide-description,.guide-emblem')].map(
        (part) => getComputedStyle(part).color
      )
    ];
  });
}
for (const touch of [false, true]) {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const p = await b.newPage({
      viewport: { width: touch ? 390 : 1440, height: 844 },
      hasTouch: touch,
      isMobile: touch,
      reducedMotion,
      serviceWorkers: 'block'
    });
    await p.goto(appUrl);
    await p.locator('.home-menu').waitFor();
    for (const theme of ['light', 'dark']) {
      for (const compact of [false, true]) {
        await p.locator('[data-action="view-settings"]').click();
        await p.locator('[data-action="preference-theme-' + theme + '"]').click();
        await p.locator('#menu-compact').setChecked(compact);
        await p.locator('[data-action="view-menu"]').click();
        for (const category of ['position', 'lines', 'patterns']) {
          const button = p.locator('.catalog-guide-card[data-category="' + category + '"]').first();
          const card = button.locator('..');
          await button.scrollIntoViewIfNeeded();
          await p.mouse.move(0, 0);
          const initial = await cardAppearance(button);
          const gesture = {
            pointerType: 'touch',
            pointerId: 1,
            isPrimary: true,
            clientX: 5,
            clientY: 5
          };
          if (touch) {
            await button.dispatchEvent('pointerdown', gesture);
            await p.waitForFunction(
              (el) => el.classList.contains('button-held'),
              await button.elementHandle()
            );
          } else await button.hover();
          assert.deepEqual(
            await cardAppearance(button),
            initial,
            category + ' deve manter as cores'
          );
          if (
            reducedMotion === 'no-preference' &&
            (touch ||
              (await p.evaluate(() => matchMedia('(hover:hover) and (pointer:fine)').matches)))
          ) {
            await p.waitForFunction(
              (el) => getComputedStyle(el).transform !== 'none',
              await card.elementHandle()
            );
          } else assert.equal(await card.evaluate((el) => getComputedStyle(el).transform), 'none');
          if (touch) await button.dispatchEvent('pointercancel', gesture);
          else await p.mouse.move(0, 0);
          await p.waitForFunction(
            (el) => getComputedStyle(el).transform === 'none',
            await card.elementHandle()
          );
        }
      }
    }
    await p.close();
  }
}
console.log('Pop de cartões: mouse, toque, cores e movimento reduzido OK');

// Verifica a geometria real na tela, incluindo a ponta da seta, sem confiar na ordem de desenho.
async function assertInflowArrows(p) {
  const nodes = p.locator('.field .graph .node:not(:disabled)');
  await nodes.first().click();
  const arrows = p.locator('.field .graph .arrow');
  assert.ok((await arrows.count()) > 0, 'Inflow: a primeira seta aparece ao clicar');
  assert.ok(
    await arrows.evaluateAll((paths) =>
      paths.every((path) => {
        const graph = path.closest('.graph'),
          nodes = graph.querySelectorAll('.node');
        const a = nodes[Number(path.dataset.arrowFrom)].getBoundingClientRect();
        const b = nodes[Number(path.dataset.arrowTo)].getBoundingClientRect();
        const matrix = path.getScreenCTM(),
          length = path.getTotalLength();
        return Array.from({ length: 25 }, (_, i) =>
          path.getPointAtLength((length * i) / 24).matrixTransform(matrix)
        ).every((point) =>
          [a, b].every(
            (rect) =>
              Math.hypot(point.x - rect.x - rect.width / 2, point.y - rect.y - rect.height / 2) >=
              Math.min(rect.width, rect.height) / 2 - 0.5
          )
        );
      })
    ),
    'Inflow: nenhuma parte da ponta da seta deve ficar atrás dos nós'
  );
}

for (const width of [320, 390, 844, 1440]) {
  const touch = width < 500;
  const p = await b.newPage({
    viewport: { width, height: 844 },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: 'reduce',
    serviceWorkers: 'block'
  });
  await p.goto(appUrl);
  await p.locator('.home-menu').waitFor();
  for (const theme of ['light', 'dark']) {
    await p.locator('[data-action="view-settings"]').click();
    await p.locator('[data-action="preference-theme-' + theme + '"]').click();
    for (const compact of [false, true]) {
      await p.locator('#menu-compact').setChecked(compact);
      await p.locator('[data-action="view-menu"]').click();
      assert.equal(await p.locator('.catalog-guide-card').count(), 18);
      assert.equal(await p.locator('.guide-progress').count(), 18);
      assert.ok(
        await p
          .locator('.guide-progress')
          .evaluateAll((nodes) => nodes.every((node) => node.textContent === '0/100'))
      );
      assert.ok(
        await p.locator('.guide-progress').evaluateAll((nodes) =>
          nodes.every((node) => {
            const marker = node.getBoundingClientRect(),
              button = node.closest('button').getBoundingClientRect();
            const title = node
              .closest('.guide-copy')
              .querySelector('.catalog-title')
              .getBoundingClientRect();
            return marker.top - title.bottom >= 4 && button.bottom - marker.bottom >= 6;
          })
        ),
        `espaçamento dos contadores em ${width}px (${theme}, compacto=${compact})`
      );
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      assert.ok(
        await p
          .locator('.catalog-guide-card')
          .evaluateAll((rows) => rows.every((row) => row.scrollWidth <= row.clientWidth + 1))
      );
      await p.locator('[data-action="view-settings"]').click();
    }
    await p.locator('#menu-compact').uncheck();
    await p.locator('[data-action="view-menu"]').click();
    for (const g of games) {
      await p.locator('[data-action="catalog-levels-' + g.id + '"]').click();
      await p.locator('.catalog-campaign-dialog button[data-action^="l"]').first().click();
      await p.locator('.play-layout').waitFor();
      assert.equal(await p.locator('.play-heading h1').textContent(), g.title);
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
        g.title + ' ' + width + ' ' + theme
      );
      assert.ok(await p.locator('.field').isVisible(), g.title);
      assert.equal(
        await p.locator('[data-action="zoom-board"], [data-board-enlarged]').count(),
        0,
        g.title
      );
      if (g.id === '06') await assertInflowArrows(p);
      await p.locator('.play-menu').click();
      if (theme === 'light' && [320, 1440].includes(width)) {
        // Os tabuleiros maiores e as pistas mais escassas também precisam caber na tela.
        await p.locator('[data-action="catalog-levels-' + g.id + '"]').click();
        const last = campaignLevels(g.id).at(-1).number;
        await (await revealPlayControl(p, 'l' + last)).click();
        await p.locator('.play-layout').waitFor();
        assert.match(await p.locator('[data-action="levels"]').textContent(), /Level 100/);
        assert.equal(
          await p.locator('[data-action="zoom-board"], [data-board-enlarged]').count(),
          0,
          g.title + ' / fase 100'
        );
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
          g.title + ' / fase 100 / ' + width
        );
        const field = await p.locator('.field').boundingBox();
        assert.ok(
          field && field.width > 0 && field.x >= 0 && field.x + field.width <= width,
          g.title + ' / área da fase 100'
        );
        if (g.id === '06') await assertInflowArrows(p);
        if (g.id === '20') {
          assert.ok(
            await p.locator('.field .ring-peg').evaluateAll((pegs) =>
              pegs.every((peg, i) => {
                const a = peg.getBoundingClientRect(),
                  r = a.width / 2;
                return pegs.slice(i + 1).every((other) => {
                  const b = other.getBoundingClientRect(),
                    s = b.width / 2;
                  return Math.hypot(a.x + r - b.x - s, a.y + r - b.y - s) >= r + s - 0.5;
                });
              })
            ),
            g.title + ' / peças da fase 100 sem sobreposição'
          );
        }
        await p.locator('[data-action="hint"]').click();
        assert.ok(await p.locator('.notice').isVisible(), g.title + ' / dica da fase 100');
        if (g.id === '28') {
          // A ajuda rápida também contém miniaturas do tabuleiro; só a grade jogável conta.
          const board = p.locator('.play-layout > .field > .board.tandem');
          assert.equal(await board.count(), 1, 'Tandem: um único tabuleiro jogável');
          const cells = board.locator('.cell');
          assert.equal(await cells.count(), 256, 'Tandem: tabuleiro final completo');
          assert.ok(
            await cells.evaluateAll((nodes) =>
              nodes.every((node) => {
                const r = node.getBoundingClientRect(),
                  b = node.closest('.board').getBoundingClientRect();
                return (
                  r.width >= 16 && r.height >= 16 && r.left >= b.left && r.right <= b.right + 0.5
                );
              })
            ),
            'Tandem: células legíveis e sem corte horizontal'
          );
          const level = campaignLevels('28').at(-1).data;
          const hint = boardHint('28', level, newSession(level));
          const cell = cells.nth(hint.move.cell);
          for (const state of ['played', 'crossed', 'vacant']) {
            if (touch) await cell.tap();
            else await cell.click();
            assert.ok(
              await cell.evaluate((el, state) => el.classList.contains(state), state),
              'Tandem: ciclo de marcação em ' + width + 'px'
            );
          }
          assert.equal(
            await p.locator('.play-heading h1').textContent(),
            'Tandem',
            'toques não navegam para outra página'
          );
        }
        await p.locator('.play-menu').click();
      }
    }
  }
  await p.close();
  console.log(width, '16 jogos, 2 temas, 2 menus OK');
}
await b.close();
