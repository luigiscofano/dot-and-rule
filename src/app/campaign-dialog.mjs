import { campaignLevels, campaignPosition, campaignEntry } from './campaign-order.mjs';
import { campaignKey } from './session.mjs';
import { action } from './ui-controls.mjs';

// A mesma seleção de fases é usada no catálogo e na partida, com os IDs salvos.
export function createCampaignDialog({ root, save, t, isMenu, go, renderScreen }) {
  let campaignDialog;
  function campaignButtons(gameId, current = 0) {
    const tiers = new Map();
    for (const { number, difficulty } of campaignLevels(gameId)) {
      if (!tiers.has(difficulty)) tiers.set(difficulty, []);
      tiers.get(difficulty).push(number);
    }
    return [...tiers]
      .map(([difficulty, entries]) => {
        const label = t(difficulty ?? 'campaign-levels');
        const buttons = entries
          .map((n) => {
            const position = campaignPosition(gameId, n);
            const completed = save.completed[campaignKey(gameId, n)];
            const style = completed === true ? 'legacy' : completed;
            const status = style ? t('completion-' + style) : '';
            const check = completed
              ? '<svg class="phase-check" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6l3 3 5-6"/></svg>'
              : '';
            return action(
              'l' + n,
              check ? `<span class="phase-number">${position}</span>${check}` : position,
              {
                label: t('level') + ' ' + position + (status ? ' · ' + status : ''),
                attrs: `aria-pressed="${current === n}"${style ? ` data-completion="${style}" title="${status}"` : ''}`
              }
            );
          })
          .join('');
        const grid = `<div class="levels" role="group" aria-label="${label}">${buttons}</div>`;
        return difficulty
          ? `<details class="campaign-tier" ${entries.includes(current) || (!current && difficulty === 'easy') ? 'open' : ''}><summary><span class="campaign-tier-label">${label}</span><span class="campaign-tier-range">${campaignPosition(gameId, entries[0])}–${campaignPosition(gameId, entries.at(-1))}</span></summary>${grid}</details>`
          : grid;
      })
      .join('');
  }
  function openCampaign(game, openerAction) {
    if (campaignDialog?.open) return;
    const dialog = document.createElement('dialog');
    campaignDialog = dialog;
    dialog.className = 'catalog-campaign-dialog';
    dialog.setAttribute('aria-labelledby', 'catalog-campaign-title');
    const entries = campaignLevels(game.id);
    const completed = entries.filter(
      ({ number }) => save.completed[campaignKey(game.id, number)]
    ).length;
    const next = entries.find(({ number }) => !save.completed[campaignKey(game.id, number)]);
    const [activeGame, activeNumber] = save.active.split(':');
    const current =
      isMenu() || activeGame !== game.id || !/^\d+$/.test(activeNumber) ? 0 : Number(activeNumber);
    dialog.innerHTML = `<header><h2 id="catalog-campaign-title" tabindex="-1">${game.title} · ${t('campaign-levels')}</h2>
    <button type="button" data-campaign-close aria-label="${t('close')}">×</button></header>
    <p class="campaign-summary">${completed}/${entries.length} ${t('progress')}</p>
    <div class="phase-picker" id="campaign-choices">${campaignButtons(game.id, current)}</div>
    ${next ? `<button type="button" class="campaign-next primary" data-next-campaign="${next.number}">${t('next-unfinished')} · ${campaignPosition(game.id, next.number)}</button>` : `<p class="campaign-summary">${t('all-complete')}</p>`}`;
    document.body.append(dialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target.closest('[data-campaign-close]')) {
        dialog.close();
        return;
      }
      const recommended = event.target.closest('[data-next-campaign]')?.dataset.nextCampaign;
      const selected = /^l([1-9]\d*)$/.exec(
        event.target.closest('[data-action]')?.dataset.action ?? ''
      );
      if (!selected && !recommended) return;
      const n = Number(recommended ?? selected[1]);
      if (!campaignEntry(game.id, n)) return;
      dialog.dataset.chosen = 'true';
      save.lastCampaign[game.id] = n;
      go(campaignKey(game.id, n));
      renderScreen(true);
    });
    dialog.addEventListener(
      'close',
      () => {
        dialog.remove();
        if (campaignDialog === dialog) campaignDialog = null;
        if (!dialog.dataset.chosen)
          root.querySelector(`[data-action="${openerAction}"]`)?.focus({ preventScroll: true });
      },
      { once: true }
    );
    dialog.showModal();
    dialog.querySelector('h2').focus();
  }
  return {
    get open() {
      return campaignDialog?.open;
    },
    show: openCampaign,
    close() {
      campaignDialog?.close();
    }
  };
}
