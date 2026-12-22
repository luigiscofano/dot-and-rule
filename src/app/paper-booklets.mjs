import {canPrintPhase,printGameIds} from './print-phase.mjs';

export const paperIds=printGameIds;
const storageKey='dot-and-rule:paper-booklets:v1';
const snapshots=new WeakMap();
const defaultPhases=['25:1','28:4','27:7'];
export const paperName=name=>typeof name==='string'?name.trim().slice(0,72):'';
const saneLayout=value=>[2,4].includes(Number(value))?Number(value):1;

export function readBooklets(storage){
  let raw=null;
  // Guardar o texto exato permite reconhecer qualquer gravação feita em outra aba.
  const remember=state=>{snapshots.set(state,raw);return state;};
  try {
    raw=storage.getItem(storageKey);
    const saved=JSON.parse(raw);
    const seen=new Set();
    const books=(Array.isArray(saved?.books)?saved.books:[]).flatMap(book=>{
      if(!Number.isSafeInteger(book?.id)||book.id<1||seen.has(book.id))return [];
      seen.add(book.id);
      return [{
        id:book.id,name:paperName(book.name),layout:saneLayout(book.layout),
        filter:paperIds.includes(book.filter)?book.filter:'',
        keys:[...new Set(Array.isArray(book.keys)?book.keys.filter(canPrintPhase):[])],
      }];
    });
    // Uma biblioteca vazia é uma escolha válida, não um erro de armazenamento.
    if(Array.isArray(saved?.books)&&saved.books.length===0)return remember({active:null,books:[]});
    if(books.length)return remember({active:seen.has(saved.active)?saved.active:books[0].id,books});
  } catch {
    // Um armazenamento indisponível ou inválido não impede a impressão.
  }
  return remember({active:1,books:[{id:1,name:'',layout:1,filter:'',keys:[...defaultPhases]}]});
}

export function saveBooklets(storage,state){
  try {
    const current=storage.getItem(storageKey);
    if(snapshots.has(state)&&current!==snapshots.get(state))return 'conflict';
    // Uma revisão inédita também diferencia duas bibliotecas de conteúdo idêntico.
    const next=JSON.stringify({...state,revision:globalThis.crypto?.randomUUID?.()??(Date.now()+'-'+Math.random())});
    storage.setItem(storageKey,next);
    snapshots.set(state,next);
    return 'saved';
  } catch {return 'unavailable';}
}
export const writeBooklets=(storage,state)=>saveBooklets(storage,state)==='saved';

export const activeBook=state=>state.books.find(book=>book.id===state.active);

export function createBooklet(state){
  const id=state.books.reduce((last,book)=>Math.max(last,book.id),0)+1;
  const book={id,name:'',layout:1,filter:'',keys:[]};
  state.books.push(book);
  state.active=id;
  return book;
}

export function deleteBooklet(state,id){
  const index=state.books.findIndex(book=>book.id===id);
  if(index<0)return false;
  state.books.splice(index,1);
  // Ao excluir o caderno ativo, escolha o seguinte ou o anterior; nunca recrie um caderno.
  if(state.active===id)state.active=state.books[Math.min(index,state.books.length-1)]?.id??null;
  return true;
}

export function addPaperPhase(book,key){
  if(!canPrintPhase(key)||book.keys.includes(key))return false;
  book.keys.push(key);
  return true;
}

// O filtro só muda as folhas exportadas; fases dos outros jogos continuam salvas.
export function includedPhases(book){
  return book.filter?book.keys.filter(key=>key.split(':')[0]===book.filter):[...book.keys];
}
