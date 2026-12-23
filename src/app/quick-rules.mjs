import {ruleBoard,ruleExamples,ruleLabels} from './rule-examples.mjs';

const drawings=new Map();

export function quickDrawing(id,lang,t){
  const key=id+':'+lang;
  if(!drawings.has(key)){
    const i=Math.max(0,['en','pt-BR','es','fr'].indexOf(lang));
    const examples=ruleExamples(id);
    // O quadro completo demonstra as condições de vitória; o contraste ao lado
    // mostra por que uma configuração semelhante não satisfaz a regra.
    const {level,good,bad,focus,badFocus,tracks,copy}=examples[0];
    const figure=(type,session,cells,label)=>`<figure class="quick-example-${type==='good'?'before':'after'} rule-example-${type}"><figcaption class="quick-example-label"><span aria-hidden="true" class="rule-status">${type==='good'?'✓':'×'}</span> ${label}</figcaption><div class="quick-illustration">${ruleBoard(id,level,session,t,{focus:cells,kind:type,tracks})}</div></figure>`;
    drawings.set(key,`<div class="quick-rule-diagrams"><div class="quick-example" aria-hidden="true" inert>${figure('good',good,focus,ruleLabels[2][i])}${figure('bad',bad,badFocus,ruleLabels[1][i])}</div><p class="quick-example-caption">${copy[i]}</p></div>`);
  }
  return drawings.get(key);
}

export function quickRules(id,lang,t){
  const drawing=quickDrawing(id,lang,t);
  const reminders={
    '03':['Match the displayed dot total.', 'Respeite o total de pontos indicado.', 'Respeta el total de puntos indicado.', 'Respectez le total de points indiqué.'],
    '27':['Match the displayed dot total.', 'Respeite o total de pontos indicado.', 'Respeta el total de puntos indicado.', 'Respectez le total de points indiqué.'],
    '20':['Use every endpoint and every requested sum exactly once per occurrence.', 'Use cada ponta e cada soma pedida uma vez por ocorrência.', 'Usa cada extremo y cada suma exigida una vez por ocurrencia.', 'Utilisez chaque extrémité et chaque somme demandée une fois par occurrence.'],
    '06':['Each node except zero needs an outgoing arrow; cycles are forbidden.', 'Cada nó exceto zero precisa de uma seta de saída; ciclos são proibidos.', 'Cada nodo salvo cero necesita una flecha de salida; no hay ciclos.', 'Chaque nœud sauf zéro a une flèche sortante ; cycles interdits.'],
    '24':['Every endpoint and midpoint is used once.', 'Cada ponta e ponto médio é usado uma vez.', 'Usa cada extremo y punto medio una vez.', 'Chaque extrémité et milieu est utilisé une fois.'],
    '28':['Exactly two dots per region, including printed ones.', 'Exatamente dois pontos por região, incluindo os impressos.', 'Exactamente dos puntos por región, incluidos los impresos.', 'Exactement deux points par région, points donnés compris.'],
  };
  const langIndex=['en','pt-BR','es','fr'].indexOf(lang), reminder=reminders[id]?.[Math.max(0,langIndex)];
  const body=id==='30'
    ? `<ol class="quick-steps"><li>${t('quick-beat-row')}</li><li>${t('quick-beat-column')}</li><li>${t('quick-beat-cross')}</li></ol>`
    : `<p>${t('rule-'+id)}</p>`;
  return `<section class="quick-rules" data-rules-for="${id}" aria-labelledby="quick-rules-heading"><h2 id="quick-rules-heading">${t('quick-rules')}</h2>${body}${reminder?`<p>${reminder}</p>`:''}<p class="quick-gesture">${t('guide-'+id)}</p>${drawing}</section>`;
}
