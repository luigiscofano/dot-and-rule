import {solveTrail,trailHint,trailNext} from './trails.mjs';
import {halfwayOptions,midpoint,solveHalfway,solveStride,strideOptions} from './paired-routes.mjs';

// Um ramo incerto não é contradição: o orçamento só autoriza excluir
// caminhos cuja busca terminou sem nenhuma solução.
function excludes(result){
  return result.exhaustive&&result.solutions.length===0;
}

function probe(prefix,options,solve){
  if(!options.length) return 'dead-end';
  let rejected=0;
  for(const option of options){
    if(excludes(solve([...prefix,option]))) rejected++;
  }
  if(rejected===options.length) return 'dead-end';
  return rejected>0?'choice':options.length===1?'single':'strategy';
}

export function routeHint(id,level,dots){
  const prefix=[level.start??0,...dots];
  const isStride=id==='23';
  const options=isStride?strideOptions(level,prefix):trailNext(id,level,prefix);
  const solve=isStride
    ? path=>solveStride(level,path.slice(1),{limit:1,budget:3000})
    : path=>solveTrail(id,level,path.slice(1),{limit:1,budget:3000});
  const result=probe(prefix,options,solve);
  if(result==='dead-end') return 'route-'+id+'-blocked';
  if(result==='choice') return 'route-'+id+'-compare';
  if(isStride) return result==='single'?'stride-single':'stride-future';
  return trailHint(id,level,dots);
}

export function midpointHint(level,shapes){
  const pairs=Object.entries(shapes).map(([a,b])=>[+a,b]);
  const solve=choices=>solveHalfway(level,choices,{limit:1,budget:3000});
  if(excludes(solve(pairs))) return 'halfway-conflict';
  const filled=new Set(pairs.map(([a])=>a)), hollow=new Set(pairs.map(([,b])=>b));
  const used=new Set(pairs.map(([a,b])=>midpoint(a,b,level.w).join(',')));
  for(const a of level.solid){
    if(filled.has(a)) continue;
    const options=halfwayOptions(level,a).filter(({b,diamond})=>!hollow.has(b)&&!used.has(level.c[diamond].join(',')));
    if(options.length===1) return 'halfway-single-free';
    if(options.some(({b})=>excludes(solve([...pairs,[a,b]])))) return 'halfway-compare';
  }
  return 'halfway-center';
}
