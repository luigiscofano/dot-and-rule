// Apresenta cadernos, revistas, seleção de edição e opções de layout.
import { catalogGroups, catalogNumbers } from './entrance.mjs';
import { catalogIcon } from './catalog-icons.mjs';
import { includedPhases, paperIds } from './paper-booklets.mjs';
import { magazineLabels, mixedMagazine, mixedMagazineIds } from './print-phase.mjs';
import { escapeText, emblem, heading } from './hub-primitives.mjs';

// Capas editoriais compactas: cores e símbolos do catálogo, sem modificar a impressão.
const miniCover = (title, category, art) =>
  `<span class="paper-mini-cover" data-category="${category}" aria-hidden="true"><b>Dot <i>&amp;</i> Rule.</b><small>Pencil Puzzles</small><span class="paper-cover-art">${art}</span><strong>${escapeText(title)}</strong></span>`;

const editionArt = (type) =>
  `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15" aria-hidden="true"><rect x="4" y="4" width="32" height="32"/><path d="M4 12h32M4 20h32M4 28h32M12 4v32M20 4v32M28 4v32"/>${type === 'week' ? '<path d="M4 4l8 8m0 0 8 8m0 8 8-8m0 8 8 8M20 4l8 8m0 0 8-8" stroke-width="2.2"/>' : type === 'experts' ? '<path d="M8 8l24 24M8 32 32 8M8 24h24M16 8v24" stroke-width="2.1"/>' : '<g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="16" r="2.8"/><circle cx="24" cy="24" r="2.8"/><circle cx="32" cy="32" r="2.8"/></g>'}</svg>`;

const layoutDrawing = (count) =>
  `<svg viewBox="0 0 35 45" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true"><rect x="4" y="2" width="27" height="41" rx="1.5"/>${count === 1 ? '<rect x="8" y="6" width="19" height="33" rx="1"/>' : count === 2 ? '<rect x="8" y="6" width="19" height="15" rx="1"/><rect x="8" y="24" width="19" height="15" rx="1"/>' : '<rect x="8" y="6" width="8" height="15" rx="1"/><rect x="19" y="6" width="8" height="15" rx="1"/><rect x="8" y="24" width="8" height="15" rx="1"/><rect x="19" y="24" width="8" height="15" rx="1"/>'}</svg>`;

