import test from 'node:test';
import assert from 'node:assert/strict';
import {hubPages,hubHashes} from '../src/app/hub-navigation.mjs';
import {progressCount} from '../src/app/hub-extras.mjs';
import {printableBooklet} from '../src/app/print-phase.mjs';
import {getLevel} from '../src/app/session.mjs';

test('ordem e URLs das cinco páginas',()=>{
  assert.deepEqual(hubPages,['menu','collections','progress','paper','settings']);
  assert.equal(new Set(Object.values(hubHashes)).size,5);
});
test('contagem separa assistência e não inclui diários nem fase fora do filtro',()=>{
  const records={'25:1':'unassisted','25:2':'assisted','25:3':true,'25:4':'unassisted','25:daily-v2:2026-12-21':'unassisted'};
  assert.deepEqual(progressCount(records,'25',[1,2,3].map(number=>({number}))),{total:3,solved:3,solo:1,help:1,legacy:1});
});
test('caderno real coloca desafios antes dos gabaritos e não mostra soluções na prévia',()=>{
  const entries=['25:1','28:4','27:7'].map(key=>({key,level:getLevel(key)}));
  const complete=printableBooklet(entries,1), preview=printableBooklet(entries,1,true);
  assert.equal(complete.match(/<article/g).length,6);
  assert.equal(preview.match(/<article/g).length,3);
  assert.ok(complete.indexOf('Uma solução válida')>complete.lastIndexOf('Folha de jogo'));
  assert.doesNotMatch(preview,/Uma solução válida/);
});
