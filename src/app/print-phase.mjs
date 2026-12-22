import {campaignEntry,campaignPosition} from './campaign-order.mjs';
import { solveDeduction } from '../logic/deductions.mjs';
import { solveTandem } from '../logic/tandem.mjs';
import { gameFor, games } from './session.mjs';
import { printGrids } from './print-grids.mjs';
import { printPatterns } from './print-patterns.mjs';
import { printRoutes } from './print-routes.mjs';

const extraGames=Object.freeze({...printGrids,...printPatterns,...printRoutes});
const originalIds=['25','28','27'];
export const printGameIds=Object.freeze(games.map(({id})=>id));

const content = [
  ['Print level', 'Level', 'Worksheet', 'One valid solution',
    'Put one diagonal in every square. The number at an intersection tells how many diagonals must touch it.',
    'Place exactly {count} dots in empty squares. Each arrow counts the dots on its entire straight path to the edge, even beyond other clues.',
    'Put two dots sharing a side in every region. Dots in different regions may not share a side. Start with the dots already printed.'],
  ['Imprimir fase', 'Fase', 'Folha de jogo', 'Uma solução válida',
    'Desenhe uma diagonal em cada casa. O número em cada cruzamento indica quantas diagonais devem tocar nele.',
    'Coloque exatamente {count} pontos em casas vazias. Cada seta conta os pontos em linha reta até a borda, inclusive após outras pistas.',
    'Coloque dois pontos que compartilhem um lado em cada região. Pontos de regiões diferentes não podem compartilhar um lado. Comece pelos pontos já impressos.'],
  ['Imprimir nivel', 'Nivel', 'Hoja de juego', 'Una solución válida',
    'Dibuja una diagonal en cada casilla. El número en cada cruce indica cuántas diagonales deben tocarlo.',
    'Coloca exactamente {count} puntos en casillas vacías. Cada flecha cuenta los puntos en línea recta hasta el borde, incluso después de otras pistas.',
    'Coloca dos puntos que compartan un lado en cada región. Los puntos de regiones distintas no pueden compartir un lado. Empieza con los puntos ya impresos.'],
  ['Imprimer le niveau', 'Niveau', 'Grille de jeu', 'Une solution valide',
    'Trace une diagonale dans chaque case. Le nombre à chaque intersection indique combien de diagonales doivent la toucher.',
    'Place exactement {count} points dans les cases vides. Chaque flèche compte les points en ligne droite jusqu’au bord, même après d’autres indices.',
    'Place deux points qui partagent un côté dans chaque région. Les points de régions différentes ne peuvent pas partager de côté. Pars des points déjà imprimés.'],
];

const copyFor = language => content[language] ?? content[0];
const printRules = Object.freeze({ '25': 4, '27': 5, '28': 6 });
const escapeText=text=>text.replace(/[&<>]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[char]));
export function canPrintPhase(key) {
  const match=typeof key==='string'&&/^(\d{2}):([1-9]\d*)$/.exec(key);
  return Boolean(match&&printGameIds.includes(match[1])&&campaignEntry(match[1],Number(match[2])));
}

// A ampliação do catálogo está no caderno; os atalhos internos existentes não mudam.
export const canPrintFromBoard=key=>canPrintPhase(key)&&originalIds.includes(key.split(':')[0]);
export const printPhaseLabel = language => copyFor(language)[0];

const cell = (index,width) => [index%width,Math.floor(index/width)];
const line = (x1,y1,x2,y2,weight=1.2) =>
  '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#000" stroke-width="'+weight+'"/>';
const mark = (x,y,r,fill='#000',stroke='none') =>
  '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>';
const textAt = (x,y,n,size=12) =>
  '<text x="'+x+'" y="'+y+'" dy=".34em" text-anchor="middle" font-size="'+size+'">'+n+'</text>';
const size = 32;
const point = (index,width,offset=size/2) => cell(index,width).map(n=>n*size+offset);

function grid(width) {
  const end=width*size;
  return Array.from({length:width+1},(_,i)=>{
    const p=i*size, weight=i===0||i===width?1.2:.45;
    return line(0,p,end,p,weight)+line(p,0,p,end,weight);
  }).join('');
}

