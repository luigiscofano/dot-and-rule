import { installation } from './install.mjs';
import {
  games, gameFor, campaignKey, campaignRevision, readSave, recordCompletion, writeSave, getLevel, newSession,
  undo, hint, won, languages, difficulties,
} from './session.mjs';
import { checkInflow } from '../logic/inflow.mjs';
import { renderBoard } from './boards.mjs';
import { copy } from './strings.mjs';
import { playMove, redoMove } from './assist.mjs';
import { shortcutMark, usesCellCycle } from './cell-cycles.mjs';
import { assistCopy } from './assist-copy.mjs';
import {technique,tutorialCopy} from './tutorial-copy.mjs';
import {tutorials} from './tutorial-data.mjs';
import {makeTutorialFrames} from './tutorial-frames.mjs';
import {openTutorial} from './tutorial-dialog.mjs';
import {boardKeydown,focusAfterAction} from './keyboard.mjs';
import {catalogNumbers,entranceCopy,gameFromHash,gameMenu,showOpening,themeIcon,wordmark} from './entrance.mjs';

const storage = { getItem: k => window.localStorage.getItem(k), setItem: (k,v) => window.localStorage.setItem(k,v) };
const save = readSave(storage);
const root = document.querySelector('#app');
const t = k => (copy[k]??tutorialCopy[k]??assistCopy[k])?.[languages.indexOf(save.lang)] ?? entranceCopy(k,languages.indexOf(save.lang)) ?? '';
const panel=document.querySelector('#install-panel');
const liveStatus=document.querySelector('#game-announcement');
const appInstall=installation(renderInstall);
function renderInstall(state=appInstall.state){
  if(!panel) return;
  panel.setAttribute('aria-label',t('app-install'));
  const pieces=[];
  if(state.update) pieces.push('<button type="button" data-pwa="update">'+t('app-update')+'</button>');
  if(!state.installed&&state.supported) pieces.push('<button type="button" data-pwa="install" aria-expanded="'+state.manual+'">'+t('app-install')+'</button>');
  if(state.manual) pieces.push('<p>'+t('app-install-manual')+'</p>');
  panel.dataset.offlineReady=String(state.ready);
  if(panel.innerHTML!==pieces.join('')) panel.innerHTML=pieces.join('');
}
panel?.addEventListener('click',event=>{
  const action=event.target.closest('button')?.dataset.pwa;
  if(action==='install') appInstall.install();
  else if(action==='update') appInstall.update();
});
const groups = ['position','lines','patterns'];
const numbers = catalogNumbers(groups,games);
let menu = true, menuFilter = 'all', randomOpen = false, randomDifficulty = difficulties[0], message = null;
let loadedKey, level, generation, rejectedCycle, armedShape, victoryFrame;
function clearPendingMove(){rejectedCycle=null;armedShape=undefined;}
const id = () => save.active.split(':')[0];
function gameState() {
  if (loadedKey !== save.active) {
    try { level = getLevel(save.active); }
    catch {
      save.active = campaignKey(id(),save.lastCampaign[id()]);
      level = getLevel(save.active);
    }
    loadedKey = save.active;
  }
  const session=save.sessions[loadedKey] ??= {...newSession(level),campaignRevision:campaignRevision(loadedKey)};
  // Só havia seleção persistida quando a paleta exigia uma casa armada.
  if(usesCellCycle(id())) session.selected=null;
  return session;
}
const action = (id, label, opts = {}) =>
  `<button type="button" data-action="${id}" ${opts.className ? `class="${opts.className}"` : ''} ${opts.label ? `aria-label="${opts.label}"` : ''} ${opts.off ? 'disabled' : ''} ${opts.attrs ?? ''}>${label}</button>`;
