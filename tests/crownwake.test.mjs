import test from 'node:test';
import assert from 'node:assert/strict';
import {crownwakeDistance,crownwakeWon,solveCrownwake,crownwakeDeduction,crownwakeHint,
  generateCrownwake,crownwakeFingerprint,crownwakeSolutionFingerprint} from '../src/logic/crownwake.mjs';
import {crownwakeCampaign} from '../src/app/campaign-crownwake.mjs';
import {crownwakeDaily} from '../src/app/daily-crownwake.mjs';

const prototypes=[
  [[2,1,2,2,1,2,1,2],[null,null,1,2,2,null,3,null],3],
  [[2,1,2,2,1,1,2,1,2,2],[3,3,null,null,1,2,null,null,null,null],4],
  [[1,1,1,2,2,2,1,2,2,1,2,2],[null,null,4,null,null,null,3,null,2,3,null,null],5],
  [[1,2,2,1,2,1,1,2,2,1,2,1,2,2],[3,1,null,null,1,1,3,null,null,null,null,null,1,null],6],
].map(([solution,clues,crowns])=>({size:solution.length,crowns,solution,
  clues:clues.flatMap((value,seat)=>value===null?[]:[{seat,value}])}));

// Oráculo independente: enumera combinações de coroas e calcula a
// distância circular diretamente, sem usar máscaras ou propagação do motor.
function bruteForce(level){
  const {size,crowns,clues}=level,valid=[];
  function search(start,chosen){
    if(chosen.length===crowns){
      const set=new Set(chosen);
      const okay=clues.every(({seat,value})=>{
        const offsets=chosen.filter(i=>i!==seat).map(i=>set.has(seat)?(i-seat+size)%size:(seat-i+size)%size);
        return Math.min(...offsets)===value;
      });
      if(okay)valid.push(Array.from({length:size},(_,i)=>set.has(i)?1:2));
      return;
    }
    for(let i=start;i<=size-(crowns-chosen.length);i++)search(i+1,[...chosen,i]);
  }
  search(0,[]);return valid;
}

test('Crownwake mantém exatamente a regra e os quatro exemplos do Caderno de Invenções',()=>{
  for(const level of prototypes){
    assert.deepEqual(solveCrownwake(level),[level.solution]);
    assert.deepEqual(bruteForce(level),[level.solution]);
    assert(crownwakeWon(level,level.solution));
  }
  assert.deepEqual(crownwakeCampaign[0].data.solution,prototypes[0].solution);
  // O assento coroado não conta a si próprio, e o vazio procura o lado oposto.
  const ring=[1,2,2,1,2,2,2,2];
  assert.equal(crownwakeDistance(ring,0),3);
  assert.equal(crownwakeDistance(ring,3),5);
  assert.equal(crownwakeDistance(ring,2),2);
  assert.equal(crownwakeDistance(ring,4),1);
});

test('100 fases + 60 diários têm solução única independente, dedução e identidade distintas',()=>{
  const all=[...crownwakeCampaign.map(e=>e.data),...Object.values(crownwakeDaily).map(e=>e[1])];
  assert.equal(crownwakeCampaign.length,100);assert.equal(Object.keys(crownwakeDaily).length,60);
  const keys=new Set(all.map(crownwakeFingerprint)),solutions=new Set(all.map(crownwakeSolutionFingerprint));
  assert.equal(keys.size,160);assert.equal(solutions.size,160);
  for(const level of all){
    assert.deepEqual(solveCrownwake(level),[level.solution]);
    assert.deepEqual(bruteForce(level),[level.solution]);
    assert(crownwakeWon(level,level.solution));
    assert(crownwakeWon(level,level.solution.map(v=>v===1?1:0)));
    const proof=crownwakeDeduction(level);
    assert(proof.solved);assert.deepEqual(proof.solution,level.solution);
    const board=Array(level.size).fill(0);
    let iterations=0;
    while(!crownwakeWon(level,board)&&iterations++<level.size){
      const hint=crownwakeHint(level,board);
      assert.equal(hint?.kind,'deduction');
      assert.equal(board[hint.seat],0);
      assert.equal(hint.value,level.solution[hint.seat]);
      const opposite=[...board];opposite[hint.seat]=hint.value===1?2:1;
      assert.equal(solveCrownwake(level,{placed:opposite}).length,0);
      board[hint.seat]=hint.value;
    }
    assert(crownwakeWon(level,board));
  }
});

test('dificuldade progressiva por tamanho, densidade média de pistas e esforço dedutivo',()=>{
  const bands=['easy','medium','hard','expert','extreme'];
  assert.deepEqual(bands.map(d=>crownwakeCampaign.filter(e=>e.difficulty===d).length),[10,15,25,25,25]);
  const density=[];
  for(const d of bands){
    const entries=crownwakeCampaign.filter(e=>e.difficulty===d);
    density.push(entries.reduce((a,e)=>a+e.data.clues.length/e.data.size,0)/entries.length);
  }
  assert(density.every((v,i)=>i===0||v<density[i-1]));
  for(const [i,e] of crownwakeCampaign.entries()){
    assert.equal(e.number,i+1);assert.equal(e.evidence.score,crownwakeDeduction(e.data).score);
    if(i>0)assert(e.evidence.score>crownwakeCampaign[i-1].evidence.score);
  }
});

test('marcação incorreta e conflito não dependem de consultar a resposta guardada',()=>{
  const l=prototypes[0],cells=Array(l.size).fill(0);
  cells[0]=1; // O assento 0 deve ficar vazio.
  const data={...l};delete data.solution;
  assert(!crownwakeWon(data,cells));
  const h=crownwakeHint(data,cells);
  assert.equal(h.kind,'conflict');assert.deepEqual(h.seats,[0]);assert.equal(h.value,0);
  const shapes=Object.fromEntries(l.solution.map((v,i)=>[i,v]));
  assert(crownwakeWon(data,{shapes}));
});

test('geração determinística nas cinco faixas com exclusão de campanha',()=>{
  const exclude=crownwakeCampaign.map(({data})=>crownwakeFingerprint(data));
  const excludeSolutions=crownwakeCampaign.map(({data})=>crownwakeSolutionFingerprint(data));
  for(const d of ['easy','medium','hard','expert','extreme']){
    const a=generateCrownwake(3125,d,{exclude,excludeSolutions});
    const b=generateCrownwake(3125,d,{exclude,excludeSolutions});
    assert.deepEqual(a,b);assert(!exclude.includes(crownwakeFingerprint(a.level)));
    assert(!excludeSolutions.includes(crownwakeSolutionFingerprint(a.level)));
    assert.deepEqual(bruteForce(a.level),[a.level.solution]);
  }
});