function slantBoard(level,solution) {
  const diagonals=solution?.map((v,i)=>{
    const [x,y]=point(i,level.w,0);
    return line(x,y+(v?size:0),x+size,y+(v?0:size),1.7);
  }).join('')??'';
  const clues=Object.entries(level.c).map(([i,n])=>{
    const [x,y]=point(+i,level.w+1,0);
    return mark(x,y,6.5,'#fff','#000')+textAt(x,y,n,8.5);
  }).join('');
  return diagonals+clues;
}

function sightBoard(level,solution) {
  const clues=Object.entries(level.c).map(([i,[direction,count]])=>{
    const [x,y]=point(+i,level.w);
    // A seta vetorial mantém a direção mesmo sem instalar fontes ou imprimir cores.
    const arrow='<path d="M -4 0 H 4 M 1 -3 L 4 0 L 1 3" transform="translate('+
      (x-7)+' '+y+') rotate('+direction*45+')" fill="none" stroke="#000" stroke-width="1.1"/>';
    return arrow+textAt(x+5,y,count);
  }).join('');
  const dots=solution?.map((v,i)=>v===1&&!Object.hasOwn(level.c,i)?mark(...point(i,level.w),4):'').join('')??'';
  return clues+dots;
}

function tandemBoard(level,solution) {
  const borders=level.z.map((region,i)=>{
    const [x,y]=point(i,level.w,0);
    return (i%level.w<level.w-1&&region!==level.z[i+1]?line(x+size,y,x+size,y+size,2):'')+
      (i+level.w<level.z.length&&region!==level.z[i+level.w]?line(x,y+size,x+size,y+size,2):'');
  }).join('');
  const pairs=solution?.map(([a,b])=>line(...point(a,level.w),...point(b,level.w),1.35)).join('')??'';
  const dots=[...new Set((solution?.flat()??[]).concat(level.g))].map(i=>{
    const pos=point(i,level.w);
    return (level.g.includes(i)?mark(...pos,6,'#fff','#000'):'')+mark(...pos,4);
  }).join('');
  return borders+pairs+dots;
}

const drawGame = Object.freeze({ '25': slantBoard, '27': sightBoard, '28': tandemBoard });

const solvedBoards=new Map();
export function solutionForPrint(id,level) {
  if(!printGameIds.includes(id)||!level)return null;
  if(!solvedBoards.has(id))solvedBoards.set(id,new WeakMap());
  const cache=solvedBoards.get(id);
  if(cache.has(level))return cache.get(level);
  // Revisitar um PDF não recalcula a solução do mesmo tabuleiro imutável.
  const solution=extraGames[id]?extraGames[id].solve(level):
    (id==='28'?solveTandem(level,[],{limit:1}):solveDeduction(id,level,undefined,{limit:1})).solutions[0]??null;
  cache.set(level,solution);
  return solution;
}

function drawBoard(id,level,solution) {
  if(extraGames[id])return extraGames[id].draw(level,solution);
  const end=level.w*size+20;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 '+end+' '+end+
    '" aria-hidden="true" fill="#000" font-family="Arial,sans-serif">'+grid(level.w)+
    drawGame[id](level,solution)+'</svg>';
}

function printableSheets(key,level,language,onlyPuzzle=false) {
  if(!canPrintPhase(key)) return null;
  const [id,number]=key.split(':');
  const phase=campaignPosition(id,Number(number));
  const solution=onlyPuzzle?null:solutionForPrint(id,level);
  if(!onlyPuzzle&&solution==null)return null;
  const [,phaseLabel,worksheet,answer]=copyFor(language);
  const game=extraGames[id];
  const lines=typeof game?.rules==='function'?game.rules(level):game?.rules;
  const rules=lines?(lines[language]??lines[0]):copyFor(language)[printRules[id]].replace('{count}',level.count);
  return (onlyPuzzle?[[worksheet,null]]:[[worksheet,null],[answer,solution]]).map(([label,board])=>
    '<article class="paper-print-sheet"><p class="paper-print-kicker">Dot and Rule. / '+label+'</p>'+
    '<h1>'+gameFor(id).title+' · '+phaseLabel+' '+phase+'</h1>'+
    '<p class="paper-print-rules">'+escapeText(rules)+'</p>'+drawBoard(id,level,board)+
    '<p class="paper-print-credit">© Luigi Scofano de Araujo · luigiscofano.github.io/dot-and-rule/</p></article>'
  );
}