// Ícones decorativos: o texto e os atributos do botão continuam nomeando cada ação.
const bookIcon = '<svg class="book-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.1C5.9 1.4 3.1.8.9 1.9v9.7c2.3-1.2 4.6-.5 7.1 1.1 2.5-1.6 4.8-2.3 7.1-1.1V1.9C12.9.8 10.1 1.4 8 3.1v9.6"/></svg>';
const assistIcon = '<svg class="assist-icon" viewBox="0 0 23 14" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="22" height="13" rx="6.5"/><circle cx="7" cy="7" r="3.5"/></svg>';
const turnIcon = '<svg class="turn-icon" viewBox="0 0 16 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 11.8V4.5c0-1.8.9-2.6 2.5-2.6h9.1M8.5 7.9h5.6m-2.5-2.5 2.5 2.5-2.5 2.5"/><circle cx="5.3" cy="7.9" r="1.15" fill="currentColor" stroke="none"/></svg>';
const go = k => {
  const game=gameFor(k.split(':')[0]);
  save.lastGroup[game.group]=game.id;
  save.active=k;
  clearPendingMove();
  message=null;
  randomOpen=false;
  const hash='#game-'+game.id;
  if(location.hash!==hash) history[menu?'pushState':'replaceState'](null,'',hash);
  menu=false;
};
function routeFromLocation(){
  const selected=gameFor(gameFromHash(location.hash))?.id;
  // Endereços de jogos descontinuados voltam ao catálogo sem abrir um tabuleiro inválido.
  if (!selected && location.hash) history.replaceState(null,'',location.pathname+location.search);
  menu=!selected;
  clearPendingMove();
  message=null;
  randomOpen=false;
  if(selected&&selected!==id()) save.active=campaignKey(selected,save.lastCampaign[selected]);
}

