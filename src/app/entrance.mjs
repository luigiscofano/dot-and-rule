import {paintOpeningInk} from './opening-ink.mjs';

const shellLabels = {
  styles:['Game styles','Estilos de jogo','Estilos de juego','Styles de jeu'],
  all:['All','Todos','Todos','Tous'],
  heading:['Choose a game','Escolha um jogo','Elige un juego','Choisissez un jeu'],
  gameCount:['games','jogos','juegos','jeux'],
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

export function gameMenu({groups, filter, games, numbers, t, action, completed}) {
  const filters=['all',...groups].map(g=>action('style-'+g,t(g),{attrs:`aria-pressed="${filter===g}"`})).join('');
  const sections=groups.filter(g=>filter==='all'||filter===g).map(g=>{
    const shelf=games.filter(k=>k.group===g);
    const entries=shelf.map(k=>{
      const count=completed(k.id);
      return action('g'+k.id,`<small class="catalog-index" aria-hidden="true">${numbers.get(k.id)}</small><span class="catalog-title">${k.title}<small>${count}/10</small></span><span class="catalog-arrow" aria-hidden="true">→</span>`,{label:`${k.title}: ${count}/10 ${t('progress')}`});
    }).join('');
    return `<section class="catalog-shelf"><div class="shelf-title"><h3>${t(g)}</h3><small>${shelf.length} ${t('gameCount')}</small></div><div class="catalog-entries">${entries}</div></section>`;
  }).join('');
  return `<main class="home-menu">
    <div class="home-brand"><h1 tabindex="-1">${wordmark()}</h1></div>
    <div class="home-selection"><h2>${t('heading')}</h2>
      <div class="style-filter" role="group" aria-label="${t('styles')}">${filters}</div>
    </div>
    <div class="catalog">${sections}</div>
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
