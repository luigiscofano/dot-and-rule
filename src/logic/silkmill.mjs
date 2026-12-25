// Tear: cada célula conecta as entradas norte/oeste às saídas sul/leste.
// Símbolos: círculo=1, triângulo=2, quadrado=3. Peças: cruz=1, curva=2, losango=3.
const VALUES = [1, 2, 3];
const BIT = [0, 1, 2, 4];
const values = mask => VALUES.filter(v => mask & BIT[v]);
const single = mask => mask === 1 || mask === 2 || mask === 4;
const valueOf = mask => values(mask)[0];

export function silkMillTile(north, west, tile) {
  if (!VALUES.includes(north) || !VALUES.includes(west)) return null;
  if (north === west) return tile === 3 ? [north % 3 + 1, north % 3 + 1] : null;
  if (tile === 1) return [north, west];
  if (tile === 2) return [west, north];
  return null;
}

// A tabela é a relação completa da regra. Restringir as cinco variáveis
// simultaneamente permite deduzir a partir de qualquer margem, inclusive de trás.
const TUPLES = [];
for (const n of VALUES) for (const w of VALUES) for (const t of VALUES) {
  const result = silkMillTile(n, w, t);
  if (result) TUPLES.push([n, w, ...result, t].map(v => BIT[v]));
}

function normalize(level) {
  const {w, h, inp, out, givens = {}} = level;
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 ||
    inp?.length !== w + h || out?.length !== w + h ||
    [...inp, ...out].some(v => !VALUES.includes(v))) return null;
  return {w,h,inp,out,givens};
}

function build(level, moves) {
  const model = normalize(level);
  if (!model) return null;
  const {w,h,inp,out,givens}=model, count=w*h;
  const v = (r,c) => count + r*w+c;
  const b = count+(h+1)*w;
  const x = (r,c) => b + r*(w+1)+c;
  const domains = Array(b+h*(w+1)).fill(7);
  const cells = Array.from({length:count},(_,i)=>{
    const r=Math.floor(i/w),c=i%w;
    return [v(r,c),x(r,c),v(r+1,c),x(r,c+1),i];
  });
  for(let c=0;c<w;c++){domains[v(0,c)]=BIT[inp[c]]; domains[v(h,c)]=BIT[out[c]];}
  for(let r=0;r<h;r++){domains[x(r,0)]=BIT[inp[w+r]]; domains[x(r,w)]=BIT[out[w+r]];}
  for (const [i, value] of Object.entries(givens)) {
    if(!Number.isInteger(+i)||+i<0||+i>=count||!VALUES.includes(value)) return null;
    domains[i]=BIT[value];
  }
  for (const [i, value] of Object.entries(moves)) {
    if(value===0||value===undefined||value===null) continue;
    if(!Number.isInteger(+i)||+i<0||+i>=count||!VALUES.includes(value)) return null;
    domains[i]&=BIT[value];
  }
  return {domains,cells,count};
}

function propagate(domains, cells, stats, reasons) {
  let changed;
  do {
    changed=false;
    for(let i=0;i<cells.length;i++){
      const cell=cells[i], supports=[0,0,0,0,0];
      for (const row of TUPLES) {
        if (cell.every((id,j)=>domains[id]&row[j]))
          row.forEach((mask,j)=>{supports[j]|=mask;});
      }
      if(supports[0]===0) return false;
      for(let j=0;j<5;j++){
        const id=cell[j], next=supports[j], prev=domains[id];
        if(prev!==next){
          if(reasons && j===4 && single(next) && !single(prev)){
            const incoming=cell.slice(0,2).map(k=>domains[k]);
            const outgoing=cell.slice(2,4).map(k=>domains[k]);
            reasons.set(id,{
              cell:id,tile:valueOf(next),
              code:incoming.every(single)&&incoming[0]===incoming[1]?'silk-equal-input':
                outgoing.every(single)&&outgoing[0]===outgoing[1]?'silk-equal-output':'silk-wire-constraint',
              incoming:incoming.map(m=>single(m)?valueOf(m):null),
              outgoing:outgoing.map(m=>single(m)?valueOf(m):null),
            });
          }
          domains[id]=next;
          stats.deductions+=values(prev).length-values(next).length;
          changed=true;
        }
      }
    }
    stats.passes=(stats.passes??0)+1;
  }while(changed);
  return true;
}

