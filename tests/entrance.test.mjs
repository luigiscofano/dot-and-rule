import assert from 'node:assert/strict';
import {test} from 'node:test';
import {catalogNumbers,entranceCopy,gameFromHash,gameMenu,themeIcon,wordmark} from '../src/app/entrance.mjs';
import {campaignKey,games,getLevel,newSession,readSave} from '../src/app/session.mjs';
import {renderBoard} from '../src/app/boards.mjs';

test('menu é a rota padrão e só aceita rotas de jogos do catálogo',()=>{
  for(const value of ['', '#play', '#game-00', '#game-31', '#game-01-extra']) assert.equal(gameFromHash(value),null);
  for(const {id} of games) assert.equal(gameFromHash('#game-'+id),id);
});
test('catálogo filtra por estilo sem abrir uma partida ou apagar opções',()=>{
  const groups=['position','lines','patterns'];
  const numbers=catalogNumbers(groups,games);
  assert.deepEqual([...numbers.values()],Array.from({length:23},(_,i)=>String(i+1).padStart(2,'0')));
  for(const filter of ['all',...groups]){
    const html=gameMenu({groups,filter,games,numbers,t:k=>k,action:(id,label)=>`<button id="${id}">${label}</button>`,completed:()=>0});
    assert.equal((html.match(/id="g\d+"/g)??[]).length, games.filter(g=>filter==='all'||g.group===filter).length);
    assert.equal((html.match(/id="style-/g)??[]).length,4);
    for(const game of games.filter(g=>filter==='all'||g.group===filter)){
      assert.ok(html.includes(`id="g${game.id}"><small class="catalog-index" aria-hidden="true">${numbers.get(game.id)}</small>`));
    }
  }
});
test('textos de entrada são completos nos quatro idiomas e a marca é invariável',()=>{
  for(let lang=0;lang<4;lang++) for(const key of ['styles','all','gameCount','progress','heading']) assert.ok(entranceCopy(key,lang));
  assert.ok(wordmark().includes('aria-label="Dot and Rule."'));
});

test('sol e lua são vetores decorativos de traço monocromático',()=>{
  for(const kind of ['sun','moon']){
    assert.match(themeIcon(kind),new RegExp('^<svg class="theme-icon theme-icon--'+kind+'"'));
    assert.match(themeIcon(kind),/aria-hidden="true".*stroke="currentColor"/);
  }
});

test('os tabuleiros não exibem a legenda redundante de alternância',()=>{
  for(const {id} of games){
    const level=getLevel(campaignKey(id,1));
    const html=renderBoard(id,level,newSession(level),key=>key,false);
    assert.doesNotMatch(html,/exclusion-guide|exclusion-cycle/,id);
  }
});

test('os cartões exibem nome, progresso e seta, sem ilustrações',()=>{
  const groups=['position','lines','patterns'];
  const html=gameMenu({groups,filter:'all',games,numbers:catalogNumbers(groups,games),t:k=>k,
    action:(id,label,{label:name})=>`<button id="${id}" aria-label="${name??''}">${label}</button>`,completed:()=>3});
  const cards=[...html.matchAll(/<button id="g(\d+)" aria-label="([^"]+)">(.+?)<\/button>/g)];
  assert.equal(cards.length,games.length);
  for(const [,id,name,contents] of cards){
    const {title}=games.find(game=>game.id===id);
    assert.equal(name,`${title}: 3/10 progress`);
    assert.ok(contents.includes(`<span class="catalog-title">${title}<small>3/10</small></span>`));
    assert.ok(contents.includes('<span class="catalog-arrow" aria-hidden="true">→</span>'));
    assert.doesNotMatch(contents,/<svg|<img|catalog-icon/);
  }
});

test('progresso anterior de outros jogos continua disponível ao retirar Quarter Turn',()=>{
  const state={
    version:1, active:'14:1',
    sessions:{
      '14:1':newSession(getLevel('14:1')),
      '06:1':newSession(getLevel('06:1')),
    },
    completed:{'14:1':'assisted','06:1':'unassisted'},
    lastGroup:{patterns:'14',lines:'06'},
  };
  const saved=readSave({getItem:()=>JSON.stringify(state)});
  assert.equal(saved.active,'28:1');
  assert.equal(saved.lastGroup.patterns,'29');
  assert.equal(saved.completed['14:1'],undefined);
  assert.deepEqual(saved.sessions['06:1'],state.sessions['06:1']);
  assert.equal(saved.completed['06:1'],'unassisted');
});
