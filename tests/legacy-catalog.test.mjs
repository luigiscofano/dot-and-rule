import {test} from 'node:test';
import assert from 'node:assert/strict';
import {games,gameFor,getLevel,newSession,readSave,writeSave} from '../src/app/session.mjs';
import {campaign} from '../src/app/campaign.mjs';
import {legacyDailyPuzzle as dailyPuzzle} from '../src/app/daily-menu.mjs';
import {catalogNumbers,gameMenu} from '../src/app/entrance.mjs';

test('jogos legados saem do catálogo e preservam campanhas e partidas locais',()=>{
  assert.equal(games.length,19);
  const day=new Date('2026-12-21T00:00:00Z');
  const groups=['position','lines','patterns'];
  const menu=gameMenu({groups,games,numbers:catalogNumbers(groups,games),completed:()=>0,
    t:key=>key,action:id=>`<button data-action="${id}"></button>`});
  for(const id of ['04','11','12','17']){
    const key=id+':1', session=newSession(getLevel(key));
    let value=JSON.stringify({version:1,active:key,sessions:{[key]:session},
      completed:{[key]:'unassisted'},lastCampaign:{[id]:4}});
    const storage={getItem:()=>value,setItem:(_,data)=>{value=data;}};
    const save=readSave(storage);
    assert.equal(gameFor(id),undefined);
    assert.ok(!menu.includes('daily-calendar-'+id));
    const round=dailyPuzzle(day,id);
    const dailySession=structuredClone(session);
    const archivedDaily=readSave({getItem:()=>JSON.stringify({version:1,
      active:round.key,sessions:{[round.key]:dailySession}})});
    assert.notEqual(archivedDaily.active,round.key);
    assert.deepEqual(archivedDaily.sessions[round.key],dailySession);
    assert.equal(campaign.find(game=>game.id===id).levels.length,10);
    assert.notEqual(save.active,key);
    assert.equal(save.lastCampaign[id],4);
    assert.deepEqual(save.sessions[key],session);
    writeSave(storage,save);
    assert.equal(readSave(storage).completed[key],'unassisted');
  }
});
