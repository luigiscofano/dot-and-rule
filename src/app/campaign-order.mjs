import {campaign} from './campaign.mjs';
import {campaignExpansion} from './campaign-expansion.mjs';
import {repairInflowCampaign} from './campaign-inflow-repairs.mjs';

// O número salvo continua identificando o mesmo tabuleiro, mesmo quando
// uma fase inédita entra antes dele na ordem apresentada ao jogador.
const definitions=new Map(campaign.map(({id,levels})=>{
  const entries=new Map(levels.map(entry=>[entry.number,entry]));
  const ordered=campaignExpansion[id]?.map(({number,difficulty,data})=>{
    const entry=entries.get(number)??{number,data,revision:1};
    return {...entry,difficulty,data:id==='06'?repairInflowCampaign(number,entry.data):entry.data};
  })??levels;
  return [id,{ordered,byNumber:new Map(ordered.map(entry=>[entry.number,entry]))}];
}));

export const campaignLevels=id=>definitions.get(id)?.ordered??[];
export const campaignEntry=(id,number)=>definitions.get(id)?.byNumber.get(number);
export const campaignPosition=(id,number)=>campaignLevels(id).findIndex(entry=>entry.number===number)+1;
export function campaignNeighbor(id,number,direction){
  const position=campaignPosition(id,number);
  return position?campaignLevels(id)[position-1+direction]?.number:undefined;
}