export function solveSilkMill(level, moves={}, {limit=2,budget=100000}={}) {
  const model=build(level,moves), solutions=[];
  let nodes=0, branches=0, exhausted=false;
  const stats={deductions:0,passes:0};
  if(!model) return {solutions,nodes,branches,...stats,exhaustive:true};
  const {domains,cells,count}=model;
  function visit(dom) {
    if(exhausted||solutions.length>=limit)return;
    if(++nodes>budget){exhausted=true;return;}
    if(dom.some(x=>!x)||!propagate(dom,cells,stats)) return;
    let choice=-1;
    for(let i=0;i<count;i++)if(!single(dom[i])&&(choice<0||values(dom[i]).length<values(dom[choice]).length))choice=i;
    if(choice<0){solutions.push(dom.slice(0,count).map(valueOf));return;}
    branches++;
    for(const choiceValue of values(dom[choice])){
      const next=dom.slice();next[choice]=BIT[choiceValue];visit(next);
    }
  }
  visit(domains.slice());
  return {solutions,nodes,branches,...stats,exhaustive:!exhausted&&solutions.length<limit};
}

// Simulação parcial: nunca adivinha um fio quando a entrada ainda é desconhecida.
export function silkMillFlow(level,moves={}) {
  const model=normalize(level);
  if(!model)return {cells:[],bottom:[],right:[],conflicts:[]};
  const {w,h,inp,out,givens}=model, top=inp.slice(0,w), right=[], cells=[], conflicts=[];
  for(let r=0;r<h;r++){
    let west=inp[w+r];
    for(let c=0;c<w;c++){
      const i=r*w+c,north=top[c],tile=givens[i]??moves[i]??0;
      const result=silkMillTile(north,west,tile);
      const conflict=Boolean(tile&&north&&west&&!result) ||
        Boolean(givens[i]&&moves[i]&&givens[i]!==moves[i]);
      if(conflict)conflicts.push(i);
      cells.push({north,west,south:result?.[0]??null,east:result?.[1]??null,tile,conflict});
      [top[c],west]=result??[null,null];
    }
    right.push(west);
    if(west&&west!==out[w+r])conflicts.push((r+1)*w-1);
  }
  for(let c=0;c<w;c++)if(top[c]&&top[c]!==out[c])conflicts.push((h-1)*w+c);
  return {cells,bottom:top,right,conflicts:[...new Set(conflicts)]};
}

export function silkMillVictory(level,moves={}) {
  const model=normalize(level);
  if(!model) return false;
  const {w,h,out,givens}=model;
  if(!Array.from({length:w*h},(_,i)=>givens[i]??moves[i]).every(v=>VALUES.includes(v)))return false;
  const flow=silkMillFlow(level,moves);
  return !flow.conflicts.length&&[...flow.bottom,...flow.right].every((v,i)=>v===out[i]);
}

export function silkMillDeduction(level,moves={}, {localOnly=false,budget=100000}={}) {
  const model=build(level,moves), flow=silkMillFlow(level,moves);
  if(!model||model.domains.some(x=>!x))return {code:'silk-fixed-conflict'};
  if(flow.conflicts.length)return {code:'silk-flow-conflict',cells:flow.conflicts};
  const reasons=new Map(), domains=model.domains.slice();
  if(!propagate(domains,model.cells,{deductions:0},reasons))return {code:'silk-border-conflict'};
  if(reasons.size)return reasons.values().next().value;
  if(localOnly)return {code:'silk-wire-constraint'};
  const result=solveSilkMill(level,moves,{limit:2,budget});
  if(result.exhaustive&&!result.solutions.length)return {code:'silk-border-conflict'};
  if(!result.solutions.length)return {code:'silk-wire-constraint'};
  for(let i=0;i<model.count;i++){
    if(single(domains[i]))continue;
    const tile=result.solutions[0][i];
    const alternatives=values(domains[i]).filter(v=>v!==tile);
    if(alternatives.every(value=>{
      const proof=solveSilkMill(level,{...moves,[i]:value},{limit:1,budget});
      return proof.exhaustive&&!proof.solutions.length;
    }))return {code:'silk-global-constraint',cell:i,tile};
  }
  return {code:'silk-wire-constraint'};
}
export const silkMillHint=(level,moves,options)=>silkMillDeduction(level,moves,options).code;

