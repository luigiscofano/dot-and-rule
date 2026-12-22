import {readFileSync,writeFileSync} from 'node:fs';
import {games,getLevel,campaignKey,newSession,won} from '../src/app/session.mjs';
import {legacyDailyPuzzle,dailyArchiveStart,dailyV3Start} from '../src/app/daily-menu.mjs';
import {randomCuts,evaluateCandidate} from '../src/logic/random-bands.mjs';
import {dailyFingerprint} from './daily-fingerprint.mjs';
import {measure,compare} from './campaign-metrics.mjs';
import {scheduleSeed} from './daily-schedule.mjs';

const opts=Object.fromEntries(process.argv.slice(2).map(s=>s.replace(/^--/,'').split('=')));
const ledger=JSON.parse(readFileSync(opts.ledger??'data/daily-bootstrap.json'));
const bands=['easy','medium','hard','expert'];
const counts=[13,13,12,12];
const chosen={};
for(const game of games.filter(g=>!opts.game||g.id===opts.game)){
  const {id}=game;
  const occupied=new Set(Object.values(ledger.games[id]).map(x=>dailyFingerprint(id,x.level)));
  for(let time=Date.parse(dailyArchiveStart);time<Date.parse(dailyV3Start);time+=86_400_000)
    occupied.add(dailyFingerprint(id,getLevel(legacyDailyPuzzle(new Date(time),id).key)));
  const anchors=Array.from({length:10},(_,i)=>{
    const number=i+1,level=getLevel(campaignKey(id,number));
    occupied.add(dailyFingerprint(id,level));
    return {number,measure:measure(id,level)};
  });
  const cuts=randomCuts[id];
  const anchorBand=(a)=>a.measure[0]<=cuts[0]?0:a.measure[0]<=cuts[1]?1:2;
  let number=11;
  chosen[id]=bands.flatMap((difficulty,index)=>{
    const fixed=anchors.filter(a=>anchorBand(a)===index);
    const need=counts[index]-fixed.length, candidates=[];
    if(need<0)throw new Error(game.title+': âncoras demais na faixa '+difficulty);
    const seenScores=new Set(fixed.map(x=>x.measure.join(',')));
    for(let n=0;n<1500&&candidates.length<need*2;n++){
      const c=evaluateCandidate(game,difficulty,scheduleSeed('campaign-50/'+id+'/'+difficulty+'/'+n),
        level=>won(id,level,newSession(level)));
      if(!c)continue;
      const sig=dailyFingerprint(id,c.level), score=measure(id,c.level,c.score,c.campaignPressure);
      if(occupied.has(sig)||seenScores.has(score.join(',')))continue;
      if(index===3&&compare(score,anchors.map(a=>a.measure).sort(compare).at(-1))<=0)continue;
      occupied.add(sig);seenScores.add(score.join(','));
      candidates.push({data:c.level,measure:score});
    }
    if(candidates.length<need)throw new Error(game.title+' / '+difficulty+': '+candidates.length+' de '+need);
    candidates.sort((a,b)=>compare(a.measure,b.measure));
    const spread=Array.from({length:need},(_,i)=>candidates[Math.round(i*(candidates.length-1)/Math.max(1,need-1))]);
    const ranked=[...fixed,...spread].sort((a,b)=>compare(a.measure,b.measure));
    if(ranked.some((row,i)=>i&&compare(ranked[i-1].measure,row.measure)>=0))
      throw new Error(game.title+' / '+difficulty+': empate entre fases existentes.');
    return ranked.map(({number:existing,data})=>({number:existing??number++,difficulty,...(data?{data}:{})}));
  });
  console.error(game.title,chosen[id].length);
}
if(opts.out)writeFileSync(opts.out,'// Gerado por tools/build-campaign-expansion.mjs.\nexport const campaignExpansion='+JSON.stringify(chosen)+';\n');
