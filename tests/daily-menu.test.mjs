import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dailyDifficulties,dailyFromKey,dailyPuzzle,dailyStreak} from '../src/app/daily-menu.mjs';
import {catalogNumbers,entranceCopy,gameMenu} from '../src/app/entrance.mjs';
import {campaignKey,campaignRevision,games,getLevel,newSession,readSave,won,writeSave} from '../src/app/session.mjs';

test('a virada do desafio diário é compartilhada em UTC, não no horário local',()=>{
  const after=dailyPuzzle(new Date('2027-01-01T00:00:00.000Z'));
  assert.equal(after.date,'2027-01-01');
  assert.deepEqual(dailyPuzzle(new Date('2026-12-31T21:00:00-03:00')),after);
  assert.notEqual(dailyPuzzle(new Date('2026-12-31T23:59:59.999Z')).id,after.id);
  assert.deepEqual(dailyFromKey(after.key),after);
  assert.equal(dailyFromKey('11:daily:'+after.date),null);
  assert.equal(dailyFromKey('28:daily-v2:2027-02-30'),null);
  assert.equal(dailyFromKey('28:daily:2027-02-30'),null);
});

test('todos os jogos têm um tabuleiro diário, com as quatro dificuldades distribuídas por data',()=>{
  const date=new Date('2027-01-01T00:00:00Z');
  const tiersByGame=new Map(games.map(({id})=>[id,new Set()]));
  for(let offset=0;offset<28;offset++){
    const next=new Date(date.getTime()+offset*86_400_000);
    const day=games.map(({id})=>dailyPuzzle(next,id));
    assert.equal(new Set(day.map(round=>round.key)).size,games.length);
    assert.ok(day.some(round=>round.key===dailyPuzzle(next).key));
    for(const round of day){
      assert.deepEqual(dailyFromKey(round.key),round);
      const tiers=tiersByGame.get(round.id);
      if(tiers.has(round.difficulty)) continue;
      const level=getLevel(round.key);
      assert.ok(level.w>0);
      assert.equal(won(round.id,level,newSession(level)),false);
      assert.deepEqual(getLevel(round.key),level);
      tiers.add(round.difficulty);
    }
  }
  for(const tiers of tiersByGame.values()) assert.deepEqual([...tiers].sort(),[...dailyDifficulties].sort());
});

test('a partida diária antiga mantém o tabuleiro da edição original',()=>{
  // A rotação atual pode mudar, mas chaves v1 conservam o jogo original da data.
  const id='20', key=id+':daily:2027-01-01';
  assert.equal(dailyFromKey('04:daily:2026-12-21')?.id,'04');
  const {phase}=dailyFromKey(key);
  assert.equal(getLevel(key),getLevel(campaignKey(id,phase)));
});

test('retomada preserva a fase aleatória exata e não mistura sessão diária com campanha',()=>{
  const daily=dailyPuzzle(new Date('2027-01-01T12:00:00Z'));
  const campaign=campaignKey(daily.id,1);
  const seeded='28:easy:17';
  let data;
  const storage={getItem:()=>data,setItem:(_,value)=>{data=value;}};
  const state=readSave(storage);
  state.active=seeded;
  for(const key of [daily.key,campaign,seeded]){
    const session={...newSession(getLevel(key)),campaignRevision:campaignRevision(key)};
    if(key!==campaign) session.undo.push(session.board);
    state.sessions[key]=session;
  }
  state.completed[daily.key]='assisted';
  assert.ok(writeSave(storage,state));
  const restored=readSave(storage);
  assert.equal(restored.active,seeded);
  assert.equal(restored.completed[daily.key],'assisted');
  assert.equal(restored.completed[campaign],undefined);
  assert.deepEqual(restored.sessions[seeded],state.sessions[seeded]);
  assert.deepEqual(restored.sessions[daily.key],state.sessions[daily.key]);
});

test('o menu dá um calendário irmão para cada jogo, sem criar destaque nem botão de retomada',()=>{
  const groups=['position','lines','patterns'];
  for(let language=0;language<4;language++){
    const render=gameMenu({groups,games,numbers:catalogNumbers(groups,games),
      action:(id,text)=>`<button data-action="${id}">${text}</button>`,
      completed:()=>0,t:key=>entranceCopy(key,language)??key,language});
    assert.doesNotMatch(render,/data-action="(?:open-daily|resume-puzzle)"/);
    assert.equal((render.match(/data-action="daily-calendar-\d+"/g)??[]).length,games.length);
    assert.equal((render.match(/data-action="catalog-levels-\d+"/g)??[]).length,games.length);
    for(const {id} of games){
      assert.ok(render.includes(`</button><button data-action="daily-calendar-${id}">`));
    }
  }
});

test('sequência diária é independente por jogo, tolera hoje pendente e para no primeiro intervalo',()=>{
  const date=new Date('2027-01-04T15:00:00Z');
  const current=dailyPuzzle(date,'28');
  const completed={'28:daily-v2:2027-01-03':'assisted','28:daily-v2:2027-01-02':'unassisted','28:daily-v2:2026-12-31':true,
    '25:daily-v2:2027-01-04':true,'28:1':true};
  assert.deepEqual(dailyStreak(completed,current),{solved:false,streak:2});
  completed[current.key]='unassisted';
  assert.deepEqual(dailyStreak(completed,current),{solved:true,streak:3});
  assert.deepEqual(dailyStreak(completed,dailyPuzzle(date,'25')),{solved:true,streak:1});
  assert.deepEqual(dailyStreak(completed,dailyPuzzle(date,'30')),{solved:false,streak:0});
});
