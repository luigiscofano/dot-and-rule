import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dailyFromKey,dailyPuzzle,rememberSession,resumeCandidateKeys} from '../src/app/daily-menu.mjs';
import {catalogNumbers,entranceCopy,gameMenu} from '../src/app/entrance.mjs';
import {campaignKey,campaignRevision,games,getLevel,newSession,readSave,writeSave} from '../src/app/session.mjs';

test('a virada do desafio diário é compartilhada em UTC, não no horário local',()=>{
  const after=dailyPuzzle(new Date('2027-01-01T00:00:00.000Z'));
  assert.equal(after.date,'2027-01-01');
  assert.deepEqual(dailyPuzzle(new Date('2026-12-31T21:00:00-03:00')),after);
  assert.notEqual(dailyPuzzle(new Date('2026-12-31T23:59:59.999Z')).id,after.id);
  assert.deepEqual(dailyFromKey(after.key),after);
  assert.equal(dailyFromKey('11:daily:'+after.date),null);
  assert.equal(dailyFromKey('28:daily:2027-02-30'),null);
});

test('a rotação visita todos os jogos ativos e só usa tabuleiros da campanha',()=>{
  const start=Date.parse('2027-01-01T00:00:00Z'), seen=new Set();
  for(let index=0;index<6*games.length;index++){
    const daily=dailyPuzzle(new Date(start+index*86_400_000));
    const campaign=campaignKey(daily.id,daily.phase);
    assert.ok(games.some(({id})=>id===daily.id));
    assert.equal(getLevel(daily.key),getLevel(campaign));
    assert.equal(campaignRevision(daily.key),campaignRevision(campaign));
    seen.add(campaign);
  }
  assert.equal(seen.size,games.length*6);
});

test('retomada preserva a fase aleatória exata e não mistura sessão diária com campanha',()=>{
  const daily=dailyPuzzle(new Date('2027-01-01T12:00:00Z'));
  const campaign=campaignKey(daily.id,daily.phase);
  const seeded='28:easy:17';
  let data;
  const storage={getItem:()=>data,setItem:(_,value)=>{data=value;}};
  const state=readSave(storage);
  state.active=seeded;
  for(const key of [daily.key,campaign,seeded]){
    const session={...newSession(getLevel(key)),campaignRevision:campaignRevision(key)};
    if(key!==campaign) session.undo.push(session.board);
    state.sessions[key]=session;
    rememberSession(state,key);
  }
  state.completed[daily.key]='assisted';
  assert.ok(writeSave(storage,state));
  const restored=readSave(storage);
  assert.equal(restored.active,seeded);
  assert.equal(restored.completed[daily.key],'assisted');
  assert.equal(restored.completed[campaign],undefined);
  assert.deepEqual(restored.sessions[seeded],state.sessions[seeded]);
  assert.deepEqual(resumeCandidateKeys(restored),[seeded,daily.key]);
});

test('o destaque oferece só uma ação principal e mantém o diário acessível',()=>{
  const groups=['position','lines','patterns'];
  const daily={key:'daily',id:'28',title:'Tandem'};
  const resume={key:'resume',id:'25',title:'Slantwise',detail:'Fase 3'};
  for(let language=0;language<4;language++){
    const render=resume=>gameMenu({groups,games,numbers:catalogNumbers(groups,games),
      action:(id,text)=>`<button data-action="${id}">${text}</button>`,
      completed:()=>0,t:key=>entranceCopy(key,language)??key,language,daily,resume});
    assert.equal((render().match(/data-action="open-daily"/g)??[]).length,1);
    assert.equal((render(resume).match(/data-action="open-daily"/g)??[]).length,1);
    assert.equal((render(resume).match(/data-action="resume-puzzle"/g)??[]).length,1);
    assert.doesNotMatch(render(daily),/data-action="open-daily"/);
  }
});
