import { arrowGlyphs, cornerTerms, distance, isRippleBlocked, sightRay } from '../logic/deductions.mjs';
import { tandemBlocked, tandemPairs } from './session.mjs';

const lineLayer = (w, h, body) => `<svg class="drawing" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const point = (i, w) => [i % w + .5, Math.floor(i / w) + .5];
const pos = ([x, y]) => ({ x, y });
const coord = (i, w, t) => `${t('row')} ${Math.floor(i / w) + 1}, ${t('col')} ${i % w + 1}`;
const symbol = n => `<span aria-hidden="true" class="symbol ${['dot','triangle','square'][n]}"></span>`;
const button = (id, label, inner, opts = {}) => `<button type="button" data-action="${id}" title="${label}" aria-label="${label}" ${opts.off ? 'disabled' : ''} ${opts.pressed === undefined ? '' : `aria-pressed="${opts.pressed}"`} class="${opts.className ?? ''}">${inner}</button>`;
const cell = (i, w, t, body, label, classes, off, display=i) =>
  button('c' + i, [coord(display, w, t), ...label].join(', '), body, { className: 'cell ' + classes, off });
const tool = (k, t, active, off, inner) => button(k, t(k.replace('tool-', '')), inner, { className:'chip', off, pressed:active });
const tools = (t, content) => `<div class="tools" role="group" aria-label="${t('tools')}">${content}</div>`;
const segment = (a, b, w, cls) => {
  const {x, y} = pos(point(a, w)), [x2, y2] = point(b, w);
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
};

function tandem(l, s, t, done) {
  const blocked = new Set(tandemBlocked(l, s.board.dots));
  const cells = l.z.map((region, i) => {
    const printed = l.g.includes(i), marked = s.board.dots.includes(i);
    const struck = s.board.notes.includes(i), excluded = blocked.has(i);
    const state = printed ? 'fixed' : marked ? 'played' : (struck || excluded) ? 'crossed' : 'vacant';
    const dividers = (i % l.w < l.w - 1 && region !== l.z[i+1] ? '<i class="border-east"></i>' : '') +
      (i + l.w < l.z.length && region !== l.z[i+l.w] ? '<i class="border-south"></i>' : '');
    return cell(i, l.w, t, dividers + (printed || marked ? symbol(0) : struck || excluded ? '<span aria-hidden="true">×</span>' : ''),
      [`${t('region')} ${region + 1}`, t(printed || marked ? 'dot' : struck || excluded ? 'blocked' : 'empty'), ...(printed ? [t('fixed')] : [])],
      state, done || printed);
  }).join('');
  return `<div class="board tandem" style="--n:${l.w}">${cells}${lineLayer(l.w, l.w, tandemPairs(l, s.board.dots).map(([a,b]) => segment(a,b,l.w,'pair')).join(''))}</div>` +
    tools(t, tool('tool-dot',t,s.tool !== 'cross',done,'● ' + t('dot')) + tool('tool-cross',t,s.tool === 'cross',done,'× ' + t('cross')));
}

function split(l, s, t, done) {
  const cells = Array.from({length:l.w*l.w}, (_,i) => {
    const fixed = Object.hasOwn(l.givens,i), selected = s.selected === i;
    const shape = l.givens[i] ?? s.board.shapes[i];
    return cell(i,l.w,t,shape === undefined ? '' : symbol(shape),
      [t(shape === undefined ? 'empty' : shape === 0 ? 'dot' : 'triangle'), ...(fixed ? [t('fixed')] : []), ...(selected ? [t('selected')] : [])],
      (fixed ? 'fixed' : shape === undefined ? 'vacant' : 'played') + (selected ? ' selected' : ''),done||fixed);
  }).join('');
  const clues = Object.entries(l.q).map(([i,n]) => `<span role="img" class="vote" aria-label="${t(['','threeDots','twoEach','threeTriangles'][n])}: ${coord(+i,l.w,t)}" style="left:${100*(i%l.w+1)/l.w}%;top:${100*(Math.floor(i/l.w)+1)/l.w}%">${['','●','=','△'][n]}</span>`).join('');
  const off = s.selected === null || done;
  return `<div class="board" style="--n:${l.w}">${cells}${clues}</div>` +
    tools(t, tool('tool-dot',t,undefined,off,symbol(0)) + tool('tool-triangle',t,undefined,off,symbol(1)) +
      tool('tool-erase',t,undefined,off,'× ' + t('erase')));
}

function flow(l, s, t, done) {
  const links = s.board.links;
  const arrows = links.flatMap((to,i) => {
    if (to === -1) return [];
    const [x,y] = point(i,l.w), [a,b] = point(to,l.w);
    const dx = a-x, dy = b-y;
    return [`<path class="arrow" d="M ${x+dx*.22} ${y+dy*.22} L ${x+dx*.73} ${y+dy*.73} M ${x+dx*.57+dy*.115} ${y+dy*.57-dx*.115} L ${x+dx*.73} ${y+dy*.73} L ${x+dx*.57-dy*.115} ${y+dy*.57+dx*.115}"/>`];
  }).join('');
  const channels = l.channels.map(([a,b]) => segment(a,b,l.w,'channel')).join('');
  const nodes = links.map((to,i) => {
    const d = to === -1 ? 'noArrow' : to - i === -l.w ? 'up' : to - i === l.w ? 'down' : to > i ? 'right' : 'left';
    const label = [coord(i,l.w,t), i === l.root ? 0 : (l.clues[i] ?? t('empty')),t(d)].join(', ');
    return `<div class="node-slot">${button('c'+i,label,i === l.root ? '0' : (l.clues[i] ?? '·'), {
      off:done || (i === l.root && (s.tool !== 'link' || s.selected === null)), className:'node'+(i===l.root?' root':'')+(s.selected===i?' selected':''),
    })}</div>`;
  }).join('');
  return `<div class="graph" style="--n:${l.w}">${lineLayer(l.w,l.h,channels+arrows)}${nodes}</div>` +
    tools(t,['place','link','erase','check'].map(k=>tool('tool-'+k,t,k==='check'?undefined:s.tool===k,done,t(k))).join(''));
}

function printGrid(id,l,s,t,done) {
  const row = (source, interactive) => Array.from({length:l.w*l.w},(_,i)=>{
    if (!interactive) return `<span class="cell ${source.includes(i)?'fixed':'vacant'}" aria-hidden="true">${source.includes(i)?symbol(0):''}</span>`;
    const print = l.g?.includes(i), marked = s.board.dots.includes(i);
    return cell(i,l.w,t,print||marked?symbol(0):'',print?[t('dot'),t('fixed')]:[t(marked?'dot':'empty')],
      print?'fixed':marked?'played':'vacant',done||Boolean(print));
  }).join('');
  const axes = {v:[l.w/2,0,l.w/2,l.w],h:[0,l.w/2,l.w,l.w/2],d:[0,0,l.w,l.w],a:[l.w,0,0,l.w]};
  const [x1,y1,x2,y2] = axes[l.axis] ?? [];
  const axis = l.axis ? lineLayer(l.w,l.w,`<line class="axis" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`) : '';
  // Lista as posições impressas para que as duas grades sejam comparáveis sem depender de visão.
  const reference = l.v ? `<div class="print-comparison">${l.v.map((source,k)=>`<div class="board print" aria-label="${t('print')} ${k+1}: ${source.map(i=>coord(i,l.w,t)).join('; ')}" role="img" style="--n:${l.w}">${row(source,false)}</div>`).join('<span aria-hidden="true">+</span>')}</div>` : '';
  return reference + `<div class="board" role="group" ${l.axis?`aria-label="${t('axis-'+l.axis)}"`:''} style="--n:${l.w}">${row([],true)}${axis}</div>`;
}

function clueGrid(id,l,s,t,done) {
  const dots = s.board.dots;
  const cells = Array.from({length:l.w*l.w},(_,i)=>{
    if(Object.hasOwn(l.c,i)) {
      const clue=l.c[i];
      const actual=id==='03' ? Math.min(...dots.map(j=>distance(i,j,l.w))) :
        sightRay(l.w,i,clue[0],l.c).filter(j=>dots.includes(j)).length;
      const value=id==='03'?clue:clue[1], match=actual===value;
      const arrow=id==='03'?'':arrowGlyphs[clue[0]];
      const direction=id==='27' ? t('ray-'+clue[0])+' ' : '';
      return '<span class="cell fixed numeric'+(match?' met':'')+'" role="img" aria-label="'+coord(i,l.w,t)+', '+direction+value+(match?', '+t('matched'):'')+'">'+
        '<span aria-hidden="true">'+arrow+value+(match?' ·':'')+'</span></span>';
    }
    const placed=dots.includes(i), excluded=id==='03'&&isRippleBlocked(l,i);
    return cell(i,l.w,t,placed?symbol(0):excluded?'×':'',[t(placed?'dot':excluded?'blocked':'empty')],placed?'played':excluded?'crossed':'vacant',done||excluded);
  }).join('');
  return `<div class="board clue-board" style="--n:${l.w}">${cells}</div><div class="dot-total">${t('dotCount')}: ${dots.length} / ${l.count}</div>`;
}

function drawChoice(i,w,t,s,done,fixed,value,visual,names,display=i) {
  const selected=s.selected===i;
  return cell(i,w,t,value===undefined?'':visual(value),
    [t(value===undefined?'empty':names[value]),...(fixed?[t('fixed')]:[]),...(selected?[t('selected')]:[])],
    (fixed?'fixed':value===undefined?'vacant':'played')+(selected?' selected':''),done||fixed,display);
}
function shapeRack(names,t,done,s,visual) {
  const off=done||s.selected===null;
  return tools(t,names.map((key,i)=>tool('tool-'+key,t,undefined,off,visual(i))).join('')+
    tool('tool-erase',t,undefined,off,'× '+t('erase')));
}
function cascade(l,s,t,done) {
  const names=['dot','triangle','square'];
  let index=0;
  const rows=Array.from({length:l.w},(_,r)=>'<div class="cascade-row">'+Array.from({length:l.w-r},(_,c)=>{
    const i=index++, fixed=Object.hasOwn(l.givens,i);
    return drawChoice(i,l.w,t,s,done,fixed,l.givens[i]??s.board.shapes[i],symbol,names,r*l.w+c);
  }).join('')+'</div>').join('');
  return `<div class="cycle" aria-label="${t('cycle')}" role="img">${[0,1,2,0].map(symbol).join('<span aria-hidden="true">→</span>')}</div><div class="cascade" style="--n:${l.w}">${rows}</div>`+
    shapeRack(names,t,done,s,symbol);
}

const slash = v => '<span aria-hidden="true" class="diagonal '+(v?'ascending':'descending')+'"></span>';
function slant(l,s,t,done) {
  const names=['downward','upward'];
  const cells = Array.from({length:l.w*l.w},(_,i)=>drawChoice(i,l.w,t,s,done,false,s.board.shapes[i],slash,names)).join('');
  const corners = Object.entries(l.c).map(([sIndex,n])=>{
    const q=+sIndex, w=l.w+1, terms=cornerTerms(l.w,q);
    const matched=terms.every(([i])=>Object.hasOwn(s.board.shapes,i))&&terms.filter(([i,v])=>s.board.shapes[i]===v).length===n;
    return `<span role="img" aria-label="${t('corner')}: ${coord(q,w,t)}, ${n}${matched?', '+t('matched'):''}" class="vote corner${matched?' met':''}" style="left:${100*(q%w)/l.w}%;top:${100*Math.floor(q/w)/l.w}%">${n}</span>`;
  }).join('');
  return `<div class="board slant" style="--n:${l.w}">${cells}${corners}</div>`+shapeRack(names,t,done,s,slash);
}

export function renderBoard(id, level, session, t, done) {
  const board = { '01':printGrid, '02':printGrid };
  if(id==='03'||id==='27') return clueGrid(id,level,session,t,done);
  if(id==='08'||id==='25') return (id==='08'?cascade:slant)(level,session,t,done);
  if (board[id]) return board[id](id,level,session,t,done);
  return (id === '06' ? flow : id === '28' ? tandem : split)(level,session,t,done);
}
