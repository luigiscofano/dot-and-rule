import assert from 'node:assert/strict';
import {test} from 'node:test';
import {quickRules} from '../src/app/quick-rules.mjs';
import {revealHintMark,revealHintNotice} from '../src/app/hint-viewport.mjs';
import {games} from '../src/app/session.mjs';
import {copy} from '../src/app/strings.mjs';

test('regras dos jogos ativos mostram uma ação real sem controles duplicados',()=>{
  for(const {id} of games)for(const [i,lang] of ['en','pt-BR','es','fr'].entries()){
    const t=key=>copy[key]?.[i]??'';
    const html=quickRules(id,lang,t);
    const [before,after]=html.split('<span class="quick-example-arrow">→</span>');
    assert.ok(before.includes(t('quick-before')),id);
    assert.ok(after.includes(t('quick-after')),id);
    assert.ok(before.includes('quick-change')&&after.includes('quick-change'),id);
    assert.doesNotMatch(html,/<button|data-action=/,id);
    const figure=part=>part.slice(part.indexOf('<div class="quick-illustration">'));
    assert.notEqual(figure(before),figure(after).replace(/<\/div><\/section>$/,''),id);
  }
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
