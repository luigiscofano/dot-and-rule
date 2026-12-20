import { chooseCell, chooseShape, redo } from './session.mjs';
import { nextCellMark, setCellMark } from './cell-cycles.mjs';
import { solveMirror, solveBlackout } from '../logic/prints.mjs';
import { deductionIds, solveDeduction } from '../logic/deductions.mjs';
import { ringIds, solveRings } from '../logic/rings.mjs';
import { coverIds, solveCovers } from '../logic/covers.mjs';
import { rotationIds, solveRotation } from '../logic/rotation-prints.mjs';
import { placementIds, solvePlacement } from '../logic/placement.mjs';
import { patternIds, solveGrid, solveTracks } from '../logic/pattern-grids.mjs';
import { trailIds, solveTrail } from '../logic/trails.mjs';
import { solveRigid } from '../logic/rigid-line.mjs';
import { solveStride, solveHalfway } from '../logic/paired-routes.mjs';
import { solveInflow } from '../logic/inflow.mjs';
import { solveTandem } from '../logic/tandem.mjs';
import {solveBackbeat} from '../logic/backbeat.mjs';
import { solveSplitVote } from '../logic/split-vote.mjs';

const one={limit:1,budget:60000};
const result=proof=>proof.solutions.length?'possible':proof.exhaustive===false?'unknown':'impossible';
const exists=value=>value?'possible':'impossible';

// Restrições vêm da jogada e do enunciado, nunca do gabarito armazenado.
export function completionStatus(id,level,{dots,shapes,links}){
  if(id==='01'||id==='02'){
    const solution=(id==='01'?solveMirror:solveBlackout)(level);
    return exists(dots.every(i=>solution.includes(i)));
  }
  if(id==='06'){
    const proof=solveInflow(level,{fixed:links,budget:one.budget});
    return proof.links?'possible':proof.exhausted?'unknown':'impossible';
  }
  if(id==='26') return exists(solveTracks(level,dots).consistent);
  if(id==='28') return result(solveTandem(level,dots,one));
  if(id==='30') return result(solveBackbeat(level,shapes,one));
  if(id==='29') return result(solveSplitVote(level,shapes,one));
  if(id==='04') return result(solveRigid(level,dots,one));
  if(id==='23') return result(solveStride(level,dots,one));
  if(id==='24') return result(solveHalfway(level,Object.entries(shapes).map(([a,b])=>[+a,b]),one));
  if(trailIds.includes(id)) return result(solveTrail(id,level,dots,one));
  if(placementIds.includes(id)) return result(solvePlacement(id,level,dots,one));
  if(patternIds.includes(id)) return result(solveGrid(id,level,shapes,one));
  if(deductionIds.includes(id)) return result(solveDeduction(id,level,{dots,shapes},one));
  if(rotationIds.includes(id)) return exists(solveRotation(id,level,{fixed:id==='15'?dots:shapes,limit:1}).length);
  if(ringIds.includes(id)) return exists(solveRings(id,level,{placed:id==='12'?dots:shapes,limit:1}).length);
  if(coverIds.includes(id)) return exists(solveCovers(id,level,{placed:shapes,limit:1}).length);
  throw new RangeError('Unsupported assisted game: '+id);
}

function relaxes(before,after){
  return after.dots.every(i=>before.dots.includes(i))&&
    Object.entries(after.shapes).every(([i,v])=>before.shapes[i]===v)&&
    after.links.every((to,i)=>to===-1||before.links[i]===to);
}

// A rejeição não altera seleção, tabuleiro, histórico ou marcas do jogador. A
// próxima pressão cíclica pode experimentar a opção seguinte sem gravar a anterior.
export function playMove(id,level,s,kind,value,{assisted=false,priorCycle,mark}={}){
  const opts={free:true,priorCycle};
  const chosen=kind==='cycle'?nextCellMark(id,level,s,value,priorCycle):mark;
  const attempt=target=>kind==='shape'?chooseShape(level,target,value,id,opts):
    kind==='cycle'||kind==='direct'?setCellMark(id,level,target,value,chosen):chooseCell(id,level,target,value,opts);
  // Quando já há quatro emissores, o próximo toque ainda pode marcar o X.
  const limitRejection=reason=>kind==='cycle'&&reason==='pulse-four'?{reason,cycle:chosen}:{reason};
  if(!assisted) return limitRejection(attempt(s));
  const draft={...s,undo:[],redo:[]};
  const reason=attempt(draft);
  // A geometria da entrada vem antes da prova de completude.
  if(reason) return limitRejection(reason);
  const next=draft.board;
  if(next!==s.board){
    if(!relaxes(s.board,next)){
      const proof=completionStatus(id,level,next);
      if(proof!=='possible'){
        const cycle=kind==='cycle'?chosen:kind==='direct'?undefined:id==='14'?next.shapes[value]:id==='10'?value:
          id==='06'&&!['link','erase'].includes(s.tool)?next.links[value]:undefined;
        return {reason:proof==='impossible'?'assistBlocked':'assistUnverified',cycle};
      }
    }
    s.undo.push(s.board);
    s.board=next;
    s.redo=[];
  }
  s.selected=draft.selected;
  return {reason:null};
}

export function redoMove(id,level,s,assisted){
  const next=s.redo.at(-1);
  if(assisted&&next&&!relaxes(s.board,next)){
    const proof=completionStatus(id,level,next);
    if(proof!=='possible') return proof==='impossible'?'assistBlocked':'assistUnverified';
  }
  redo(s);
  return null;
}
