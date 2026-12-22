import {catalogIcon} from './catalog-icons.mjs';

const labels={
  'hub-collections':['Collections','Coleções','Colecciones','Collections'],
  'settings-short':['Settings','Ajustes','Ajustes','Réglages'],
  'collections-intro':['Pick a puzzle by the kind of thinking it asks of you.','Escolha um jogo pelo tipo de desafio.','Elige un juego según el tipo de desafío.','Choisissez un jeu selon le type de défi.'],
  'collections-start':['Where to start','Por onde começar','Por dónde empezar','Par où commencer'],
  'collections-start-description':['Learn the rules quickly, then take on harder boards.','Aprenda as regras rápido e avance para tabuleiros mais difíceis.','Aprende las reglas y pasa a tableros más difíciles.','Apprenez vite les règles, puis essayez des grilles plus difficiles.'],
  'collections-routes':['Think in routes','Raciocine em rotas','Piensa en rutas','Raisonnez en parcours'],
  'collections-routes-description':['Follow the clues and rule out paths that cannot work.','Siga as pistas e descarte os caminhos impossíveis.','Sigue las pistas y descarta los caminos imposibles.','Suivez les indices et éliminez les chemins impossibles.'],
  'collections-patterns':['Spot the pattern','Olho nos padrões','Detecta el patrón','Repérez les motifs'],
  'collections-patterns-description':['Look for the reflections, rhythms and details that give the answer away.','Observe os reflexos, ritmos e detalhes que entregam a resposta.','Observa los reflejos, ritmos y detalles que revelan la respuesta.','Repérez les reflets, rythmes et détails qui révèlent la réponse.'],
};
export const collectionCopy=(key,language)=>labels[key]?.[language];
export const curatedCollections=Object.freeze([
  {key:'start',games:['28','25','08']},
  {key:'routes',games:['06','07','23']},
  {key:'patterns',games:['01','21','10']},
]);
const emblem=game=>`<span class="extra-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span>`;

export function collectionsPage({t,action,gameFor}){
  const cards=curatedCollections.map(({key,games})=>{
    // Retirar um jogo do catálogo também o retira da seleção editorial.
    const active=games.map(gameFor).filter(Boolean);
    if(!active.length)return '';
    const gameLinks=active.map(game=>`<li>${action('g'+game.id,emblem(game)+`<strong>${game.title}</strong><span aria-hidden="true">›</span>`,{className:'collection-play'})}</li>`).join('');
    return `<details class="collection-card">
      <summary>
        <span class="collection-emblems" aria-hidden="true">${active.map(emblem).join('')}</span>
        <strong>${t('collections-'+key)}</strong>
        <span class="collection-description">${t('collections-'+key+'-description')}</span>
        <svg class="collection-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
      </summary>
      <ul>${gameLinks}</ul>
    </details>`;
  }).join('');
  return `<main class="hub-extra collections-page"><h1 tabindex="-1">${t('hub-collections')}</h1><p class="extra-intro">${t('collections-intro')}</p>
    <div class="collections-grid">${cards}</div></main>`;
}
