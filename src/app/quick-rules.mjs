import { quickRuleExample, quickRuleCopy } from './quick-rule-data.mjs';
import { ruleLabels } from './rule-examples.mjs';
import { quickRulePlate } from './quick-rule-plates.mjs';

const drawings = new Map();

// Cada dupla de desenhos apresenta a condição de vitória e uma violação real;
// nenhuma imagem é derivada do tabuleiro em andamento.
export function quickDrawing(id, lang, silkEasy = false) {
  const key = id + ':' + lang + (silkEasy ? ':easy' : '');
  if (!drawings.has(key)) {
    const ex = quickRuleExample(id, silkEasy);
    const language = Math.max(0, ['en', 'pt-BR', 'es', 'fr'].indexOf(lang));
    const [, goodLabel, badLabel, footer, goodProof, goodDetail, badProof, badDetail] =
      quickRuleCopy(id, lang, silkEasy);
    const figure = (kind, label, proof, detail) =>
      `<figure aria-label="${ruleLabels[kind === 'good' ? 2 : 1][language]}" class="quick-example-${kind === 'good' ? 'before' : 'after'} rule-example-${kind}"><figcaption class="quick-example-label"><span aria-hidden="true" class="rule-status">${kind === 'good' ? '✓' : '×'}</span><span>${label}</span></figcaption><div class="quick-illustration">${quickRulePlate(id, ex, kind, lang)}</div>${proof ? `<p class="quick-proof">${proof}</p>` : ''}${detail ? `<p class="quick-proof-detail">${detail}</p>` : ''}</figure>`;
    drawings.set(
      key,
      `<div class="quick-rule-diagrams"><div class="quick-example">${figure('good', goodLabel, goodProof, goodDetail)}${figure('bad', badLabel, badProof, badDetail)}</div><p class="quick-example-caption">${footer}</p></div>`
    );
  }
  return drawings.get(key);
}

export function quickRules(id, lang, t, expanded = true, level) {
  const silkEasy = id === '32' && level?.tiles?.length === 2;
  const [goal] = quickRuleCopy(id, lang, silkEasy);
  const currentGoal = id === '24' && level?.noCrossings ? goal + ' ' + t('halfway-no-cross') : goal;
  return `<details class="quick-rules" id="quick-rules-card" data-rules-for="${id}" aria-labelledby="quick-rules-heading"${expanded ? ' open' : ''}><summary><h2 id="quick-rules-heading">${t('quick-rules')}</h2></summary><p class="quick-goal">${currentGoal}</p>${quickDrawing(id, lang, silkEasy)}</details>`;
}
