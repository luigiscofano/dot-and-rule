import assert from 'node:assert/strict';
import { test } from 'node:test';
import { campaign } from '../src/app/campaign.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { getLevel } from '../src/app/session.mjs';
import { canPrintPhase, printablePhase, printPhase, printPhaseLabel, solutionForPrint } from '../src/app/print-phase.mjs';
import { deductionStatus } from '../src/logic/deductions.mjs';
import { tandemVictory } from '../src/logic/tandem.mjs';

test('somente a campanha dos três jogos selecionados oferece impressão',()=>{
  for(const {id} of campaign){
    assert.equal(canPrintPhase(id+':1'),['25','27','28'].includes(id));
    assert.equal(canPrintPhase(id+':hard:123'),false);
  }
  for(const id of ['25','27','28']){
    assert.equal(canPrintPhase(id+':11'),true);
    assert.equal(canPrintPhase(id+':50'),true);
  }
  for(const key of [null, '', '25:0', '27:51', '28:01']) assert.equal(canPrintPhase(key),false);
});

test('as 150 fases imprimíveis usam o tabuleiro canônico e têm solução válida separada',()=>{
  for(const {id} of campaign.filter(g=>canPrintPhase(g.id+':1'))){
    for(const [index,{number}] of campaignLevels(id).entries()){
      const key=id+':'+number;
      const level=getLevel(key);
      const solution=solutionForPrint(id,level);
      const state=id==='25'?{shapes:{...solution}}:{dots:solution.flatMap((v,i)=>v===1?[i]:[])};
      if(id==='28') assert.equal(tandemVictory(level,solution.flat().filter(i=>!level.g.includes(i))),true);
      else assert.equal(deductionStatus(id,level,state),'complete');
      for(let language=0;language<4;language++){
        const html=printablePhase(key,level,language);
        const sheets=html.match(/<article class="paper-print-sheet">.*?<\/article>/g);
        assert.equal(sheets.length,2);
        assert.match(sheets[0],new RegExp(' '+(index+1)+'</h1>'));
        assert.equal((html.match(/<svg /g)??[]).length,2);
        assert.doesNotMatch(html,/\{count\}|undefined|<button|<script|data-action|#a52f1b/);
        assert.notEqual(sheets[0].split('<svg ')[1],sheets[1].split('<svg ')[1]);
      }
    }
  }
});

test('a ação e os títulos da folha são traduzidos',()=>{
  assert.deepEqual([0,1,2,3].map(printPhaseLabel),
    ['Print level','Imprimir fase','Imprimir nivel','Imprimer le niveau']);
  const level=campaign.find(g=>g.id==='27').levels[0].data;
  const localized=['One valid solution','Uma solução válida','Una solución válida','Une solution valide'];
  for(const [language,title] of localized.entries()){
    assert.ok(printablePhase('27:1',level,language).includes(title));
  }
});

test('a ação imprime no próprio navegador e limpa a folha temporária',()=>{
  let paper, afterPrint, printed=false;
  const classes=new Set();
  const level=campaign.find(g=>g.id==='25').levels[0].data;
  const original={document:globalThis.document,window:globalThis.window};
  globalThis.document={
    querySelector:()=>paper,
    createElement:()=>({remove(){paper=null;}}),
    body:{append(el){paper=el;},classList:{add(v){classes.add(v);},remove(v){classes.delete(v);}}},
  };
  globalThis.window={
    addEventListener(type,callback,options){assert.equal(type,'afterprint');assert.equal(options.once,true);afterPrint=callback;},
    print(){printed=true;assert.ok(paper.innerHTML.includes('break-before:page'));assert.ok(classes.has('paper-print-active'));},
  };
  try{
    assert.equal(printPhase('30:1',level,1),false);
    assert.ok(!printed);
    assert.equal(printPhase('25:1',level,1),true);
    assert.ok(printed);
    assert.ok(paper.innerHTML.includes('Folha de jogo'));
    afterPrint();
    assert.equal(paper,null);
    assert.equal(classes.size,0);
  } finally{
    for(const [key,value] of Object.entries(original)){
      if(value===undefined) delete globalThis[key];
      else globalThis[key]=value;
    }
  }
});
