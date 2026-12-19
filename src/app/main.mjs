import { installation } from './install.mjs';
import {
  games, gameFor, campaignKey, campaignRevision, readSave, writeSave, getLevel, newSession,
  undo, hint, won, languages, difficulties,
} from './session.mjs';
import { checkInflow } from '../logic/inflow.mjs';
import { renderBoard } from './boards.mjs';
import { copy } from './strings.mjs';
import { playMove, redoMove } from './assist.mjs';
import { assistCopy } from './assist-copy.mjs';
import {technique,tutorialCopy} from './tutorial-copy.mjs';
import {tutorials} from './tutorial-data.mjs';
import {makeTutorialFrames} from './tutorial-frames.mjs';
import {openTutorial} from './tutorial-dialog.mjs';
import {boardKeydown,focusAfterAction} from './keyboard.mjs';

const storage = { getItem: k => window.localStorage.getItem(k), setItem: (k,v) => window.localStorage.setItem(k,v) };
const save = readSave(storage);
const root = document.querySelector('#app');
const t = k => (copy[k]??tutorialCopy[k]??assistCopy[k])?.[languages.indexOf(save.lang)] ?? '';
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
let menu = false, randomOpen = false, randomDifficulty = difficulties[0], message = null;
let loadedKey, level, generation, rejectedCycle;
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
  return save.sessions[loadedKey] ??= {...newSession(level),campaignRevision:campaignRevision(loadedKey)};
}
const action = (id, label, opts = {}) =>
  `<button type="button" data-action="${id}" ${opts.className ? `class="${opts.className}"` : ''} ${opts.label ? `aria-label="${opts.label}"` : ''} ${opts.off ? 'disabled' : ''} ${opts.attrs ?? ''}>${label}</button>`;
