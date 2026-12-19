import {games,languages,difficulties} from '../src/app/session.mjs';
import {campaign} from '../src/app/campaign.mjs';
import {copy} from '../src/app/strings.mjs';
import {technique} from '../src/app/tutorial-copy.mjs';
import {tutorials} from '../src/app/tutorial-data.mjs';
import {makeTutorialFrames} from '../src/app/tutorial-frames.mjs';
import {renderBoard} from '../src/app/boards.mjs';
import {signals} from './difficulty-signals.mjs';
import {layoutSize} from '../src/logic/placement.mjs';
import {games01to10} from '../docs/edition/game-notes-first.mjs';
import {games11to20} from '../docs/edition/games-11-20.mjs';
import {games21to29} from '../docs/edition/game-notes-last.mjs';
import {tactics} from '../docs/edition/tactics.mjs';

// As fichas leem campanhas, geradores e tutoriais canônicos; não copiam respostas.
const dimensions=(id, level)=>{
  if(['12','20'].includes(id)) return {w:level.w,h:null,geometry:'ring'};
  if(id==='08') return {w:level.w,h:null,geometry:'triangle'};
  if(id==='16') {const [w,h]=layoutSize(id,level);return {w,h};}
  return {w:level.w,h:level.h??level.w};
};
const result=games.map(({id,title,group,generate})=>{
  const {seed,level,steps}=tutorials[id];
  const frames=makeTutorialFrames(id,level,steps);
  if(!frames.at(-1).complete) throw new Error('Exemplo editorial não termina: '+title);
  const levels=campaign.find(g=>g.id===id).levels.map(({number,data,originalLevel})=>({
    number,anchor:originalLevel!==undefined,...dimensions(id,data),metrics:signals(id,data)
  }));
  const random=difficulties.map(difficulty=>{
    const {level}=generate(2026,difficulty);
    return {difficulty,...dimensions(id,level),metrics:signals(id,level)};
  });
  const notes={...games01to10,...games11to20,...games21to29}[id];
  const translations=languages.map((language,i)=>{
    const t=key=>copy[key]?.[i];
    const rule=t('rule-'+id),controls=t('guide-'+id),initial=technique[id]?.[i];
    if([rule,controls,initial,t(group)].some(s=>!s)) throw new Error('Tradução canônica ausente: '+id+' '+language);
    const fields=['skill','symbols','error','growth'];
    for(const field of fields) if(!notes[field]?.[i]) throw new Error('Nota editorial ausente: '+id+' '+language+' '+field);
    const authored=Object.fromEntries(Object.entries(notes).map(([k,v])=>[k,v[i]]));
    return {language,rule,controls,initial,...authored,advanced:tactics[id]?.[i]??authored.advanced,group:t(group)};
  });
  const t=key=>copy[key]?.[0]??key;
  const first=renderBoard(id,level,frames[0].session,t,false);
  const last=renderBoard(id,level,frames.at(-1).session,t,true);
  return {id,title,group,levels,random,translations,tutorial:{seed,count:steps.length,level,board:frames.at(-1).session.board,first,last}};
});
console.log(JSON.stringify(result));
