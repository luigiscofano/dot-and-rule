import { tandemBlocked, tandemPairs } from './session.mjs';

const lineLayer = (w, h, body) => `<svg class="drawing" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
const point = (i, w) => [i % w + .5, Math.floor(i / w) + .5];
const pos = ([x, y]) => ({ x, y });
const coord = (i, w, t) => `${t('row')} ${Math.floor(i / w) + 1}, ${t('col')} ${i % w + 1}`;
const symbol = n => `<span aria-hidden="true" class="symbol ${n === 1 ? 'triangle' : 'dot'}"></span>`;
const button = (id, label, inner, opts = {}) => `<button type="button" data-action="${id}" title="${label}" aria-label="${label}" ${opts.off ? 'disabled' : ''} ${opts.pressed === undefined ? '' : `aria-pressed="${opts.pressed}"`} class="${opts.className ?? ''}">${inner}</button>`;
const cell = (i, w, t, body, label, classes, off) =>
  button('c' + i, [coord(i, w, t), ...label].join(', '), body, { className: 'cell ' + classes, off });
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

export function renderBoard(id, level, session, t, done) {
  const board = { '01':printGrid, '02':printGrid };
  if (board[id]) return board[id](id,level,session,t,done);
  return (id === '06' ? flow : id === '28' ? tandem : split)(level,session,t,done);
}
