import { canPrintPhase, printGameIds } from './print-phase.mjs';
import { campaignEntry } from './campaign-order.mjs';

export const paperIds = printGameIds;
const storageKey = 'dot-and-rule:paper-booklets:v1';
const historicalIds = new Set(['02', '10', '23']);
// Guarda as referências históricas do caderno sem voltar a oferecer o jogo no app.
const storedPhase = (key) =>
  canPrintPhase(key) ||
  (typeof key === 'string' &&
    /^\d{2}:\d+$/.test(key) &&
    historicalIds.has(key.split(':')[0]) &&
    Boolean(campaignEntry(key.split(':')[0], Number(key.split(':')[1]))));
const defaultPhases = ['25:1', '28:4', '27:7'];
export const paperName = (name) => (typeof name === 'string' ? name.trim().slice(0, 72) : '');
const saneLayout = (value) => ([2, 4].includes(Number(value)) ? Number(value) : 1);

export function readBooklets(storage, defaultLayout = 1) {
  try {
    const saved = JSON.parse(storage.getItem(storageKey));
    const seen = new Set();
    const books = (Array.isArray(saved?.books) ? saved.books : []).flatMap((book) => {
      if (!Number.isSafeInteger(book?.id) || book.id < 1 || seen.has(book.id)) return [];
      seen.add(book.id);
      return [
        {
          id: book.id,
          name: paperName(book.name),
          layout: saneLayout(book.layout),
          filter: paperIds.includes(book.filter) ? book.filter : '',
          keys: [...new Set(Array.isArray(book.keys) ? book.keys.filter(storedPhase) : [])]
        }
      ];
    });
    // Uma biblioteca vazia é uma escolha válida, não um erro de armazenamento.
    if (Array.isArray(saved?.books) && saved.books.length === 0) return { active: null, books: [] };
    if (books.length) return { active: seen.has(saved.active) ? saved.active : books[0].id, books };
  } catch {
    // Um armazenamento indisponível ou inválido não impede a impressão.
  }
  return {
    active: 1,
    books: [
      { id: 1, name: '', layout: saneLayout(defaultLayout), filter: '', keys: [...defaultPhases] }
    ]
  };
}

export function writeBooklets(storage, state) {
  try {
    storage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const activeBook = (state) => state.books.find((book) => book.id === state.active);

export function createBooklet(state, defaultLayout = 1) {
  const id = state.books.reduce((last, book) => Math.max(last, book.id), 0) + 1;
  const book = { id, name: '', layout: saneLayout(defaultLayout), filter: '', keys: [] };
  state.books.push(book);
  state.active = id;
  return book;
}

export function deleteBooklet(state, id) {
  const index = state.books.findIndex((book) => book.id === id);
  if (index < 0) return false;
  state.books.splice(index, 1);
  // Ao excluir o caderno ativo, escolha o seguinte ou o anterior; nunca recrie um caderno.
  if (state.active === id)
    state.active = state.books[Math.min(index, state.books.length - 1)]?.id ?? null;
  return true;
}

export function addPaperPhase(book, key) {
  if (!canPrintPhase(key) || book.keys.includes(key)) return false;
  book.keys.push(key);
  return true;
}

// O filtro só muda as folhas exportadas; fases dos outros jogos continuam salvas.
export function includedPhases(book) {
  const current = book.keys.filter(canPrintPhase);
  return book.filter ? current.filter((key) => key.split(':')[0] === book.filter) : current;
}
