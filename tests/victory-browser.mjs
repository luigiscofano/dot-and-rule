import assert from 'node:assert/strict';
import { reloadDocument } from './play-controls.mjs';
import { campaignRevision, games, getLevel, newSession, won } from '../src/app/session.mjs';
import { completeBoard, pairGame } from '../src/logic/completion.mjs';
import { flowChannels } from '../src/logic/inflow.mjs';

const stageSelector = '.victory-celebration';
const action = (page, id) => page.locator(`[data-action="${id}"]`).first();
const hasReduced = (browserMotion, inAppMotion) => browserMotion === 'reduce' || inAppMotion;

async function assertStage(page, title) {
  const stage = page.locator(stageSelector);
  await stage.waitFor();
  assert.equal(await stage.count(), 1, title + ' · uma camada');
  const result = await stage.evaluate((node) => {
    const box = node.getBoundingClientRect(),
      board = node.parentElement.getBoundingClientRect();
    const style = getComputedStyle(node);
    return {
      board: node.parentElement.className,
      centered:
        Math.abs(box.x + box.width / 2 - board.x - board.width / 2) < 1.5 &&
        Math.abs(box.y + box.height / 2 - board.y - board.height / 2) < 1.5,
      pointerEvents: style.pointerEvents,
      hidden: node.getAttribute('aria-hidden'),
      focusable: node.getAttribute('focusable'),
      pieces: node.querySelector('[data-celebration-particles]').children.length,
      dots: node.querySelector('[data-celebration-orbit]').children.length,
      signature: node.querySelector('image').getAttribute('href')
    };
  });
  assert.ok(result.centered, title + ' · centro do tabuleiro');
  assert.match(result.board, /board|graph|cascade|game-ring/, title);
  assert.equal(result.pointerEvents, 'none', title);
  assert.equal(result.hidden, 'true', title);
  assert.equal(result.focusable, 'false', title);
  assert.equal(result.pieces, 12, title);
  assert.equal(result.dots, 3, title);
  assert.match(result.signature, /\/assets\/ampersand\.svg$/, title + ' · símbolo de marca real');
  assert.equal(await page.locator('.victory').count(), 1, title + ' · cartão persistente');
  assert.ok(await action(page, 'advance').isEnabled(), title + ' · controles livres');
}

// Prepara a solução até a última jogada; a vitória ainda ocorre por clique
// real no tabuleiro em todos os jogos, sem chamar a animação no teste.
function almostSolved(id) {
  const key = id + ':1',
    level = getLevel(key),
    session = newSession(level);
  const result = completeBoard(id, level, session.board);
  assert.equal(result.status, 'possible', id);
  Object.assign(session.board, structuredClone(result.solution));
  session.campaignRevision = campaignRevision(key);
  let last;
  if (result.solution.dots) {
    last = session.board.dots.pop();
  } else if (result.solution.links) {
    last = session.board.links.findIndex((to) => to !== -1);
    const options = [...flowChannels(level)[last], -1],
      target = session.board.links[last];
    session.board.links[last] =
      options[(options.indexOf(target) + options.length - 1) % options.length];
  } else {
    const [cell, value] = Object.entries(session.board.shapes).at(-1);
    if (pairGame(id)) {
      last = value;
      session.selected = Number(cell);
      delete session.board.shapes[cell];
    } else {
      last = Number(cell);
      // O clique avança do símbolo anterior para o último símbolo da solução.
      // Coroa e fios começam em 1; o estado anterior ao primeiro símbolo
      // é ausência de marca, não o número 0 usado nos ciclos binários.
      if (value === 0 || (['31', '32'].includes(id) && value === 1))
        delete session.board.shapes[cell];
      else session.board.shapes[cell] = value - 1;
    }
  }
  assert.ok(Number.isInteger(last) && last >= 0, id + ' · última jogada');
  assert.equal(won(id, level, session), false, id + ' · ainda não venceu');
  return { key, session, last };
}

