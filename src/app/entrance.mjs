import {catalogIcon} from './catalog-icons.mjs';
import {catalogDescription} from './catalog-description.mjs';
import {paintOpeningInk} from './opening-ink.mjs';

const shellLabels = {
  heading:['Choose a game','Escolha um jogo','Elige un juego','Choisissez un jeu'],
  'menu-overline':['Pencil-and-paper puzzles','Passatempos de lápis e papel','Pasatiempos de lápiz y papel','Jeux de logique sur papier'],
  'menu-daily':['Daily Puzzle','Desafio do dia','Reto del día','Défi du jour'],
  'hub-nav':['Site pages','Páginas do site','Páginas del sitio','Pages du site'],
  'hub-dailies':['Daily Puzzles','Desafios diários','Retos diarios','Défis du jour'],
  'hub-intro':['One new puzzle per game. The boards change at midnight UTC.','Um desafio novo por jogo. Os tabuleiros mudam à meia-noite UTC.','Un reto nuevo por juego. Los tableros cambian a medianoche UTC.','Un nouveau défi par jeu. Les grilles changent à minuit UTC.'],
  'hub-play':['Play','Jogar','Jugar','Jouer'],
  'hub-streak-one':['1-day streak','Sequência de 1 dia','Racha de 1 día','Série de 1 jour'],
  'hub-streak-many':['{n}-day streak','Sequência de {n} dias','Racha de {n} días','Série de {n} jours'],
  'hub-streak-none':['No streak yet','Sem sequência','Sin racha aún','Pas encore de série'],
  'menu-daily-done':['Solved','Concluído','Resuelto','Résolu'],
  'menu-catalog':['Back to menu','Voltar ao menu','Volver al menú','Retour au menu'],
  'menu-settings':['Settings','Configurações','Configuración','Paramètres'],
  'menu-compact':['Compact grid','Grade compacta','Cuadrícula compacta','Grille compacte'],
  'menu-compact-help':['Show more games per row.','Mostra mais jogos por linha.','Muestra más juegos por fila.','Affiche plus de jeux par ligne.'],
  'menu-appearance':['Appearance','Aparência','Apariencia','Apparence'],
  'menu-theme-light':['Light mode','Modo claro','Modo claro','Mode clair'],
  'menu-theme-dark':['Dark mode','Modo escuro','Modo oscuro','Mode sombre'],
  progress:['levels completed','fases concluídas','niveles completados','niveaux terminés'],
};
export const entranceCopy=(key,lang)=>shellLabels[key]?.[lang];

const inkStrokes = `<svg class="opening-strokes" viewBox="-0.94 -14.97 15.67 18.93" aria-hidden="true"><path/><path/></svg>`;

export function wordmark(animated=false) {
  const glyph=animated?inkStrokes:'&amp;';
  return `<span class="brand" role="img" aria-label="Dot and Rule."><span aria-hidden="true">Dot <i class="heritage-ampersand">${glyph}</i> Rule</span></span>`;
}

export function gameFromHash(hash) {
  return /^#game-(0[1-9]|1\d|2\d|30)$/.exec(hash)?.[1]??null;
}

export function catalogNumbers(groups, games) {
  // Os números são editoriais; o identificador original continua nos links e nos dados salvos.
  const ordered=groups.flatMap(group=>games.filter(game=>game.group===group));
  return new Map(ordered.map(({id},index)=>[id,String(index+1).padStart(2,'0')]));
}

function featuredPuzzle({daily,t,action}) {
  if(!daily) return '';
  return `<div class="catalog-feature">
    ${action('open-daily',
      `<span class="catalog-feature-icon">${catalogIcon(daily.id)}</span>
      <span class="catalog-feature-copy"><span>${t('menu-daily')}</span><strong>${daily.title}</strong>${daily.done?`<small>${t('menu-daily-done')}</small>`:''}</span>
      <span class="catalog-feature-arrow" aria-hidden="true">→</span>`,
      {className:'catalog-feature-main'})}
  </div>`;
}

export function gameMenu({groups, games, numbers, t, action, completed, compact=false, language=0, daily}) {
  const sections=groups.map(group=>{
    const entries=games.filter(game=>game.group===group).map(game=>{
      const count=completed(game.id);
      const progress=count?`<small class="guide-progress">${count}/10</small>`:'';
      const description=catalogDescription(game.id,language)??'';
      return action('g'+game.id,`<span class="guide-emblem">${catalogIcon(game.id)}</span>
        <span class="guide-copy"><span class="catalog-title">${game.title}</span>
        <span class="guide-description">${description}</span>${progress}</span>`,{
          className:'catalog-guide-card',
          attrs:`data-category="${game.group}" data-catalog-index="${numbers.get(game.id)}"`,
          label:`${game.title}: ${count}/10 ${t('progress')}`,
        });
    }).join('');
    return `<section class="guide-shelf"><h2>${t(group)}</h2><div class="guide-entries">${entries}</div></section>`;
  }).join('');
  return `<main class="home-menu">
    <div class="catalog-intro"><div class="catalog-title-block"><p class="catalog-overline">${t('menu-overline')}</p>
      <h1 tabindex="-1">${t('heading')}<span aria-hidden="true">.</span></h1></div>
      ${featuredPuzzle({daily,t,action})}</div>
    <div class="catalog${compact?' catalog--compact':''}">${sections}</div>
    <section class="project-about" aria-labelledby="project-about-title">
      <h2 id="project-about-title">${t('about-project')}</h2>
      <p>${t('about-project-text')}</p>
    </section>
  </main>`;
}

export function themeIcon(kind) {
  const shape=kind==='sun'
    ? '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.7v2m0 14.6v2M2.7 12h2m14.6 0h2M5.4 5.4l1.4 1.4m10.4 10.4 1.4 1.4M5.4 18.6l1.4-1.4M17.2 6.8l1.4-1.4"/>'
    : '<path d="M20.5 15a8.6 8.6 0 0 1-11.5-11.5A8.8 8.8 0 1 0 20.5 15Z"/>';
  return `<svg class="theme-icon theme-icon--${kind}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
}

export function showOpening(root) {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const opening=document.createElement('div');
  opening.className='opening';
  opening.setAttribute('aria-hidden','true');
  opening.innerHTML=wordmark(true);
  let timer, frame;
  const finish=()=>{
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    opening.remove();
    root.classList.remove('arriving');
    for(const type of ['pointerdown','keydown','focusin']) document.removeEventListener(type,finish,true);
  };
  // O menu já está disponível: o primeiro gesto ou foco pula a animação.
  for(const type of ['pointerdown','keydown','focusin']) document.addEventListener(type,finish,true);
  opening.addEventListener('animationend',event=>{if(event.target===opening)finish();});
  root.classList.add('arriving');
  document.body.append(opening);
  const started=performance.now(), paths=[...opening.querySelectorAll('.opening-strokes path')];
  const clock=opening.getAnimations?.().find(animation=>animation.animationName==='opening-paper');
  const redraw=now=>{
    const elapsed=clock?.currentTime??now-started;
    paintOpeningInk(paths,elapsed);
    if(elapsed<1540) frame=requestAnimationFrame(redraw);
  };
  paintOpeningInk(paths,0);
  frame=requestAnimationFrame(redraw);
  // O evento encerra normalmente; a espera extra cobre navegadores sem o evento.
  timer=setTimeout(finish,3630);
}
