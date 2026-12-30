import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { games } from '../src/app/session.mjs';

const engineName = process.env.DAR_BROWSER ?? 'chromium';
const engine = { chromium, firefox, webkit }[engineName];
const browser = await engine.launch({
  headless: true,
  executablePath: engineName === 'chromium' ? process.env.CHROMIUM_PATH : undefined
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const accent = {
  position: 'rgb(165, 47, 27)',
  lines: 'rgb(52, 107, 172)',
  patterns: 'rgb(235, 189, 67)'
};
const colorToken = { position: '#a52f1b', lines: '#346bac', patterns: '#ebbd43' };
const inactiveTint = {
  light: {
    position: 'rgb(248, 228, 220)',
    lines: 'rgb(227, 238, 249)',
    patterns: 'rgb(250, 237, 193)'
  },
  dark: { position: 'rgb(73, 48, 38)', lines: 'rgb(40, 57, 79)', patterns: 'rgb(71, 59, 32)' }
};

// Captura a aparência visível com e sem a folha nova. A igualdade fora
// da partida protege expressamente as páginas que o usuário não aprovou.
async function generalAppearance(page) {
  return page.evaluate(() => {
    const nodes = [...document.querySelectorAll('#app, #app *, dialog[open], dialog[open] *')];
    return nodes.map((node) => {
      const style = getComputedStyle(node),
        r = node.getBoundingClientRect();
      return [
        node.tagName,
        style.color,
        style.backgroundColor,
        style.borderColor,
        style.borderRadius,
        style.boxShadow,
        style.fontSize,
        style.padding,
        style.margin,
        r.x,
        r.y,
        r.width,
        r.height
      ];
    });
  });
}
async function assertUnchanged(page) {
  assert.equal(await page.locator('#app[data-play-category]').count(), 0);
  const before = await generalAppearance(page);
  await page.evaluate(() => {
    document.querySelector('link[href$="play-ludo.css"]').disabled = true;
    document.querySelector('link[href$="oficina-play.css"]').disabled = true;
  });
  assert.deepEqual(
    await generalAppearance(page),
    before,
    'As folhas de partida não modificam uma página geral ou seu diálogo'
  );
  await page.evaluate(() => {
    document.querySelector('link[href$="play-ludo.css"]').disabled = false;
    document.querySelector('link[href$="oficina-play.css"]').disabled = false;
  });
}

try {
  for (const width of [320, 390, 1440]) {
    const mobile = width < 920;
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width, height: 844 },
        hasTouch: mobile,
        isMobile: mobile && engineName !== 'firefox',
        colorScheme: theme,
        reducedMotion: 'reduce',
        serviceWorkers: 'block'
      });
      const page = await context.newPage();
      await page.addInitScript(
        (theme) =>
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ version: 1, theme, lang: 'pt-BR' })
          ),
        theme
      );
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(url);
      await page.locator('.catalog').waitFor();
      for (const [route, selector] of [
        ['progress', '.progress-editorial'],
        ['paper', '.paper-redesign'],
        ['settings', '#settings-page'],
        ['', '.home-menu']
      ]) {
        await page.goto(url + '#' + route);
        await page.locator(selector).waitFor();
        await assertUnchanged(page);
      }
      // O seletor de fases aberto pelo catálogo continua visualmente intacto.
      await page.locator('[data-action="catalog-levels-31"]').click();
      await page.locator('.catalog-campaign-dialog[open]').waitFor();
      await assertUnchanged(page);
      await page.keyboard.press('Escape');

      for (const game of games) {
        await page.goto(url + '#game-' + game.id);
        await page.locator('.field').waitFor();
        assert.equal(await page.locator('#app').getAttribute('data-play-category'), game.group);
        const daily = page.locator('.phase-daily');
        const colors = await daily.evaluate((el) => {
          const style = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          return {
            daily: el.classList.contains('daily-phase-label'),
            fill: style.backgroundColor,
            ink: style.color,
            accent: style.getPropertyValue('--play-accent').trim(),
            width: r.width,
            height: r.height
          };
        });
        assert.equal(colors.accent, colorToken[game.group], game.title);
        assert.equal(
          colors.fill,
          colors.daily ? accent[game.group] : inactiveTint[theme][game.group],
          game.title
        );
        if (colors.daily)
          assert.equal(
            colors.ink,
            game.group === 'patterns' ? 'rgb(48, 36, 8)' : 'rgb(255, 253, 246)'
          );
        assert.ok(colors.width >= 44 && colors.height >= 42);
        const heading = page.locator('.play-heading h1');
        assert.equal(await heading.textContent(), game.title);
        assert.equal(
          await page
            .locator(
              '.play-heading .oficina-emblem,.play-heading .catalog-emblem,.play-heading h1 svg'
            )
            .count(),
          0,
          'O nome tem apenas o ponto da categoria'
        );
        assert.equal(
          await page.locator('.quick-rules').evaluate((el) => getComputedStyle(el).borderTopColor),
          accent[game.group]
        );
        assert.equal(
          await page
            .locator('.play-heading h1')
            .evaluate((el) => getComputedStyle(el, '::after').backgroundColor),
          accent[game.group]
        );
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          game.title + ' cabe em ' + width
        );
        const buttons = await page.locator('.play-actions button').evaluateAll((nodes) =>
          nodes.every((n) => {
            const r = n.getBoundingClientRect();
            return r.width >= 44 && r.height >= 44;
          })
        );
        assert.ok(buttons, game.title + ' alvos de toque');
        // A dica continua neutra e não altera o tabuleiro ou as regras.
        await page.locator('[data-action=hint]').click();
        const hint = page.locator('[data-active-hint]');
        await hint.waitFor();
        assert.equal(
          await hint.locator('b').evaluate((el) => getComputedStyle(el).color),
          theme === 'light' ? 'rgb(65, 103, 130)' : 'rgb(168, 198, 221)'
        );
        if (['31', '06', '32'].includes(game.id)) {
          await page.locator('[data-action=levels]').click();
          const levels = page.locator('.catalog-campaign-dialog[open]');
          await levels.waitFor();
          assert.equal(
            await levels.evaluate((el) =>
              getComputedStyle(el).getPropertyValue('--play-accent').trim()
            ),
            colorToken[game.group]
          );
          await page.keyboard.press('Escape');
          await page.locator('[data-action=options]').click();
          await page.locator('#game-options[open]').waitFor();
          assert.equal(
            await page.locator('#game-options').evaluate((el) => getComputedStyle(el).borderRadius),
            '20px'
          );
          await page.keyboard.press('Escape');
        }
        await page.locator('[data-action=menu]').first().click();
        await page.locator('.catalog').waitFor();
        assert.equal(await page.locator('#app[data-play-category]').count(), 0);
      }
      assert.deepEqual(errors, []);
      console.log('Ludo: 18 jogos e quatro páginas gerais preservadas', engineName, width, theme);
      await context.close();
    }
  }
} finally {
  await browser.close();
}
