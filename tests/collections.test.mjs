import test from 'node:test';
import assert from 'node:assert/strict';
import {collectionCopy,collectionsPage,curatedCollections} from '../src/app/collections.mjs';
import {gameFor,languages} from '../src/app/session.mjs';

test('Coleções abre somente jogos ativos, sem duplicar cartões',()=>{
  const ids=curatedCollections.flatMap(c=>c.games);
  assert.equal(ids.length,9);
  assert.equal(new Set(ids).size,9);
  assert(ids.every(gameFor));
  const action=(key,title)=>`<button data-action="${key}">${title}</button>`;
  for(const [i] of languages.entries()){
    const body=collectionsPage({t:key=>collectionCopy(key,i),action,gameFor});
    assert.match(body,new RegExp(collectionCopy('hub-collections',i)));
    assert.doesNotMatch(body,/undefined/);
    assert.equal(body.match(/<details/g).length,3);
    assert.equal(body.match(/<button/g).length,9);
  }
  const retired=collectionsPage({t:key=>collectionCopy(key,0),action,gameFor:id=>id==='28'?undefined:gameFor(id)});
  assert.doesNotMatch(retired,/data-action="g28"/);
});
