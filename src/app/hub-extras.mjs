import {catalogIcon} from './catalog-icons.mjs';

const labels={
  'hub-progress':['Progress','Progresso','Progreso','Progression'],
  'hub-paper':['On Paper','No Papel','En papel','Sur papier'],
  'progress-intro':['See how far you’ve come, game by game.','Veja onde você chegou, jogo por jogo.','Mira tu avance, juego por juego.','Suivez votre progression, jeu par jeu.'],
  'progress-solved':['Solved','Concluídas','Resueltos','Résolus'],
  'progress-solo':['Without help','Sem ajuda','Sin ayuda','Sans aide'],
  'progress-help':['With help','Com ajuda','Con ayuda','Avec aide'],
  'progress-legacy':['Help not recorded','Assistência não registrada','Ayuda no registrada','Aide non enregistrée'],
  'progress-all':['All difficulties','Todas as dificuldades','Todas las dificultades','Toutes les difficultés'],
  'paper-intro':['Build a booklet of puzzles to solve in pencil.','Monte seu caderno de puzzles para resolver a lápis.','Prepara un cuaderno de puzzles para resolver con lápiz.','Composez un carnet de grilles à résoudre au crayon.'],
  'paper-answers':['Answers on separate pages','Gabaritos em páginas separadas','Soluciones en páginas separadas','Solutions sur des pages séparées'],
  'paper-booklet':['Your booklet','Seu caderno','Tu cuaderno','Votre carnet'],
  'paper-preview':['Preview sheets','Visualizar folhas','Vista previa','Aperçu des grilles'],
  'paper-print':['Print or save as PDF','Imprimir ou salvar em PDF','Imprimir o guardar en PDF','Imprimer ou enregistrer en PDF'],
  'paper-error':['Could not prepare the booklet.','Não foi possível preparar o caderno.','No se pudo preparar el cuaderno.','Impossible de préparer le carnet.'],
  'paper-skip':['Do not include','Não incluir','No incluir','Ne pas inclure'],
};
export const hubExtraCopy=(key,language)=>labels[key]?.[language];
export const paperIds=['25','28','27'];

export function progressCount(completed,id,levels){
  const counts={total:levels.length,solved:0,solo:0,help:0,legacy:0};
  for(const {number} of levels){
    const mark=completed[id+':'+number];
    if(mark==='unassisted')counts.solo++;
    else if(mark==='assisted')counts.help++;
    else if(mark===true)counts.legacy++;
  }
  counts.solved=counts.solo+counts.help+counts.legacy;
  return counts;
}
const emblem=game=>`<span class="extra-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span>`;
const heading=(title,intro)=>`<h1 tabindex="-1">${title}</h1><p class="extra-intro">${intro}</p>`;
const countLine=(t,counts)=>`<span>${counts.solo} ${t('progress-solo')}</span><span>${counts.help} ${t('progress-help')}</span>${counts.legacy?`<span>${counts.legacy} ${t('progress-legacy')}</span>`:''}`;

export function progressPage({t,action,games,levelsFor,completed,tier}){
  const hasTiers=games.some(game=>levelsFor(game.id).some(entry=>entry.difficulty));
  const totals={solved:0,solo:0,help:0,legacy:0};
  const rows=games.map(game=>{
    const levels=levelsFor(game.id).filter(entry=>tier==='all'||entry.difficulty===tier);
    const counts=progressCount(completed,game.id,levels);
    if(!counts.total)return '';
    for(const key of Object.keys(totals))totals[key]+=counts[key];
    return action('catalog-levels-'+game.id,`<span class="extra-row-head">${emblem(game)}<strong>${game.title}</strong><b>${counts.solved} / ${counts.total}</b></span>
      <progress max="${counts.total}" value="${counts.solved}" aria-label="${t('progress-solved')}"></progress>
      <span class="extra-counts">${countLine(t,counts)}</span>`,{
      className:'extra-progress-card',attrs:'aria-haspopup="dialog"',
    });
  }).join('');
  const filter=hasTiers?`<label class="extra-filter"><span>${t('difficulty')}</span><select id="progress-tier">${['all','easy','medium','hard','expert'].map(key=>`<option value="${key}" ${key===tier?'selected':''}>${t(key==='all'?'progress-all':key)}</option>`).join('')}</select></label>`:'';
  return `<main class="hub-extra">${heading(t('hub-progress'),t('progress-intro'))}
    <section class="extra-summary"><strong><b>${totals.solved}</b> ${t('progress-solved')}</strong><div class="extra-counts">${countLine(t,totals)}</div></section>
    ${filter}<div class="extra-progress-grid">${rows}</div></main>`;
}

export function paperPage({t,action,gameFor,levelsFor,picked}){
  const rows=paperIds.map(id=>{
    const game=gameFor(id);
    if(!game)return '';
    return `<label class="extra-paper-row">${emblem(game)}<strong>${game.title}</strong><select aria-label="${game.title} · ${t('level')}" data-paper-game="${id}">
      <option value="">${t('paper-skip')}</option>
      ${levelsFor(id).map(({number,difficulty},i)=>`<option value="${number}" ${picked[id]===number?'selected':''}>${t('level')} ${i+1}${difficulty?' · '+t(difficulty):''}</option>`).join('')}
    </select></label>`;
  }).join('');
  const count=paperIds.filter(id=>picked[id]).length;
  return `<main class="hub-extra">${heading(t('hub-paper'),t('paper-intro'))}
    <section class="extra-summary"><strong>${t('paper-booklet')} (${count})</strong><p>${t('paper-answers')} · A4</p></section>
    <div class="extra-paper-list">${rows}</div>
    ${action('preview-paper',t('paper-preview'),{off:count===0,className:'primary extra-preview'})}
    <p id="paper-status" role="status"></p></main>`;
}
