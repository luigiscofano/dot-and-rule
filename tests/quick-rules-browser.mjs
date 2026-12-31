import assert from 'node:assert/strict';
import { games } from '../src/app/session.mjs';

export async function checkQuickRulesFit(browser, appUrl, browserName) {
  for (const width of [320, 390, 919, 920, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      hasTouch: width < 500,
      isMobile: width < 500 && browserName !== 'firefox',
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    const page = await context.newPage();
    try {
      await page.goto(appUrl.replace(/\/?$/, '/') + '#game-26');
      await page.locator('.quick-rules').waitFor();
      const result = await page.evaluate(
        async (ids) => {
          const [{ quickRules }, { copy }] = await Promise.all([
            import('./src/app/quick-rules.mjs'),
            import('./src/app/strings.mjs')
          ]);
          // Use o cartão real no sidebar, inclusive no ponto em que a grade passa a ter duas colunas.
          let card = document.querySelector('.quick-rules');
          const range = document.createRange(),
            errors = [];
          const fits = (r, box) =>
            r.left >= box.left - 1 &&
            r.right <= box.right + 1 &&
            r.top >= box.top - 1 &&
            r.bottom <= box.bottom + 1;
          for (const [i, lang] of ['en', 'pt-BR', 'es', 'fr'].entries()) {
            for (const id of ids) {
              card.outerHTML = quickRules(id, lang, (key) => copy[key]?.[i] ?? '');
              card = document.querySelector('.quick-rules');
              const illustrations = [...card.querySelectorAll('.quick-illustration')];
              if (illustrations.length !== 2) errors.push([id, lang, 'duas figuras']);
              for (const illustration of illustrations) {
                const box = illustration.getBoundingClientRect();
                if (id === '08') {
                  const symbols = [
                    ...illustration.querySelectorAll('.quick-cycle > :is(circle,path,rect)')
                  ];
                  if (
                    symbols.length !== 4 ||
                    symbols.some((symbol) => {
                      const bounds = symbol.getBoundingClientRect();
                      return bounds.width < 4 || bounds.height < 4 || !fits(bounds, box);
                    })
                  )
                    errors.push([id, lang, 'símbolos do ciclo invisíveis ou cortados']);
                }
                const svg = illustration.querySelector('.quick-rule-plate');
                if (!svg) errors.push([id, lang, 'SVG ausente']);
                else {
                  const v = svg.viewBox.baseVal,
                    b = svg.getBBox();
                  if (
                    b.x < v.x ||
                    b.y < v.y ||
                    b.x + b.width > v.x + v.width ||
                    b.y + b.height > v.y + v.height
                  )
                    errors.push([
                      id,
                      lang,
                      'SVG cortado',
                      ...['x', 'y', 'width', 'height'].map((k) => b[k])
                    ]);
                }
                const parts = illustration.querySelectorAll(
                  '.board,.cell,.rim-mark,.track-switch,.ring-peg,.ring-targets,.vote,.seam-mark,.node,.pair-diamond,figcaption,.dot-total,svg'
                );
                for (const el of parts) {
                  if (!fits(el.getBoundingClientRect(), box))
                    errors.push([id, lang, el.getAttribute('class')]);
                }
                const lowestPeg = Math.max(
                  -Infinity,
                  ...Array.from(
                    illustration.querySelectorAll('.ring-peg'),
                    (el) => el.getBoundingClientRect().bottom
                  )
                );
                const targets = illustration.querySelector('.ring-targets');
                if (targets && lowestPeg > targets.getBoundingClientRect().top)
                  errors.push([id, lang, 'círculos sobre o total']);
              }
              const boundary = card.getBoundingClientRect();
              const walk = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
              for (let node; (node = walk.nextNode()); ) {
                if (!node.textContent.trim()) continue;
                range.selectNodeContents(node);
                if (Array.from(range.getClientRects()).some((r) => !fits(r, boundary)))
                  errors.push([id, lang, node.textContent]);
              }
            }
          }
          return {
            errors: errors.slice(0, 24),
            pageFits: document.documentElement.scrollWidth <= innerWidth + 1
          };
        },
        games.map((game) => game.id)
      );
      assert.deepEqual(
        result.errors,
        [],
        width + ' px · nenhuma figura ou texto ultrapassa o cartão'
      );
      assert.ok(result.pageFits, width + ' px · sem rolagem horizontal');
    } finally {
      await context.close();
    }
  }
}
