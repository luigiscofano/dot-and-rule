import assert from 'node:assert/strict';
import {
  revealPlayControl,
  selectPlayLanguage,
  togglePlayTheme,
  reloadDocument
} from './play-controls.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { chromium } from 'playwright';

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765';
const order = campaignLevels('01').map(({ number }) => number);
const neighbor = (number, step) => 'l' + order[order.indexOf(number) + step];
try {
  for (const phone of [true, false]) {
    const page = await browser.newPage({
      viewport: phone ? { width: 320, height: 640 } : { width: 1440, height: 900 },
      hasTouch: phone,
      isMobile: phone,
      reducedMotion: phone ? 'reduce' : 'no-preference'
    });
    const el = (id) => page.locator(`[data-action="${id}"]`).first();
    const activate = (button) => (phone ? button.tap() : button.press('Enter'));
    const press = async (id) =>
      id === 'theme'
        ? togglePlayTheme(page, activate)
        : activate(await revealPlayControl(page, id));
    const style = async (id) =>
      (await revealPlayControl(page, id)).evaluate(
        (node) => getComputedStyle(node, '::after').borderTopStyle
      );
    await page.goto(url + '#game-01');
    await selectPlayLanguage(page, 'pt-BR');
    await revealPlayControl(page, 'random');
    assert.ok(await el('random').isVisible());
    assert.equal(await page.locator('[data-action^=tab-]').count(), 0);
    assert.equal(await el('menu').getAttribute('class'), 'play-menu');
    await press('assist');
    await press('c1');
    assert.match(await page.locator('.notice').textContent(), /impediria a resolução/i);
    await press('assist');
    for (const i of [3, 6, 11]) await press('c' + i);
    assert.equal(
      await page.locator('.victory-fresh').evaluate((node) => getComputedStyle(node).animationName),
      phone ? 'none' : 'victory-arrive'
    );
    assert.equal(
      await (await revealPlayControl(page, 'l1')).getAttribute('data-completion'),
      'assisted'
    );
    assert.equal(await style('l1'), 'dotted');
    assert.equal(await el('back-level').isDisabled(), true);
    assert.equal(await el('advance').isEnabled(), true);
    assert.match(
      await (await revealPlayControl(page, 'l1')).getAttribute('aria-label'),
      /modo assistido/
    );
    await press('advance');
    assert.equal(
      await (await revealPlayControl(page, neighbor(1, 1))).getAttribute('aria-pressed'),
      'true'
    );
    // As jogadas abaixo resolvem o tabuleiro de ID 2, não a segunda posição exibida.
    await press('l2');
    for (const i of [1, 6, 7, 14]) await press('c' + i);
    assert.equal(
      await (await revealPlayControl(page, 'l2')).getAttribute('data-completion'),
      'unassisted'
    );
    assert.equal(await style('l2'), 'solid');
    await press('assist');
    await reloadDocument(page);
    assert.equal(
      await (await revealPlayControl(page, 'l2')).getAttribute('data-completion'),
      'unassisted'
    );
    assert.equal(await page.locator('.victory-fresh').count(), 0);
    await press('back-level');
    assert.equal(
      await (await revealPlayControl(page, neighbor(2, -1))).getAttribute('aria-pressed'),
      'true'
    );
    await press('l1');
    await press('assist');
    await press('restart');
    const confirmation = page.getByRole('dialog', { name: 'Reiniciar esta fase?' });
    await confirmation.getByRole('button', { name: 'Reiniciar', exact: true }).click();
    await page.locator('.restart-dialog').waitFor({ state: 'detached' });
    await page.waitForFunction(() => document.activeElement?.dataset.action === 'restart');
    assert.equal(await page.locator('.victory').count(), 0);
    assert.equal(await style('l1'), 'dotted');
    // Uma dica explícita impede que a tentativa seja registrada como sem ajuda.
    await press('hint');
    const assistance = () =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).sessions['01:1']?.assistanceUsed
      );
    assert.equal(await assistance(), true, 'A dica é registrada antes de recarregar');
    await reloadDocument(page);
    assert.equal(await assistance(), true, 'A recarga do documento preserva a dica');
    for (const i of [3, 6, 11]) await press('c' + i);
    assert.equal(await style('l1'), 'dotted');
    await press('restart');
    await page
      .getByRole('dialog', { name: 'Reiniciar esta fase?' })
      .getByRole('button', { name: 'Reiniciar', exact: true })
      .click();
    await page.locator('.restart-dialog').waitFor({ state: 'detached' });
    for (const i of [3, 6, 11]) await press('c' + i);
    assert.equal(await style('l1'), 'solid');
    await press('l10');
    await press('l1');
    await page.evaluate(() => {
      const key = 'dot-and-rule.save.v1',
        save = JSON.parse(localStorage.getItem(key));
      save.completed['01:1'] = true;
      save.completed['01:10'] = 'assisted';
      localStorage.setItem(key, JSON.stringify(save));
    });
    await reloadDocument(page);
    assert.equal(await style('l1'), 'none');
    assert.equal(await el('l1').locator('.phase-check').count(), 1);
    assert.match(
      await (await revealPlayControl(page, 'l1')).getAttribute('aria-label'),
      /modo não registrado/
    );
    assert.equal(await page.locator('.completion-legend').count(), 0);
    assert.equal(await page.getByText('Concluída no modo assistido', { exact: true }).count(), 0);
    const spacing = async () => {
      const { left, right, vertical, offset, numberWidth } = await (
        await revealPlayControl(page, 'l10')
      ).evaluate((node) => {
        const rect = node.getBoundingClientRect(),
          frame = getComputedStyle(node, '::after');
        const border = parseFloat(getComputedStyle(node).borderLeftWidth);
        const inset = border + parseFloat(frame.left) + parseFloat(frame.borderLeftWidth);
        const number = node.querySelector('.phase-number').getBoundingClientRect();
        const check = node.querySelector('.phase-check').getBoundingClientRect();
        const minX = Math.min(number.left, check.left),
          maxX = Math.max(number.right, check.right);
        const minY = Math.min(number.top, check.top),
          maxY = Math.max(number.bottom, check.bottom);
        return {
          left: minX - rect.left - inset,
          right: rect.right - inset - maxX,
          vertical: Math.min(minY - rect.top - inset, rect.bottom - inset - maxY),
          offset: Math.abs((minX + maxX - rect.left - rect.right) / 2),
          numberWidth: number.width
        };
      });
      assert.ok(numberWidth > 8, 'O número deve ser renderizado com uma fonte disponível');
      assert.ok(Math.min(left, right, vertical) >= 3, JSON.stringify({ left, right, vertical }));
      assert.ok(offset < 1, `O número e o ✓ devem ficar centralizados: ${offset}px`);
    };
    assert.equal(await style('l10'), 'dotted');
    await spacing();
    await press('l10');
    await press('theme');
    await spacing();
    assert.equal(await style('l1'), 'none');
    assert.equal(await style('l2'), 'solid');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
  }
  console.log('Vitória real e contornos verificados em celular e computador.');
} finally {
  await browser.close();
}
