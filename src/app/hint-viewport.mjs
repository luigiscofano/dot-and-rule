// Dica curta e realce juntos quando couberem na tela. Se a casa ficar muito
// distante do cartão abaixo do tabuleiro, mova o próprio cartão para cima,
// em fluxo normal, sem duplicá-lo, cobrir a grade ou exigir outro toque.
export function revealHintNotice(root, viewport) {
  const note = root.querySelector('[data-active-hint]');
  if (!note) return;
  const field = root.querySelector('.play-layout .field');
  const marks = [...root.querySelectorAll('.field [data-board-hint], .field [data-vertex-hint]')];
  const primary = root.querySelector('.field [data-board-hint-primary]') ?? marks[0];
  const height = viewport.bottom - viewport.top;
  const span = (nodes) => {
    const measured = nodes.map((node) => {
      const { top, bottom } = node.getBoundingClientRect();
      return { node, top, bottom };
    });
    return {
      first: measured.reduce((a, b) => (a.top < b.top ? a : b)),
      last: measured.reduce((a, b) => (a.bottom > b.bottom ? a : b))
    };
  };
  const fits = ({ first, last }) => last.bottom - first.top <= height;
  let bounds = span([note, ...marks]);
  if (!fits(bounds) && primary) bounds = span([note, primary]);
  if (!fits(bounds) && primary && field) {
    const originalParent = note.parentElement,
      originalNext = note.nextSibling,
      layout = field.parentElement;
    const before = bounds.last.bottom - bounds.first.top;
    layout.classList.add('hint-near-board');
    layout.insertBefore(note, field);
    bounds = span([note, ...marks]);
    if (!fits(bounds)) bounds = span([note, primary]);
    if (!fits(bounds) && bounds.last.bottom - bounds.first.top >= before) {
      layout.classList.remove('hint-near-board');
      originalParent.insertBefore(note, originalNext);
      bounds = span([note, primary]);
    }
  }
  if (!fits(bounds) && primary) {
    // Uma grade excepcionalmente alta ainda revela a casa alvo diretamente.
    // O texto segue no cartão em fluxo normal e no anúncio acessível.
    primary.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    return;
  }
  if (bounds.first.top < viewport.top)
    bounds.first.node.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  else if (bounds.last.bottom > viewport.bottom)
    bounds.last.node.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
}
