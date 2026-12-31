import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { getLevel, newSession } from '../src/app/session.mjs';
import { completeBoard } from '../src/logic/completion.mjs';
import { hintRecoveryCopy } from '../src/app/hint-recovery-copy.mjs';
import { revealPlayControl } from './play-controls.mjs';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const level = getLevel('01:5'),
  key = '01:5',
  solution = completeBoard('01', level, newSession(level).board).solution.dots;
const wrong = Array.from({ length: level.w ** 2 }, (_, i) => i)
  .filter((i) => !level.g.includes(i) && !solution.includes(i))
  .slice(0, 3);
try {
  for (const viewport of [
    { width: 320, height: 640 },
    { width: 1440, height: 900 }
  ]) {
    const mobile = viewport.width < 600;
    for (const [language, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
      const page = await browser.newPage({
        viewport,
        hasTouch: mobile,
        isMobile: mobile,
        reducedMotion: 'reduce'
      });
      await page.addInitScript(() => {
        window.testNow = 0;
        Object.defineProperty(performance, 'now', { value: () => window.testNow });
      });
      const pass = (ms) =>
        page.evaluate((ms) => {
          window.testNow += ms;
        }, ms);
      const action = (id) => page.locator(`[data-action="${id}"]`).first();
      const activate = async (target) => (mobile ? target.tap() : target.click());
      const click = async (id) => activate(await revealPlayControl(page, id));
      const cell = async (i) => activate(page.locator(`.field [data-action="c${i}"]`));
      const saved = () =>
        page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')));
      const open = async () => {
        await activate(action('catalog-levels-01'));
        await click('l5');
      };
      const menu = async () => activate(action('menu'));
      await page.goto(process.env.APP_URL ?? 'http://127.0.0.1:8765/');
      await activate(action('view-settings'));
      await page.locator('#menu-language').selectOption(lang);
      await page.locator('#menu-timer').check();
      await activate(action('view-menu'));
      await open();
      await pass(12000);
      for (const i of solution) await cell(i);
      await page.locator('.victory').waitFor();
      assert.equal((await saved()).completed[key], 'unassisted');
      const firstRecord = (await saved()).personalBests.find((r) => r.mode === 'solo');
      assert.equal(firstRecord.ms, 12000);

      await menu();
      await open();
      await pass(1000);
      assert.equal((await saved()).sessions[key].board.dots.length, 0);
      await cell(solution[0]);
      const checkpoint = (await saved()).sessions[key].board;
      for (const i of wrong) await cell(i);
      // Uma marca correta posterior também pode estar na sessão inválida.
      await cell(solution[1]);
      const invalid = (await saved()).sessions[key];
      assert.equal(invalid.board.dots.length, 5);
      assert.equal(completeBoard('01', level, invalid.board).status, 'impossible');
      await pass(9000);
      await click('hint');
      const notice = page.locator('[data-active-hint]');
      await notice.waitFor();
      assert.ok((await notice.textContent()).includes(hintRecoveryCopy[language]), lang);
      const restored = (await saved()).sessions[key];
      assert.deepEqual(restored.board, checkpoint);
      assert.equal(restored.assistanceUsed, true);
      assert.equal(restored.elapsedMs, 10000, 'Recuperar não reinicia o cronômetro');
      assert.equal(restored.attemptToken, invalid.attemptToken);
      assert.equal(await action('hint').getAttribute('aria-disabled'), 'true');
      assert.equal(
        await page.locator('.field [data-board-hint]').count(),
        0,
        'A antiga marca não deve ficar destacada'
      );
      assert.deepEqual((await saved()).personalBests, [firstRecord]);
      assert.equal((await saved()).completed[key], 'unassisted');
      assert.equal(
        await action('peek-hint').count(),
        0,
        'A recuperação não precisa de link adicional'
      );
      await action('hint').dispatchEvent('click');
      assert.deepEqual((await saved()).sessions[key].board, checkpoint);
      await click('undo');
      assert.deepEqual(
        (await saved()).sessions[key].board,
        invalid.board,
        'Desfazer restaura a tentativa anterior à dica'
      );
      assert.equal((await saved()).sessions[key].assistanceUsed, true);
      await pass(6000);
      // Uma nova edição atualiza o estado do botão depois do prazo.
      await cell(wrong[0]);
      await cell(wrong[0]);
      await cell(wrong[0]);
      assert.deepEqual(
        new Set((await saved()).sessions[key].board.dots),
        new Set(invalid.board.dots)
      );
      await click('hint');
      assert.deepEqual((await saved()).sessions[key].board, checkpoint);
      await pass(2000);
      for (const i of solution.slice(1)) await cell(i);
      await page.locator('.victory').waitFor();
      const end = await saved();
      assert.equal(end.completed[key], 'unassisted', 'O crédito histórico não muda para assistido');
      assert.deepEqual(
        end.personalBests.find((r) => r.mode === 'solo'),
        firstRecord
      );
      assert.equal(
        end.personalBests.find((r) => r.mode === 'help').ms,
        18000,
        'A nova vitória usa o tempo completo e conta como ajuda'
      );
      await page.close();
      console.log(`Recuperação ${viewport.width}px · ${lang}: OK`);
    }
  }
} finally {
  await browser.close();
}
