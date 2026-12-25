import test from 'node:test';
import assert from 'node:assert/strict';
import {
  silkMillTile,solveSilkMill,silkMillFlow,silkMillVictory,silkMillDeduction,
  silkMillEvidence,generateSilkMill,silkMillFingerprint,silkMillSolutionFingerprint
} from '../src/logic/silkmill.mjs';
import {silkMillCampaign} from '../src/app/campaign-silkmill.mjs';
import {silkMillDaily} from '../src/app/daily-silkmill.mjs';

// Oráculo independente: percorre as células pela frente do tear; rejeita
// imediatamente as saídas conhecidas e contabiliza até duas soluções reais.
function independentCount({w,h,inp,out,givens},moves={}) {
  const memo=new Map();
  function row(r,top) {
    if(r===h)return top.every((v,i)=>v===out[i])?1:0;
    const key=r+':'+top.join('');
    if(memo.has(key))return memo.get(key);
    function across(c,west,bottom){
      if(c===w)return west===out[w+r]?row(r+1,bottom):0;
      const i=r*w+c,north=top[c];
      let allowed=north===west?[3]:[1,2];
      for(const fixed of [givens[i],moves[i]])if(fixed)allowed=allowed.filter(v=>v===fixed);
      let count=0;
      for(const tile of allowed){
        const south=tile===3?(north===3?1:north+1):tile===1?north:west;
        const east=tile===3?south:tile===1?west:north;
        if(r===h-1&&south!==out[c])continue;
        count+=across(c+1,east,[...bottom,south]);
        if(count>=2)return 2;
      }
      return count;
    }
    const count=across(0,inp[w+r],[]);
    memo.set(key,count);return count;
  }
  return row(0,inp.slice(0,w));
}
const original={w:3,h:3,inp:[2,3,3,3,2,3],out:[1,2,2,1,1,1],givens:{3:3,5:3},
  solution:[1,3,1,3,1,3,3,3,2],kind:'silkmill'};

test('as 15 transições válidas representam exatamente as regras do protótipo',()=>{
  let legal=0;
  for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let t=1;t<=3;t++){
    const result=silkMillTile(a,b,t);
    if(a===b&&t===3){assert.deepEqual(result,[a%3+1,a%3+1]);legal++;}
    else if(a!==b&&t===1){assert.deepEqual(result,[a,b]);legal++;}
    else if(a!==b&&t===2){assert.deepEqual(result,[b,a]);legal++;}
    else assert.equal(result,null);
  }
  assert.equal(legal,15);
});

test('fase original HTML/PDF: todas as saídas conferem; dedução inicial é cruz',()=>{
  const moves=Object.fromEntries(original.solution.map((v,i)=>[i,v]));
  assert.equal(independentCount(original),1);
  assert.deepEqual(solveSilkMill(original).solutions,[original.solution]);
  assert.equal(silkMillVictory(original,moves),true);
  assert.equal(silkMillVictory(original,{}),false);
  const hint=silkMillDeduction(original);
  assert.equal(hint.tile,original.solution[hint.cell]);
  assert.equal(independentCount(original,{0:2}),0);
  assert.equal(independentCount(original,{0:3}),0);
  assert.equal(silkMillVictory(original,{...moves,0:2}),false);
});

test('campanha tem 100 fases únicas, 10/15/25/25/25, e esforço estritamente crescente',()=>{
  assert.equal(silkMillCampaign.length,100);
  let score=0;
  const keys=new Set(),solutions=new Set(),counts={};
  for(const [index,entry] of silkMillCampaign.entries()){
    const {number,seed,difficulty,data,evidence}=entry;
    assert.equal(number,index+1);
    const expected=index<10?'easy':index<25?'medium':index<50?'hard':index<75?'expert':'extreme';
    assert.equal(difficulty,expected);
    counts[difficulty]=(counts[difficulty]??0)+1;
    assert.deepEqual(data,generateSilkMill(seed,difficulty));
    assert.deepEqual(evidence,silkMillEvidence(data));
    assert.equal(evidence.unique,true);assert.equal(evidence.solved,true);
    assert.ok(evidence.score>score);score=evidence.score;
    assert.equal(evidence.local+evidence.global,evidence.open);
    assert.equal(independentCount(data),1);
    assert.equal(silkMillVictory(data,Object.fromEntries(data.solution.map((v,i)=>[i,v]))),true);
    const boardKey=silkMillFingerprint(data),solutionKey=silkMillSolutionFingerprint(data);
    assert.ok(!keys.has(boardKey));assert.ok(!solutions.has(solutionKey));
    keys.add(boardKey);solutions.add(solutionKey);
  }
  assert.deepEqual(counts,{easy:10,medium:15,hard:25,expert:25,extreme:25});
});

test('cada dica é uma dedução comprovada pelo oráculo independente',()=>{
  for(const {data} of silkMillCampaign){
    const moves={};
    for(let step=0;step<data.w*data.h;step++){
      if(silkMillVictory(data,moves))break;
      const hint=silkMillDeduction(data,moves);
      assert.ok(Number.isInteger(hint.cell));
      assert.equal(hint.tile,data.solution[hint.cell]);
      for(const v of [1,2,3].filter(x=>x!==hint.tile)){
        assert.equal(independentCount(data,{...moves,[hint.cell]:v}),0);
      }
      moves[hint.cell]=hint.tile;
    }
    assert.ok(silkMillVictory(data,moves));
  }
});

test('diários 60 consecutivos e sem repetição da campanha, com solução única',()=>{
  const boards=new Set(silkMillCampaign.map(x=>silkMillFingerprint(x.data)));
  const solutions=new Set(silkMillCampaign.map(x=>silkMillSolutionFingerprint(x.data)));
  assert.equal(Object.keys(silkMillDaily).length,60);
  Object.entries(silkMillDaily).forEach(([stamp,[difficulty,data]],i)=>{
    assert.equal(stamp,new Date(Date.UTC(2026,11,25+i)).toISOString().slice(0,10));
    assert.ok(['easy','medium','hard','expert','extreme'].includes(difficulty));
    assert.equal(independentCount(data),1);
    assert.equal(silkMillEvidence(data).solved,true);
    assert.ok(!boards.has(silkMillFingerprint(data)));
    assert.ok(!solutions.has(silkMillSolutionFingerprint(data)));
    boards.add(silkMillFingerprint(data));solutions.add(silkMillSolutionFingerprint(data));
  });
});

test('fluxo parcial não inventa fios; marcações incompatíveis são detectadas',()=>{
  const partial=silkMillFlow(original,{});
  assert.equal(partial.cells[0].south,null);
  assert.equal(partial.cells[0].east,null);
  assert.equal(partial.conflicts.length,0);
  const wrong=silkMillFlow(original,{0:3});
  assert.ok(wrong.conflicts.includes(0));
  assert.equal(silkMillDeduction(original,{0:3}).code,'silk-flow-conflict');
  assert.equal(silkMillDeduction(original,{3:2}).code,'silk-fixed-conflict');
  assert.deepEqual(solveSilkMill(original,{0:3}).solutions,[]);
  assert.equal(solveSilkMill(original,{},{budget:0}).exhaustive,false);
  assert.deepEqual(solveSilkMill(original,{0:0}).solutions,[original.solution]);
});
