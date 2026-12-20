import {beatPatterns} from './backbeat.mjs';
import {underpassClue,underpassTerms} from './covers.mjs';
import {flowChannels} from './inflow.mjs';
import {tandemDomains} from './tandem.mjs';
import {trailNext} from './trails.mjs';
import {strideOptions} from './paired-routes.mjs';

const sameRow=(a,b,w)=>Math.floor(a/w)===Math.floor(b/w);

export function hintEvidence(id,level,board){
  // Use primeiro uma pista que o jogador consegue conferir sem completar a fase.
  // Só chamamos o movimento de obrigatório quando a regra local o demonstra.
  const {w}=level;
  if(id==='07'){
    const clues=Object.entries(level.c).map(([key,count])=>{
      const cell=+key;
      const {count:placed,open}=underpassClue(level,board.shapes,cell);
      return {cell,count,missing:count-placed,open,terms:underpassTerms(level,cell)};
    });
    return ({cell})=>{
      const c=clues.find(({terms,missing,open})=>open&&(missing===0||missing===open)&&terms.some(([i])=>i===cell));
      if(c) return {key:c.missing?'underpass-all':'underpass-full',at:c.cell,n:c.count};
    };
  }
  if(id==='30'){
    const fixed={...board.shapes,...level.givens}, all=beatPatterns(w);
    const rows=Array.from({length:level.h},(_,r)=>all.filter(p=>
      p.every((v,c)=>fixed[r*w+c]===undefined||fixed[r*w+c]===v)));
    const count=level.quotas.map((_,c)=>rows.filter((_,r)=>fixed[r*w+c]===0).length);
    return ({cell,value})=>{
      const c=cell%w,r=Math.floor(cell/w),row=rows[r];
      if(value===1&&count[c]===level.quotas[c]) return {key:'backbeat-column',col:c+1,n:count[c]};
      if(row?.length&&row.every(p=>p[c]===value))
        return {key:'backbeat-row',row:r+1};
    };
  }
  if(id==='06'){
    const graph=flowChannels(level);
    return ({cell,value})=>{
      if(graph[cell].length===1) return {key:'flow-only'};
      if(value===level.root&&level.clues[cell]===1) return {key:'flow-one'};
    };
  }
  if(id==='28'){
    const domains=tandemDomains(level,board.dots);
    return ({cell})=>{
      const row=domains.find(pairs=>pairs.some(pair=>pair.includes(cell)));
      if(row?.every(pair=>pair.includes(cell))) return {key:'tandem-local'};
    };
  }
  if(id==='04'){
    const counts=level.count.map((_,r)=>board.dots.filter(i=>Math.floor(i/w)===r).length);
    return ({cell})=>{
      const col=cell%w, row=Math.floor(cell/w);
      const possible=counts.filter((n,r)=>n<level.count[r]&&!level.blocks.includes(r*w+col));
      if(possible.length===1&&counts[row]<level.count[row]) return {key:'rigid-local',col:col+1};
    };
  }
  if(id==='11'||id==='23'){
    const path=[level.start??0,...board.dots];
    const options=id==='23'?strideOptions(level,path):trailNext(id,level,path);
    return ({cell})=>{
      if(options.length===1&&options[0]===cell)
        return {key:'path-only',at:path.at(-1)};
    };
  }
  if(id==='21'){
    return ({cell,value})=>{
      const row=Math.floor(cell/w),col=cell%w, fixed={...board.shapes,...level.givens};
      if(level.c[row]===0&&Object.keys(fixed).some(i=>sameRow(+i,cell,w)&&fixed[i]===value))
        return {key:'wave-row',row:row+1};
      if(level.c[w+col]===0&&Object.keys(fixed).some(i=>i%w===col&&fixed[i]===value))
        return {key:'wave-column',col:col+1};
    };
  }
  return ()=>undefined;
}
