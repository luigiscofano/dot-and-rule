import {campaign} from './campaign.mjs';
import {campaignExpansion} from './campaign-expansion.mjs';
import {repairInflowCampaign} from './campaign-inflow-repairs.mjs';
import {halfwayCalibration} from './campaign-halfway-calibration.mjs';

// O número salvo continua identificando o mesmo tabuleiro, mesmo quando
// uma fase inédita entra antes dele na ordem apresentada ao jogador.
const definitions=new Map(campaign.map(({id,levels})=>{
  const entries=new Map(levels.map(entry=>[entry.number,entry]));
  const original=campaignExpansion[id]?.map(({number,difficulty,data})=>{
    const entry=entries.get(number)??{number,data,revision:1};
    return {...entry,difficulty,data:id==='06'?repairInflowCampaign(number,entry.data):entry.data};
  })??levels;
  // A campanha histórica continua auditável; somente os mapas recalibrados
  // ganham nova revisão.
  const ordered=original.map(entry=>{
    const replacement=id==='24'?halfwayCalibration[entry.number]:undefined;
    return replacement?{...entry,data:replacement,revision:(entry.revision??1)+1,rebalance:true}:entry;
  });
  return [id,{ordered,byNumber:new Map(ordered.map(entry=>[entry.number,entry])),
    originalByNumber:new Map(original.map(entry=>[entry.number,entry]))}];
}));

export const campaignLevels=id=>definitions.get(id)?.ordered??[];
export const originalCampaignEntry=(id,number)=>definitions.get(id)?.originalByNumber.get(number);
export const campaignEntry=(id,number)=>definitions.get(id)?.byNumber.get(number);
export const campaignPosition=(id,number)=>campaignLevels(id).findIndex(entry=>entry.number===number)+1;
export function campaignNeighbor(id,number,direction){
  const position=campaignPosition(id,number);
  return position?campaignLevels(id)[position-1+direction]?.number:undefined;
}