export function paperPage({
  t,
  action,
  gameFor,
  levelsFor,
  books,
  book,
  addGame,
  language = 0,
  paperTab = 'mine',
  paperEditing = false,
  category = 'all'
}) {
  const [, , , , , summary, note] = magazineLabels(language);
  const displayIds = [...catalogNumbers(catalogGroups, paperIds.map(gameFor)).keys()];
  const tabs = `<div class="paper-tabs" role="group" aria-label="${t('hub-paper')}">${action('paper-tab-mine', t('paper-books'), { attrs: `aria-pressed="${paperTab === 'mine'}"` })}${action('paper-tab-ready', t('paper-tab-ready'), { attrs: `aria-pressed="${paperTab === 'ready'}"` })}</div>`;
  const mixed = mixedMagazineIds
    .map((id, i) => {
      const e = mixedMagazine(id, language, levelsFor),
        color = ['position', 'lines', 'patterns'][i];
      return action(
        'paper-magazine-' + id,
        `${miniCover(e.title, color, editionArt(id))}<span class="paper-edition-copy"><strong>${e.title}</strong><small>${e.description}</small></span>`,
        { className: 'paper-magazine-card mixed-edition', attrs: 'aria-haspopup="dialog"' }
      );
    })
    .join('');
  const categoryControls = ['all', ...catalogGroups]
    .map((group) =>
      action(
        'paper-category-' + group,
        t(group === 'all' ? 'paper-all-categories' : 'paper-' + group),
        { attrs: `aria-pressed="${category === group}"` }
      )
    )
    .join('');
  const magazines = `<section class="paper-magazines" aria-labelledby="magazines-title"><h2 id="magazines-title">${t('paper-special')}</h2><div class="paper-mixed-grid">${mixed}</div><header class="paper-section-heading"><h2>${t('paper-by-game')}</h2><small>40 ${t('paper-level-count')}</small></header><div class="paper-category-filters" role="group" aria-label="${t('paper-by-game')}">${categoryControls}</div><p>${summary}</p><div class="paper-magazine-grid">${displayIds
    .filter((id) => category === 'all' || gameFor(id).group === category)
    .map((id) => {
      const game = gameFor(id);
      return action(
        'paper-magazine-' + id,
        `${miniCover(game.title, game.group, catalogIcon(id))}<span class="paper-edition-copy"><strong>${game.title}</strong><small>40 ${t('paper-level-count')}</small><span class="paper-open-label">${t('paper-magazine-open')} ›</span></span>`,
        { className: 'paper-magazine-card', attrs: 'aria-haspopup="dialog"' }
      );
    })
    .join('')}</div></section>`;
  const title = heading(t('hub-paper'), t('paper-hub-intro'));
  if (paperTab === 'ready')
    return `<main class="hub-extra paper-hub paper-redesign">${title}${tabs}${magazines}</main>`;
  const name = (entry) => entry.name || t('paper-booklet') + ' ' + entry.id;
  const trash =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h12M8 6V3.5h4V6m-6 0 .8 11h6.4L14 6M9 9v5m2-5v5"/></svg>';
  const visibleKeys = (entry) => entry.keys.filter((key) => paperIds.includes(key.split(':')[0]));
  const library = `<div class="paper-library" role="group" aria-labelledby="paper-library-title"><div class="paper-create-hero"><div class="paper-create-copy"><h2>${t('paper-make')}</h2><p>${t('paper-intro')}</p>${action('paper-new', '+ ' + t('paper-new'), { className: 'primary paper-new-book' })}</div><div class="paper-create-art" aria-hidden="true">${miniCover('Puzzles', 'lines', editionArt('week'))}${miniCover('Puzzles', 'position', editionArt('intro'))}<span class="paper-pencil"></span></div></div><header class="paper-section-heading"><h2 id="paper-library-title">${t('paper-shelf')}</h2><small>${books.length}</small></header>
    ${
      books.length
        ? `<ul class="paper-library-list">${books
            .map((entry) => {
              const first = visibleKeys(entry)[0]?.split(':')[0],
                game = first ? gameFor(first) : null;
              return `<li class="paper-library-row" data-book-id="${entry.id}">
      ${action('paper-open-' + entry.id, `${miniCover(name(entry), game?.group ?? 'position', game ? catalogIcon(first) : editionArt('intro'))}<span class="paper-library-details"><span class="paper-library-name">${escapeText(name(entry))}</span><small>${visibleKeys(entry).length} ${t('paper-level-count')} · ${entry.layout} / A4</small><span class="paper-open-label">${t('paper-edit')} ›</span></span>`, { className: 'paper-library-open', attrs: `aria-pressed="${entry.id === book?.id}"` })}
      ${action('paper-delete-' + entry.id, trash, { label: escapeText(t('paper-delete') + ' · ' + name(entry)), className: 'paper-library-delete', attrs: 'aria-haspopup="dialog"' })}
    </li>`;
            })
            .join('')}</ul>`
        : `<p class="paper-empty">${t('paper-no-books')}</p>`
    }
    <div class="paper-ready-callout"><h3>${t('paper-tab-ready')}</h3>${action('paper-explore-ready', `${miniCover(t('paper-tab-ready'), 'patterns', editionArt('intro'))}<span><b>${t('paper-explore')}</b><small>A4 · ${t('paper-answers')}</small><span class="paper-open-label">${t('paper-magazine-open')} ›</span></span>`, { className: 'paper-ready-link' })}</div></div>`;
  if (!book)
    return `<main class="hub-extra paper-hub paper-redesign" data-editing="false">${title}${tabs}<section class="paper-workspace paper-panel paper-workspace--empty" aria-labelledby="paper-library-title">${library}<p id="paper-status" role="status"></p></section></main>`;
  const count = includedPhases(book).length;
  const gameOptions = displayIds
    .map(
      (id) =>
        `<option value="${id}" ${id === addGame ? 'selected' : ''}>${gameFor(id).title}</option>`
    )
    .join('');
  const levelOptions = levelsFor(addGame)
    .map(
      ({ number, difficulty }, i) =>
        `<option value="${number}">${t('level')} ${i + 1}${difficulty ? ' · ' + t(difficulty) : ''}</option>`
    )
    .join('');
  const visible = visibleKeys(book),
    runs = [];
  // Agrupa apenas sequências contíguas, preservando alternâncias e a ordem de impressão.
  visible.forEach((key, index) => {
    const [id] = key.split(':');
    const last = runs.at(-1);
    if (last?.id === id) last.items.push({ key, index });
    else runs.push({ id, items: [{ key, index }] });
  });
  const phaseOf = (key) => {
    const [id, number] = key.split(':');
    return levelsFor(id).findIndex((entry) => entry.number === Number(number)) + 1;
  };
  const rows = runs
    .map(({ id, items }) => {
      const game = gameFor(id),
        excluded = book.filter && book.filter !== id;
      return `<li class="paper-run"><details open><summary>${emblem(game)}<span><strong>${game.title}</strong><small>${items.length} ${t('paper-level-count')}${excluded ? ' · ' + t('paper-excluded') : ''}</small></span></summary><ul>${items.map(({ key, index }) => `<li class="extra-paper-row"><strong>${t('level')} ${phaseOf(key)}</strong><span class="paper-row-controls">${action('paper-up-' + key, '↑', { label: t('paper-up') + ' · ' + game.title + ' ' + phaseOf(key), off: index === 0 })}${action('paper-down-' + key, '↓', { label: t('paper-down') + ' · ' + game.title + ' ' + phaseOf(key), off: index === visible.length - 1 })}${action('paper-remove-' + key, '×', { label: t('paper-remove') + ' · ' + game.title + ' ' + phaseOf(key) })}</span></li>`).join('')}</ul></details></li>`;
    })
    .join('');
  return `<main class="hub-extra paper-hub paper-redesign" data-editing="${paperEditing}">${title}${tabs}<section class="paper-workspace paper-panel" aria-label="${t('hub-paper')}">${library}<div class="paper-editor">
      <section class="paper-block paper-booklet-settings" aria-labelledby="paper-booklet-title">${action('paper-back', '‹ ' + t('paper-back'), { className: 'paper-mobile-back' })}<h3 id="paper-booklet-title">${t('paper-make')}</h3>
        <label>${t('paper-name')}<input id="paper-name" maxlength="72" value="${escapeText(book.name)}" placeholder="${escapeText(name(book))}"></label>
      </section>
      <section class="paper-block paper-contents" aria-labelledby="paper-contents-title"><header><h3 id="paper-contents-title">1. ${t('paper-content')}</h3><span class="paper-count">${visible.length}</span></header>
        <div class="paper-booklet-add"><p class="paper-add-title">${t('paper-add-many')}</p><div class="paper-booklet-fields"><label>${t('paper-game')}<select id="paper-add-game">${gameOptions}</select></label><label>${t('level')}<select id="paper-add-level">${levelOptions}</select></label><label>${t('paper-until')}<select id="paper-add-end"><option value="">${t('paper-only-level')}</option>${levelOptions}</select></label></div>${action('paper-add', '+ ' + t('paper-add'))}</div>
        <p id="paper-status" role="status"></p><ul class="extra-paper-list">${rows || `<li class="paper-empty">${t('paper-empty')}</li>`}</ul>
      </section>
      <section class="paper-block paper-booklet-settings" aria-labelledby="paper-print-title"><h3 id="paper-print-title">2. ${t('paper-print-options')}</h3><span class="paper-layout-caption">${t('paper-layout')}</span><div class="paper-layout-tiles" role="group" aria-label="${t('paper-layout')}">${[1, 2, 4].map((n) => action('paper-layout-' + n, `${layoutDrawing(n)}<span>${n} ${t(n === 1 ? 'paper-puzzle' : 'paper-puzzles')}</span>`, { attrs: `aria-pressed="${book.layout === n}"` })).join('')}</div><label>${t('paper-filter')}<select id="paper-filter"><option value="">${t('paper-all')}</option>${displayIds.map((id) => `<option value="${id}" ${id === book.filter ? 'selected' : ''}>${gameFor(id).title}</option>`).join('')}</select></label>
        <div class="paper-preview-summary"><h3>${t('paper-print-summary')}</h3><p>A4 · ${count} ${t('paper-level-count')} · ${t('paper-answers')}</p><p class="paper-print-note">${note}</p>${action('preview-paper', t('paper-preview-print') + ' (' + count + ')', { off: count === 0, className: 'primary extra-preview' })}</div>
      </section>
    </div></section></main>`;
}
