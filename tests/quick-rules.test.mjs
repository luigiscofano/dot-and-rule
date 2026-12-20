import test from 'node:test';
import assert from 'node:assert/strict';
import {games,languages} from '../src/app/session.mjs';
import {copy} from '../src/app/strings.mjs';
import {quickRules} from '../src/app/quick-rules.mjs';

test('os 23 jogos têm regras com figuras sem controles nos quatro idiomas',()=>{
  assert.equal(games.length,23);
  for(const [i,language] of languages.entries()){
    const t=key=>{
      const label=copy[key]?.[i];
      assert.ok(label,language+' · '+key);
      return label;
    };
    for(const {id,title} of games){
      const markup=quickRules(id,language,t);
      assert.match(markup,new RegExp('data-rules-for="'+id+'"'));
      assert.ok(markup.includes(t('quick-rules')),title);
      assert.ok(markup.includes(t('guide-'+id)),title);
      assert.match(markup,/quick-illustration" aria-hidden="true" inert>\s*</);
      assert.doesNotMatch(markup,/<button|data-action=|<input|<select|tabindex=/,title);
    }
  }
});
