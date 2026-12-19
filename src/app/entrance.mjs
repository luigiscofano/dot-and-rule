const shellLabels = {
  menu:['Menu','Menu','Menú','Menu'],
  styles:['Game styles','Estilos de jogo','Estilos de juego','Styles de jeu'],
  all:['All','Todos','Todos','Tous'],
  heading:['Choose a game','Escolha um jogo','Elige un juego','Choisissez un jeu'],
  byline:['Visual logic, deduction and pattern recognition.','Lógica visual, dedução e reconhecimento de padrões.','Lógica visual, deducción y reconocimiento de patrones.','Logique visuelle, déduction et reconnaissance de motifs.'],
  progress:['levels completed','fases concluídas','niveles completados','niveaux terminés'],
};
export const entranceCopy=(key,lang)=>shellLabels[key]?.[lang];

const inkStrokes = `<svg class="opening-strokes" viewBox="-0.94 -14.97 15.67 18.93" aria-hidden="true">
  <path pathLength="100" d="M-.12 2.95C-.8 1.2.5-.15 2.1-1.6L10.9-8.7C13.3-10.55 14.02-12.42 13.47-14.2"/>
  <path pathLength="100" d="M2.8-3.2C2.1-6.4 4.7-10.4 8-10.4C10.6-10.4 11.5-8.45 8.47-7.1L3.1-3C2.3-.8 4.2.05 6.45-.05C8.77-.05 10.95-1.78 10.9-4.77"/>
</svg>`;

export function wordmark(animated=false) {
  const glyph=animated?`<span class="opening-ink"></span>${inkStrokes}`:'&amp;';
  return `<span class="brand" role="img" aria-label="Dot and Rule."><span aria-hidden="true">Dot <i class="heritage-ampersand">${glyph}</i> Rule</span></span>`;
}

export function gameFromHash(hash) {
  return /^#game-(0[1-9]|1\d|2\d)$/.exec(hash)?.[1]??null;
}

export function gameMenu({groups, filter, games, t, action, completed}) {
  const filters=['all',...groups].map(g=>action('style-'+g,t(g),{attrs:`aria-pressed="${filter===g}"`})).join('');
  const sections=groups.filter(g=>filter==='all'||filter===g).map(g=>{
    const entries=games.filter(k=>k.group===g).map(k=>{
      const count=completed(k.id);
      return action('g'+k.id,`<small aria-hidden="true">${k.id}</small><span>${k.title}</span><small>${count}/10</small>`,{label:`${k.title}: ${count}/10 ${t('progress')}`});
    }).join('');
    return `<section><h3>${t(g)}</h3>${entries}</section>`;
  }).join('');
  return `<main class="home-menu">
    <h1 tabindex="-1">${wordmark()}</h1>
    <p>${t('byline')}</p>
    <div class="home-selection"><h2>${t('heading')}</h2>
    <div class="style-filter" role="group" aria-label="${t('styles')}">${filters}</div>
    <div class="catalog">${sections}</div></div>
  </main>`;
}

export function showOpening(root) {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const opening=document.createElement('div');
  opening.className='opening';
  opening.setAttribute('aria-hidden','true');
  opening.innerHTML=wordmark(true);
  let timer;
  const finish=()=>{
    clearTimeout(timer);
    opening.remove();
    root.classList.remove('arriving');
    for(const type of ['pointerdown','keydown','focusin']) document.removeEventListener(type,finish,true);
  };
  // O menu já está disponível: o primeiro gesto ou foco pula a animação.
  for(const type of ['pointerdown','keydown','focusin']) document.addEventListener(type,finish,true);
  opening.addEventListener('animationend',event=>{if(event.target===opening)finish();});
  root.classList.add('arriving');
  document.body.append(opening);
  timer=setTimeout(finish,1570);
}
