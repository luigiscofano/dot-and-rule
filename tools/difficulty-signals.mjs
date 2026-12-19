import {solveRigid} from '../src/logic/rigid-line.mjs';
import {solveTrail,trailNext} from '../src/logic/trails.mjs';
import {flowChannels,solveInflow} from '../src/logic/inflow.mjs';
import {deductionWaves,solveDeduction} from '../src/logic/deductions.mjs';
import {solveHalfway,strideOptions} from '../src/logic/paired-routes.mjs';
import {solvePlacement} from '../src/logic/placement.mjs';
import {underpassTerms} from '../src/logic/covers.mjs';
import {halfwayMetrics,linkProfile,rectangleMetrics,seamMetrics,strideMetrics} from './link-difficulty.mjs';
import {rotate} from '../src/logic/rotation-prints.mjs';
import {solveTandem,tandemDomains} from '../src/logic/tandem.mjs';
import {solveSplitVote} from '../src/logic/split-vote.mjs';
import {solveGrid,trackCells} from '../src/logic/pattern-grids.mjs';

const entries=obj=>Object.keys(obj??{}).length;
const tileArea=l=>l.w*(l.h??l.w);
const sum=values=>values.reduce((a,b)=>a+b,0);
const maximum=values=>Math.max(0,...values);
const range=n=>Array.from({length:n},(_,i)=>i);
const coordinateSpread=(positions,w)=>new Set(positions.map(i=>Math.floor(i/w))).size;
const routeSignals=(id,l)=>{
  const {solutions,nodes}=solveTrail(id,l,[],{limit:1});
  const path=solutions[0]??[];
  const moves=path.slice(1).map((i,j)=>i-path[j]);
  const forks=sum(path.slice(0,-1).map((_,i)=>Math.max(0,trailNext(id,l,path.slice(0,i+1)).length-1)));
  const axes=moves.map(m=>Math.abs(m)%l.w===0);
  return {steps:moves.length,forks,turns:axes.slice(1).filter((axis,i)=>axis!==axes[i]).length,searchNodes:nodes};
};
const deduce=(id,l,open)=>{const {nodes,branches,deductions}=solveDeduction(id,l);return {open,...deductionWaves(id,l),deductions,branches,searchNodes:nodes};};
const place=(id,l)=>{
  const {nodes}=solvePlacement(id,l);
  return {width:l.w,supplied:l.g?.length??0,searchNodes:nodes};
};
const latin=(id,l)=>{
  const {nodes,deductions}=solveGrid(id,l);
  return {open:l.w*l.w-entries(l.givens),clues:entries(l.c),deductions,searchNodes:nodes};
};