function goGame(otherId) { go(campaignKey(otherId,save.lastCampaign[otherId])); }
function cancelGeneration(){
  generation?.worker?.terminate();
  generation=null;
}
function newRandom(difficulty,keyboard){
  cancelGeneration();
  const game=id(), active=save.active;
  const seed=crypto.getRandomValues(new Uint32Array(1))[0], request={worker:null};
  generation=request;
  function finish(result){
    if(generation!==request)return;
    cancelGeneration();
    if(save.active!==active)return;
    if(result){
      // Guardamos a semente aprovada: reabrir ou reiniciar não filtra novamente.
      const k=game+':'+difficulty+':'+result.seed;
      go(k);
      level=result.level;
      loadedKey=k;
    }else message=['review','cannotGenerate'];
    render();
    if(keyboard)(root.querySelector(result?'h1':'[data-action="generate"]:not(:disabled),[data-action="again"]:not(:disabled)')??root.querySelector('h1'))?.focus();
  }
  async function runLocally(){
    try{
      const {pickCalibrated}=await import('../logic/random-bands.mjs');
      if(generation!==request)return;
      finish(pickCalibrated(gameFor(game),difficulty,seed,l=>won(game,l,newSession(l))));
    }catch{ finish(null); }
  }
  try{
    const worker=new Worker(new URL('./random-worker.mjs',import.meta.url),{type:'module'});
    request.worker=worker;
    worker.addEventListener('message',({data})=>finish(data),{once:true});
    worker.addEventListener('error',event=>{event.preventDefault();runLocally();},{once:true});
    worker.postMessage({id:game,difficulty,seed});
  }catch{ runLocally(); }
}
function applyMove(game,s,kind,value,mark){
  const key=[save.active,kind,value,s.tool].join('/');
  const priorCycle=rejectedCycle?.key===key?rejectedCycle.value:undefined;
  const before=s.board;
  const {reason,cycle}=playMove(game,level,s,kind,value,{assisted:save.assisted,priorCycle,mark});
  // Uma jogada bloqueada também deu informação; desligar o modo não apaga esse auxílio.
  if(save.assisted&&(s.board!==before||reason)) s.assistanceUsed=true;
  rejectedCycle=cycle===undefined?null:{key,value:cycle,cell:value};
  if(reason) message=['review',reason];
}
function syncTheme(mode){
  document.documentElement.dataset.theme=mode;
  const themes=document.querySelectorAll('meta[name="theme-color"][data-color-scheme]');
  for (const meta of themes) {
    const own=meta.dataset.colorScheme;
    const media=mode==='auto'?'(prefers-color-scheme: '+own+')':own===mode?'all':'not all';
    if(meta.getAttribute('media')!==media) meta.setAttribute('media',media);
  }
}
function render() {
  document.documentElement.lang = save.lang;
  renderInstall();
  syncTheme(save.theme);
  const picker = `<label class="picker"><span aria-hidden="true">${['EN','PT','ES','FR'][languages.indexOf(save.lang)]} ﹀</span><select aria-label="${t('language')}" id="language">${['English','Português (Brasil)','Español','Français'].map((x,i)=>`<option value="${languages[i]}"${save.lang === languages[i] ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
  const menuButton=menu?'':action('menu','Menu',{className:'menu-back'});
  const mast = `<header>${wordmark()}<div class="utilities">${menuButton}${picker}${action('theme',themeIcon('sun')+themeIcon('moon'),{label:t('theme'),className:'theme-toggle'})}</div></header>`;
  if(menu){
    victoryFrame=null;
    liveStatus.textContent='';
    const stored=writeSave(storage,save);
    root.innerHTML=mast+gameMenu({groups,filter:menuFilter,games,numbers,t,action,
      completed:id=>Array.from({length:10},(_,i)=>save.completed[campaignKey(id,i+1)]).filter(Boolean).length})+
      (!stored?`<p role="status">${t('saveError')}</p>`:'');
    return;
  }
  const s = gameState(), game = gameFor(id()), done = won(id(),level,s);
  const [,value,seed] = save.active.split(':');
  const random = seed !== undefined;
  // Comemore a transição real, não uma recarga ou a leitura de uma fase já concluída.
  const celebrate=done&&victoryFrame?.key===save.active&&!victoryFrame.done;
  victoryFrame={key:save.active,done};
  if(celebrate) recordCompletion(save,save.active,s.assistanceUsed===true);
  else if(done&&!save.completed[save.active]) save.completed[save.active]=true;
  const stored=writeSave(storage,save);
  const levels = `<div class="phase-picker"><div class="levels" role="group" aria-label="${t('campaign')}">${Array.from({length:10},(_,idx)=>{
    const n=idx+1, current=!random && Number(value)===n, completed=save.completed[campaignKey(id(),n)];
    const style=completed===true?'legacy':completed;
    const status=style?t('completion-'+style):'';
    return action('l'+n,completed ? `<span class="phase-number">${n}</span><svg class="phase-check" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6l3 3 5-6"/></svg>` : n,{
      label:t('level')+' '+n+(status?' · '+status:''),
      attrs:`aria-pressed="${current}"${style?` data-completion="${style}" title="${status}"`:''}`,
    });
  }).join('')}</div>${action('random',t('random'),{className:'random-toggle',attrs:`aria-expanded="${randomOpen}" aria-controls="random-setup"`})}</div>`;
  const randomForm = `<div id="random-setup" class="random" ${randomOpen?'':'hidden'}>${randomOpen?`<label for="difficulty">${t('difficulty')}</label><select id="difficulty">${difficulties.map(d=>`<option value="${d}" ${d===randomDifficulty?'selected':''}>${t(d)}</option>`).join('')}</select>${action('generate',t('generate'),{off:!!generation})}`:''}</div>`;
  const intro = `<section class="intro"><div class="eyebrow">${numbers.get(game.id)} / ${games.length} · ${random ? `${t(value)} · ${t('seed')} ${seed}` : t('level')+' '+value}</div><h1 tabindex="-1">${game.title}</h1><p>${t('rule-'+id())}</p>${levels}${randomForm}<div class="modes">${action('tutorial',bookIcon+`<span>${t('tutorial')}</span>`,{className:'notebook-control',attrs:'aria-haspopup="dialog"'})}${action('assist',assistIcon+`<span>${t('assisted')}</span>`,{className:'notebook-control',attrs:`aria-pressed="${save.assisted}"`})}${random?action('campaign',t('campaign')):''}</div></section>`;
  const [notice,detail] = (generation?['randomWorking','randomBandSearch']:message) ?? (done ? ['levelComplete','success'] : ['turn','guide-'+id()]);
  const note = `<aside class="notice ${notice==='review'?'warning':''}"><b>${notice==='turn'?turnIcon:''}${t(notice)}</b>${t(detail)}</aside>`;
  const announcement=notice==='turn'?'':t(notice)+': '+t(detail);
  // Mantenha a região viva fora da área re-renderizada para que sua alteração seja anunciável.
  if(liveStatus.textContent!==announcement) liveStatus.textContent=announcement;
  const check=`<svg class="victory-mark" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="12"/><path d="m8 14 4 4 8-8" pathLength="1"/></svg>`;
  const victory=done?`<section class="victory ${celebrate?'victory-fresh':''}" aria-labelledby="victory-heading">
    <h2 id="victory-heading">${check}${t('levelComplete')}</h2>
    ${random?action('again',t('randomAgain'),{className:'primary',off:!!generation}):
      `<nav class="phase-nav" aria-label="${t('campaign')}">${action('back-level','<span aria-hidden="true">←</span> '+t('previousLevel'),{off:Number(value)<=1})}${action('advance',t('nextLevel')+' <span aria-hidden="true">→</span>',{off:Number(value)>=10,className:'primary'})}</nav>`}
  </section>`:'';
  const controls = `<footer><div class="actions">${action('undo','↶ '+t('undo'),{off:!s.undo.length && s.selected===null})}${action('redo','↷ '+t('redo'),{off:!s.redo.length})}${action('restart',t('restart'))}</div>${done?'':action('hint',t('hint'),{className:'primary'})}</footer>`;
  root.innerHTML = mast+`<main><div class="layout">${intro}<div class="field" role="group" aria-label="${game.title}">${renderBoard(id(),level,{...s,unassisted:!save.assisted,armedShape},t,done)}${victory}</div>${note}</div>${controls}${!stored?`<p role="status">${t('saveError')}</p>`:''}</main>`;
  if(celebrate){
    const stamp=root.querySelector('.victory-fresh');
    const bounds=stamp.getBoundingClientRect();
    if(bounds.bottom>window.innerHeight||bounds.top<0) stamp.scrollIntoView({block:'nearest'});
  }
}
root.addEventListener('click',event=>{
  const pressed = event.target.closest('button[data-action]');
  if (!pressed) return;
  const a=pressed.dataset.action;
  if(a==='theme'){
    const dark=save.theme==='auto'?matchMedia('(prefers-color-scheme: dark)').matches:save.theme==='dark';
    save.theme=dark?'light':'dark';
    render();
    if(event.detail===0) root.querySelector('[data-action="theme"]')?.focus();
    return;
  }
  if(a==='menu'||a.startsWith('style-')||/^g\d+$/.test(a)){
    cancelGeneration();
    clearPendingMove();
    if(a==='menu'){
      history.pushState(null,'',location.pathname+location.search);
      routeFromLocation();
    } else if(a.startsWith('style-')) menuFilter=a.slice(6);
    else if(a.slice(1)===id()) go(save.active);
    else goGame(a.slice(1));
    render();
    if(event.detail===0) (a.startsWith('style-')?root.querySelector('[data-action="'+a+'"]'):root.querySelector('h1'))?.focus();
    return;
  }
  const s=gameState(), game=id();
  if(generation&&!['theme','generate','again'].includes(a)){cancelGeneration();if(a==='tutorial')render();}
  if(a==='tutorial'){
    const wasArmed=armedShape!==undefined;
    clearPendingMove();
    if(wasArmed) render();
    const {level:example,steps}=tutorials[game];
    const frames=makeTutorialFrames(game,example,steps);
    const captions=[t('tutorial-start'),...steps.map(({moves},i)=>{
      const motion=moves[0][0]==='align'?'align':moves.some(([kind])=>kind==='shape')?'place':
        ['06','13','20','22','24'].includes(game)?'link':['05','11','18','23'].includes(game)?'move':
        ({'12':'pulse','14':'turn','26':'track'}[game]??'mark');
      return t('tutorial-'+motion)+(frames[i+1].complete?' '+t('tutorial-done'):'');
    })];
    openTutorial({id:game,title:gameFor(game).title,level:example,frames,captions,
      notes:[t('rule-'+game),t('guide-'+game),technique[game][languages.indexOf(save.lang)]],t,opener:root.querySelector('[data-action="tutorial"]')});
    return;
  }
  message = null;
  if(!/^(?:c\d+|rotate-[0-3]|tool-\w[\w-]*)$/.test(a)) clearPendingMove();
  if (a==='assist') save.assisted=!save.assisted;
  else if (/^l\d+$/.test(a) || a==='advance' || a==='back-level') {
    const n = /^l/.test(a) ? Number(a.slice(1)) : Number(save.active.split(':')[1])+(a==='advance'?1:-1);
    if(!Number.isInteger(n)||n<1||n>10)return;
    save.lastCampaign[game] = n;
    go(campaignKey(game,n));
  } else if (a==='random') randomOpen = !randomOpen;
  else if (a==='campaign') goGame(game);
  else if (a==='generate' || a==='again') newRandom(a==='generate' ? randomDifficulty : save.active.split(':')[1],event.detail===0);
  else if (a==='undo') undo(s);
  else if (a==='redo') {
    const before=s.board;
    const reason=redoMove(game,level,s,save.assisted);
    if(save.assisted&&(s.board!==before||reason)) s.assistanceUsed=true;
    if(reason) message=['review',reason];
  }
  else if (a==='restart') {
    if ((!s.undo.length && s.selected===null) || window.confirm(t('resetAsk'))) save.sessions[save.active]={...newSession(level),campaignRevision:campaignRevision(save.active)};
  } else if (a==='hint') message = ['reasoning',hint(game,level,s)];
  else if (game==='10' && a==='align-prints') s.aligned=!s.aligned;
  else if (game==='10' && /^print-zoom-[0-3]$/.test(a)) { const j=Number(a.at(-1));s.printZoom=s.printZoom===j?null:j; }
  else if (game==='14' && /^rotate-[0-3]$/.test(a)) applyMove(game,s,'cell',Number(a.at(-1)));
  else if (game==='16' && /^fold-(full|left|right)$/.test(a)) s.zoom=a.slice(5);
  else if (a==='tool-check') {
    const report = checkInflow(level,s.board.links);
    if (!report.valid) message=['review',report.reason];
  } else if (a.startsWith('tool-')) {
    const selected=a.slice(5);
    rejectedCycle=null;
    if (usesCellCycle(game)) {
      const mark=shortcutMark(game,selected);
      armedShape=armedShape===mark?undefined:mark;
    } else { s.selected=null; s.tool=selected; }
  } else if (/^c\d+$/.test(a)) {
    const cell=Number(a.slice(1));
    if(usesCellCycle(game)){
      const mark=armedShape;
      armedShape=undefined;
      applyMove(game,s,mark===undefined?'cycle':'direct',cell,mark);
    }else applyMove(game,s,'cell',cell);
  }
  render();
  if (event.detail===0) {
    const destination=focusAfterAction(root,{action:a,menu});
    (destination??root.querySelector('h1'))?.focus();
  }
});
root.addEventListener('keydown',event=>boardKeydown(event,root));
root.addEventListener('focusin',event=>{
  const action=event.target.dataset.action;
  if(rejectedCycle&&/^c\d+$/.test(action??'')&&Number(action.slice(1))!==rejectedCycle.cell) rejectedCycle=null;
});
root.addEventListener('change',e=>{
  if (e.target.id==='language' && languages.includes(e.target.value)) {
    save.lang=e.target.value;
    clearPendingMove();
    render();
    root.querySelector('#language').focus({preventScroll:true});
  }
  if (e.target.id==='difficulty' && difficulties.includes(e.target.value)) {
    randomDifficulty=e.target.value;
    clearPendingMove();
    if(generation){cancelGeneration();render();root.querySelector('#difficulty')?.focus();}
  }
});
window.addEventListener('popstate',()=>{
  cancelGeneration();
  routeFromLocation();
  render();
  root.querySelector('h1')?.focus();
});
routeFromLocation();
render();
if(menu)showOpening(root);