const go = k => { const game=gameFor(k.split(':')[0]); save.lastGroup[game.group]=game.id; save.active = k; message = null; randomOpen = false; menu = false; };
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
function applyMove(game,s,kind,value){
  const key=[save.active,kind,value,s.tool].join('/');
  const priorCycle=rejectedCycle?.key===key?rejectedCycle.value:undefined;
  const {reason,cycle}=playMove(game,level,s,kind,value,{assisted:save.assisted,priorCycle});
  rejectedCycle=cycle===undefined?null:{key,value:cycle};
  if(reason) message=['review',reason];
}
function render() {
  const s = gameState(), game = gameFor(id()), done = won(id(),level,s);
  const [,value,seed] = save.active.split(':');
  const random = seed !== undefined;
  if (done) save.completed[save.active] = true;
  document.documentElement.lang = save.lang;
  renderInstall();
  document.documentElement.dataset.theme = save.theme;
  const stored = writeSave(storage,save);
  const picker = `<label class="picker"><span aria-hidden="true">${['EN','PT','ES','FR'][languages.indexOf(save.lang)]} ﹀</span><select aria-label="${t('language')}" id="language">${['English','Português (Brasil)','Español','Français'].map((x,i)=>`<option value="${languages[i]}"${save.lang === languages[i] ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
  const mast = `<header><div aria-label="Dot and Rule." class="brand">Dot <i>&amp;</i> Rule</div><div class="utilities">${action('menu',menu?t('close')+' ×':games.length+' '+t('games'),{attrs:`aria-expanded="${menu}"`})}${picker}${action('theme',(save.theme==='dark'||(save.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches))?'☀':'☾',{label:t('theme')})}</div></header>`;
  if (menu) {
    root.innerHTML = mast + `<main><h1>${t('games')}</h1><div class="catalog">${groups.map(g=>`<section><h2>${t(g)}</h2>${games.filter(k=>k.group===g).map(k=>action('g'+k.id,`<small>${k.id}</small> ${k.title} <small>${Array.from({length:10},(_,i)=>save.completed[campaignKey(k.id,i+1)]).filter(Boolean).length}/10</small>`,{attrs:k.id===game.id?'aria-current="true"':''})).join('')}</section>`).join('')}</div></main>`;
    return;
  }
  const tabs = `<nav class="tabs">${groups.map(g=>action('tab-'+g,t(g),{attrs:`aria-pressed="${g===game.group}"`})).join('')}</nav>`;
  const levels = `<div class="levels">${Array.from({length:10},(_,idx)=>{
    const n=idx+1, current=!random && Number(value)===n, completed=save.completed[campaignKey(id(),n)];
    return action('l'+n,completed ? n+' ✓' : n,{label:t('level')+' '+n+(completed?' · '+t('verified'):''),attrs:`aria-pressed="${current}"`});
  }).join('')}</div>`;
  const randomForm = !randomOpen ? '' : `<div class="random"><label for="difficulty">${t('difficulty')}</label><select id="difficulty">${difficulties.map(d=>`<option value="${d}" ${d===randomDifficulty?'selected':''}>${t(d)}</option>`).join('')}</select>${action('generate',t('generate'),{off:!!generation})}</div>`;
  const intro = `<section class="intro"><div class="eyebrow">${game.id} / 29 · ${random ? `${t(value)} · ${t('seed')} ${seed}` : t('level')+' '+value}</div>${levels}<div class="title"><h1 tabindex="-1">${game.title}</h1><div>${action('prev','←',{label:t('previous')})}${action('next','→',{label:t('next')})}</div></div><p>${t('rule-'+id())}</p><div class="modes">${action('tutorial',t('tutorial'),{attrs:'aria-haspopup="dialog"'})}${action('assist',t('assisted'),{attrs:`aria-pressed="${save.assisted}"`})}${action('random',t('random'),{attrs:`aria-expanded="${randomOpen}"`})}${random?action('campaign',t('campaign')):''}</div>${randomForm}</section>`;
  const [notice,detail] = (generation?['randomWorking','randomBandSearch']:message) ?? (done ? ['verified','success'] : ['turn','guide-'+id()]);
  const note = `<aside class="notice ${notice==='review'?'warning':''}"><b>${t(notice)}</b>${t(detail)}</aside>`;
  const announcement=notice==='turn'?'':t(notice)+': '+t(detail);
  // Mantenha a região viva fora da área re-renderizada para que sua alteração seja anunciável.
  if(liveStatus.textContent!==announcement) liveStatus.textContent=announcement;
  const primary = done ? random ? ['again','randomAgain'] : Number(value)===10 ? ['next','next'] : ['advance','nextLevel'] : ['hint','hint'];
  const controls = `<footer><div class="actions">${action('undo','↶ '+t('undo'),{off:!s.undo.length && s.selected===null})}${action('redo','↷ '+t('redo'),{off:!s.redo.length})}${action('restart',t('restart'))}</div>${action(primary[0],t(primary[1]),{className:'primary',off:!!generation&&primary[0]==='again'})}</footer>`;
  root.innerHTML = mast+tabs+`<main><div class="layout">${intro}<div class="field" role="group" aria-label="${game.title}">${renderBoard(id(),level,{...s,unassisted:!save.assisted},t,done)}</div>${note}</div>${controls}${!stored?`<p role="status">${t('saveError')}</p>`:''}</main>`;
}
root.addEventListener('click',event=>{
  const pressed = event.target.closest('button[data-action]');
  if (!pressed) return;
  const a = pressed.dataset.action, s = gameState(), game = id();
  if(generation&&!['theme','generate','again'].includes(a)){cancelGeneration();if(a==='tutorial')render();}
  if(a==='tutorial'){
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
  const priorSelection = s.selected;
  const index = games.findIndex(g=>g.id===game);
  message = null;
  if(!/^c\d+$|^rotate-[0-3]$/.test(a)) rejectedCycle=null;
  if (a==='assist') save.assisted=!save.assisted;
  else if (a==='menu') menu = !menu;
  else if (a==='theme') {
    const dark = save.theme === 'auto' ? matchMedia('(prefers-color-scheme: dark)').matches : save.theme === 'dark';
    save.theme = dark ? 'light' : 'dark';
  } else if (a==='prev' || a==='next') goGame(games[(index+(a==='prev'?-1:1)+games.length)%games.length].id);
  else if (a.startsWith('tab-')) goGame(save.lastGroup[a.slice(4)]);
  else if (/^g\d+$/.test(a)) goGame(a.slice(1));
  else if (/^l\d+$/.test(a) || a==='advance') {
    const n = a==='advance' ? Number(save.active.split(':')[1])+1 : Number(a.slice(1));
    save.lastCampaign[game] = n;
    go(campaignKey(game,n));
  } else if (a==='random') randomOpen = !randomOpen;
  else if (a==='campaign') goGame(game);
  else if (a==='generate' || a==='again') newRandom(a==='generate' ? randomDifficulty : save.active.split(':')[1],event.detail===0);
  else if (a==='undo') undo(s);
  else if (a==='redo') {
    const reason=redoMove(game,level,s,save.assisted);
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
    if (['07','08','19','21','25','29'].includes(game)) {
      const shape=/^digit-[1-7]$/.test(selected)?Number(selected.at(-1)):({dot:0,triangle:1,square:2,downward:0,upward:1,vertical:0,horizontal:1}[selected]??null);
      applyMove(game,s,'shape',game==='07'&&shape!==null?1-shape:shape);
    } else { s.selected=null; s.tool=selected; }
  } else if (/^c\d+$/.test(a)) {
    applyMove(game,s,'cell',Number(a.slice(1)));
  }
  render();
  if (event.detail===0) {
    const destination=focusAfterAction(root,{action:a,game,session:s,priorSelection,menu});
    (destination??root.querySelector('h1'))?.focus();
  }
});
root.addEventListener('keydown',event=>boardKeydown(event,root));
root.addEventListener('change',e=>{
  if (e.target.id==='language' && languages.includes(e.target.value)) {
    save.lang=e.target.value;
    render();
    root.querySelector('#language').focus({preventScroll:true});
  }
  if (e.target.id==='difficulty' && difficulties.includes(e.target.value)) {
    randomDifficulty=e.target.value;
    if(generation){cancelGeneration();render();root.querySelector('#difficulty')?.focus();}
  }
});
render();
