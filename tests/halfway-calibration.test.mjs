import assert from 'node:assert/strict';
import test from 'node:test';
import {campaignLevels,originalCampaignEntry} from '../src/app/campaign-order.mjs';
import {campaignRevision,getLevel,newSession,won,hint,chooseCell,readSave,writeSave} from '../src/app/session.mjs';
import {solveHalfway} from '../src/logic/paired-routes.mjs';
import {halfwayDeductionProfile} from '../tools/halfway-deduction-profile.mjs';
import {measure,compare} from '../tools/campaign-metrics.mjs';
import {printablePhase} from '../src/app/print-phase.mjs';

function symmetryKey(level){
  const signatures=[];
  for(const reflect of [false,true])for(let spin=0;spin<4;spin++){
    const xy=(x,y,m)=>{
      if(reflect)x=m-x;
      for(let r=0;r<spin;r++)[x,y]=[m-y,x];
      return [x,y];
    };
    const cells=list=>list.map(n=>{const [x,y]=xy(n%level.w,Math.floor(n/level.w),level.w-1);return y*level.w+x;}).sort((a,b)=>a-b);
    const diamonds=level.c.map(([x,y])=>xy(x,y,2*level.w-2)).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
    signatures.push(JSON.stringify([level.w,cells(level.solid),cells(level.hollow),diamonds]));
    signatures.push(JSON.stringify([level.w,cells(level.hollow),cells(level.solid),diamonds]));
  }
  return signatures.sort()[0];
}
test('Halfway tem 100 mapas distintos, solúveis por dedução e progressivos com menor carga',()=>{
  const levels=campaignLevels('24'),seen=new Set();
  assert.equal(levels.length,100);
  const previous=levels.map(e=>originalCampaignEntry('24',e.number).data),now=levels.map(e=>e.data);
  const score=level=>measure('24',level)[0];
  for(const [i,entry] of levels.entries()){
    const key='24:'+entry.number,level=entry.data,proof=solveHalfway(level);
    assert.equal(proof.exhaustive,true,key);assert.equal(proof.solutions.length,1,key);
    const logic=halfwayDeductionProfile(level);
    assert.ok(logic.solved,key);assert.equal(logic.steps,level.solid.length,key);
    assert.equal(logic.comparisons,0,key);
    assert.ok(level.w<=8&&level.solid.length<=12&&logic.candidates<=29,key);
    assert.ok(!seen.has(symmetryKey(level)),key);seen.add(symmetryKey(level));
    assert.equal(entry.difficulty,i<10?'easy':i<25?'medium':i<50?'hard':i<75?'expert':'extreme');
    if(i)assert.ok(compare(measure('24',now[i-1]),measure('24',level))<0,key);
    const state=newSession(level);
    assert.ok(!won('24',level,state));assert.ok(hint('24',level,state));
    for(const cell of proof.solutions[0].flat())assert.equal(chooseCell('24',level,state,cell),null,key);
    assert.ok(won('24',level,state),key);
    for(let i=0;i<4;i++)assert.equal((printablePhase(key,level,i).match(/<svg /g)??[]).length,2,key);
  }
  for(const [start,end] of [[0,10],[10,25],[25,50],[50,75],[75,100]]){
    const sum=xs=>xs.slice(start,end).reduce((total,l)=>total+score(l),0);
    if(start===0)assert.deepEqual(now.slice(start,end),previous.slice(start,end));
    else assert.ok(sum(now)<sum(previous));
  }
});
test('Revisão de Halfway guarda conclusão e limpa apenas rascunhos incompatíveis',()=>{
  const levels=campaignLevels('24'),kept=levels[0].number,changed=levels.at(-1).number;
  const a='24:'+kept,b='24:'+changed,previous=originalCampaignEntry('24',changed);
  assert.equal(campaignRevision(b),(previous.revision??1)+1);
  const oldSession={...newSession(previous.data),campaignRevision:previous.revision??1};
  oldSession.board.shapes[previous.data.solid[0]]=previous.data.hollow[0];
  const validSession={...newSession(getLevel(a)),campaignRevision:campaignRevision(a)};
  let raw=JSON.stringify({version:1,active:b,sessions:{[a]:validSession,[b]:oldSession},completed:{[a]:'assisted',[b]:'unassisted'},lastCampaign:{'24':changed}});
  const storage={getItem:()=>raw,setItem:(_,value)=>{raw=value;}};
  const save=readSave(storage);
  assert.equal(save.sessions[b],undefined);assert.deepEqual(save.sessions[a],validSession);
  assert.equal(save.completed[b],'unassisted');assert.equal(save.completed[a],'assisted');
  assert.equal(save.active,b);assert.equal(save.lastCampaign['24'],changed);
  writeSave(storage,save);assert.equal(readSave(storage).completed[b],'unassisted');
});
