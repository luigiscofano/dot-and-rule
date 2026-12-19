import assert from 'node:assert/strict';
import {test} from 'node:test';
import {entranceCopy,gameFromHash,gameMenu,wordmark} from '../src/app/entrance.mjs';
import {games} from '../src/app/session.mjs';

test('menu é a rota padrão e só aceita rotas de jogos do catálogo',()=>{
  for(const value of ['', '#play', '#game-00', '#game-30', '#game-01-extra']) assert.equal(gameFromHash(value),null);
  for(const {id} of games) assert.equal(gameFromHash('#game-'+id),id);
});
test('catálogo filtra por estilo sem abrir uma partida ou apagar opções',()=>{
  const groups=['position','lines','patterns'];
  for(const filter of ['all',...groups]){
    const html=gameMenu({groups,filter,games,t:k=>k,action:(id,label)=>`<button id="${id}">${label}</button>`,completed:()=>0});
    assert.equal((html.match(/id="g\d+"/g)??[]).length, games.filter(g=>filter==='all'||g.group===filter).length);
    assert.equal((html.match(/id="style-/g)??[]).length,4);
  }
});
test('textos de entrada são completos nos quatro idiomas e a marca é invariável',()=>{
  for(let lang=0;lang<4;lang++) for(const key of ['menu','styles','all','byline','progress','heading']) assert.ok(entranceCopy(key,lang));
  assert.ok(wordmark().includes('aria-label="Dot and Rule."'));
});