export function printablePhase(key,level,language) {
  return printableSheets(key,level,language)?.join('')??null;
}

function groupSheets(sheets,layout){
  return Array.from({length:Math.ceil(sheets.length/layout)},(_,index)=>
    '<div class="paper-print-page" data-per-page="'+layout+'">'+
    sheets.slice(index*layout,(index+1)*layout).join('')+'</div>').join('');
}

export function printableBooklet(entries,language,onlyPuzzle=false,layout=1){
  const sheets=entries.map(({key,level})=>printableSheets(key,level,language,onlyPuzzle));
  if(!sheets.length||sheets.some(sheet=>!sheet))return null;
  // Cada seção começa em uma folha própria, mesmo se a última grade tiver espaço sobrando.
  const perPage=[2,4].includes(layout)?layout:1;
  return groupSheets(sheets.map(([puzzle])=>puzzle),perPage)+
    (onlyPuzzle?'':groupSheets(sheets.map(([,answer])=>answer),perPage));
}

const printCSS = [
  '.paper-print { display:none }',
  '@page { size:A4; margin:14mm }',
  '@media print {',
  'html:has(body.paper-print-active), body.paper-print-active { background:#fff!important; color:#000!important; margin:0!important; color-scheme:light; display:block!important; height:auto!important; overflow:visible!important }',
  'body.paper-print-active > :not(.paper-print) { display:none!important }',
  'body.paper-print-active > .paper-print { display:block; color:#000; background:#fff; font:12pt/1.45 Arial,sans-serif }',
  '.paper-print-sheet { break-inside:avoid }',
  '.paper-print-sheet + .paper-print-sheet { break-before:page; page-break-before:always }',
  '.paper-print-sheet h1 { font:700 26pt Georgia,serif; margin:4mm 0; color:#000 }',
  '.paper-print-kicker { font:700 10pt Arial,sans-serif; letter-spacing:.06em; text-transform:uppercase }',
  '.paper-print-rules { max-width:160mm; margin:0 0 6mm }',
  '.paper-print-sheet svg { display:block; width:135mm; max-width:100%; max-height:175mm; margin:0 0 6mm }',
  '.paper-print-page { break-inside:avoid }',
  '.paper-print-page + .paper-print-page { break-before:page }',
  '.paper-print-page[data-per-page="2"], .paper-print-page[data-per-page="4"] { display:grid; gap:5mm }',
  '.paper-print-page[data-per-page="4"] { grid-template-columns:repeat(2,minmax(0,1fr)) }',
  '.paper-print-page:not([data-per-page="1"]) .paper-print-sheet { break-before:auto; page-break-before:auto; border:1px solid #999; padding:3mm }',
  '.paper-print-page:not([data-per-page="1"]) h1 { font-size:15pt; margin:1mm 0 }',
  '.paper-print-page:not([data-per-page="1"]) p { font-size:9pt; line-height:1.25; margin:0 0 2mm }',
  '.paper-print-page:not([data-per-page="1"]) svg { width:min(78mm,100%); max-height:75mm; margin:0 auto 2mm }',
  '.paper-print-credit { font-size:9pt }',
  '}',
].join('\n');

export function printPhase(key,level,language) {
  return printSheets(printablePhase(key,level,language));
}

export function printSheets(markup){
  if(!markup)return false;
  document.querySelector('body > .paper-print')?.remove();
  const paper=document.createElement('section');
  paper.className='paper-print';
  paper.innerHTML='<style>'+printCSS+'</style>'+markup;
  document.body.append(paper);
  document.body.classList.add('paper-print-active');
  const clean=()=>{
    paper.remove();
    document.body.classList.remove('paper-print-active');
  };
  window.addEventListener('afterprint',clean,{once:true});
  try { window.print(); }
  catch {
    window.removeEventListener('afterprint',clean);
    clean();
    return false;
  }
  return true;
}
