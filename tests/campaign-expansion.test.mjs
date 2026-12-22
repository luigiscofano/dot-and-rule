import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import test from 'node:test';
import {campaign} from '../src/app/campaign.mjs';
import {campaignLevels,campaignNeighbor,campaignPosition} from '../src/app/campaign-order.mjs';
import {campaignRevision,games,getLevel,newSession,readSave,writeSave} from '../src/app/session.mjs';

test('audita 50 fases por jogo, pistas inéditas, faixas e progressão',()=>{
  const output=execFileSync(process.execPath,['tools/audit-campaign-expansion.mjs'],{encoding:'utf8'});
  assert.equal((output.match(/50 OK/g)??[]).length,games.length);
});

test('tabuleiros, revisões, progresso e rascunhos não mudam de identidade com a ordem',()=>{
  let raw;
  const storage={getItem:()=>raw,setItem:(_,value)=>{raw=value;}};
  for(const {id} of games){
    const original=campaign.find(game=>game.id===id).levels;
    const levels=campaignLevels(id);
    const complete=Object.create(null);
    const sessions=Object.create(null);
    for(const {number,data,revision} of original){
      const key=id+':'+number;
      assert.equal(getLevel(key),data);
      assert.equal(campaignRevision(key),revision??1);
      complete[key]=number%2?'unassisted':'assisted';
      sessions[key]={...newSession(data),campaignRevision:revision??1};
    }
    for(const [i,{number}] of levels.entries()){
      assert.equal(campaignPosition(id,number),i+1);
      assert.equal(campaignNeighbor(id,number,-1),levels[i-1]?.number);
      assert.equal(campaignNeighbor(id,number,1),levels[i+1]?.number);
    }
    const n=levels.at(-1).number,k=id+':'+n;
    complete[k]='assisted';
    sessions[k]={...newSession(getLevel(k)),campaignRevision:1};
    raw=JSON.stringify({version:1,active:k,sessions,completed:complete,lastCampaign:{[id]:n}});
    const save=readSave(storage);
    assert.equal(save.active,k);
    assert.equal(save.lastCampaign[id],n);
    assert.deepEqual({...save.completed},{...complete});
    writeSave(storage,save);
    assert.deepEqual(readSave(storage),save);
  }
});
