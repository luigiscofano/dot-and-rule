import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { revealPlayControl } from './play-controls.mjs';

const name = process.env.DAR_BROWSER ?? 'chromium';
const browser = await { chromium, firefox, webkit }[name].launch({
  headless: true,
  ...(name === 'chromium' && process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : {})
});
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const dataKey = 'dot-and-rule.save.v1';
async function start(touch, assisted = false) {
  const context = await browser.newContext({
    viewport: touch ? { width: 390, height: 700 } : { width: 1100, height: 900 },
    reducedMotion: 'reduce',
    hasTouch: touch,
    isMobile: touch,
    serviceWorkers: 'block'
  });
  await context.addInitScript(
    ({ dataKey, assisted }) =>
      localStorage.setItem(dataKey, JSON.stringify({ version: 1, lang: 'pt-BR', assisted })),
    { dataKey, assisted }
  );
  const page = await context.newPage(),
    errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url + '#game-22');
  await (await revealPlayControl(page, 'l1')).click();
  const board = page.locator('.play-layout .cover-22');
  await board.waitFor();
  await board.scrollIntoViewIfNeeded();
  const pin = (i) => board.locator(`[data-action="c${i}"]`);
  const center = async (i) => {
    const r = await pin(i).boundingBox();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  };
  const state = () =>
    page.evaluate((key) => {
      const s = JSON.parse(localStorage.getItem(key));
      const {
        board: { shapes },
        undo,
        selected
      } = s.sessions[s.active];
      return { shapes, undo: undo.length, selected };
    }, dataKey);
  const tap = async (i) => (touch ? pin(i).tap() : pin(i).click());
  // No Chromium o CDP entrega uma sequência nativa de toque, e não apenas
  // PointerEvents simulados. Nos demais motores exercitamos o mouse real.
  const cdp = touch ? await context.newCDPSession(page) : null;
  const points = (positions) => positions.map((p, i) => ({ ...p, id: i + 1 }));
  const input = (type, positions = []) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points(positions) });
  const begin = async (from) => {
    await board.scrollIntoViewIfNeeded();
    const pos = await center(from);
    if (touch) await input('touchStart', [pos]);
    else {
      await page.mouse.move(pos.x, pos.y);
      await page.mouse.down();
    }
    return pos;
  };
  const move = async (pos) => {
    if (touch) await input('touchMove', [pos]);
    else await page.mouse.move(pos.x, pos.y, { steps: 5 });
  };
  const end = async (cancel) => {
    if (touch) await input(cancel ? 'touchCancel' : 'touchEnd');
    else await page.mouse.up();
  };
  async function drag(from, to, { preview, cancel = false } = {}) {
    await begin(from);
    const pos = typeof to === 'number' ? await center(to) : to;
    await move(pos);
    if (preview !== undefined)
      assert.equal(await board.locator('.perforate-preview').count(), Number(preview));
    if (preview) {
      const edge = board.locator('.perforate-preview-edge'),
        fill = board.locator('.perforate-preview-fill');
      const d = await edge.getAttribute('d');
      assert.ok(
        (d.match(/M/g) ?? []).length > 4 && !d.includes('Z'),
        'Traços separados, sem emenda na prévia'
      );
      assert.equal(await edge.evaluate((el) => getComputedStyle(el).strokeDasharray), 'none');
      assert.equal(await fill.evaluate((el) => getComputedStyle(el).stroke), 'none');
      const inBounds = await edge.evaluate((el) => {
        const b = el.getBBox(),
          v = el.ownerSVGElement.viewBox.baseVal;
        return b.x > 0 && b.y > 0 && b.x + b.width < v.width && b.y + b.height < v.height;
      });
      assert.ok(inBounds, 'O contorno inteiro permanece dentro da grade');
    }
    if (touch && preview && process.env.DAR_PERFORATE_PREVIEW)
      await board.screenshot({ path: process.env.DAR_PERFORATE_PREVIEW });
    await end(cancel);
    assert.equal(await board.locator('.perforate-preview').count(), 0);
  }
  return { context, page, errors, board, pin, center, state, tap, drag, begin, move, end, input };
}

