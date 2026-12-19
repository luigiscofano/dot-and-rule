import {difficultyIndex, range, seeded, shuffle} from './generate.mjs';
import {search} from './search.mjs';

export const patternIds = ['19', '21', '26'];
const keyOf = (x,y,w) => y*w+x;
export const changes = row => row.slice(1).filter((n,i)=>n!==row[i]).length;
export const singletonSum = values => values.filter(x=>values.indexOf(x)===values.lastIndexOf(x)).reduce((a,b)=>a+b,0);
const lineCells = w => range(2*w).map(t=>range(w).map(i=>t<w?keyOf(i,t,w):keyOf(t-w,i,w)));
const digits = w => range(w).map(i=>i+1);
const permutations = xs => xs.length ? xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>i!==j)).map(t=>[x,...t])) : [[]];
const tupletCache = new Map();

function relations(id,l) {
  const {w,c} = l;
  if (id==='21') {
    const casesByClue=Array.from({length:w},()=>[]);
    for (const mask of range(2**w)) {
      const row=range(w).map(i=>(mask>>i)&1);
      casesByClue[changes(row)].push(row);
    }
    return lineCells(w).map((cells,i)=>[cells,casesByClue[c[i]]??[]]);
  }
  if (!tupletCache.has(w)) {
    const parts=digits(w), blocks=new Map();
    for (const a of parts) for (const b of parts) for (const c of parts) for (const d of parts) {
      if(a===b||a===c||d===b||d===c) continue;
      const tuple=[a,b,c,d], total=singletonSum(tuple);
      if(!blocks.has(total)) blocks.set(total,[]);
      blocks.get(total).push(tuple);
    }
    tupletCache.set(w,{lanes:permutations(parts),blocks});
  }
  const {lanes,blocks}=tupletCache.get(w);
  return [
    ...lineCells(w).map(cells=>[cells,lanes]),
    ...c.map(([y,x,n])=>[[keyOf(x,y,w),keyOf(x+1,y,w),keyOf(x,y+1,w),keyOf(x+1,y+1,w)],blocks.get(n)??[]]),
  ];
}

// Mantém só valores apoiados por pelo menos uma configuração de cada pista.
export function solveGrid(id,l,marks={},opts={}) {
  const allowed=id==='19'?digits(l.w):[0,1], rules=relations(id,l);
  const domain=range(l.w*l.w).map(i=>{
    if(Object.hasOwn(marks,i)&&Object.hasOwn(l.givens,i)&&marks[i]!==l.givens[i]) return [];
    const value=l.givens[i]??marks[i];
    return value===undefined?allowed:allowed.includes(value)?[value]:[];
  });
  return search(domain,ds=>{
    if(ds.some(d=>!d.length)) return false;
    let changed;
    do {
      changed=false;
      for(const [cells,tuples] of rules){
        const possible=tuples.filter(xs=>cells.every((cell,i)=>ds[cell].includes(xs[i])));
        if(!possible.length) return false;
        for(let i=0;i<cells.length;i++){
          const cell=cells[i], keep=ds[cell].filter(x=>possible.some(xs=>xs[i]===x));
          if(keep.length<ds[cell].length){ds[cell]=keep;changed=true;}
        }
      }
    } while(changed);
    return true;
  },opts);
}

export function trackCells(w,direction) {
  if (!Number.isInteger(direction)||direction<0||direction>=3*w) return [];
  if (direction<w) return range(w).map(y=>keyOf(direction,y,w));
  if (direction<2*w) return range(w).map(x=>keyOf(x,direction-w,w));
  const start=direction-2*w;
  return range(w-start).map(i=>keyOf(start+i,w-1-i,w));
}

export function trackDots(l, active) {
  const values=[...l.v];
  for (const i of new Set(active))
    for(const cell of trackCells(l.w,l.g[i])) values[cell]^=1;
  return values;
}

export function solveTracks(l) {
  const paths=l.g.map(direction=>trackCells(l.w,direction));
  const mask=l.g.length, base=2**mask;
  const equations=l.v.map((v,i)=>paths.reduce((sum,p,j)=>sum+(p.includes(i)?2**j:0),0)+(1-v)*base);
  const pivots=[];
  // Eliminar uma equação de outra equivale a cancelar inversões em comum.
  for(let col=0;col<mask;col++){
    const pivot=equations.findIndex((x,i)=>i>=pivots.length && (x&(1<<col)));
    if(pivot<0) continue;
    const dest=pivots.length;
    [equations[pivot],equations[dest]]=[equations[dest],equations[pivot]];
    for(let i=0;i<equations.length;i++) if(i!==dest&&(equations[i]&(1<<col))) equations[i]^=equations[dest];
    pivots.push(col);
  }
  const consistent=!equations.some(n=>n===base);
  return {consistent,rank:pivots.length,count:consistent?2**(mask-pivots.length):0,
    solution:consistent?pivots.filter((_,i)=>Boolean(equations[i]&base)):null};
}

