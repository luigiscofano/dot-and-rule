import {test} from 'node:test';
import assert from 'node:assert/strict';
import {difficulties,games,gameFor,getLevel,newSession,readSave,won} from '../src/app/session.mjs';
import {pickCalibrated,randomAttempts,randomCuts,randomScore,scoreFits,profileFits} from '../src/logic/random-bands.mjs';

import {difficultyPressure,puzzleProof} from '../src/logic/expert-profile.mjs';
import {boardArea,expertBenchmark} from '../src/logic/expert-levels.mjs';
import {expertCuts} from '../src/logic/expert-cuts.mjs';

test('as 64 faixas são distintas, selecionáveis e reabrem o mapa pela semente guardada',()=>{
  assert.deepEqual(Object.keys(randomCuts).sort(),[...games.map(g=>g.id),'02','04','10','11','12','17','23'].sort());
  assert.deepEqual(Object.keys(expertCuts).sort(),[...games.map(g=>g.id),'02','04','10','11','12','17','23'].sort());
  assert.deepEqual(difficulties,['easy','medium','hard','expert']);
  for(const game of games){
    const [a,b]=randomCuts[game.id];
    assert.ok(a>=0&&b>a);
    assert.equal(scoreFits(game.id,'medium',a),false);
    assert.equal(scoreFits(game.id,'hard',b),false);
    for(const difficulty of difficulties){
      const valid=l=>won(game.id,l,newSession(l));
      const accepted=pickCalibrated(game,difficulty,4294967295,valid);
      assert.ok(accepted,game.id+' '+difficulty);
      assert.ok(accepted.attempts<=randomAttempts);
      assert.deepEqual(pickCalibrated(game,difficulty,4294967295,valid),accepted);
      assert.equal(randomScore(game.id,accepted.level),accepted.score);
      assert.ok(scoreFits(game.id,difficulty,accepted.score));
      assert.ok(profileFits(game.id,difficulty,accepted));
      assert.ok(puzzleProof(game.id,accepted.level).unique);
      assert.equal(accepted.pressure,difficultyPressure(game.id,accepted.level));
      if(game.id==='06'&&difficulty!=='expert')assert.match(accepted.seed,/^v2-\d+$/);
      if(difficulty==='expert'){
        assert.match(accepted.seed,/^v3-\d+$/);
        assert.equal(profileFits(game.id,'hard',accepted),false);
        const baseline=expertBenchmark(game.id,game.finalLevel);
        assert.ok(accepted.campaignPressure>=baseline.pressure,game.title);
        assert.ok(boardArea(game.id,accepted.level)>=baseline.area,game.title);
      }
      assert.deepEqual(getLevel(game.id+':'+difficulty+':'+accepted.seed),accepted.level);
    }
  }
});

test('esgotar as tentativas nunca devolve fase resolvida ou fora da faixa',()=>{
  const game=gameFor('01'),seeds=[];
  const invalid={id:game.id,generate(seed){
    seeds.push(seed);
    return game.generate(seed,'easy');
  }};
  assert.equal(pickCalibrated(invalid,'hard',0xffffffff,()=>false),null);
  assert.equal(seeds.length,randomAttempts);
  assert.equal(new Set(seeds).size,randomAttempts);
  assert.ok(seeds.every(seed=>seed>=0&&seed<=0xffffffff));
  assert.equal(pickCalibrated(game,'hard',30,()=>true),null);
});

test('uma partida legada fora da faixa nova é restaurada sem troca de semente ou perda de rascunho',()=>{
  const game=gameFor('01'),difficulty='expert',seed=6;
  // Uma semente anterior à calibração v3 pode abrir mesmo abaixo da fase 10.
  assert.ok(difficultyPressure(game.id,game.generate(seed,difficulty).level) < expertBenchmark(game.id,game.finalLevel).pressure);
  const key=game.id+':'+difficulty+':'+seed, level=game.generate(seed,difficulty).level;
  const s=newSession(level);
  s.board.dots=[1];
  const data={version:1,active:key,sessions:{[key]:s},completed:{}};
  const saved=readSave({getItem:()=>JSON.stringify(data)});
  assert.equal(saved.active,key);
  assert.deepEqual(saved.sessions[key].board.dots,s.board.dots);
  assert.deepEqual(getLevel(saved.active),level);
});
