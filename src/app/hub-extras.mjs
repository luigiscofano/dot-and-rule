import {catalogIcon} from './catalog-icons.mjs';
import {includedPhases,paperIds} from './paper-booklets.mjs';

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
  'paper-name':['Booklet name','Nome do caderno','Nombre del cuaderno','Nom du carnet'],
  'paper-books':['My booklets','Meus cadernos','Mis cuadernos','Mes carnets'],
  'paper-new':['New booklet','Novo caderno','Nuevo cuaderno','Nouveau carnet'],
  'paper-layout':['Puzzles per page','Jogos por página','Juegos por página','Grilles par page'],
  'paper-filter':['Include in preview and PDF','Incluir na prévia e no PDF','Incluir en la vista previa y el PDF','Inclure dans l’aperçu et le PDF'],
  'paper-all':['All games in this booklet','Todos os jogos deste caderno','Todos los juegos de este cuaderno','Tous les jeux de ce carnet'],
  'paper-game':['Game','Jogo','Juego','Jeu'],
  'paper-add':['Add level','Adicionar fase','Añadir nivel','Ajouter un niveau'],
  'paper-remove':['Remove level','Remover fase','Quitar nivel','Retirer le niveau'],
  'paper-empty':['Choose a game and level to start.','Escolha um jogo e uma fase para começar.','Elige un juego y un nivel para empezar.','Choisis un jeu et un niveau pour commencer.'],
  'paper-duplicate':['This level is already in the booklet.','Essa fase já está no caderno.','Este nivel ya está en el cuaderno.','Ce niveau est déjà dans le carnet.'],
  'paper-unsaved':['Changes could not be saved on this device.','Não foi possível salvar as alterações neste dispositivo.','No se pudieron guardar los cambios en este dispositivo.','Impossible d’enregistrer les modifications sur cet appareil.'],
  'paper-excluded':['Not included in this preview','Fora desta prévia','Fuera de esta vista previa','Absent de cet aperçu'],

};
export const hubExtraCopy=(key,language)=>labels[key]?.[language];
const escapeText=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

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

export function paperPage({t,action,gameFor,levelsFor,books,book,addGame}){
  const count=includedPhases(book).length;
  const name=entry=>entry.name||t('paper-booklet')+' '+entry.id;
  const gameOptions=paperIds.map(id=>`<option value="${id}" ${id===addGame?'selected':''}>${gameFor(id).title}</option>`).join('');
  const levelOptions=levelsFor(addGame).map(({number,difficulty},i)=>`<option value="${number}">${t('level')} ${i+1}${difficulty?' · '+t(difficulty):''}</option>`).join('');
  const rows=book.keys.map(key=>{
    const [id,number]=key.split(':');
    // A ordem exibida pode mudar; o botão continua usando a chave salva.
    const phase=levelsFor(id).findIndex(entry=>entry.number===Number(number))+1;
    const game=gameFor(id),excluded=book.filter&&book.filter!==id;
    return `<li class="extra-paper-row">${emblem(game)}<strong>${game.title}<small>${t('level')} ${phase}${excluded?' · '+t('paper-excluded'):''}</small></strong>${action('paper-remove-'+key,'×',{label:t('paper-remove')+' · '+game.title+' '+phase})}</li>`;
  }).join('');
  return `<main class="hub-extra">${heading(t('hub-paper'),t('paper-intro'))}
    <div class="paper-booklet-selector"><label>${t('paper-books')}<select id="paper-book">${books.map(entry=>`<option value="${entry.id}" ${entry.id===book.id?'selected':''}>${escapeText(name(entry))}</option>`).join('')}</select></label>
    ${action('paper-new',t('paper-new'))}</div>
    <section class="extra-summary paper-booklet-settings"><label>${t('paper-name')}<input id="paper-name" maxlength="72" value="${escapeText(book.name)}" placeholder="${escapeText(name(book))}"></label>
    <div class="paper-booklet-fields"><label>${t('paper-layout')}<select id="paper-layout">${[1,2,4].map(n=>`<option value="${n}" ${book.layout===n?'selected':''}>${n}</option>`).join('')}</select></label>
    <label>${t('paper-filter')}<select id="paper-filter"><option value="">${t('paper-all')}</option>${paperIds.map(id=>`<option value="${id}" ${id===book.filter?'selected':''}>${gameFor(id).title}</option>`).join('')}</select></label></div>
    <p>${t('paper-answers')} · A4</p></section>
    <div class="paper-booklet-add"><div class="paper-booklet-fields">
      <label>${t('paper-game')}<select id="paper-add-game">${gameOptions}</select></label>
      <label>${t('level')}<select id="paper-add-level">${levelOptions}</select></label>
    </div>${action('paper-add',t('paper-add'))}</div>
    ${rows?`<ul class="extra-paper-list">${rows}</ul>`:`<p>${t('paper-empty')}</p>`}
    ${action('preview-paper',t('paper-preview')+' ('+count+')',{off:count===0,className:'primary extra-preview'})}
    <p id="paper-status" role="status"></p></main>`;
}
