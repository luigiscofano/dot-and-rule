// Reproduz a campanha e a fila diária a partir de sementes estáveis.
import {writeFileSync} from 'node:fs';
import {generateSilkMill,silkMillEvidence,silkMillFingerprint,silkMillSolutionFingerprint} from '../src/logic/silkmill.mjs';

const tiers=[['easy',10],['medium',15],['hard',25],['expert',25],['extreme',25]];
const usedBoards=new Set(),usedSolutions=new Set(), campaign=[];
const key=level=>[silkMillFingerprint(level),silkMillSolutionFingerprint(level)];
const novel=level=>{const [b,s]=key(level);return !usedBoards.has(b)&&!usedSolutions.has(s);};
const register=level=>{const [b,s]=key(level);usedBoards.add(b);usedSolutions.add(s);};

for (const [difficulty,amount] of tiers) {
  const uniqueScores=new Map();
  for(let i=0;i<2500;i++) {
    const seed=(Math.imul(i+1,2654435761)+17001)>>>0;
    const data=generateSilkMill(seed,difficulty);
    const evidence=silkMillEvidence(data);
    if(!evidence.unique||!evidence.solved||!novel(data))continue;
    const candidates=uniqueScores.get(evidence.score)??[];
    candidates.push({seed,difficulty,revision:1,evidence,data});
    uniqueScores.set(evidence.score,candidates);
  }
  const scores=[...uniqueScores.keys()].sort((a,b)=>a-b);
  if(scores.length<amount)throw new Error('Pontuações distintas insuficientes: '+difficulty);
  // Amostragem distribuída entre os quantis, mantendo a ordem crescente e
  // buscando a última faixa mais exigente sem saltos de pontuação arbitrários.
  const selected=new Set(Array.from({length:amount},(_,i)=>Math.round(i*(scores.length-1)/(amount-1))));
  for(const index of selected){
    let candidate=uniqueScores.get(scores[index]).find(c=>novel(c.data));
    if(!candidate)throw new Error('Não há tabuleiro novo na pontuação '+scores[index]);
    register(candidate.data);
    campaign.push({number:campaign.length+1,...candidate});
  }
  console.log(difficulty,amount,'pontuações possíveis:',scores.length,'faixa:',campaign.at(-amount).evidence.score,campaign.at(-1).evidence.score);
}
const daily={};
for(let day=0;day<60;day++){
  const stamp=new Date(Date.UTC(2026,11,25+day)).toISOString().slice(0,10);
  const difficulty=tiers[(day*3+2)%tiers.length][0];
  for(let attempt=0;attempt<500;attempt++){
    const seed=Array.from(stamp+':silkmill:'+attempt).reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);
    const level=generateSilkMill(seed,difficulty),evidence=silkMillEvidence(level);
    if(!novel(level)||!evidence.unique||!evidence.solved)continue;
    register(level);daily[stamp]=[difficulty,level];break;
  }
  if(!daily[stamp])throw new Error('Diário indisponível: '+stamp);
}
const header='// Gerado por node tools/build-silkmill.mjs; cada fase tem prova de unicidade.\n';
writeFileSync(new URL('../src/app/campaign-silkmill.mjs',import.meta.url),header+'export const silkMillCampaign = '+JSON.stringify(campaign,null,0)+';\n');
writeFileSync(new URL('../src/app/daily-silkmill.mjs',import.meta.url),header+'export const silkMillDaily = '+JSON.stringify(daily,null,0)+';\n');
