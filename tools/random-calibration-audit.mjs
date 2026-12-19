import {games,difficulties,getLevel,newSession,won} from '../src/app/session.mjs';
import {pickCalibrated,randomCuts,scoreFits} from '../src/logic/random-bands.mjs';
import {quantiles} from './difficulty-bands.mjs';

const seeds=Number(process.argv.find(x=>x.startsWith('--seeds='))?.split('=')[1]??100);
if(!Number.isInteger(seeds)||seeds<2||seeds>1000)throw new Error('Use entre 2 e 1000 sementes por faixa');
const offsets=[0,170003];
const experiments=offsets.map(offset=>{
  const rows=games.map(game=>{
    const tiers=difficulties.map(difficulty=>{
      let attempts=0, maxAttempts=0, misses=0;
      const outcomes=[];
      const chosen=new Set();
      for(let i=0;i<seeds;i++){
        const initial=Math.imul(i+1+offset,2654435761)>>>0;
        const result=pickCalibrated(game,difficulty,initial,l=>won(game.id,l,newSession(l)));
        if(!result){misses++;continue;}
        const {seed,level,score,attempts:used}=result;
        const restored=getLevel(game.id+':'+difficulty+':'+seed);
        if(JSON.stringify(restored)!==JSON.stringify(level))throw new Error('Semente não reabriu o mesmo tabuleiro');
        if(!scoreFits(game.id,difficulty,score))throw new Error('Fase fora da faixa');
        chosen.add(JSON.stringify(level));
        attempts+=used;
        maxAttempts=Math.max(maxAttempts,used);
        outcomes.push(score);
      }
      return {difficulty,misses,unique:chosen.size,maxAttempts,averageAttempts:outcomes.length?attempts/outcomes.length:null,
        scores:outcomes.length?quantiles(outcomes):null};
    });
    return {id:game.id,name:game.title,cuts:randomCuts[game.id],tiers};
  });
  return {offset,rows};
});
const tiers=experiments.flatMap(e=>e.rows.flatMap(r=>r.tiers));
const misses=tiers.reduce((n,r)=>n+r.misses,0);
console.log(JSON.stringify({batches:offsets.length,seedsPerTier:seeds,requests:tiers.length*seeds,misses,
  maximumAttempts:Math.max(...tiers.map(r=>r.maxAttempts)),experiments},null,2));
if(misses)process.exitCode=1;
