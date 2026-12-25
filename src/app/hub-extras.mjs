import {catalogGroups,catalogNumbers} from './entrance.mjs';
import {personalBestsSection} from './personal-best-ui.mjs';
import {dailyProgress} from './settings-data.mjs';
import {appStreak,activityWeek} from './activity-streak.mjs';
import {catalogIcon} from './catalog-icons.mjs';
import {flame} from './daily-calendar.mjs';
import {includedPhases,paperIds} from './paper-booklets.mjs';
import {magazineLabels,mixedMagazine,mixedMagazineIds} from './print-phase.mjs';

const labels={
  'hub-progress':['Progress','Progresso','Progreso','Progression'],
  'hub-paper':['On Paper','No Papel','En papel','Sur papier'],
  'progress-intro':['See how far you’ve come.','Veja onde você chegou.','Mira tu avance.','Suivez votre progression.'],
  'progress-rhythm':['Your rhythm','Seu ritmo','Tu ritmo','Votre rythme'],
  'progress-week':['Last seven days','Últimos sete dias','Últimos siete días','Sept derniers jours'],
  'progress-day-played':['Victory recorded','Vitória registrada','Victoria registrada','Victoire enregistrée'],
  'progress-day-empty':['No victory recorded','Sem vitória registrada','Sin victoria registrada','Aucune victoire enregistrée'],
  'progress-next-title':['Next suggested level','Próxima fase sugerida','Próximo nivel sugerido','Prochain niveau suggéré'],
  'progress-next-caption':['The first unfinished level. Start a fresh puzzle.','A primeira fase pendente. Comece um novo tabuleiro.','El primer nivel pendiente. Empieza una partida nueva.','Le premier niveau non terminé. Commencez une nouvelle grille.'],
  'progress-campaign-count':['levels','fases','niveles','niveaux'],
  'progress-campaign':['Your campaign','Sua campanha','Tu campaña','Votre campagne'],
  'progress-campaign-finished':['You completed the entire campaign!','Você concluiu toda a campanha!','¡Has completado toda la campaña!','Vous avez terminé toute la campagne !'],
  'progress-daily-today':['Today’s challenges','Desafios de hoje','Retos de hoy','Défis du jour'],
  'progress-of':['of','de','de','sur'],
  'app-streak':['Your streak','Sua sequência','Tu racha','Votre série'],
  'app-day':['day','dia','día','jour'],
  'app-days':['days','dias','días','jours'],
  'single-streak':['day streak','dia de sequência','día de racha','jour de suite'],
  'app-streak-explain':['Solve any puzzle each day to keep your streak.','Resolva qualquer puzzle a cada dia para manter a sequência.','Resuelve cualquier puzzle cada día para mantener tu racha.','Résolvez une grille chaque jour pour maintenir votre série.'],
  'app-streak-done':['Today is complete','Hoje concluído','Hoy completado','Aujourd’hui terminé'],
  'app-streak-pending':['Solve a puzzle today','Resolva um puzzle hoje','Resuelve un puzzle hoy','Résolvez une grille aujourd’hui'],
  'progress-overall':['Overall progress','Progresso geral','Progreso general','Progression générale'],
  'progress-individual':['Progress by game','Progresso por jogo','Progreso por juego','Progression par jeu'],
  'progress-daily-summary':['Daily challenges completed today','Desafios diários concluídos hoje','Retos diarios completados hoy','Défis du jour résolus aujourd’hui'],
  'progress-solved':['Solved','Concluídas','Resueltos','Résolus'],
  'progress-solo':['Without help','Sem ajuda','Sin ayuda','Sans aide'],
  'progress-help':['With help','Com ajuda','Con ayuda','Avec aide'],
  'progress-legacy':['Help not recorded','Assistência não registrada','Ayuda no registrada','Aide non enregistrée'],
  'progress-reorder':['Reorder','Reorganizar','Reordenar','Réorganiser'],
  'progress-reorder-help':['Drag the handles or use the arrows to change the order of games.','Arraste pelas alças ou use as setas para mudar a ordem dos jogos.','Arrastra los controles o usa las flechas para cambiar el orden de los juegos.','Faites glisser les poignées ou utilisez les flèches pour modifier l’ordre des jeux.'],
  'progress-order-reset':['Menu order','Ordem do menu','Orden del menú','Ordre du menu'],
  'progress-order-save':['Save order','Salvar ordem','Guardar orden','Enregistrer l’ordre'],
  'progress-order-error':['Could not save the order.','Não foi possível salvar a ordem.','No se pudo guardar el orden.','Impossible d’enregistrer l’ordre.'],
  'progress-up':['Move up','Mover para cima','Mover arriba','Monter'],
  'progress-down':['Move down','Mover para baixo','Mover abajo','Descendre'],
  'progress-drag':['Drag to reorder','Arrastar para reorganizar','Arrastrar para reordenar','Glisser pour réorganiser'],
  'progress-all':['All difficulties','Todas as dificuldades','Todas las dificultades','Toutes les difficultés'],
  'paper-intro':['Build a puzzle booklet to print and solve in pencil.','Monte seu caderno de puzzles para imprimir e resolver a lápis.','Prepara un cuaderno de puzzles para imprimir y resolver con lápiz.','Composez un carnet de grilles à imprimer et à résoudre au crayon.'],
  'paper-answers':['Answers on separate pages','Gabaritos em páginas separadas','Soluciones en páginas separadas','Solutions sur des pages séparées'],
  'paper-booklet':['Your booklet','Seu caderno','Tu cuaderno','Votre carnet'],
  'paper-preview':['Preview sheets','Visualizar folhas','Vista previa','Aperçu des grilles'],
  'paper-print':['Print or save as PDF','Imprimir ou salvar em PDF','Imprimir o guardar en PDF','Imprimer ou enregistrer en PDF'],
  'paper-error':['Could not prepare the booklet.','Não foi possível preparar o caderno.','No se pudo preparar el cuaderno.','Impossible de préparer le carnet.'],
  'paper-name':['Booklet name','Nome do caderno','Nombre del cuaderno','Nom du carnet'],
  'paper-books':['My booklets','Meus cadernos','Mis cuadernos','Mes carnets'],
  'paper-no-books':['No booklets yet. Create one to start.','Nenhum caderno ainda. Crie um para começar.','Todavía no hay cuadernos. Crea uno para empezar.','Aucun carnet pour le moment. Créez-en un pour commencer.'],
  'paper-cancel':['Cancel','Cancelar','Cancelar','Annuler'],
  'paper-delete':['Delete booklet','Excluir caderno','Eliminar cuaderno','Supprimer le carnet'],
  'paper-delete-detail':['This will delete this booklet and its saved levels. Your game progress will not change.','Isso exclui este caderno e as fases nele guardadas. Seu progresso nos jogos não será alterado.','Esto eliminará el cuaderno y sus niveles guardados. Tu progreso no cambiará.','Ce carnet et ses niveaux enregistrés seront supprimés. Votre progression restera intacte.'],
  'paper-content':['Booklet contents','Conteúdo do caderno','Contenido del cuaderno','Contenu du carnet'],
  'paper-print-options':['Print settings','Opções de impressão','Opciones de impresión','Options d’impression'],
  'paper-level-count':['Levels','Fases','Niveles','Niveaux'],
  'paper-new':['New booklet','Novo caderno','Nuevo cuaderno','Nouveau carnet'],
  'paper-layout':['Puzzles per page','Jogos por página','Juegos por página','Grilles par page'],
  'paper-filter':['Include in preview and PDF','Incluir na prévia e no PDF','Incluir en la vista previa y el PDF','Inclure dans l’aperçu et le PDF'],
  'paper-all':['All games','Todos os jogos','Todos los juegos','Tous les jeux'],
  'paper-game':['Game','Jogo','Juego','Jeu'],
  'paper-add':['Add level','Adicionar fase','Añadir nivel','Ajouter un niveau'],
  'paper-up':['Move level up','Subir fase','Subir nivel','Monter le niveau'],
  'paper-down':['Move level down','Descer fase','Bajar nivel','Descendre le niveau'],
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
const countLine=(t,counts)=>`<span data-progress-mode="solo">${counts.solo} ${t('progress-solo')}</span><span data-progress-mode="help">${counts.help} ${t('progress-help')}</span>${counts.legacy?`<span data-progress-mode="legacy">${counts.legacy} ${t('progress-legacy')}</span>`:''}`;
const progressCheck='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8 3 3 7-7"/></svg>';
const progressArrow='<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 5 5 5-5 5"/></svg>';

function progressWeek(t,days,lang,date){
  const weekday=new Intl.DateTimeFormat(lang,{weekday:'short',timeZone:'UTC'});
  const dateLabel=new Intl.DateTimeFormat(lang,{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
  return `<ol class="progress-week" aria-label="${t('progress-week')}">${activityWeek(days,date).map(day=>{
    const value=new Date(day.stamp+'T00:00:00Z');
    const label=escapeText(dateLabel.format(value)+' · '+t(day.played?'progress-day-played':'progress-day-empty')+(day.today?' · '+t('today-short'):''));
    return `<li data-day="${day.stamp}" data-played="${day.played}"${day.today?' aria-current="date"':''} aria-label="${label}" title="${label}"><span aria-hidden="true">${escapeText(weekday.format(value).replace(/\.$/,''))}</span><span class="progress-week-mark" aria-hidden="true">${day.played?progressCheck:'<i></i>'}</span></li>`;
  }).join('')}</ol>`;
}

function nextSuggestion(t,action,rows){
  // Prioriza jogos que já tiveram uma vitória; não afirma que há partida em curso.
  const choice=rows.find(row=>row.overall.solved>0&&row.next)||rows.find(row=>row.next);
  const content=choice?action('progress-next-'+choice.game.id+':'+choice.next.number,`
    <span class="extra-row-head">${emblem(choice.game)}<strong>${choice.game.title}<small>${t('level')} ${choice.position} · ${t(choice.next.difficulty??'campaign')}</small></strong>
    <b>${choice.overall.solved}/${choice.overall.total}</b></span>
    ${segments(t,choice.overall)}
    <span class="progress-next-caption">${t('progress-next-caption')} ${progressArrow}</span>`,{className:'progress-next-card',label:choice.game.title+' · '+t('next-unfinished')+' '+choice.position})
    :`<p class="progress-campaign-finished">${progressCheck} ${t('progress-campaign-finished')}</p>`;
  return `<section class="progress-suggestion"><h2>${t('progress-next-title')}</h2>${content}</section>`;
}


function segments(t,counts){
  const pct=n=>counts.total?100*n/counts.total+'%':'0%';
  return `<span class="progress-segments" style="--solo:${pct(counts.solo)};--help:${pct(counts.help)};--legacy:${pct(counts.legacy)}"><progress max="${counts.total||1}" value="${counts.solved}" aria-label="${t('progress-solved')}"></progress></span>`;
}
export function progressPage({t,action,games,levelsFor,completed,activityDays,tier,date=new Date(),records,recordGame,recordMode,recordExpanded,progressExpanded=false,lang='en',language=0}){
  const hasTiers=games.some(game=>levelsFor(game.id).some(entry=>entry.difficulty));
  const totals={total:0,solved:0,solo:0,help:0,legacy:0};
  const daily=dailyProgress(completed,games,date);
  const streak=appStreak(activityDays,date);
  const rows=games.map(game=>{
    const all=levelsFor(game.id),levels=all.filter(entry=>tier==='all'||entry.difficulty===tier);
    const counts=progressCount(completed,game.id,levels),overall=progressCount(completed,game.id,all);
    // O filtro de dificuldades só muda os cartões individuais, nunca o total geral.
    for(const key of Object.keys(totals))totals[key]+=overall[key];
    const next=all.find(entry=>!completed[game.id+':'+entry.number]);
    const position=next?all.indexOf(next)+1:0;
    return {game,counts,overall,next,position,day:daily.items.find(item=>item.game.id===game.id)};
  });
  const visible=rows.filter(row=>row.counts.total);
  // Mostra divisões por categoria apenas quando não fragmentam a ordem que o
  // jogador escolheu. Uma ordem personalizada continua exatamente como salva.
  const categoryRuns=visible.map(({game})=>game.group).filter((group,i,list)=>i===0||group!==list[i-1]);
  const groupHeadings=new Set(categoryRuns).size===categoryRuns.length;
  const gameCards=visible.map(({game,counts,position,day},index)=>{
    const category=groupHeadings&&(index===0||visible[index-1].game.group!==game.group)
      ?`<h3 class="progress-category" data-category="${game.group}"><span aria-hidden="true"></span>${t(game.group)}</h3>`:'';
    return category+action('catalog-levels-'+game.id,`<span class="extra-row-head">${emblem(game)}<strong>${game.title}</strong><b>${counts.solved} / ${counts.total}</b></span>
      ${segments(t,counts)}
      <span class="extra-counts">${countLine(t,counts)}</span>
      <span class="progress-card-detail"><span>${day.streak>0?flame():''}${day.streak} ${t(day.streak===1?'single-streak':'progress-streak')}${day.solved?' · ✓':''}</span><span>${position?t('progress-next')+' '+position+' →':t('progress-all-done')+' ✓'}</span></span>`,{
      className:'extra-progress-card',attrs:'aria-haspopup="dialog"',
    });
  }).join('');
  const filter=hasTiers?`<label class="extra-filter"><span>${t('difficulty')}</span><select id="progress-tier">${['all','easy','medium','hard','expert','extreme'].map(key=>`<option value="${key}" ${key===tier?'selected':''}>${t(key==='all'?'progress-all':key)}</option>`).join('')}</select></label>`:'';
  const number=new Intl.NumberFormat(lang);
  const percent=new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1}).format(totals.total?totals.solved/totals.total:0);
  return `<main class="hub-extra progress-editorial">${heading(t('hub-progress'),t('progress-intro'))}
    <div class="progress-journal">
      <section class="progress-rhythm"><h2>${t('progress-rhythm')}</h2>
        <div class="progress-app-streak" aria-label="${t('app-streak')}" data-streak="${streak.streak>0}">
          <div class="progress-streak-hero">${flame()}<div><strong>${streak.streak} ${t(streak.streak===1?'app-day':'app-days')}</strong><small>${t('app-streak')}</small></div>
            <span class="app-streak-status" data-solved="${streak.todaySolved}">${streak.todaySolved?progressCheck:''}${t(streak.todaySolved?'app-streak-done':'app-streak-pending')}</span></div>
          ${progressWeek(t,activityDays,lang,date)}
          <p>${t('app-streak-explain')}</p>
          <div class="progress-daily-summary"><span>${t('progress-daily-today')}</span><b>${daily.today} ${t('progress-of')} ${games.length}</b>
            <div class="progress-daily-track"><progress max="${games.length||1}" value="${daily.today}" aria-label="${t('progress-daily-summary')}"></progress>
              <span aria-hidden="true">${games.map(game=>`<i data-category="${game.group}" data-done="${daily.items.find(item=>item.game.id===game.id)?.solved?'true':'false'}"></i>`).join('')}</span></div>
          </div>
        </div>
      </section>
      <section class="progress-campaign"><div class="extra-summary progress-overall" aria-label="${t('progress-overall')}">
        <header><h2>${t('progress-campaign')}</h2><span class="progress-percent">${percent}</span></header>
        <div class="progress-overall-count"><strong>${number.format(totals.solved)}</strong><span>/ ${number.format(totals.total)} ${t('progress-campaign-count')}</span></div>
        ${segments(t,totals)}
        <span class="extra-counts">${countLine(t,totals)}</span></div>
        <details id="game-progress-details" class="game-progress-details" ${progressExpanded?'open':''}>
          <summary><span>${t('progress-individual')}</span><small>${games.length} ${t('hub-games').toLocaleLowerCase(lang)}</small></summary>
          <div class="progress-tools">${filter}${action('progress-reorder','<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 5-5 5 5M5 12l5 5 5-5"/></svg>',{className:'progress-reorder-trigger',label:t('progress-reorder'),attrs:'aria-haspopup="dialog"'})}</div>
          <div class="extra-progress-grid">${gameCards}</div>
        </details>
      </section>
      ${personalBestsSection({records,games,selection:recordGame,mode:recordMode,expanded:recordExpanded,t,lang,language})}
      ${nextSuggestion(t,action,rows)}
    </div>
    </main>`;
}

export function paperPage({t,action,gameFor,levelsFor,books,book,addGame,language=0}){
  const [editions,,,,,summary]=magazineLabels(language);
  // A lista visual acompanha a estante; a composição das revistas prontas e a ordem dos cadernos salvos permanecem estáveis.
  const displayIds=[...catalogNumbers(catalogGroups,paperIds.map(gameFor)).keys()];
  const mixed=mixedMagazineIds.map((id,i)=>{const e=mixedMagazine(id,language,levelsFor),color=['position','lines','patterns'][i];return action('paper-magazine-'+id,`<span class="extra-emblem" data-category="${color}"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7 4h13l5 5v19H7zM20 4v6h5M11 15h10M11 20h10"/></svg></span><strong>${e.title}</strong><small>${e.description}</small>`,{className:'paper-magazine-card mixed-edition',attrs:'aria-haspopup="dialog"'});}).join('');
  const magazines=`<section class="paper-panel paper-magazines" aria-labelledby="magazines-title"><h2 id="magazines-title">${editions}</h2><div class="paper-mixed-grid">${mixed}</div><p>${summary}</p><div class="paper-magazine-grid">${displayIds.map(id=>{const game=gameFor(id);return action('paper-magazine-'+id,`${emblem(game)}<strong>${game.title}</strong><small>40 ${t('paper-level-count')}</small>`,{className:'paper-magazine-card',attrs:'aria-haspopup="dialog"'});}).join('')}</div></section>`;
  const name=entry=>entry.name||t('paper-booklet')+' '+entry.id;
  const trash='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h12M8 6V3.5h4V6m-6 0 .8 11h6.4L14 6M9 9v5m2-5v5"/></svg>';
  const visibleKeys=entry=>entry.keys.filter(key=>paperIds.includes(key.split(':')[0]));
  const library=`<div class="paper-library" role="group" aria-labelledby="paper-library-title">
    <header><h2 id="paper-library-title">${t('paper-books')}</h2>${action('paper-new','+ '+t('paper-new'))}</header>
    ${books.length?`<ul class="paper-library-list">${books.map(entry=>`<li class="paper-library-row" data-book-id="${entry.id}">
      ${action('paper-open-'+entry.id,`<span class="paper-library-name">${escapeText(name(entry))}</span><small>${t('paper-level-count')}: ${visibleKeys(entry).length}</small>`,{className:'paper-library-open',attrs:`aria-pressed="${entry.id===book?.id}"`})}
      ${action('paper-delete-'+entry.id,trash,{label:escapeText(t('paper-delete')+' · '+name(entry)),className:'paper-library-delete',attrs:'aria-haspopup="dialog"'})}
    </li>`).join('')}</ul>`:`<p class="paper-empty">${t('paper-no-books')}</p>`}
  </div>`;
  if(!book)return `<main class="hub-extra paper-hub">${heading(t('hub-paper'),t('paper-intro'))}${magazines}<section class="paper-workspace paper-panel paper-workspace--empty" aria-labelledby="paper-library-title">${library}<p id="paper-status" role="status"></p></section></main>`;
  const count=includedPhases(book).length;
  const gameOptions=displayIds.map(id=>`<option value="${id}" ${id===addGame?'selected':''}>${gameFor(id).title}</option>`).join('');
  const levelOptions=levelsFor(addGame).map(({number,difficulty},i)=>`<option value="${number}">${t('level')} ${i+1}${difficulty?' · '+t(difficulty):''}</option>`).join('');
  const visible=visibleKeys(book);
  const rows=visible.map((key,index)=>{
    const [id,number]=key.split(':');
    // A ordem exibida pode mudar; o botão continua usando a chave salva.
    const phase=levelsFor(id).findIndex(entry=>entry.number===Number(number))+1;
    const game=gameFor(id),excluded=book.filter&&book.filter!==id;
    return `<li class="extra-paper-row">${emblem(game)}<strong>${game.title}<small>${t('level')} ${phase}${excluded?' · '+t('paper-excluded'):''}</small></strong><span class="paper-row-controls">${action('paper-up-'+key,'↑',{label:t('paper-up')+' · '+game.title+' '+phase,off:index===0})}${action('paper-down-'+key,'↓',{label:t('paper-down')+' · '+game.title+' '+phase,off:index===visible.length-1})}${action('paper-remove-'+key,'×',{label:t('paper-remove')+' · '+game.title+' '+phase})}</span></li>`;
  }).join('');
  return `<main class="hub-extra paper-hub">${heading(t('hub-paper'),t('paper-intro'))}${magazines}
    <section class="paper-workspace paper-panel" aria-labelledby="paper-library-title">${library}<div class="paper-editor">
      <section class="paper-block paper-booklet-settings" aria-labelledby="paper-booklet-title"><h3 id="paper-booklet-title">${t('paper-booklet')}</h3>
        <label>${t('paper-name')}<input id="paper-name" maxlength="72" value="${escapeText(book.name)}" placeholder="${escapeText(name(book))}"></label>
      </section>
      <section class="paper-block paper-contents" aria-labelledby="paper-contents-title"><header><h3 id="paper-contents-title">${t('paper-content')}</h3><span class="paper-count">${visibleKeys(book).length}</span></header>
        <div class="paper-booklet-add"><div class="paper-booklet-fields">
          <label>${t('paper-game')}<select id="paper-add-game">${gameOptions}</select></label>
          <label>${t('level')}<select id="paper-add-level">${levelOptions}</select></label>
        </div>${action('paper-add','+ '+t('paper-add'))}</div>
        <p id="paper-status" role="status"></p>
        <ul class="extra-paper-list">${rows||`<li class="paper-empty">${t('paper-empty')}</li>`}</ul>
      </section>
      <section class="paper-block paper-booklet-settings" aria-labelledby="paper-print-title"><h3 id="paper-print-title">${t('paper-print-options')}</h3>
        <div class="paper-booklet-fields"><label>${t('paper-layout')}<select id="paper-layout">${[1,2,4].map(n=>`<option value="${n}" ${book.layout===n?'selected':''}>${n}</option>`).join('')}</select></label>
        <label>${t('paper-filter')}<select id="paper-filter"><option value="">${t('paper-all')}</option>${displayIds.map(id=>`<option value="${id}" ${id===book.filter?'selected':''}>${gameFor(id).title}</option>`).join('')}</select></label></div>
        <p class="paper-print-note">A4 · ${t('paper-answers')}</p><p class="paper-print-note">${magazineLabels(language)[6]}</p>
        ${action('preview-paper',t('paper-preview')+' ('+count+')',{off:count===0,className:'primary extra-preview'})}
      </section>
    </div></section></main>`;
}
