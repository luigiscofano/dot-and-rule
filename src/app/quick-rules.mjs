import {renderBoard} from './boards.mjs';
import {tutorials} from './tutorial-data.mjs';
import {makeTutorialFrames} from './tutorial-frames.mjs';
import {rotate} from '../logic/rotation-prints.mjs';

const examples=new Map();
const drawings=new Map();

function backbeatDrawing(after){
  const cells=Array.from({length:7},(_,i)=>{
    const x=8+i*22;
    const mark=i===1||i===3||(i===5&&after)
      ? `<circle cx="${x+11}" cy="13" r="4" class="${i===3?'given':'beat'}"/>`
      : i===5?'':`<path d="m${x+8} 10 6 6m0-6-6 6"/>`;
    const style=i===3?' class="given"':i===5?' class="quick-change"':'';
    return `<rect x="${x}" y="2" width="22" height="22"${style}/>${mark}`;
  }).join('');
  return `<svg class="quick-rhythm" viewBox="0 0 170 40">${cells}${after?'<path d="M41 33h88m-88-4v8m44-8v8m44-8v8"/>':''}</svg>`;
}

function exampleFor(id){
  if(!examples.has(id)){
    // O cartão de Cascade ensina a regra local antes das deduções de baixo para cima.
    const {level,steps}=id==='08'
      ? {level:{w:2,givens:{0:1,1:1}},steps:[{moves:[['cell',2],['shape',2]],focus:[2]}]}
      : tutorials[id];
    const frames=makeTutorialFrames(id,level,steps);
    const next=frames.findIndex(frame=>frame.focus.length);
    const focus=frames[next].focus.map(index=>{
      if(id!=='10')return index;
      // No Misprint, os índices do exercício antigo estão alinhados; a comparação mantém os giros do jogo.
      const size=level.w**2, copy=Math.floor(index/size);
      return copy*size+rotate(index%size,level.w,copy);
    });
    examples.set(id,{level,focus,before:frames[next-1],after:frames[next]});
  }
  return examples.get(id);
}

function drawFrame(id,t,level,frame,focus){
  const session=id==='10'?{...frame.session,aligned:false}:frame.session;
  // Desenhe a primeira ação numa sessão de demonstração: nenhum elemento controla a partida atual.
  return renderBoard(id,level,session,t,frame.complete)
    .replace(/<button\b([^>]*)>/g,(_,attrs)=>{
      const classes=/\bclass="([^"]*)"/.exec(attrs)?.[1]??'';
      const cell=/\bdata-action="c(\d+)"/.exec(attrs)?.[1];
      return `<span class="${classes}${cell!==undefined&&focus.includes(Number(cell))?' quick-change':''}">`;
    })
    .replace(/<\/button>/g,'</span>')
    .replace(/\s(?:aria-label|title|role)="[^"]*"/g,'');
}

export function quickDrawing(id,lang,t){
  const key=id+':'+lang;
  if(!drawings.has(key)){
    const example=id==='30'?null:exampleFor(id);
    const figures=['before','after'].map((step,index)=>{
      const drawing=example?drawFrame(id,t,example.level,example[step],example.focus):backbeatDrawing(index===1);
      return `<div class="quick-example-${step}"><span class="quick-example-label">${t('quick-'+step)}</span><div class="quick-illustration">${drawing}</div></div>`;
    });
    drawings.set(key,`<div class="quick-example" aria-hidden="true" inert>${figures.join('<span class="quick-example-arrow">→</span>')}</div>`);
  }
  return drawings.get(key);
}

export function quickRules(id,lang,t){
  const drawing=quickDrawing(id,lang,t);
  const reminders={
    '03':['Match the displayed dot total.', 'Respeite o total de pontos indicado.', 'Respeta el total de puntos indicado.', 'Respectez le total de points indiqué.'],
    '27':['Match the displayed dot total.', 'Respeite o total de pontos indicado.', 'Respeta el total de puntos indicado.', 'Respectez le total de points indiqué.'],
    '20':['Use every endpoint and every requested sum exactly once per occurrence.', 'Use cada ponta e cada soma pedida uma vez por ocorrência.', 'Usa cada extremo y cada suma exigida una vez por ocurrencia.', 'Utilisez chaque extrémité et chaque somme demandée une fois par occurrence.'],
    '06':['Each node except zero needs an outgoing arrow; cycles are forbidden.', 'Cada nó exceto zero precisa de uma seta de saída; ciclos são proibidos.', 'Cada nodo salvo cero necesita una flecha de salida; no hay ciclos.', 'Chaque nœud sauf zéro a une flèche sortante ; cycles interdits.'],
    '24':['Every endpoint and midpoint is used once.', 'Cada ponta e ponto médio é usado uma vez.', 'Usa cada extremo y punto medio una vez.', 'Utilisez chaque extrémité et milieu une fois.'],
    '28':['Exactly two dots per region, including printed ones.', 'Exatamente dois pontos por região, incluindo os impressos.', 'Exactamente dos puntos por región, incluidos los impresos.', 'Exactement deux points par région, points donnés compris.'],
  };
  const langIndex=['en','pt-BR','es','fr'].indexOf(lang);
  const reminder=reminders[id]?.[Math.max(0,langIndex)];
  const body=id==='30'
    ? `<ol class="quick-steps"><li>${t('quick-beat-row')}</li><li>${t('quick-beat-column')}</li><li>${t('quick-beat-cross')}</li></ol>`
    : `<p>${t('rule-'+id)}</p>${id==='08'?`<p class="quick-gesture">${t('quick-cascade-example')}</p>`:''}`;
  return `<section class="quick-rules" data-rules-for="${id}" aria-labelledby="quick-rules-heading"><h2 id="quick-rules-heading">${t('quick-rules')}</h2>${body}${reminder?`<p>${reminder}</p>`:''}<p class="quick-gesture">${t('guide-'+id)}</p>${drawing}</section>`;
}
