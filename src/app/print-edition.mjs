import { catalogNumbers, wordmark } from './entrance.mjs';
import { games } from './session.mjs';
import { quickRuleCopy, quickRuleExample } from './quick-rule-data.mjs';
import { quickRulePlate } from './quick-rule-plates.mjs';
import { newRules } from './new-game-copy.mjs';
import { printPatterns } from './print-patterns.mjs';
import { printRoutes } from './print-routes.mjs';

const locales = ['en', 'pt-BR', 'es', 'fr'];
const labels = [
  ['Quick rules', 'Personal booklet', 'puzzles', 'puzzles and solutions', 'Page'],
  ['Regras rápidas', 'Caderno pessoal', 'puzzles', 'puzzles e gabaritos', 'Página'],
  ['Reglas rápidas', 'Cuaderno personal', 'puzzles', 'puzzles y soluciones', 'Página'],
  ['Règles rapides', 'Carnet personnel', 'grilles', 'grilles et solutions', 'Page']
];
export const editionCopy = (language) => labels[language] ?? labels[0];
const esc = (value) =>
  String(value).replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]
  );

// Três pequenos motivos de lápis e papel: reflexão, percurso e alternância.
// Somente linhas e pontos recebem tinta; não há fundo colorido.
const motif = `<svg class="edition-cover-art" viewBox="0 0 480 236" aria-hidden="true" fill="none">
  <g transform="translate(32 29)" stroke="#a52f1b" stroke-width="2.1" stroke-linecap="round">
    <rect width="124" height="124" rx="1"/><path d="M31 0V124M93 0V124M0 31H124M0 62H124M0 93H124" stroke="#ccc" stroke-width="1"/>
    <path d="M62 -8V132" stroke-dasharray="4 5"/><g fill="#a52f1b" stroke="none"><circle cx="15.5" cy="15.5" r="5"/><circle cx="46.5" cy="77.5" r="5"/><circle cx="108.5" cy="15.5" r="5"/></g><circle cx="77.5" cy="77.5" r="5"/>
  </g>
  <g transform="translate(184 70)" stroke="#346bac" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 0H124V124H0Z M31 0V124M62 0V124M93 0V124M0 31H124M0 62H124M0 93H124" stroke="#ccc" stroke-width="1"/>
    <path d="M15.5 15.5H77.5V46.5H46.5V108.5H108.5" stroke-width="3.4"/><circle cx="15.5" cy="15.5" r="6" fill="#fff"/><circle cx="108.5" cy="108.5" r="6" fill="#346bac"/>
  </g>
  <g transform="translate(341 28)" stroke="#b68b16" stroke-width="2.3" stroke-linejoin="round">
    <path d="M0 0H108V108H0Z M36 0V108M72 0V108M0 36H108M0 72H108" stroke="#ccc" stroke-width="1"/>
    <circle cx="18" cy="18" r="7" fill="#ebbd43" stroke="none"/><path d="M54 9l-9 17h18ZM18 45l-9 17h18ZM90 81l-9 17h18Z"/><rect x="82" y="10" width="16" height="16"/><circle cx="54" cy="90" r="7" fill="#ebbd43" stroke="none"/>
  </g>
  <path d="M32 217H449 M32 221H449" stroke="#b8b8b8" stroke-width=".75"/>
</svg>`;

export function editionCover({ title, subtitle, description, distribution, count, language }) {
  const [, , puzzles, summary] = editionCopy(language);
  return `<section class="paper-print-page magazine-cover" aria-label="${esc(title)}">
    <header class="edition-brand">${wordmark()}<span lang="en">Pencil Puzzles</span></header>
    <div class="edition-cover-title"><p class="edition-kicker">${esc(subtitle)} · ${count} ${puzzles}</p><h1>${esc(title)}</h1><p>${esc(description || summary)}</p>${distribution ? `<p class="edition-distribution">${esc(distribution)}</p>` : ''}</div>
    ${motif}<footer class="magazine-cover-credit">© Luigi Scofano de Araujo<br>luigiscofano.github.io/dot-and-rule/</footer></section>`;
}

// A referência utiliza os mesmos exemplos aceitos pelo motor para as regras
// do app. Wave no papel usa 0 e 1; o exemplo correspondente preserva esses
// símbolos. Odd Tracks explica explicitamente as caixas na borda da folha.
function ruleEntry(id, language) {
  const lang = locales[language] ?? locales[0],
    ex = quickRuleExample(id);
  const [goal, , , footer] = quickRuleCopy(id, lang);
  const rule = paperCopy[id]?.[language] ?? paperCopy[id]?.[0] ?? goal + ' ' + footer;
  const plate = (kind) =>
    id === '21'
      ? printPatterns[id].draw(ex.level, ex[kind].board.shapes)
      : quickRulePlate(id, ex, kind, lang);
  return `<div class="edition-rule" data-print-rule="${id}"><h3>${gameTitle(id)}</h3><p>${esc(rule)}</p><div class="edition-rule-diagrams"><figure><figcaption>✓</figcaption>${plate('good')}</figure><figure><figcaption>×</figcaption>${plate('bad')}</figure></div></div>`;
}
const paperCopy = {
  '31': newRules['31'],
  '32': newRules['32'],
  '03': [
    'Use the fewest possible dots (the stated total). Each clue gives the distance, in horizontal and vertical steps, to the nearest dot.',
    'Use o menor número possível de pontos (total indicado). Cada pista indica a distância em passos horizontais e verticais até o ponto mais próximo.',
    'Usa la menor cantidad posible de puntos (total indicado). Cada pista indica la distancia en pasos horizontales y verticales al punto más cercano.',
    'Utilisez le moins de points possible (total indiqué). Chaque indice indique la distance en pas horizontaux et verticaux jusqu’au point le plus proche.'
  ],
  '26': [
    'Tick boxes above (column), left (row) or below (up-right diagonal). Each selected track flips empty and filled dots; all cells must end filled.',
    'Marque as caixas no topo (coluna), à esquerda (linha) ou abaixo (diagonal que sobe à direita). Cada faixa inverte vazio e cheio; todas as casas devem terminar cheias.',
    'Marca arriba (columna), a la izquierda (fila) o abajo (diagonal ascendente a la derecha). Cada pista invierte vacío y lleno; todas las casillas deben terminar llenas.',
    'Cochez en haut (colonne), à gauche (ligne) ou en bas (diagonale montante vers la droite). Chaque piste inverse vide et plein ; toutes les cases doivent finir pleines.'
  ],
  '06': printRoutes['06'].rules,
  '24': printRoutes['24'].rules.map(
    (copy, i) =>
      copy +
      ' ' +
      [
        'Lines may cross.',
        'As linhas podem se cruzar.',
        'Las líneas pueden cruzarse.',
        'Les traits peuvent se croiser.'
      ][i]
  ),
  '21': printPatterns['21'].rules
};
const gameTitle = (id) => esc(games.find((game) => game.id === id).title);
export function editionRules(language) {
  const [title, , , , page] = editionCopy(language),
    order = [...catalogNumbers(['position', 'lines', 'patterns'], games).keys()];
  return [0, 1]
    .map(
      (index) =>
        `<section class="paper-print-page magazine-rules" data-rules-page="${index + 1}"><h2>${title} <small>${index + 1}/2</small></h2><div class="edition-rule-grid">${order
          .slice(index * 9, index * 9 + 9)
          .map((id) => ruleEntry(id, language))
          .join(
            ''
          )}</div><footer class="magazine-page-number">${page} ${index + 2}</footer></section>`
    )
    .join('');
}
