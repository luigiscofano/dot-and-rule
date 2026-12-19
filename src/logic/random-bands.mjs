import {boardArea,expertBenchmark,expertPressure,expertSeedPrefix} from './expert-levels.mjs';
import {difficultyIndex} from './generate.mjs';
import {perceptionScore,signals} from './difficulty-signals.mjs';
import {difficultyPressure,puzzleProof} from './expert-profile.mjs';
import {generateInflowSeeded,inflowSeedPrefix} from './inflow-seeded.mjs';
import {expertCuts} from './expert-cuts.mjs';
import {reserveSeeds} from './random-reserve.mjs';

// Cortes editoriais v1: ponto médio entre as medianas das duas amostras
// de referência para cada par de faixas adjacentes.
export const randomCuts=Object.freeze({
  '01':[45,85], // Mirror Line
  '02':[60,133], // Blackout
  '03':[38,53], // Ripple
  '04':[32,55], // Rigid Line
  '05':[32,46], // Beacon Run
  '06':[35,65], // Inflow
  '07':[29,45], // Underpass
  '08':[17,34], // Cascade
  '09':[21,32], // Offset
  '10':[175,369], // Misprint
  '11':[24,36], // Skip Turn
  '12':[31,44], // Pulse Ring
  '13':[52,102], // Seams
  '14':[93,153], // Quarter Turn
  '15':[39,67], // Overprint
  '16':[38,45], // Fold
  '17':[19,36], // Margin
  '18':[19,28], // Reverse
  '19':[22,49], // Core
  '20':[13,27], // Dial
  '21':[27,59], // Wave
  '22':[35,48], // Perforate
  '23':[14,24], // Stride
  '24':[14,30], // Halfway
  '25':[19,29], // Slantwise
  '26':[22,46], // Odd Tracks
  '27':[97,144], // Sight Line
  '28':[17,30], // Tandem
  '29':[17,34], // Split Vote
});

export const randomAttempts=32;

export function randomScore(id,level){
  return perceptionScore[id](signals(id,level));
}

export function scoreFits(id,difficulty,score){
  if(!Number.isFinite(score)||score<0)return false;
  const [easyMax,mediumMax]=randomCuts[id];
  const tier=difficultyIndex(difficulty==='expert'?'hard':difficulty);
  if(tier===0)return score<=easyMax;
  if(tier===1)return score>easyMax&&score<=mediumMax;
  return score>mediumMax;
}

// Difícil mantém o corte antigo. Muito difícil usa a calibração da
// campanha: a pressão nova não é comparável diretamente ao corte antigo.
export function profileFits(id,difficulty,{score,pressure,campaignPressure}){
  if(!scoreFits(id,difficulty,score))return false;
  if(difficulty==='expert')return Number.isFinite(campaignPressure);
  if(difficulty==='hard')return campaignPressure===undefined&&Number.isFinite(pressure)&&pressure<=expertCuts[id];
  return true;
}

// A reserva também passa pela mesma prova e pelo mesmo corte; ela não
// contém respostas nem autoriza cair para outra faixa.
export function evaluateCandidate(game,difficulty,n,isSolved){
  let level;
  try {
    ({level}=difficulty==='expert'?game.generateExpert(n):
      game.id==='06'?generateInflowSeeded(n,difficulty):game.generate(n,difficulty));
  }catch {return null;}
  if(isSolved(level))return null;
  const score=randomScore(game.id,level);
  if(!scoreFits(game.id,difficulty,score))return null;
  const proof=puzzleProof(game.id,level);
  if(!proof.unique)return null;
  const pressure=difficultyPressure(game.id,level,proof);
  let campaignPressure;
  if(difficulty==='expert'){
    const baseline=expertBenchmark(game.id,game.finalLevel);
    campaignPressure=expertPressure(game.id,level,proof,pressure);
    if(boardArea(game.id,level)<baseline.area||campaignPressure<baseline.pressure)return null;
  }
  if(!profileFits(game.id,difficulty,{score,pressure,campaignPressure}))return null;
  const prefix=difficulty==='expert'?expertSeedPrefix:game.id==='06'?inflowSeedPrefix:'';
  return {seed:prefix?prefix+n:n,level,score,pressure,...(campaignPressure===undefined?{}:{campaignPressure})};
}

export function pickCalibrated(game,difficulty,start,isSolved){
  if(!Number.isInteger(start)||start<0||start>0xffffffff)throw new RangeError('Semente inicial inválida');
  difficultyIndex(difficulty==='expert'?'hard':difficulty);
  if(!Object.hasOwn(randomCuts,game.id))throw new RangeError('Jogo sem faixa calibrada');
  const reserve=reserveSeeds[game.id]?.[difficulty]??[];
  // A prova de rotas grandes é mais custosa. Mantemos novas amostras,
  // mas usamos a reserva cedo para não prender a geração no celular.
  const limit=difficulty==='expert'&&['05','18'].includes(game.id)?2:randomAttempts-reserve.length;
  for(let attempt=0;attempt<limit+reserve.length;attempt++){
    const fromReserve=attempt>=limit;
    const n=fromReserve
      ? reserve[(start%reserve.length+attempt-limit)%reserve.length]
      : (start+Math.imul(attempt,277803737))>>>0;
    const result=evaluateCandidate(game,difficulty,n,isSolved);
    if(result)return {...result,attempts:attempt+1,fromReserve};
  }
  return null;
}
