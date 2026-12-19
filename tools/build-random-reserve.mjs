import {readFile,writeFile} from 'node:fs/promises';
import {games,difficulties,newSession,won} from '../src/app/session.mjs';
import {evaluateCandidate} from '../src/logic/random-bands.mjs';

// Esta série não coincide com as sementes de calibração nem da auditoria.
// Mantém diversidade de tabuleiros, não apenas diversidade de sementes.
const rows=games.map(game=>{
  const byDifficulty=difficulties.map((difficulty,band)=>{
    const seeds=[],seen=new Set();
    for(let i=0;i<512&&seeds.length<4;i++){
      const n=Math.imul(69389+31*Number(game.id)+97*band+i,2654435761)>>>0;
      const result=evaluateCandidate(game,difficulty,n,l=>won(game.id,l,newSession(l)));
      if(!result)continue;
      const key=JSON.stringify(result.level);
      if(seen.has(key))continue;
      seen.add(key);seeds.push(n);
    }
    if(seeds.length!==4)throw Error('Reserva incompleta: '+game.id+' '+difficulty);
    return [difficulty,seeds];
  });
  return '  '+JSON.stringify(game.id)+': '+JSON.stringify(Object.fromEntries(byDifficulty));
});
const code='// Gerado por node tools/build-random-reserve.mjs.\n'
  +'// Cada semente é verificada pelas regras e pertence à sua própria faixa.\n'
  +'export const reserveSeeds = {\n'+rows.join(',\n')+'\n};\n';
const file=new URL('../src/logic/random-reserve.mjs',import.meta.url);
if(process.argv.includes('--check')){
  if(await readFile(file,'utf8')!==code)throw Error('Regere a reserva de sementes.');
}else await writeFile(file,code);
console.log('116 combinações, quatro sementes aprovadas em cada uma.');
