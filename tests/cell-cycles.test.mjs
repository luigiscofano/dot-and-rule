import assert from 'node:assert/strict';
import test from 'node:test';
import {cellMark,shortcutMark,usesCellCycle} from '../src/app/cell-cycles.mjs';
import {playMove,redoMove} from '../src/app/assist.mjs';
import {flowChannels} from '../src/logic/inflow.mjs';
import {games,getLevel,newSession,undo} from '../src/app/session.mjs';

const input={
  '07':[1,[0,1,null]],'08':[3,[0,1,2,null]],'19':[1,[1,2,3,null]],
  '21':[0,[0,1,null]],'25':[0,[0,1,null]],'28':[null,[0,1,null]],'29':[null,[0,1,null]],
};

function editable(id,l,preferred){
  return preferred??Array.from({length:l.w*l.w},(_,i)=>i)
    .find(i=>!(id==='28'?l.g.includes(i):Object.hasOwn(l.givens,i)));
}

test('os 29 jogos continuam classificados e as sete grades de múltipla entrada têm ciclo direto',()=>{
  assert.deepEqual(games.map(g=>g.id).filter(usesCellCycle),Object.keys(input).sort());
  for(const [id,[preferred,marks]] of Object.entries(input)){
    const l=getLevel(id+':1'),s=newSession(l),i=editable(id,l,preferred);
    assert.ok(Number.isInteger(i),id);
    assert.equal(cellMark(id,s,i),null,id);
    for(const [step,mark] of marks.entries()){
      assert.deepEqual(playMove(id,l,s,'cycle',i),{reason:null},id);
      assert.equal(cellMark(id,s,i),mark,id);
      assert.equal(s.undo.length,step+1,id+' saves exactly one state');
      assert.equal(s.selected,null,id);
    }
    undo(s);assert.equal(cellMark(id,s,i),marks.at(-2),id);
    redoMove(id,l,s,false);assert.equal(cellMark(id,s,i),null,id);
  }
});

test('atalhos não editam pistas, são validados e usam o mesmo histórico das casas',()=>{
  for(const [id,clues] of [['07','c'],['08','givens'],['19','givens'],['21','givens'],['29','givens']]){
    const l=getLevel(id+':1'),s=newSession(l),[fixed]=Object.keys(l[clues]);
    if(fixed===undefined)continue;
    const before=structuredClone(s);
    playMove(id,l,s,'cycle',+fixed);
    playMove(id,l,s,'direct',+fixed,{mark:shortcutMark(id,'erase')});
    assert.deepEqual(s,before,id);
  }
  const l=getLevel('08:1'),s=newSession(l);
  playMove('08',l,s,'direct',3,{mark:shortcutMark('08','square')});
  assert.equal(cellMark('08',s,3),2);
  assert.equal(s.undo.length,1);
  playMove('08',l,s,'cycle',3);
  assert.equal(cellMark('08',s,3),null);
  assert.equal(s.undo.length,2);
});

test('a assistência percorre cada tentativa recusada sem congelar a célula nem gravar respostas',()=>{
  const id='08',l=getLevel('08:1'),s=newSession(l);
  const before=structuredClone(s);
  const a=playMove(id,l,s,'cycle',3,{assisted:true});
  assert.deepEqual(a,{reason:'assistBlocked',cycle:0});
  assert.deepEqual(s,before);
  const b=playMove(id,l,s,'cycle',3,{assisted:true,priorCycle:a.cycle});
  assert.deepEqual(b,{reason:'assistBlocked',cycle:1});
  assert.deepEqual(s,before);
  const done=playMove(id,l,s,'cycle',3,{assisted:true,priorCycle:b.cycle});
  assert.equal(done.reason,null);
  assert.equal(cellMark(id,s,3),2);
  assert.equal(s.undo.length,1);
  playMove(id,l,s,'cycle',3,{assisted:true});
  assert.equal(cellMark(id,s,3),null);
  assert.equal(s.undo.length,2);
});

test('Inflow percorre os canais e a ausência de seta; Quarter Turn preserva o giro módulo 360°',()=>{
  const l=getLevel('06:1'),s=newSession(l),i=0;
  for(const edge of [...flowChannels(l)[i],-1]){
    assert.equal(playMove('06',l,s,'cell',i).reason,null);
    assert.equal(s.board.links[i],edge);
  }
  const q=getLevel('14:1'),rotation=newSession(q);
  for(const angle of [1,2,3,0]){
    assert.equal(playMove('14',q,rotation,'cell',0).reason,null);
    assert.equal(rotation.board.shapes[0],angle);
  }
});
