import {test} from 'node:test';
import assert from 'node:assert/strict';
import {games,gameFor,getLevel,newSession,readSave,writeSave} from '../src/app/session.mjs';
import {campaign} from '../src/app/campaign.mjs';

test('jogos legados saem do catálogo e preservam campanhas e partidas locais',()=>{
  assert.equal(games.length,21);
  for(const id of ['11','12']){
    const key=id+':1', session=newSession(getLevel(key));
    let value=JSON.stringify({version:1,active:key,sessions:{[key]:session},
      completed:{[key]:'unassisted'},lastCampaign:{[id]:4}});
    const storage={getItem:()=>value,setItem:(_,data)=>{value=data;}};
    const save=readSave(storage);
    assert.equal(gameFor(id),undefined);
    assert.equal(campaign.find(game=>game.id===id).levels.length,10);
    assert.notEqual(save.active,key);
    assert.equal(save.lastCampaign[id],4);
    assert.deepEqual(save.sessions[key],session);
    writeSave(storage,save);
    assert.equal(readSave(storage).completed[key],'unassisted');
  }
});