async function checkAllVictoryHosts(browser, appUrl, browserName) {
  for (const touch of [true, false]) {
    const context = await browser.newContext({
      viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      hasTouch: touch,
      isMobile: touch && browserName !== 'firefox',
      reducedMotion: 'no-preference',
      serviceWorkers: 'block'
    });
    try {
      const page = await context.newPage();
      await page.goto(appUrl);
      for (const { id, title } of games) {
        const { key, session, last } = almostSolved(id);
        await page.evaluate(
          ({ id, key, session }) => {
            history.replaceState(null, '', '#game-' + id);
            localStorage.setItem(
              'dot-and-rule.save.v1',
              JSON.stringify({
                version: 1,
                lang: 'en',
                theme: 'light',
                active: key,
                assisted: false,
                sessions: { [key]: session }
              })
            );
          },
          { id, key, session }
        );
        await reloadDocument(page);
        await page.locator('.play-layout .field').waitFor();
        assert.equal(await page.locator(stageSelector).count(), 0, title + ' · antes da vitória');
        assert.equal(await page.locator('.victory').count(), 0, title);
        await page.locator(`.field [data-action="c${last}"]`).click();
        await assertStage(page, title);
        // Navegar para a próxima fase durante o movimento cancela a camada.
        await action(page, 'advance').click();
        assert.equal(
          await page.locator(stageSelector).count(),
          0,
          title + ' · sem resíduo ao avançar'
        );
        assert.equal(
          await page.locator('.victory').count(),
          0,
          title + ' · fase seguinte começa limpa'
        );
      }
      console.log(
        'Celebração E2 em ' + games.length + ' jogos · ' + (touch ? 'celular' : 'computador')
      );
    } finally {
      await context.close();
    }
  }
}

export async function checkVictoryStamp(browser, appUrl, browserName) {
  for (const [viewport, hasTouch, reducedMotion, inAppMotion] of [
    [{ width: 390, height: 844 }, true, 'no-preference', false],
    [{ width: 1440, height: 900 }, false, 'no-preference', false],
    [{ width: 390, height: 844 }, true, 'reduce', false],
    [{ width: 390, height: 844 }, true, 'no-preference', true]
  ]) {
    const context = await browser.newContext({
      viewport,
      hasTouch,
      isMobile: hasTouch && browserName !== 'firefox',
      reducedMotion,
      serviceWorkers: 'block'
    });
    try {
      const page = await context.newPage();
      if (inAppMotion)
        await page.addInitScript(() => {
          const saved = JSON.parse(localStorage.getItem('dot-and-rule.save.v1') ?? '{}');
          localStorage.setItem(
            'dot-and-rule.save.v1',
            JSON.stringify({ ...saved, version: 1, reduceMotion: true })
          );
        });
      await page.goto(new URL('#game-01', appUrl).href);
      for (const id of ['c3', 'c6', 'c11']) await action(page, id).click();
      const stamp = page.locator('.victory-fresh');
      await stamp.waitFor();
      const stage = page.locator(stageSelector);
      if (hasReduced(reducedMotion, inAppMotion)) {
        assert.equal(await stage.count(), 0, 'Movimento reduzido não cria camada animada');
        assert.equal(
          await stamp.locator('.victory-disk').evaluate((el) => getComputedStyle(el).animationName),
          'none'
        );
      } else {
        await assertStage(page, 'Mirror Line');
        // Verifica que o centro aparece de fato e que o ping da marca cresce.
        await page.waitForFunction(
          () =>
            Number(
              document.querySelector('[data-celebration-medallion]')?.getAttribute('opacity')
            ) > 0.85
        );
        await page.waitForFunction(
          () => Number(document.querySelector('[data-signature-dot]')?.getAttribute('r')) > 0.5
        );
        assert.equal(await stage.locator('image').count(), 1);
        await stage.waitFor({ state: 'detached', timeout: 4500 });
        assert.equal(
          await page.locator('.victory-celebration-host').count(),
          0,
          'Camada e classe somem após o movimento'
        );
      }
      assert.equal(
        await action(page, 'advance').isEnabled(),
        true,
        'A animação não bloqueia a próxima fase'
      );
      assert.ok(
        (await page.locator('#game-announcement').textContent()).includes('Level complete')
      );
      // Um redesenho e uma recarga não repetem a conquista.
      if (!hasReduced(reducedMotion, inAppMotion)) {
        await page.setViewportSize({ width: viewport.width < 920 ? 1200 : 390, height: 844 });
        assert.equal(await page.locator(stageSelector).count(), 0);
      }
      await reloadDocument(page);
      await page.locator('.victory').waitFor();
      assert.equal(await page.locator('.victory-fresh,' + stageSelector).count(), 0);
      assert.equal(await action(page, 'advance').isEnabled(), true);
    } finally {
      await context.close();
    }
  }
  // A mudança de preferência durante o efeito deve cancelar a camada.
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'no-preference',
    serviceWorkers: 'block'
  });
  try {
    const page = await context.newPage();
    await page.goto(new URL('#game-01', appUrl).href);
    for (const id of ['c3', 'c6', 'c11']) await action(page, id).click();
    await page.locator(stageSelector).waitFor();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator(stageSelector).waitFor({ state: 'detached' });
    assert.equal(await page.locator('.victory').count(), 1);
  } finally {
    await context.close();
  }
  await checkAllVictoryHosts(browser, appUrl, browserName);
}
