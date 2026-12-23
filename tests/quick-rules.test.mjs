import assert from 'node:assert/strict';
import {test} from 'node:test';
import {quickRules} from '../src/app/quick-rules.mjs';
import {ruleExamples,ruleBoard,ruleLabels} from '../src/app/rule-examples.mjs';
import {won} from '../src/app/session.mjs';
import {revealHintMark,revealHintNotice} from '../src/app/hint-viewport.mjs';
import {games} from '../src/app/session.mjs';
import {copy} from '../src/app/strings.mjs';
import {childShape} from '../src/logic/deductions.mjs';

test('regras rápidas mostram a configuração resolvida e o contraste, sem controles',()=>{
  for(const {id} of games)for(const [i,lang] of ['en','pt-BR','es','fr'].entries()){
    const t=key=>copy[key]?.[i]??'';
    const html=quickRules(id,lang,t);
    assert.ok(html.includes(ruleLabels[2][i])&&html.includes(ruleLabels[1][i]),id);
    assert.match(html,/quick-example-caption/);
    assert.match(html,/rule-example-good/);
    assert.match(html,/rule-example-bad/);
    assert.doesNotMatch(html,/<button|data-action=/,id);
    assert.equal((html.match(/class="quick-illustration"/g)||[]).length,2);
  }
});

test('cada contraste tem solução válida e configuração inválida certificadas pelo motor',()=>{
  let count=0;
  for(const {id} of games){
    const examples=ruleExamples(id);
    assert.ok(examples.length>=2,id);
    for(const {level,good,bad,focus,badFocus,copy:captions} of examples){
      ++count;
      assert.equal(won(id,level,good),true,id);
      assert.equal(won(id,level,bad),false,id);
      assert.ok(focus.length&&badFocus.length,id);
      assert.equal(captions.length,4);
      assert.ok(captions.every(s=>s.length>15),id);
      assert.notDeepEqual(good.board,bad.board,id);
      for(const [i] of ['en','pt-BR','es','fr'].entries()){
        const t=key=>copy[key]?.[i]??'';
        assert.doesNotMatch(ruleBoard(id,level,bad,t,{focus:badFocus,kind:'bad'}),/<button|data-action=/);
      }
    }
  }
  assert.ok(count>=38);
});

test('Cascade ensina as duas combinações de símbolos',()=>{
  assert.equal(childShape(1,1),2);
  const [different,equal]=ruleExamples('08');
  assert.match(different.copy[1],/Pais diferentes/);
  assert.match(equal.copy[1],/Pais iguais/);
  assert.equal(different.good.board.shapes[4],0);
  assert.equal(equal.good.board.shapes[9],2);
});

test('abrir dica não move a tela sem necessidade e nunca joga automaticamente',()=>{
  const shifts=[];
  const note={getBoundingClientRect:()=>({top:50,bottom:110}),scrollIntoView:opts=>shifts.push(opts.block)};
  const target={focus:()=>shifts.push('focus'),scrollIntoView:opts=>shifts.push(opts.block)};
  const root={querySelector:selector=>selector==='[data-active-hint]'?note:target};
  revealHintNotice(root,{top:0,bottom:120});
  assert.deepEqual(shifts,[]);
  revealHintNotice(root,{top:0,bottom:100});
  assert.deepEqual(shifts,['nearest']);
  revealHintMark(root,false);
  assert.deepEqual(shifts,['nearest','center']);
  revealHintMark(root,true);
  assert.deepEqual(shifts,['nearest','center','focus','center']);
});
