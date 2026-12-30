// Marcação visual comum às páginas do hub e escape de texto.
import { catalogIcon } from './catalog-icons.mjs';

export const escapeText = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );

export const emblem = (game) =>
  `<span class="extra-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span>`;

export const heading = (title, intro) =>
  `<h1 tabindex="-1">${title}</h1><p class="extra-intro">${intro}</p>`;