export function patternStatus(id,l,board) {
  if(id==='26') return trackDots(l,board.dots).every(Boolean)?'complete':'pending';
  const solved=solveGrid(id,l,board.shapes,{limit:1,budget:6000});
  if(!solved.solutions.length) return solved.exhaustive?'conflict':'pending';
  const filled=range(l.w*l.w).every(i=>Object.hasOwn(l.givens,i)||Object.hasOwn(board.shapes,i));
  return filled?'complete':'pending';
}

export function patternHint(id,l,board) {
  if(id==='26'){
    const remaining=trackDots(l,board.dots);
    const paths=l.g.map(d=>trackCells(l.w,d));
    return remaining.some((v,i)=>!v&&paths.filter(p=>p.includes(i)).length===1)?'pattern-26-single':'pattern-26-parity';
  }
  if(patternStatus(id,l,board)==='conflict') return 'pattern-'+id+'-conflict';
  if(id==='19') return l.c.some(([y,x])=>{
    const a=y*l.w+x, d={...l.givens,...board.shapes};
    return [a,a+1,a+l.w,a+l.w+1].filter(i=>Object.hasOwn(d,i)).length>=2;
  })?'pattern-19-single':'pattern-19-line';
  return l.c.some(n=>n===0||n===l.w-1)?'pattern-21-extreme':'pattern-21-parity';
}

function makeGrid(id,rank,random,options) {
  const w=options.width??(id==='19'?[3,4,5]:[3,5,7])[rank];
  let values,c;
  if(id==='19'){
    const rows=shuffle(range(w),random),cols=shuffle(range(w),random),numbers=shuffle(digits(w),random);
    values=rows.flatMap(y=>cols.map(x=>numbers[(y+x)%w]));
    const windows=range(w-1).flatMap(y=>range(w-1).map(x=>[y,x]));
    c=shuffle(windows,random).slice(0,options.clues??[2,5,10][rank]).map(([y,x])=>{
      const a=keyOf(x,y,w);
      return [y,x,singletonSum([a,a+1,a+w,a+w+1].map(i=>values[i]))];
    });
  }else{
    values=range(w*w).map(()=>random(2));
    c=lineCells(w).map(line=>changes(line.map(i=>values[i])));
  }
  const givens=Object.fromEntries(values.map((x,i)=>[i,x])), l={w,c,givens};
  let removed=0;
  const required=options.open??(id==='19'?[4,8,15]:[4,12,23])[rank];
  for(const i of shuffle(range(w*w),random)){
    delete givens[i];
    const r=solveGrid(id,l,{}, {budget:18000});
    if(!r.exhaustive||r.solutions.length!==1) givens[i]=values[i];
    else if(++removed===required) break;
  }
  const final=solveGrid(id,l);
  return removed<required ? null : {level:l,assessment:{unique:true,open:removed,nodes:final.nodes,deductions:final.deductions}};
}

function makeTracks(rank,random,options) {
  const w=options.width??[3,5,7][rank], desired=options.tracks??[4,8,13][rank], g=[];
  const v=Array(w*w).fill(1);
  for(const d of shuffle(range(3*w),random)){
    const candidate=[...g,d];
    if(solveTracks({w,g:candidate,v}).rank===candidate.length) g.push(d);
    if(g.length===desired) break;
  }
  if(g.length!==desired) return null;
  g.sort((a,b)=>a-b);
  const active=shuffle(range(g.length),random).slice(0, Math.max(2,1+random(g.length)));
  const level={w,g,v:trackDots({w,g,v},active)};
  return {level,assessment:{unique:true,switches:g.length,rank:solveTracks(level).rank}};
}

export function generatePattern(id,seed,difficulty,options={}) {
  if(!patternIds.includes(id)) throw new RangeError('Unknown pattern');
  const rank=difficultyIndex(difficulty), random=seeded(seed);
  for(let trial=0;trial<30;trial++){
    const result=id==='26'?makeTracks(rank,random,options):makeGrid(id,rank,random,options);
    if(result) return result;
  }
  throw new Error('No validated board for this seed');
}