try {
  for (const touch of name === 'chromium' ? [false, true] : [false]) {
    const { context, page, errors, board, pin, center, state, tap, drag, begin, move, end, input } =
      await start(touch);
    try {
      if (touch) {
        assert.equal(await pin(0).evaluate((el) => getComputedStyle(el).touchAction), 'none');
        assert.equal(await pin(3).evaluate((el) => getComputedStyle(el).touchAction), 'pan-y');
        // Fora das marcas o gesto vertical continua sendo uma rolagem real.
        for (const from of ['blank', 'outside']) {
          await page.evaluate(() => window.scrollTo(0, 0));
          const start = from === 'blank' ? await center(3) : { x: 4, y: 390 };
          const before = await state();
          await input('touchStart', [start]);
          for (let y = 1; y <= 6; y++) {
            await input('touchMove', [{ x: start.x, y: start.y - y * 20 }]);
            await page.waitForTimeout(20);
          }
          await input('touchEnd');
          await page.waitForTimeout(150);
          assert.ok((await page.evaluate(() => scrollY)) > 0, 'Rolagem preservada: ' + from);
          assert.deepEqual(await state(), before);
        }
        await board.scrollIntoViewIfNeeded();
      }
      await tap(7);
      const selected = await state();
      assert.deepEqual(selected, { shapes: {}, undo: 0, selected: 7 });
      await drag(6, 8, { preview: false }); // Mesmo tipo.
      await drag(0, 3, { preview: false }); // Casa sem marca.
      await drag(0, 8, { preview: false }); // Terceira marca.
      const r = await board.boundingBox();
      await drag(0, { x: r.x + r.width / 2, y: r.y + r.height + 12 }, { preview: false }); // Fora da grade.
      assert.deepEqual(await state(), selected);
      if (touch) {
        await drag(6, 0, { preview: true, cancel: true });
        assert.deepEqual(await state(), selected);
        const a = await begin(6),
          b = await center(0);
        await move(b);
        await input('touchStart', [b, await center(1)]);
        await input('touchMove', [a, await center(1)]);
        await input('touchEnd');
        assert.equal(await board.locator('.perforate-preview').count(), 0);
        assert.deepEqual(await state(), selected);
      }
      // O sentido círculo -> ponto é aceito, sem herdar a seleção anterior.
      await drag(6, 0, { preview: true });
      assert.deepEqual(await state(), { shapes: { 0: 6 }, undo: 1, selected: null });
      await drag(0, 1, { preview: false }); // Partida de marca já ligada.
      await drag(7, 6, { preview: false }); // Chegada numa marca já ligada.
      assert.deepEqual(await state(), { shapes: { 0: 6 }, undo: 1, selected: null });
      const undoButton = page.locator('[data-action="undo"]');
      if (touch) {
        // Regressão observada na publicação: um toque real logo após o
        // arrasto precisa desfazer uma vez, sem exigir um segundo toque.
        await undoButton.scrollIntoViewIfNeeded();
        const r = await undoButton.boundingBox(),
          position = { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        await input('touchStart', [position]);
        await input('touchEnd');
        await page.waitForFunction(() => {
          const s = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
          return Object.keys(s.sessions[s.active].board.shapes).length === 0;
        });
        await page.waitForTimeout(150);
      } else await undoButton.click();
      assert.deepEqual(await state(), { shapes: {}, undo: 0, selected: null });
      if (touch) {
        await drag(0, 6, { preview: true });
        await drag(7, 1, { preview: true });
        assert.deepEqual(await state(), { shapes: { 0: 6, 7: 1 }, undo: 2, selected: null });
        await undoButton.scrollIntoViewIfNeeded();
        const b = await undoButton.boundingBox(),
          start = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        await input('touchStart', [start]);
        await input('touchMove', [{ x: start.x, y: start.y - 60 }]);
        await input('touchEnd');
        await page.waitForTimeout(150);
        assert.deepEqual(
          await state(),
          { shapes: { 0: 6, 7: 1 }, undo: 2, selected: null },
          'Rolagem sobre o controle não é um toque curto'
        );
        // Dois retângulos tornam detectável um segundo Desfazer indevido.
        const undoTouch = async (expected) => {
          await undoButton.scrollIntoViewIfNeeded();
          const r = await undoButton.boundingBox(),
            position = { x: r.x + r.width / 2, y: r.y + r.height / 2 };
          await input('touchStart', [position]);
          await input('touchEnd');
          await page.waitForFunction((n) => {
            const s = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
            return Object.keys(s.sessions[s.active].board.shapes).length === n;
          }, expected);
          await page.waitForTimeout(350); // Detecta eventual clique tardio duplicado.
        };
        await undoTouch(1);
        assert.deepEqual(await state(), { shapes: { 0: 6 }, undo: 1, selected: null });
        await undoTouch(0);
        assert.deepEqual(await state(), { shapes: {}, undo: 0, selected: null });
      }
      // O gesto oposto e o clique continuam interoperáveis.
      await drag(0, 1, { preview: true }); // Modo livre permite esta hipótese.
      assert.deepEqual(await state(), { shapes: { 0: 1 }, undo: 1, selected: null });
      await tap(1); // A remoção por toque continua funcionando.
      await page.waitForFunction(() => {
        const s = JSON.parse(localStorage.getItem('dot-and-rule.save.v1'));
        return Object.keys(s.sessions[s.active].board.shapes).length === 0;
      });
      assert.deepEqual((await state()).shapes, {});
      await tap(0);
      await tap(6);
      assert.deepEqual((await state()).shapes, { 0: 6 });
      await pin(2).focus();
      await page.keyboard.press('Enter');
      await pin(8).focus();
      await page.keyboard.press('Enter');
      assert.deepEqual((await state()).shapes, { 0: 6, 2: 8 });
      await drag(7, 1, { preview: true });
      assert.equal(await board.locator('.covered-area').count(), 3);
      await page.locator('.victory').waitFor();
      assert.deepEqual(errors, []);
      console.log(
        'Perforate: arrasto, cliques, remoção, teclado e vitória',
        name,
        touch ? 'touch' : 'mouse'
      );
    } finally {
      await context.close();
    }
  }
  // O mesmo caminho de validação do modo assistido deve impedir a hipótese
  // impossível, ainda que o retângulo tenha geometricamente duas marcas.
  for (const touch of name === 'chromium' ? [false, true] : [false]) {
    const { context, page, errors, state, drag } = await start(touch, true);
    try {
      await drag(0, 1, { preview: true });
      assert.deepEqual(await state(), { shapes: {}, undo: 0, selected: null });
      await page.locator('.notice.warning').waitFor();
      await drag(0, 6, { preview: true });
      assert.deepEqual(await state(), { shapes: { 0: 6 }, undo: 1, selected: null });
      assert.deepEqual(errors, []);
      console.log('Perforate: modo assistido preservado', name, touch ? 'touch' : 'mouse');
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
