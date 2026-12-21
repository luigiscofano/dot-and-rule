import assert from 'node:assert/strict';
import {test} from 'node:test';
import {catalogNumbers,entranceCopy,gameFromHash,gameMenu,themeIcon,wordmark} from '../src/app/entrance.mjs';
import {campaignKey,games,getLevel,newSession,readSave} from '../src/app/session.mjs';
import {renderBoard} from '../src/app/boards.mjs';

test('menu é a rota padrão e só aceita rotas de jogos do catálogo',()=>{
  for(const value of ['', '#play', '#game-00', '#game-31', '#game-01-extra']) assert.equal(gameFromHash(value),null);
  for(const {id} of games) assert.equal(gameFromHash('#game-'+id),id);
});
test('o menu exibe todos os jogos em ordem editorial, com filtros por categoria',()=>{
  const groups=['position','lines','patterns'];
  const numbers=catalogNumbers(groups,games);
  assert.deepEqual([...numbers.values()],Array.from({length:games.length},(_,i)=>String(i+1).padStart(2,'0')));
  const html=gameMenu({groups,games,numbers,t:k=>k,
    action:(id,label,options)=>`<button id="${id}" ${options.attrs??''}>${label}</button>`,completed:()=>0});
  assert.equal((html.match(/id="g\d+"/g)??[]).length,games.length);
  assert.deepEqual([...html.matchAll(/id="g(\d+)"/g)].map(match=>match[1]),[
    '28','27','01','03','24','17','04','02','06','07','25','23','13','22','26','30','21','10','29','08','20',
  ]);
  assert.match(html,/id="catalog-all" data-category="all" aria-pressed="true"/);
  for(const group of groups){
    assert.ok(html.includes(`class="guide-shelf" data-category="${group}"`));
    assert.ok(html.includes(`id="catalog-${group}" data-category="${group}" aria-pressed="false"`));
  }
  for(const game of games){
    assert.ok(html.includes(`id="g${game.id}" data-category="${game.group}" data-catalog-index="${numbers.get(game.id)}"`));
  }
});
test('a renderização mantém o filtro selecionado sem alterar os cartões',()=>{
  const groups=['position','lines','patterns'];
  const html=gameMenu({groups,games,numbers:catalogNumbers(groups,games),t:key=>key,filter:'lines',
    action:(id,label,options)=>`<button id="${id}" ${options.attrs??''}>${label}</button>`,completed:()=>0});
  assert.match(html,/id="catalog-lines" data-category="lines" aria-pressed="true"/);
  assert.equal((html.match(/aria-pressed="true"/g)??[]).length,1);
  assert.deepEqual([...html.matchAll(/class="guide-shelf" data-category="([^"]+)" hidden/g)].map(match=>match[1]),['position','patterns']);
  assert.equal((html.match(/id="g\d+"/g)??[]).length,games.length);
});
test('textos de entrada são completos nos quatro idiomas e a marca é invariável',()=>{
  for(let lang=0;lang<4;lang++) for(const key of ['menu-overline','menu-settings','progress','heading','catalog-tagline','catalog-all','catalog-filters','hub-games']) assert.ok(entranceCopy(key,lang));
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

test('ambas as vistas exibem nome e progresso sem mudar seus destinos',()=>{
  const groups=['position','lines','patterns'];
  for(const compact of [false,true]){
    const html=gameMenu({groups,games,numbers:catalogNumbers(groups,games),t:k=>k,compact,
      action:(id,label,{label:name})=>`<button id="${id}" aria-label="${name??''}">${label}</button>`,completed:()=>3});
    const cards=[...html.matchAll(/<button id="g(\d+)" aria-label="([^"]+)">([\s\S]+?)<\/button>/g)];
    assert.equal(cards.length,games.length);
    for(const [,id,name,contents] of cards){
      const {title}=games.find(game=>game.id===id);
      assert.equal(name,`${title}: 3/10 progress`);
      assert.ok(contents.includes(`<span class="catalog-title">${title}</span>`));
      assert.ok(contents.includes('<small class="guide-progress">3/10</small>'));
      assert.match(contents,/<svg.*aria-hidden="true"/);
    }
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

test('a grade compacta usa um símbolo decorativo e texto nos quatro idiomas',()=>{
  const groups=['position','lines','patterns'];
  for(let language=0;language<4;language++){
    const html=gameMenu({groups,games,numbers:catalogNumbers(groups,games),t:key=>key,
      action:(id,label)=>`<button id="${id}">${label}</button>`,completed:()=>0,compact:true,language});
    const icons=[...html.matchAll(/<span class="guide-emblem">(<svg.*?<\/svg>)<\/span>/g)].map(match=>match[1]);
    assert.equal(icons.length,games.length);
    assert.equal(new Set(icons).size,games.length);
    assert.ok(icons.every(icon=>icon.includes('aria-hidden="true"')));
    assert.equal((html.match(/class="guide-description">[^<]+</g)??[]).length,games.length);
  }
});

test('rótulo de lápis e papel aparece no menu nos quatro idiomas',()=>{
  const groups=['position','lines','patterns'];
  const expected=['Pencil-and-paper puzzles','Passatempos de lápis e papel','Pasatiempos de lápiz y papel','Jeux de logique sur papier'];
  for(const [language,label] of expected.entries()){
    const html=gameMenu({groups,games,numbers:catalogNumbers(groups,games),
      t:key=>entranceCopy(key,language)??key,action:()=>'',completed:()=>0,language});
    assert.ok(html.includes(`<p class="catalog-overline">${label}</p>`));
  }
});