// Não é nota de dificuldade humana. O primeiro sinal é carga do problema;
// os demais revelam dependências e escolhas que ele pode esconder.
export function signals(id,l){
  const n=tileArea(l);
  switch(id){
    case '01': return {comparisons:n,reflections:l.g.length,axisComplexity:['a','d'].includes(l.axis)?1:0,occupiedRows:coordinateSpread(l.g,l.w)};
    case '02': return {comparisons:n,overlaps:l.v[0].filter(i=>l.v[1].includes(i)).length,inkEntries:sum(l.v.map(v=>v.length))};
    case '03': return {grid:n,...deduce(id,l,n-entries(l.c)),hiddenDots:l.count};
    case '04': return {columns:l.w,free:n-l.blocks.length,levelChanges:l.d.filter(Boolean).length,searchNodes:solveRigid(l).nodes};
    case '05': return {...routeSignals(id,l),clues:entries(l.c)};
    case '06': {
      const graph=flowChannels(l), {links,nodes}=solveInflow(l);
      const depth=i=>i===l.root?0:1+depth(links[i]);
      return {open:n-1,unclued:n-1-entries(l.clues),branches:graph.filter(g=>g.length>=3).length,depth:maximum(range(n).map(depth)),searchNodes:nodes};
    }
    case '07': {
      const use=range(n).map(()=>0);
      for(const i of Object.keys(l.c)) for(const [c] of underpassTerms(l,+i)) use[c]++;
      return {open:n-entries(l.c),overlappingConstraints:use.filter(v=>v>1).length,clues:entries(l.c)};
    }
    case '08': return deduce(id,l,l.w*(l.w+1)/2-entries(l.givens));
    case '09': return {...place(id,l),missingClues:l.c.flat().filter(n=>n===null).length};
    case '10': return {comparisons:l.w*l.w*4,inkEntries:sum(l.prints.map(p=>p.length)),inkSpread:sum(l.prints.map(p=>coordinateSpread(p,l.w)))};
    case '11': return {...routeSignals(id,l),waypoints:l.stars.length};
    case '12': return {missingClues:12-entries(l.c),nonzero:Object.values(l.c).filter(Boolean).length,overlappingTargets:Object.values(l.c).filter(n=>n>1).length};
    case '13': return {pairs:n/2,clues:l.c.length,mixedClues:l.c.filter(c=>c[2]===1).length,...seamMetrics(l)};
    case '14': return {comparisons:l.w*l.w*4,missingClues:4*l.w-l.c.length,asymmetricMarks:sum(l.v.map(p=>p.filter(i=>!p.includes(rotate(i,l.w))).length))};
    case '15': return {positions:l.c.length,overlapCandidates:l.c.filter(i=>l.c.includes(rotate(i,l.w))).length,comparisons:n};
    case '16': return {...place(id,l),nonzero:l.c.filter(Boolean).length,distinctGaps:new Set(l.c).size};
    case '17': return {...place(id,l),clues:entries(l.c),nonzero:Object.values(l.c).filter(Boolean).length};
    case '18': return {...routeSignals(id,l),grid:n};
    case '19': return latin(id,l);
    case '20': return {pairs:l.w/2,pairChoices:sum(l.v.flatMap((a,i)=>l.v.slice(i+1).map(b=>+l.c.includes(a+b)))),repeatedTotals:l.c.length-new Set(l.c).size};
    case '21': return latin(id,l);
    case '22': return {rectangles:l.solid.length,...rectangleMetrics(l),grid:n};
    case '23': return {...strideMetrics(l),openingChoices:strideOptions(l,[l.start]).length};
    case '24': return {...halfwayMetrics(l),searchNodes:solveHalfway(l).nodes};
    case '25': return deduce(id,l,n);
    case '26': {
      const touch=range(n).map(()=>0);
      for(const d of l.g) for(const i of trackCells(l.w,d)) touch[i]++;
      return {tracks:l.g.length,intersections:touch.filter(v=>v>1).length,peak:maximum(touch)};
    }
    case '27': return {grid:n,...deduce(id,l,n-entries(l.c)),directions:new Set(Object.values(l.c).map(c=>c[0])).size};
    case '28': {
      const domains=tandemDomains(l,[]);
      return {undecided:domains.filter(d=>d.length>1).length,options:sum(domains.map(d=>d.length)),searchNodes:solveTandem(l,[],{limit:1}).nodes};
    }
    case '29': {
      const {nodes,deductions}=solveSplitVote(l);
      return {open:n-entries(l.givens),clues:entries(l.q),deductions,searchNodes:nodes};
    }
    default: throw new Error('Jogo ausente: '+id);
  }
}

// Combina volume e interferência. Usar apenas dentro do mesmo jogo.
export const perceptionScore={
  ...linkProfile,
  '01':x=>x.comparisons+2*x.reflections+5*x.axisComplexity+x.occupiedRows,
  '02':x=>x.comparisons+2*x.overlaps+x.inkEntries,
  '10':x=>2*x.comparisons+x.inkEntries+x.inkSpread,
  '05':x=>2*x.steps+x.forks+x.turns,
  '06':x=>x.open+2*x.unclued+x.branches+x.depth,
  '07':x=>2*x.open+x.overlappingConstraints,
  '11':x=>2*x.steps+x.forks+x.turns,
  '18':x=>2*x.steps+x.forks+x.turns,
  '03':x=>x.grid+4*x.hiddenDots+2*x.rounds+3*x.remaining,
  '08':x=>2*x.open+x.rounds+x.remaining,
  '25':x=>x.open+2*x.rounds,
  '27':x=>4*x.grid+4*x.rounds+x.remaining,
  '04':x=>2*x.columns+x.free+2*x.levelChanges,
  '09':x=>5*x.width-2*x.supplied+2*x.missingClues,
  '16':x=>4*x.width-2*x.supplied+x.nonzero+x.distinctGaps,
  '17':x=>x.width*x.width-x.clues+x.nonzero,

};
