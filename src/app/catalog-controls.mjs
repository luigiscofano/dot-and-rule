// O acabamento A usa os contornos originais, sem alterar os alvos ou as
// marcas de conclusão. Cada SVG recebe ID único para o degradê local.
let nextGradient = 0;
const glyphs = {
  calendar: {
    width: 1.5,
    body: '<rect x="3" y="5" width="14" height="12" rx="2"/><path d="M3 9h14M7 3v4m6-4v4m-5 5h4"/>'
  },
  levels: { width: 1.45, body: '<path d="M4 14.5h4v-4h4v-4h4M4 17h12"/>' }
};
const validCategories = new Set(['position', 'lines', 'patterns']);

export function catalogControlIcon(kind, category) {
  const glyph = glyphs[kind];
  if (!glyph) return '';
  const group = validCategories.has(category) ? category : 'position';
  const id = 'catalog-control-gradient-' + ++nextGradient;
  return `<svg class="catalog-control-icon" data-control-category="${group}" viewBox="0 0 20 20" fill="none" stroke="url(#${id})" stroke-width="${glyph.width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="3" y1="17" x2="17" y2="3"><stop offset="0" stop-color="var(--control-start)"/><stop offset="1" stop-color="var(--control-end)"/></linearGradient></defs>${glyph.body}</svg>`;
}
