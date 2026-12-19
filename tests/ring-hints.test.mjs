import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chooseCell,getLevel,hint,languages,newSession} from '../src/app/session.mjs';
import {copy} from '../src/app/strings.mjs';

function expectHint(key,actions,expected){
  const level=getLevel(key), state=newSession(level), id=key.slice(0,2);
  for(const action of actions) assert.equal(chooseCell(id,level,state,action),null);
  const before=structuredClone(state);
  assert.equal(hint(id,level,state),expected);
  assert.equal(hint(id,level,state),expected);
  assert.deepEqual(state,before);
  assert.equal(copy[expected].length,languages.length);
  assert.ok(copy[expected].every(local=>typeof local==='string'&&local.trim()));
  assert.ok(copy[expected].every(local=>!/\b\d+\b/.test(local)));
}

test('Pulse Ring distingue exclusão, excesso, capacidade insuficiente e fontes compartilhadas',()=>{
  expectHint('12:1',[],'pulse-closed-source');
  expectHint('12:1',[2],'pulse-over');
  expectHint('12:3',[5],'pulse-capacity-blocked');
  expectHint('12:9',[],'pulse-shared-source');
});

test('Quarter Turn distingue ângulo repetido mesmo quando os totais já conferem',()=>{
  expectHint('14:1',[],'quarter-repeat');
  expectHint('14:3',[0,0,1,1,1,2,3],'quarter-balanced-repeat');
  expectHint('14:1',[0,0,0,1,1,2],'quarter-rim-over');
  expectHint('14:7',[0,0,0,1,1,3],'quarter-rim-under');
});

test('Overprint distingue fonte restrita, sobreposição, cotas e origem inviável',()=>{
  expectHint('15:1',[],'overprint-origin-tight');
  expectHint('15:1',[2,3,7],'overprint-ink-overlap');
  expectHint('15:3',[7],'overprint-origin-blocked');
  expectHint('15:3',[0,1,7],'overprint-total-over');
});

test('Dial altera a dica segundo a ponta ativa, a paridade e os enlaces já formados',()=>{
  expectHint('20:1',[],'dial-compare');
  expectHint('20:1',[0],'dial-selection-compare');
  expectHint('20:1',[0,1],'dial-divide');
  expectHint('20:3',[],'dial-sum-parity');
  expectHint('20:3',[0],'dial-selection-parity');
  expectHint('20:5',[2,5,4],'dial-selection-cross');
});
