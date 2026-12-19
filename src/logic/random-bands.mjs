import {difficultyIndex} from './generate.mjs';
import {perceptionScore,signals} from './difficulty-signals.mjs';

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

export const randomAttempts=12;

export function randomScore(id,level){
  return perceptionScore[id](signals(id,level));
}

export function scoreFits(id,difficulty,score){
  if(!Number.isFinite(score)||score<0)return false;
  const [easyMax,mediumMax]=randomCuts[id];
  const tier=difficultyIndex(difficulty);
  if(tier===0)return score<=easyMax;
  if(tier===1)return score>easyMax&&score<=mediumMax;
  return score>mediumMax;
}

// A filtragem vale apenas para partidas novas. O identificador guarda a
// semente aprovada, não esta semente inicial nem a quantidade de tentativas.
export function pickCalibrated(game,difficulty,start,isSolved){
  if(!Number.isInteger(start)||start<0||start>0xffffffff) throw new RangeError('Semente inicial inválida');
  difficultyIndex(difficulty);
  if(!Object.hasOwn(randomCuts,game.id))throw new RangeError('Jogo sem faixa calibrada');
  for(let attempt=0;attempt<randomAttempts;attempt++){
    const seed=(start+Math.imul(attempt,277803737))>>>0;
    let level;
    try { ({level}=game.generate(seed,difficulty)); }
    catch { continue; }
    if(isSolved(level))continue;
    const score=randomScore(game.id,level);
    if(scoreFits(game.id,difficulty,score))return {seed,level,score,attempts:attempt+1};
  }
  return null;
}
