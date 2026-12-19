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
  <path pathLength="100" d="M-6 3C-6-1-2-3 1-1C4.2 1 5.4 1.8 8.4.5C11.9-1.2 12-5.8 8.8-6.3C5.8-6.8 3.2-3.1 1.2-.3C-.9 2.5.2 3.9 2 3.2"/>
  <path pathLength="100" d="M19-13C17.8-15.5 15.7-15.7 14.6-13.9C13.9-12.6 14.7-11 12.5-9C9.8-6.4 6-3.1 4-3.2C1.1-3.4 2.3-7.8 5.1-9.7C7.1-11.1 9.7-10.7 9.7-8.7C9.7-7.2 7.2-5.4 5.9-4.4"/>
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
  timer=setTimeout(finish,2880);
}
