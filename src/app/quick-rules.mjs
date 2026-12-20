import {renderBoard} from './boards.mjs';
import {tutorials} from './tutorial-data.mjs';
import {makeTutorialFrames} from './tutorial-frames.mjs';

const framesByGame=new Map();
const drawings=new Map();

function backbeatDrawing(){
  const cells=Array.from({length:7},(_,i)=>{
    const x=8+i*22;
    const mark=[1,3,5].includes(i)
      ? `<circle cx="${x+11}" cy="13" r="4" class="${i===3?'given':'beat'}"/>`
      : `<path d="m${x+8} 10 6 6m0-6-6 6"/>`;
    return `<rect x="${x}" y="2" width="22" height="22"${i===3?' class="given"':''}/>${mark}`;
  }).join('');
  return `<svg class="quick-rhythm" viewBox="0 0 170 40">${cells}<path d="M41 33h88m-88-4v8m44-8v8m44-8v8"/></svg>`;
}

export function quickDrawing(id,lang,t){
  if(id==='30')return backbeatDrawing();
  const key=id+':'+lang;
  if(!drawings.has(key)){
    const {level,steps}=tutorials[id];
    if(!framesByGame.has(id))framesByGame.set(id,makeTutorialFrames(id,level,steps).at(-1));
    const {session}=framesByGame.get(id);
    // A figura usa uma partida didática separada, sem botões ou comandos do tabuleiro real.
    const drawing=renderBoard(id,level,session,t,true)
      .replace(/<button\b[^>]*?\bclass="([^"]*)"[^>]*>/g,'<span class="$1">')
      .replace(/<\/button>/g,'</span>')
      .replace(/\s(?:aria-label|title|role)="[^"]*"/g,'');
    drawings.set(key,drawing);
  }
  return drawings.get(key);
}

export function quickRules(id,lang,t){
  const drawing=`<div class="quick-illustration" aria-hidden="true" inert>${quickDrawing(id,lang,t)}</div>`;
  const body=id==='30'
    ? `<ol class="quick-steps"><li>${t('quick-beat-row')}${drawing}</li><li>${t('quick-beat-column')}</li><li>${t('quick-beat-cross')}</li></ol>`
    : `<p>${t('rule-'+id)}</p>${drawing}`;
  return `<section class="quick-rules" data-rules-for="${id}" aria-labelledby="quick-rules-heading"><h2 id="quick-rules-heading">${t('quick-rules')}</h2>${body}<p class="quick-gesture">${t('guide-'+id)}</p></section>`;
}
