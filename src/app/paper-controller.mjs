import { paperPage } from './hub-extras.mjs';
import {
  activeBook,
  addPaperPhase,
  createBooklet,
  deleteBooklet,
  includedPhases,
  paperIds,
  paperName,
  readBooklets,
  writeBooklets
} from './paper-booklets.mjs';
import { campaignLevels } from './campaign-order.mjs';
import { gameFor, campaignKey, getLevel, languages } from './session.mjs';
import {
  printableBooklet,
  printableMagazine,
  printSheets,
  magazineKeys,
  magazineLabels,
  mixedMagazine,
  mixedMagazineIds
} from './print-phase.mjs';
import { catalogGroups } from './entrance.mjs';
import { action } from './ui-controls.mjs';

// Mantém a edição, o diálogo e a persistência dos cadernos em uma única unidade.
// A aplicação só intermedeia a navegação e o backup compartilhado.
export function createPaperController({ storage, save, root, t, render, isPaperActive }) {
  const booklets = readBooklets(storage, save.paperLayout);
  let paperAddGame = '25',
    paperTab = 'mine',
    paperEditing = false,
    paperCategory = 'all';
  let paperDialog;

  function confirmDeleteBooklet(id) {
    const book = booklets.books.find((entry) => entry.id === id);
    if (!book || paperDialog?.open) return;
    const dialog = document.createElement('dialog');
    paperDialog = dialog;
    dialog.className = 'restart-dialog paper-delete-dialog';
    dialog.setAttribute('aria-labelledby', 'paper-delete-title');
    dialog.setAttribute('aria-describedby', 'paper-delete-detail');
    dialog.innerHTML = `<form method="dialog">
    <h2 id="paper-delete-title">${t('paper-delete')}</h2>
    <strong class="paper-delete-name"></strong>
    <p id="paper-delete-detail">${t('paper-delete-detail')}</p>
    <div class="restart-options"><button value="cancel" autofocus>${t('paper-cancel')}</button><button value="delete">${t('paper-delete')}</button></div>
  </form>`;
    dialog.querySelector('.paper-delete-name').textContent =
      book.name || t('paper-booklet') + ' ' + book.id;
    document.body.append(dialog);
    dialog.addEventListener(
      'close',
      () => {
        dialog.remove();
        if (paperDialog === dialog) paperDialog = null;
        if (!isPaperActive()) return;
        if (dialog.returnValue === 'delete' && deleteBooklet(booklets, id)) {
          paperEditing = false;
          updatePaper(
            booklets.active
              ? `[data-action="paper-open-${booklets.active}"]`
              : '[data-action="paper-new"]'
          );
        } else
          root.querySelector(`[data-action="paper-delete-${id}"]`)?.focus({ preventScroll: true });
      },
      { once: true }
    );
    dialog.showModal();
  }

  function previewPaper(magazineId) {
    const lang = languages.indexOf(save.lang);
    const status = root.querySelector('#paper-status');
    const book = activeBook(booklets);
    const isMagazine = Boolean(magazineId);
    if (!book && !isMagazine) return;
    const edition = isMagazine ? mixedMagazine(magazineId, lang, campaignLevels) : null;
    const keys = isMagazine
      ? (edition?.keys ?? magazineKeys(magazineId, campaignLevels(magazineId)))
      : includedPhases(book);
    const entries = keys.map((key) => ({ key, level: getLevel(key) }));
    let layout = isMagazine ? 1 : book.layout;
    const bookTitle = book?.name || t('paper-booklet') + ' ' + book?.id;
    const renderSheets = (onlyPuzzle) =>
      isMagazine
        ? printableMagazine(entries, lang, onlyPuzzle, layout, edition)
        : printableBooklet(entries, lang, onlyPuzzle, layout, bookTitle);
    const sheets = renderSheets(true);
    if (!sheets) {
      if (status) status.textContent = t('paper-error');
      return;
    }
    const dialog = document.createElement('dialog');
    paperDialog = dialog;
    dialog.className = 'paper-preview-dialog';
    dialog.setAttribute('aria-labelledby', 'paper-dialog-title');
    dialog.innerHTML = `<form method="dialog"><h2 id="paper-dialog-title">${t('paper-booklet')}</h2><button aria-label="${t('close')}">×</button></form>
    <button type="button" data-print-booklet class="primary">${t('paper-print')}</button>
    <p data-paper-print-status role="status"></p>${isMagazine ? `<label>${t('paper-layout')} <select data-magazine-layout>${[1, 2, 4].map((n) => `<option value="${n}">${n}</option>`).join('')}</select></label><p class="paper-print-note">${magazineLabels(lang)[6]}</p>` : ''}<div data-paper-preview-content>${sheets}</div>`;
    dialog.querySelector('#paper-dialog-title').textContent = isMagazine
      ? (edition?.title ?? gameFor(magazineId)?.title) + ' · ' + magazineLabels(lang)[1]
      : book.name || t('paper-booklet') + ' ' + book.id;
    dialog.querySelector('[data-magazine-layout]')?.addEventListener('change', (e) => {
      layout = Number(e.target.value);
      dialog.querySelector('[data-paper-preview-content]').innerHTML = renderSheets(true);
    });
    document.body.append(dialog);
    dialog.querySelector('[data-print-booklet]').addEventListener('click', () => {
      if (!printSheets(renderSheets(false)))
        dialog.querySelector('[data-paper-print-status]').textContent = t('paper-error');
    });
    dialog.addEventListener(
      'close',
      () => {
        dialog.remove();
        paperDialog = null;
        root
          .querySelector(
            `[data-action="${isMagazine ? 'paper-magazine-' + magazineId : 'preview-paper'}"]`
          )
          ?.focus({ preventScroll: true });
      },
      { once: true }
    );
    dialog.showModal();
  }

  function updatePaper(focus, lastLevel) {
    const stored = writeBooklets(storage, booklets);
    render();
    if (lastLevel && root.querySelector('#paper-add-level'))
      root.querySelector('#paper-add-level').value = lastLevel;
    root.querySelector(focus)?.focus({ preventScroll: true });
    if (!stored) {
      const status = root.querySelector('#paper-status');
      if (status) status.textContent = t('paper-unsaved');
    }
  }

  // Retorna true quando a ação era do caderno; ações desconhecidas seguem o fluxo geral.
  function handleClick(actionId) {
    if (
      actionId === 'paper-tab-mine' ||
      actionId === 'paper-tab-ready' ||
      actionId === 'paper-explore-ready'
    ) {
      // A chamada da estante e as abas levam à mesma página, com foco na aba ativa.
      paperTab = actionId === 'paper-tab-mine' ? 'mine' : 'ready';
      paperEditing = false;
      render();
      root
        .querySelector(`.paper-tabs [data-action="paper-tab-${paperTab}"]`)
        ?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      return true;
    }
    if (actionId === 'paper-back') {
      paperEditing = false;
      render();
      window.scrollTo(0, 0);
      root.querySelector('[data-action="paper-new"]')?.focus({ preventScroll: true });
      return true;
    }
    if (actionId.startsWith('paper-category-')) {
      const category = actionId.slice('paper-category-'.length);
      if (category === 'all' || catalogGroups.includes(category)) {
        paperCategory = category;
        render();
        root.querySelector(`[data-action="${actionId}"]`)?.focus({ preventScroll: true });
      }
      return true;
    }
    if (/^paper-layout-[124]$/.test(actionId)) {
      const book = activeBook(booklets);
      if (book) {
        book.layout = Number(actionId.slice(-1));
        updatePaper(`[data-action="${actionId}"]`, root.querySelector('#paper-add-level')?.value);
      }
      return true;
    }
    if (actionId === 'preview-paper') {
      previewPaper();
      return true;
    }
    if (actionId.startsWith('paper-magazine-')) {
      const edition = actionId.slice('paper-magazine-'.length);
      if (paperIds.includes(edition) || mixedMagazineIds.includes(edition)) {
        previewPaper(edition);
        return true;
      }
    }
    if (actionId === 'paper-new') {
      createBooklet(booklets, save.paperLayout);
      paperEditing = true;
      updatePaper('#paper-name');
      return true;
    }
    if (/^paper-open-\d+$/.test(actionId)) {
      const id = Number(actionId.slice('paper-open-'.length));
      if (booklets.books.some((book) => book.id === id)) {
        booklets.active = id;
        paperEditing = true;
        updatePaper('#paper-name');
      }
      return true;
    }
    if (/^paper-delete-\d+$/.test(actionId)) {
      confirmDeleteBooklet(Number(actionId.slice('paper-delete-'.length)));
      return true;
    }
    if (actionId === 'paper-add') {
      const level = root.querySelector('#paper-add-level').value,
        end = root.querySelector('#paper-add-end').value;
      const levels = campaignLevels(paperAddGame),
        first = levels.findIndex((e) => e.number === Number(level)),
        last = end ? levels.findIndex((e) => e.number === Number(end)) : first;
      const status = root.querySelector('#paper-status');
      if (first < 0 || last < first) {
        status.textContent = t('paper-range-invalid');
        return true;
      }
      const count = levels
        .slice(first, last + 1)
        .filter((entry) =>
          addPaperPhase(activeBook(booklets), campaignKey(paperAddGame, entry.number))
        ).length;
      if (count) {
        updatePaper('[data-action="paper-add"]', level);
        const done = root.querySelector('#paper-status');
        if (!done.textContent)
          done.textContent =
            t('paper-added') +
            ': ' +
            count +
            (count < last - first + 1 ? ' · ' + t('paper-partial') : '');
      } else status.textContent = t('paper-duplicate');
      return true;
    }
    if (/^paper-(up|down)-\d{2}:\d+$/.test(actionId)) {
      const [, direction, key] = actionId.match(/^paper-(up|down)-(.+)$/);
      const book = activeBook(booklets);
      const visible = book.keys.filter((key) => paperIds.includes(key.split(':')[0]));
      const index = visible.indexOf(key),
        next = index + (direction === 'up' ? -1 : 1);
      if (index >= 0 && next >= 0 && next < visible.length) {
        const from = book.keys.indexOf(key),
          to = book.keys.indexOf(visible[next]);
        [book.keys[from], book.keys[to]] = [book.keys[to], book.keys[from]];
        updatePaper(`[data-action="${actionId}"]`);
      }
      return true;
    }
    if (actionId.startsWith('paper-remove-')) {
      const key = actionId.slice('paper-remove-'.length);
      const book = activeBook(booklets);
      book.keys = book.keys.filter((item) => item !== key);
      updatePaper('[data-action="paper-add"]');
      return true;
    }

    return false;
  }
  function handleNameInput(target) {
    const book = activeBook(booklets);
    book.name = paperName(target.value);
    const row = root.querySelector(`[data-book-id="${book.id}"]`);
    const name = book.name || t('paper-booklet') + ' ' + book.id;
    row.querySelector('.paper-library-name').textContent = name;
    row.querySelector('.paper-mini-cover > strong').textContent = name;
    row
      .querySelector('.paper-library-delete')
      .setAttribute('aria-label', t('paper-delete') + ' · ' + name);
    if (!writeBooklets(storage, booklets))
      root.querySelector('#paper-status').textContent = t('paper-unsaved');
  }
  function handleChange(e) {
    const { id, value } = e.target;
    const book = activeBook(booklets);
    if (id === 'paper-add-game' && paperIds.includes(value)) {
      paperAddGame = value;
      render();
      root.querySelector('#paper-add-game')?.focus({ preventScroll: true });
      return;
    }
    if (id === 'paper-filter' && (!value || paperIds.includes(value))) book.filter = value;
    else return;
    updatePaper('#' + id, root.querySelector('#paper-add-level')?.value);
    return;
  }
  function renderPage() {
    return paperPage({
      t,
      action,
      gameFor,
      levelsFor: campaignLevels,
      books: booklets.books,
      book: activeBook(booklets),
      addGame: paperAddGame,
      language: languages.indexOf(save.lang),
      paperTab,
      paperEditing,
      category: paperCategory
    });
  }
  return {
    booklets,
    get dialogOpen() {
      return paperDialog?.open;
    },
    closeDialog() {
      paperDialog?.close();
    },
    closeEditor() {
      paperEditing = false;
    },
    handleClick,
    handleNameInput,
    handleChange,
    renderPage
  };
}
