import {solveMirror,solveBlackout} from './prints.mjs';
import {deductionIds,dotGames,solveDeduction} from './deductions.mjs';
import {ringIds,solveRings} from './rings.mjs';
import {coverIds,solveCovers} from './covers.mjs';
import {rotationIds,solveRotation} from './rotation-prints.mjs';
import {placementIds,solvePlacement} from './placement.mjs';
import {patternIds,solveGrid,solveTracks} from './pattern-grids.mjs';
import {trailIds,solveTrail} from './trails.mjs';
import {solveRigid} from './rigid-line.mjs';
import {solveStride,solveHalfway} from './paired-routes.mjs';
import {solveInflow} from './inflow.mjs';
import {solveTandem} from './tandem.mjs';
import {solveBackbeat} from './backbeat.mjs';
import {solveSplitVote} from './split-vote.mjs';

export const orderedGame=id=>id==='23'||trailIds.includes(id);
export const pairGame=id=>['13','20','22','24'].includes(id);
const entries=shapes=>Object.entries(shapes).map(([a,b])=>[+a,b]);
const marksFromBinary=values=>values.flatMap((value,i)=>value===1?[i]:[]);
const omitGivens=(values,givens)=>Object.fromEntries(Object.entries(values).filter(([i])=>!Object.hasOwn(givens??{},i)));
const impossible={status:'impossible'}, unknown={status:'unknown'};
const found=(key,values)=>({status:'possible',solution:{[key]:values}});
const fromList=(key,solutions,normalise=values=>values)=>solutions.length?found(key,normalise(solutions[0])):impossible;
const fromProof=(key,{solutions,exhaustive},normalise)=>solutions.length?fromList(key,solutions,normalise):exhaustive===false?unknown:impossible;

// Tanto a assistência como a dica completam o estado atual a partir das regras.
// O resultado conserva o formato do tabuleiro, sem usar o gabarito do gerador.
export function completeBoard(id,level,{dots,shapes,links},{budget=60000}={}){
  const opts={limit:1,budget};
  const numeric=values=>omitGivens(values,level.givens);
  if(id==='01'||id==='02'){
    const target=(id==='01'?solveMirror:solveBlackout)(level);
    return dots.every(i=>target.includes(i))?found('dots',target.filter(i=>!level.g?.includes(i))):impossible;
  }
  if(id==='06'){
    const proof=solveInflow(level,{fixed:links,budget});
    return proof.links?found('links',proof.links):proof.exhausted?unknown:impossible;
  }
  if(id==='26'){
    const proof=solveTracks(level,dots);
    return proof.consistent?found('dots',proof.solution):impossible;
  }
  if(id==='28') return fromProof('dots',solveTandem(level,dots,opts),pairs=>pairs.flat().filter(i=>!level.g.includes(i)));
  if(id==='30') return fromProof('shapes',solveBackbeat(level,shapes,opts),numeric);
  if(id==='29') return fromProof('shapes',solveSplitVote(level,shapes,opts),numeric);
  if(id==='04') return fromProof('dots',solveRigid(level,dots,opts));
  if(id==='23') return fromProof('dots',solveStride(level,dots,opts),path=>path.slice(1));
  if(id==='24') return fromProof('shapes',solveHalfway(level,entries(shapes),opts),Object.fromEntries);
  if(trailIds.includes(id)) return fromProof('dots',solveTrail(id,level,dots,opts),path=>path.slice(1));
  if(placementIds.includes(id)) return fromProof('dots',solvePlacement(id,level,dots,opts),target=>target.filter(i=>!level.g?.includes(i)));
  if(patternIds.includes(id)) return fromProof('shapes',solveGrid(id,level,shapes,opts),numeric);
  if(deductionIds.includes(id)){
    const proof=solveDeduction(id,level,{dots,shapes},opts);
    return dotGames.includes(id)?fromProof('dots',proof,marksFromBinary):fromProof('shapes',proof,numeric);
  }
  if(rotationIds.includes(id)) return fromList(id==='15'?'dots':'shapes',
    solveRotation(id,level,{fixed:id==='15'?dots:shapes,limit:1}));
  if(ringIds.includes(id)) return fromList(id==='12'?'dots':'shapes',
    solveRings(id,level,{placed:id==='12'?dots:shapes,limit:1}));
  if(coverIds.includes(id)) return fromList('shapes',solveCovers(id,level,{placed:shapes,limit:1}));
  throw new RangeError('Jogo sem verificador de completude: '+id);
}
