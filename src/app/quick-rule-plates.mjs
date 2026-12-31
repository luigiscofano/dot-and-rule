import { createQuickRuleDrawing } from './quick-rule-drawing.mjs';
import { drawQuickRuleBoard } from './quick-rule-board.mjs';
import { drawNewGamePlate } from './quick-rule-new-games.mjs';
// Desenhos vetoriais aprovados: escolhe o modelo, reúne camadas e retorna o mesmo SVG.
export function quickRulePlate(id, example, kind, lang) {
  if (id === '31' || id === '32') return drawNewGamePlate(id, example, kind);
  const drawing = createQuickRuleDrawing();
  drawQuickRuleBoard(
    id,
    example,
    kind === 'good' ? example.good : example.bad,
    kind,
    0,
    0,
    kind === 'good' ? example.focus : example.badFocus,
    lang,
    drawing
  );
  const view =
    {
      '13': '18 40 224 124',
      '22': '44 40 172 124',
      '06': '47 8 166 164',
      '08': '47 0 166 186',
      '20': '40 -3 180 201',
      '30': '28 25 226 150'
    }[id] ?? '18 -2 224 214';
  return (
    '<svg class="quick-rule-plate" aria-hidden="true" focusable="false" viewBox="' +
    view +
    '">' +
    drawing.fragments.join('') +
    '</svg>'
  );
}
