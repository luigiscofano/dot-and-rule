import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { games, getLevel, newSession } from '../src/app/session.mjs';
import { completeBoard } from '../src/logic/completion.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { revealPlayControl } from './play-controls.mjs';
const url = process.env.APP_URL ?? 'http://127.0.0.1:8765/';
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROMIUM_PATH
});
try {
  for (const viewport of [
    { width: 320, height: 640 },
    { width: 1440, height: 900 }
  ]) {
    for (const [index, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
      const mobile = viewport.width < 600,
        theme = index % 2 === 0 ? 'light' : 'dark';
      const page = await browser.newPage({
        viewport,
        hasTouch: mobile,
        isMobile: mobile,
        reducedMotion: 'reduce',
        colorScheme: theme,
        serviceWorkers: 'block'
      });
      const act = (selector) =>
        mobile ? page.locator(selector).first().tap() : page.locator(selector).first().click();
      const stores = () =>
        page.evaluate(() => JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).sessions);
      await page.goto(url);
      await act('[data-action="view-settings"]');
      await page.locator('#menu-language').selectOption(lang);
      const panel = page.locator('[data-active-hint]');
      const style = () =>
        panel.evaluate((el) => {
          const css = getComputedStyle(el),
            heading = getComputedStyle(el.querySelector('b'));
          const mark = el.closest('.play-layout').querySelector('[data-board-hint]');
          const marked = mark ? getComputedStyle(mark, '::after') : null;
          return {
            bg: css.backgroundColor,
            heading: heading.color,
            width: el.clientWidth,
            scroll: el.scrollWidth,
            height: el.getBoundingClientRect().height,
            outline: marked?.borderTopColor,
            kind: marked?.borderTopStyle,
            pattern: mark ? getComputedStyle(mark).backgroundImage : null
          };
        });
      const verifyInset = (selector) =>
        page.locator(selector).evaluateAll((marks) =>
          marks.every((el) => {
            if (el.classList.contains('on-mirror-axis'))
              return getComputedStyle(el.querySelector('.mirror-axis-mark')).display !== 'none';
            const rect = el.getBoundingClientRect(),
              css = getComputedStyle(el, '::after');
            const inset = ['top', 'left', 'right', 'bottom'].map((key) => parseFloat(css[key]));
            return (
              css.display !== 'none' &&
              inset.every((n) => n >= 1) &&
              rect.width > inset[1] + inset[2] &&
              rect.height > inset[0] + inset[3]
            );
          })
        );
      const expected = theme === 'light' ? 'rgb(65, 103, 130)' : 'rgb(168, 198, 221)';
      for (const game of games) {
        await page.goto(url + '#game-' + game.id);
        await page.getByRole('heading', { name: game.title, exact: true }).waitFor();
        const before = await stores();
        await act('[data-action="hint"]');
        await panel.waitFor();
        const body = await panel.evaluate((el) =>
          [...el.childNodes]
            .filter((n) => n.nodeType === 3 || n.matches?.('.hint-piece'))
            .map((n) => n.textContent ?? '')
            .join('')
            .trim()
        );
        assert.doesNotMatch(body, /undefined|NaN|\{\w+\}/);
        assert.ok(
          (body.match(/[.!?](?=\s|$)/g) || []).length <= 2,
          `${lang} · ${game.id}: ${body}`
        );
        const actual = await style();
        assert.ok(actual.scroll <= actual.width + 1, `${game.id} · ${lang}: texto cortado`);
        assert.ok(actual.height <= 175, `${game.id} · ${lang}: ${actual.height}px`);
        assert.equal(actual.heading, expected);
        assert.equal(actual.outline, expected);
        assert.equal(actual.kind, 'dashed');
        assert.ok(
          await verifyInset('[data-board-hint]'),
          game.id + ': contorno integralmente dentro da peça'
        );
        const after = await stores();
        const key = Object.keys(after).find((k) => k.startsWith(game.id + ':'));
        assert.deepEqual(
          after[key].board,
          before[key].board,
          'pedir dica não joga automaticamente'
        );
        assert.equal(await panel.locator('button').count(), 0, 'O cartão não oferece outro botão');
        if (mobile) {
          const visible = (el) => {
            const r = el.getBoundingClientRect();
            return r.top >= -1 && r.bottom <= innerHeight + 1;
          };
          assert.ok(await panel.evaluate(visible), `${game.id}: cartão em vista`);
          assert.ok(
            await page.locator('[data-board-hint-primary]').evaluate(visible),
            `${game.id}: marca em vista sem outro toque`
          );
        }
        // Confere a aparência de uma única marca incompatível sem fabricar uma jogada.
        const marked = page.locator('[data-board-hint-primary]');
        await marked.evaluate((el) => el.setAttribute('data-board-hint', 'error'));
        const hatch = await marked.evaluate((el) => {
          const css = getComputedStyle(el, '::after');
          return {
            pattern: getComputedStyle(el).backgroundImage,
            outline: css.borderTopStyle,
            color: css.borderTopColor
          };
        });
        assert.match(hatch.pattern, /repeating-linear-gradient/, `${game.id}: hachura visível`);
        assert.equal(hatch.outline, 'double');
        assert.equal(hatch.color, expected);
        await marked.evaluate((el) => el.setAttribute('data-board-hint', 'next'));
      }
      if (lang === 'en' || lang === 'pt-BR') {
        for (const game of games) {
          await page.goto(url + '#game-' + game.id);
          await page.getByRole('heading', { name: game.title, exact: true }).waitFor();
          const last = campaignLevels(game.id).at(-1).number;
          await (await revealPlayControl(page, 'l' + last))[mobile ? 'tap' : 'click']();
          await act('[data-action="hint"]');
          await panel.waitFor();
          const visible = (el) => {
            const r = el.getBoundingClientRect();
            return r.top >= -1 && r.bottom <= innerHeight + 1;
          };
          if (mobile)
            assert.ok(await panel.evaluate(visible), `${game.id}: dica da fase 100 visível`);
          if (mobile)
            assert.ok(
              await page.locator('[data-board-hint-primary]').evaluate(visible),
              `${game.id}: marca da fase 100 visível`
            );
          assert.ok(
            await verifyInset('[data-board-hint]'),
            game.id + ': contornos da fase 100 dentro da peça'
          );
          assert.equal(await panel.locator('button').count(), 0);
          console.log(`Fase 100 · ${game.title}: texto e marca visíveis`);
        }
      }
      // Revisão real: coloque um ponto fora do espelho e peça a dica.
      await page.goto(url + '#game-01');
      await page.getByRole('heading', { name: 'Mirror Line', exact: true }).waitFor();
      await (await revealPlayControl(page, 'l1'))[mobile ? 'tap' : 'click']();
      await act('[data-action="hint"]');
      await panel.waitFor();
      const next = await style();
      const l = getLevel('01:1'),
        proof = completeBoard('01', l, newSession(l).board);
      const bad = Array.from({ length: l.w ** 2 }, (_, i) => i).find(
        (i) => !l.g.includes(i) && !proof.solution.dots.includes(i)
      );
      await act(`.field [data-action="c${bad}"]`);
      const dot = page.locator(`.field [data-action="c${bad}"] .symbol.dot`);
      const dotStyle = (el) => {
        const rect = el.getBoundingClientRect(),
          css = getComputedStyle(el);
        return {
          width: rect.width,
          height: rect.height,
          background: css.backgroundColor,
          opacity: css.opacity
        };
      };
      const originalDot = await dot.evaluate(dotStyle);
      await act('[data-action="hint"]');
      await panel.waitFor();
      assert.deepEqual(
        await dot.evaluate(dotStyle),
        originalDot,
        'A hachura não muda o ponto em primeiro plano.'
      );
      assert.ok(await panel.evaluate((el) => el.classList.contains('warning')));
      const wrong = await style();
      assert.equal(wrong.bg, next.bg, 'A revisão usa o mesmo papel, não fundo de derrota.');
      assert.equal(wrong.heading, expected);
      assert.equal(wrong.outline, expected);
      assert.equal(wrong.kind, 'double');
      assert.match(wrong.pattern, /repeating-linear-gradient/);
      assert.ok(await page.locator(`[data-board-hint="error"][data-action="c${bad}"]`).count());
      assert.ok((await panel.textContent()).length < 260);
      if (lang === 'en' || lang === 'pt-BR') {
        // Uma peça geometricamente admissível mas incompatível com a cobertura.
        await page.goto(url + '#game-22');
        await page.getByRole('heading', { name: 'Perforate', exact: true }).waitFor();
        await (await revealPlayControl(page, 'l1'))[mobile ? 'tap' : 'click']();
        await act('.field [data-action="c0"]');
        await act('.field [data-action="c1"]');
        await act('[data-action="hint"]');
        await panel.waitFor();
        const region = page.locator('.field .covered-area.cover-error');
        assert.equal(await region.count(), 1);
        assert.ok(
          await region.evaluate((el) => {
            const css = getComputedStyle(el),
              b = el.getBBox(),
              svg = el.ownerSVGElement.viewBox.baseVal;
            const specimen = document.createElement('span');
            specimen.style.color = 'var(--red)';
            el.closest('.field').append(specimen);
            const red = getComputedStyle(specimen).color;
            specimen.remove();
            return (
              css.stroke === red &&
              css.fill.includes('cover-error-hatch') &&
              b.x > 0 &&
              b.y > 0 &&
              b.x + b.width < svg.width &&
              b.y + b.height < svg.height
            );
          })
        );
        assert.equal(await page.locator('.cover-error-pin').count(), 2);
        assert.ok(
          await page
            .locator('.cover-error-pin')
            .evaluateAll((els) =>
              els.every((el) => getComputedStyle(el, '::after').display === 'none')
            )
        );
        assert.equal((await style()).bg, next.bg);
        // Inflow: uma seta realmente incompatível mantém sua geometria e cor
        // durante a revisão; hachuras são o fundo dos nós, não uma camada sobre o desenho.
        await page.goto(url + '#game-06');
        await page.getByRole('heading', { name: 'Inflow', exact: true }).waitFor();
        await (await revealPlayControl(page, 'l1'))[mobile ? 'tap' : 'click']();
        const badArrow = page.locator('.field .arrow[data-arrow-from="0"][data-arrow-to="1"]');
        for (let i = 0; i < 4 && !(await badArrow.count()); i++)
          await act('.field [data-action="c0"]');
        await badArrow.waitFor();
        const arrowStyle = (el) => {
          const r = el.getBoundingClientRect(),
            css = getComputedStyle(el);
          return {
            d: el.getAttribute('d'),
            stroke: css.stroke,
            width: r.width,
            height: r.height,
            opacity: css.opacity
          };
        };
        const original = await badArrow.evaluate(arrowStyle);
        await act('[data-action="hint"]');
        await panel.waitFor();
        assert.ok(await page.locator('.field [data-action="c0"][data-board-hint="error"]').count());
        const after = await badArrow.evaluate(arrowStyle);
        // A posição subpixel do SVG pode variar em frações de centésimo de pixel após o reflow.
        // O caminho, a cor e a opacidade continuam exigindo igualdade exata.
        assert.deepEqual(
          { d: after.d, stroke: after.stroke, opacity: after.opacity },
          { d: original.d, stroke: original.stroke, opacity: original.opacity },
          'A sugestão não encobre nem muda a seta desenhada.'
        );
        assert.ok(
          Math.abs(after.width - original.width) < 0.05 &&
            Math.abs(after.height - original.height) < 0.05,
          'A sugestão não redimensiona a seta desenhada.'
        );
        // Em modo livre, a direção oposta também precisa aparecer.
        const opposite = page.locator('.field .arrow[data-arrow-from="1"][data-arrow-to="0"]');
        for (let i = 0; i < 5 && !(await opposite.count()); i++)
          await act('.field [data-action="c1"]');
        await opposite.waitFor();
        assert.ok(await badArrow.count());
        assert.ok(
          await badArrow.evaluate((el) => {
            const layer = el.ownerSVGElement,
              other = layer.querySelector('[data-arrow-from="1"][data-arrow-to="0"]');
            const shaft = el.previousElementSibling,
              reverse = other.previousElementSibling;
            const a = shaft.getPointAtLength(shaft.getTotalLength() / 2),
              b = reverse.getPointAtLength(reverse.getTotalLength() / 2);
            const paths = [el, other];
            return (
              Math.hypot(a.x - b.x, a.y - b.y) > 0.15 &&
              paths.every(
                (p) =>
                  getComputedStyle(p).stroke === getComputedStyle(p.previousElementSibling).stroke
              ) &&
              ![...layer.querySelectorAll('.channel')].some(
                (line) =>
                  +line.getAttribute('x1') === 0.5 &&
                  +line.getAttribute('x2') === 1.5 &&
                  +line.getAttribute('y1') === 0.5 &&
                  +line.getAttribute('y2') === 0.5
              )
            );
          }),
          'Duas pistas azuis até os nós, sem trecho cinza intermediário'
        );
        console.log(`Inflow · ${viewport.width}px: setas opostas e revisão intactas`);
      }
      await page.close();
      console.log(`Dicas e revisão neutra: ${viewport.width}px · ${lang} · ${theme} · 16 jogos OK`);
    }
  }
} finally {
  await browser.close();
}
