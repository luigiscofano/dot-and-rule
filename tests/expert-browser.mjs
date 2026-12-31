import assert from 'node:assert/strict';
import { revealPlayControl, selectPlayLanguage } from './play-controls.mjs';
import { chromium } from 'playwright';
import { games, getLevel, newSession } from '../src/app/session.mjs';
import { reserveSeeds } from '../src/logic/random-reserve.mjs';

const browser = await chromium.launch(
  process.env.DAR_CHROMIUM
    ? { executablePath: process.env.DAR_CHROMIUM, args: ['--no-sandbox'] }
    : { headless: true }
);
try {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1440, height: 900 }
  ]) {
    const mobile = viewport.width === 390;
    const page = await browser.newPage({
      viewport,
      reducedMotion: 'reduce',
      hasTouch: mobile,
      isMobile: mobile
    });
    const errors = [];
    page.on('pageerror', (err) => errors.push(String(err)));

    const select = async (k) => {
      const button = await revealPlayControl(page, k);
      return mobile ? button.tap() : button.press('Enter');
    };
    await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765/');
    await select('g06');
    await select('random');
    assert.deepEqual(
      await page
        .locator('#difficulty option')
        .evaluateAll((options) => options.map((x) => x.value)),
      ['easy', 'medium', 'hard', 'expert', 'extreme']
    );
    for (const [locale, label] of [
      ['en', 'Very hard'],
      ['pt-BR', 'Muito difícil'],
      ['es', 'Muy difícil'],
      ['fr', 'Très difficile']
    ]) {
      await selectPlayLanguage(page, locale);
      assert.equal(await page.locator('#difficulty option[value="expert"]').textContent(), label);
    }
    await selectPlayLanguage(page, 'pt-BR');
    await page.locator('#difficulty').selectOption('expert');
    await select('generate');
    const activeKey = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active);
    await page
      .locator('.phase-toggle .eyebrow')
      .filter({ hasText: /^Muito difícil$/ })
      .waitFor();
    const current = await activeKey();
    assert.match(current, /^06:expert:v3-\d+$/);
    const board = await page.locator('.field .graph').innerHTML();
    assert.ok(board.includes('root'));
    await page.reload();
    await page
      .locator('.phase-toggle .eyebrow')
      .filter({ hasText: /^Muito difícil$/ })
      .waitFor();
    assert.equal(await activeKey(), current);
    assert.equal(await page.locator('.field .graph').innerHTML(), board);
    // Abre um mapa real de cada gerador, além do fluxo pelo Worker acima.
    for (const game of games) {
      const key = game.id + ':expert:v3-' + reserveSeeds[game.id].expert[0];
      await page.evaluate(
        ({ key, session }) => {
          const storageKey = 'dot-and-rule.save.v1';
          const current = JSON.parse(localStorage.getItem(storageKey));
          current.active = key;
          current.sessions[key] = session;
          localStorage.setItem(storageKey, JSON.stringify(current));
        },
        { key, session: newSession(getLevel(key)) }
      );
      await page.goto(
        (process.env.APP_URL ?? 'http://127.0.0.1:8765/') +
          '?check-expert=' +
          game.id +
          '#game-' +
          game.id
      );
      await page.getByRole('heading', { name: game.title, exact: true }).waitFor();
      assert.equal(await page.locator('.phase-toggle .eyebrow').textContent(), 'Muito difícil');
      // A semente é mantida no armazenamento, somente a dificuldade aparece.
      assert.equal(await activeKey(), key);
      assert.ok(await page.locator('.field button:not([disabled])').count(), game.title);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        game.title + ' transbordou'
      );
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(
  'Quatro idiomas, retomada e tabuleiros Muito difícil dos 16 jogos em 390×844 e 1440×900.'
);
