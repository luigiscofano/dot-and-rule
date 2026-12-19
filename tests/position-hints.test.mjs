import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getLevel,hint,languages,newSession} from '../src/app/session.mjs';
import {copy} from '../src/app/strings.mjs';

const moveCases=[
  ['04',1,[],'rigid-height'],
  ['04',1,[8],'position-04-gap'],
  ['04',1,[8,1],'position-04-quota'],
  ['04',4,[],'position-04-flat'],
  ['09',1,[],'position-09-one-gap'],
  ['09',1,[2],'placement-09-cross'],
  ['09',3,[],'position-09-crossed-gap'],
  ['16',1,[],'position-16-one-half'],
  ['16',5,[7,9,21],'position-16-both-halves'],
  ['17',1,[],'position-17-both-arms'],
  ['17',1,[0],'position-17-one-arm'],
];
const conflictCases=[
  ['04',1,[0],'rigid-conflict'],
  ['09',1,[0],'placement-09-conflict'],
  ['16',1,[0],'placement-16-conflict'],
  ['17',1,[1],'placement-17-conflict'],
];

for(const [id,n,dots,expected] of [...moveCases,...conflictCases]){
  test('dica de posição: '+expected,()=>{
    const level=getLevel(id+':'+n), session=newSession(level);
    session.board.dots=[...dots];
    const before=structuredClone(session);
    assert.equal(hint(id,level,session),expected);
    assert.equal(hint(id,level,session),expected);
    assert.deepEqual(session,before);
    assert.equal(copy[expected].length,languages.length);
    assert.ok(copy[expected].every(message=>message.length>25&&!/\d/.test(message)));
  });
}
