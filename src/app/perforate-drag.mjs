import {perforateDragPair,rect} from '../logic/covers.mjs';
import {dashedRectangle} from './dash-outline.mjs';

const selector='.play-layout .cover-22 .printed-pin:not(:disabled)';
const cell=pin=>Number(pin.dataset.action.slice(1));
const svg='http://www.w3.org/2000/svg';
const dragThreshold=7;

// O mesmo ponteiro pode arrastar uma marca ou apenas tocá-la. Não simulamos
// cliques para confirmar o retângulo: isso poderia apagar ligações existentes.
export function installPerforateDrag(root,{current,commit}){
  const doc=root.ownerDocument, win=doc.defaultView, touches=new Set();
  let drag=null,suppressClick=false;
  function clearPreview(){
    drag?.preview?.remove();
    if(drag)drag.preview=null;
  }
  function cancel(){
    if(!drag)return;
    clearPreview();
    drag.cancelled=true;
    suppressClick=true;
  }
  function pinAt(event,active){
    const pin=doc.elementFromPoint(event.clientX,event.clientY)?.closest(selector);
    return pin&&active.board.contains(pin)?pin:null;
  }
  function pairAt(event){
    if(!drag||drag.cancelled||!drag.board.isConnected)return null;
    const to=pinAt(event,drag),state=current();
    if(!to||!state||state.session!==drag.session)return null;
    const from=cell(drag.pin),target=cell(to);
    const pair=perforateDragPair(state.level,state.session.board.shapes,from,target,{free:true});
    return pair?{pair,from,to:target,level:state.level}:null;
  }
  function preview(event){
    clearPreview();
    const result=pairAt(event);
    if(!result?.pair.next)return;
    const {x,y,w,h}=rect(result.level.w,result.from,result.to);
    const shape=doc.createElementNS(svg,'g');
    shape.setAttribute('class','perforate-preview');
    const fill=doc.createElementNS(svg,'rect'),edge=doc.createElementNS(svg,'path');
    // A área colorida não tem borda: os segmentos desenham cada canto uma vez.
    const bounds={x:x+.1,y:y+.1,width:w-.2,height:h-.2};
    for(const [key,value] of Object.entries(bounds))fill.setAttribute(key,String(value));
    fill.setAttribute('class','perforate-preview-fill');
    edge.setAttribute('class','perforate-preview-edge');
    edge.setAttribute('d',dashedRectangle(bounds.x,bounds.y,bounds.width,bounds.height,{dash:.12,gap:.08}));
    shape.append(fill,edge);
    drag.board.querySelector('.drawing')?.append(shape);
    drag.preview=shape;
  }
  doc.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch')touches.add(event.pointerId);
    // Qualquer segundo contato cancela o gesto existente sem aplicar jogadas.
    if(touches.size>1||drag&&drag.pointerId!==event.pointerId){
      cancel();
      if(current())suppressClick=true;
      return;
    }
    if(drag)return;
    suppressClick=false;
    if(event.button!==0||event.isPrimary===false)return;
    const pin=event.target.closest?.(selector);
    if(!pin||!root.contains(pin)||doc.querySelector('dialog[open]'))return;
    const state=current();
    if(!state)return;
    drag={pin,board:pin.closest('.cover-22'),session:state.session,pointerId:event.pointerId,
      x:event.clientX,y:event.clientY,moved:false,cancelled:false,preview:null};
    // Preserva a entrega de pointerup inclusive fora da grade. Em toques
    // curtos a captura continua sobre o botão, portanto o clique é normal.
    try{pin.setPointerCapture(event.pointerId);}catch{/* Eventos sintéticos podem não ter captura. */}
  },true);
  doc.addEventListener('pointermove',event=>{
    if(drag?.pointerId!==event.pointerId||drag.cancelled)return;
    if(!drag.board.isConnected){cancel();return;}
    if(!drag.moved&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)<dragThreshold)return;
    drag.moved=true;
    preview(event);
  },true);
  function finish(event,aborted=false){
    touches.delete(event.pointerId);
    if(drag?.pointerId!==event.pointerId)return;
    const moved=drag.moved||Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>=dragThreshold;
    const result=moved&&!aborted?pairAt(event):null;
    if(moved||drag.cancelled||aborted)suppressClick=true;
    clearPreview();
    drag=null;
    // O modo assistido continua a decidir se a peça é possível. Uma região
    // inválida mostra a mesma mensagem de revisão dos dois toques.
    if(result)commit(result.from,result.to);
  }
  doc.addEventListener('pointerup',event=>finish(event),true);
  doc.addEventListener('pointercancel',event=>finish(event,true),true);
  doc.addEventListener('lostpointercapture',event=>{
    if(drag?.pointerId===event.pointerId){cancel();drag=null;}
  },true);
  win.addEventListener('blur',()=>{cancel();touches.clear();drag=null;});
  // Navegadores podem sintetizar click sobre a marca capturada após o arrasto.
  // O gesto seguinte volta a liberar cliques; teclado e AT não são interceptados.
  root.addEventListener('click',event=>{
    if(suppressClick&&event.detail!==0&&current()&&event.target.closest?.('.play-layout')){
      event.preventDefault();event.stopImmediatePropagation();
    }
  },true);
}
