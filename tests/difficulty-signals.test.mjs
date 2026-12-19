import {test} from 'node:test';
import assert from 'node:assert/strict';
import {campaign} from '../src/app/campaign.mjs';
import {signals} from '../tools/difficulty-signals.mjs';

test('cada campanha tem dez perfis de dificuldade calculáveis e sem valores inválidos',()=>{
  assert.equal(campaign.length,29);
  for(const {id,levels} of campaign){
    assert.equal(levels.length,10,id);
    for(const {data} of levels){
      const values=Object.values(signals(id,data));
      assert.ok(values.length>=3,id);
      assert.ok(values.every(n=>Number.isInteger(n)&&n>=0),id);
    }
  }
});
