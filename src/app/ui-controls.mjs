// Controles compartilhados e ícones decorativos; IDs e rótulos acessíveis ficam intactos.
export const action = (id, label, opts = {}) =>
  `<button type="button" data-action="${id}" ${opts.className ? `class="${opts.className}"` : ''} ${opts.label ? `aria-label="${opts.label}"` : ''} ${opts.off ? 'disabled' : ''} ${opts.attrs ?? ''}>${label}</button>`;

export const bookIcon =
  '<svg class="book-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.1C5.9 1.4 3.1.8.9 1.9v9.7c2.3-1.2 4.6-.5 7.1 1.1 2.5-1.6 4.8-2.3 7.1-1.1V1.9C12.9.8 10.1 1.4 8 3.1v9.6"/></svg>';

export const assistIcon =
  '<svg class="assist-icon" viewBox="0 0 23 14" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="22" height="13" rx="6.5"/><circle cx="7" cy="7" r="3.5"/></svg>';

export const hintIcon =
  '<svg class="hint-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 10.5V9.3L4.8 7.8a4.1 4.1 0 1 1 6.4 0L9.8 9.3v1.2H6.2Zm.3 2h3M8 5v2m-1-1h2"/></svg>';

export const restartIcon =
  '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8a6.3 6.3 0 1 1 .6 5.7M4 4v4h4"/></svg>';
