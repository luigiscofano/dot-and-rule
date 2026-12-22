import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {games,newSession,won,hint} from '../src/app/session.mjs';
import {campaign} from '../src/app/campaign.mjs';
import {legacyDailyPuzzle,dailyArchiveStart,dailyV3Start} from '../src/app/daily-menu.mjs';
import {getLevel} from '../src/app/session.mjs';
import {puzzleProof} from '../src/logic/expert-profile.mjs';
import {solveInflow} from '../src/logic/inflow.mjs';
import {scoreFits} from '../src/logic/random-bands.mjs';
import {dailyFingerprint} from './daily-fingerprint.mjs';
import {measure,compare} from './campaign-metrics.mjs';

const path=process.argv[2]??'../src/app/campaign-expansion.mjs';
const {campaignExpansion}=await import(path);
const ledger=JSON.parse(readFileSync(process.argv[3]??'data/daily-bootstrap.json'));
const gameResults=[];
for(const {id,title} of games){
  const levels=campaignExpansion[id];
  const original=campaign.find(x=>x.id===id).levels;
  assert.equal(levels?.length,50,title);
  assert.deepEqual(levels.map(x=>x.number).sort((a,b)=>a-b),Array.from({length:50},(_,i)=>i+1),title);
  const seen=new Set(Object.values(ledger.games[id]).map(x=>dailyFingerprint(id,x.level)));
  for(let t=Date.parse(dailyArchiveStart);t<Date.parse(dailyV3Start);t+=86_400_000)
    seen.add(dailyFingerprint(id,getLevel(legacyDailyPuzzle(new Date(t),id).key)));
  let previous;
  const issues=[];
  for(const [i,entry] of levels.entries()){
    const {number,difficulty,data}=entry;
    assert.equal(difficulty,i<13?'easy':i<26?'medium':i<38?'hard':'expert',title);
    assert.equal(data===undefined,number<=10,title);
    const level=data??original[number-1].data;
    const s=newSession(level),signature=dailyFingerprint(id,level);
    assert(!seen.has(signature),title+' / '+(i+1)+': tabuleiro repetido.');
    seen.add(signature);
    assert(!won(id,level,s),title+' / '+(i+1)+': já começa resolvido.');
    // As cinco exceções já faziam parte da campanha e não foram alteradas.
    if(id==='06'&&number<=10){
      const proof=solveInflow(level,{limit:2,budget:1000000});
      const expected=[2,4,6,8,10].includes(number)?2:1;
      assert.equal(proof.solutions.length,expected,title+' / âncora '+number);
      assert.equal(proof.exhausted,false,title+' / âncora '+number);
      if(expected===2)console.log(title+' / âncora '+number+': duas soluções preservadas.');
    }else assert(puzzleProof(id,level).unique,title+' / '+(i+1)+': solução única não demonstrada.');
    if(!hint(id,level,s))issues.push('sem dica inicial em '+(i+1));
    const m=measure(id,level);
    assert(scoreFits(id,difficulty,m[0]),title+' / '+(i+1)+': fora da faixa.');
    if(previous&&compare(previous,m)>=0)issues.push('progressão '+i+' → '+(i+1));
    previous=m;
  }
  gameResults.push({id,title,issues});
  console.log(title,issues.length?issues:'50 OK');
}
if(gameResults.some(g=>g.issues.length))process.exitCode=1;