function rng(seed){
  let s=Number(seed)>>>0;
  return ()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};
}
const randomInt=(random,n)=>Math.floor(random()*n);
function shuffled(random,array){
  const copy=array.slice();
  for(let i=copy.length-1;i>0;i--){const j=randomInt(random,i+1);[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
export const SILK_SIZES={easy:[3,3],medium:[4,3],hard:[4,4],expert:[5,4],extreme:[5,5]};

export function generateSilkMill(seed,difficulty='medium') {
  const [w,h]=SILK_SIZES[difficulty]??SILK_SIZES.medium,random=rng(seed),count=w*h;
  const inp=Array.from({length:w+h},()=>randomInt(random,3)+1),top=inp.slice(0,w),right=[],solution=[];
  for(let r=0;r<h;r++){
    let west=inp[w+r];
    for(let c=0;c<w;c++){
      const north=top[c],tile=north===west?3:randomInt(random,2)+1;
      solution.push(tile);
      [top[c],west]=silkMillTile(north,west,tile);
    }
    right.push(west);
  }
  const level={w,h,inp,out:[...top,...right],givens:{},solution,kind:'silkmill'};
  const shuffledCells=shuffled(random,Array.from({length:count},(_,i)=>i));
  // Adiciona somente pistas que distinguem a solução original de uma alternativa real.
  for(let attempt=0;attempt<count;attempt++){
    const proof=solveSilkMill(level,{}, {budget:10000});
    if(proof.exhaustive&&proof.solutions.length===1)break;
    const alternative=proof.solutions.find(s=>s.some((v,i)=>v!==solution[i]));
    const i=shuffledCells.find(i=>level.givens[i]===undefined&&(!alternative||alternative[i]!==solution[i]));
    if(i===undefined)break;
    level.givens[i]=solution[i];
  }
  const minimumFixed=difficulty==='easy'?1:0;
  if(Object.keys(level.givens).length<minimumFixed){
    const i=shuffledCells.find(i=>level.givens[i]===undefined);
    level.givens[i]=solution[i];
  }
  return level;
}

// Canonicaliza renomeação cíclica dos símbolos e transposição do tear
// (trocar norte/oeste e sul/leste deixa as três peças equivalentes).
function canonical(level,includeGivens,includeSolution){
  const {w,h,inp,out,givens={},solution}=level;
  const candidates=[];
  for(const transpose of [false,true]){
    const width=transpose?h:w,height=transpose?w:h;
    const map=i=>transpose?(i%w)*h+Math.floor(i/w):i;
    for(let shift=0;shift<3;shift++){
      const cycle=v=>(v-1+shift)%3+1;
      const edges=a=>(transpose?[...a.slice(w),...a.slice(0,w)]:a).map(cycle);
      const fixed=includeGivens?Object.entries(givens).map(([i,v])=>[map(+i),v]).sort((a,b)=>a[0]-b[0]):[];
      const s=includeSolution&&solution?Array(w*h):[];
      if(s.length)solution.forEach((v,i)=>s[map(i)]=v);
      candidates.push(JSON.stringify([width,height,edges(inp),edges(out),fixed,s]));
    }
  }
  return candidates.sort()[0];
}
export const silkMillFingerprint=level=>canonical(level,true,false);
export function silkMillSolutionFingerprint(level) {
  const {w,h,solution}=level;
  if(!solution)return '';
  const transposed=Array(w*h);
  solution.forEach((v,i)=>{transposed[(i%w)*h+Math.floor(i/w)]=v;});
  return [JSON.stringify([w,h,solution]),JSON.stringify([h,w,transposed])].sort()[0];
}

export function silkMillEvidence(level) {
  const proof=solveSilkMill(level), moves={}, steps=[];
  for(let i=0;i<level.w*level.h;i++){
    const hint=silkMillDeduction(level,moves);
    if(hint.cell===undefined)break;
    moves[hint.cell]=hint.tile; steps.push(hint.code);
  }
  const fixed=Object.keys(level.givens).length, global=steps.filter(s=>s==='silk-global-constraint').length;
  const local=steps.length-global, open=level.w*level.h-fixed;
  return {unique:proof.exhaustive&&proof.solutions.length===1, solved:silkMillVictory(level,moves),
    nodes:proof.nodes,branches:proof.branches,deductions:proof.deductions,passes:proof.passes,
    fixed,open,local,global,score:level.w*level.h*100000000+global*1000000+open*10000+Math.min(99,proof.branches)*100+Math.min(99,proof.passes)};
}
