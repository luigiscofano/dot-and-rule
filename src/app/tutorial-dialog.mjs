import { ruleBoard, ruleExamples, ruleLabels } from './rule-examples.mjs';
import { silkGlyph } from './new-game-boards.mjs';

// As figuras usam um estado separado para nunca interferir na partida.
export function openTutorial({ id, title, content, t, opener, silkEasy = false }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'tutorial';
  dialog.setAttribute('aria-labelledby', 'tutorial-title');
  const header = document.createElement('header');
  const titleNode = document.createElement('h2');
  titleNode.id = 'tutorial-title';
  titleNode.textContent = t('tutorial') + ' · ' + title;
  const close = makeButton('close', () => dialog.close());
  close.autofocus = true;
  header.append(titleNode, close);
  const goal = section('tutorial-goal', content.goal);
  const actions = section('tutorial-actions', content.gesture);
  if (id === '32') {
    const pieces = document.createElement('div');
    pieces.className = 'silk-piece-key';
    const keys = ['silk-straight', 'silk-bend', 'silk-mirror'].slice(0, silkEasy ? 2 : 3);
    for (const [i, key] of keys.entries()) {
      const entry = document.createElement('span');
      entry.innerHTML = silkGlyph(i + 1);
      entry.append(document.createTextNode(t(key)));
      pieces.append(entry);
    }
    actions.append(pieces);
  }
  const example = section('tutorial-example', content.detail);
  const language = ['Close', 'Fechar', 'Cerrar', 'Fermer'].indexOf(t('close'));
  const index = Math.max(0, language);
  // Cada regra recebe sua própria comparação de tabuleiro e explicação.
  // O contraste nunca exibe a resposta da fase em andamento.
  for (const rule of ruleExamples(id, { silkEasy })) {
    const item = document.createElement('article');
    item.className = 'tutorial-rule';
    const explanation = paragraph(rule.copy[index]);
    explanation.className = 'tutorial-rule-caption';
    const comparison = document.createElement('div');
    comparison.className = 'tutorial-comparison';
    comparison.append(figure(rule, 'good'), figure(rule, 'bad'));
    item.append(explanation, comparison);
    example.append(item);
  }
  example.append(paragraph(content.strategy));
  dialog.append(header, goal, actions, example);
  document.body.append(dialog);

  function paragraph(text) {
    const p = document.createElement('p');
    p.textContent = text;
    return p;
  }
  function section(key, text) {
    const region = document.createElement('section');
    region.className = 'tutorial-section';
    const h = document.createElement('h3');
    h.textContent = t(key);
    region.append(h, paragraph(text));
    return region;
  }
  function figure(rule, kind) {
    const container = document.createElement('figure');
    container.className = 'rule-example-' + kind;
    const picture = document.createElement('div');
    picture.className = 'field tutorial-picture quick-illustration';
    picture.inert = true;
    picture.setAttribute('aria-hidden', 'true');
    const valid = kind === 'good',
      marks = valid ? rule.focus : rule.badFocus;
    picture.innerHTML = ruleBoard(id, rule.level, valid ? rule.good : rule.bad, t, {
      focus: marks,
      kind,
      tracks: rule.tracks
    });
    const caption = document.createElement('figcaption');
    const symbol = document.createElement('span');
    symbol.className = 'rule-status';
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = valid ? '✓' : '×';
    caption.append(symbol, document.createTextNode(' ' + ruleLabels[valid ? 0 : 1][index]));
    container.append(caption, picture);
    return container;
  }
  function makeButton(key, handler) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = t(key);
    button.addEventListener('click', handler);
    return button;
  }
  dialog.addEventListener(
    'close',
    () => {
      dialog.remove();
      opener?.focus({ preventScroll: true });
    },
    { once: true }
  );
  dialog.showModal();
}
