export const hubPages=['menu','collections','progress','paper','settings'];
export const hubHashes={menu:'',collections:'#collections',progress:'#progress',paper:'#paper',settings:'#settings'};

const ease='cubic-bezier(.22,.75,.25,1)';
const shift=x=>`translateX(${x}px)`;
const direction=(from,to)=>Math.sign(hubPages.indexOf(to)-hubPages.indexOf(from));

export function hubMotion(root,currentPage,navigate){
  const mobile=matchMedia('(max-width: 919px) and (pointer: coarse)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let gesture, transition;
  const main=()=>root.querySelector(':scope > main');

  function clear(){
    if(!transition)return;
    const {layer,animations}=transition;
    transition=null;
    layer?.remove();
    for(const animation of animations)animation.cancel();
  }
  function capture(){
    const page=main();
    if(reduced.matches||!page?.animate)return null;
    const {left,top,width}=page.getBoundingClientRect();
    const content=page.cloneNode(true);
    // A cópia só existe durante a saída: sem foco, cliques ou IDs da página nova.
    content.removeAttribute('id');
    for(const el of content.querySelectorAll('[id]'))el.removeAttribute('id');
    return {content,left,top,width};
  }
  function play(snapshot,from,to){
    const page=main();
    if(!snapshot||!page||reduced.matches)return;
    clear();
    const {content,left,top,width}=snapshot;
    const side=direction(from,to);
    const offset=Math.max(30,Math.min(width*.12,64));
    const duration=mobile.matches?300:265;
    const layer=document.createElement('div');
    layer.className='hub-outgoing';
    layer.inert=true;
    layer.setAttribute('aria-hidden','true');
    layer.style.setProperty('--hub-top',`${Math.max(0,mobile.matches?root.querySelector('.menu-mast').getBoundingClientRect().bottom:root.querySelector('.hub-navigation').getBoundingClientRect().bottom)}px`);
    // O topo da página antiga é medido antes da rolagem zerar na página nova.
    Object.assign(content.style,{position:'absolute',left:`${left}px`,top:`${top}px`,width:`${width}px`,margin:'0',translate:'none'});
    layer.append(content);
    root.append(layer);
    const timing={duration,easing:ease};
    const animations=[
      content.animate([{transform:shift(0),opacity:1},{transform:shift(-side*offset),opacity:0}],timing),
      page.animate([{transform:shift(side*offset),opacity:0},{transform:shift(0),opacity:1}],timing),
    ];
    track(animations,layer);
  }
  function playSwipe(from,to){
    const page=main();
    if(!page?.animate||reduced.matches)return;
    clear();
    // Só a página nova desliza após soltar o dedo, sem sobrepor a anterior.
    track([page.animate([
      {transform:shift(direction(from,to)*24)},{transform:shift(0)},
    ],{duration:185,easing:ease})]);
  }
  function track(animations,layer){
    const active={layer,animations};
    transition=active;
    Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
      if(transition===active)clear();
    });
  }
  function release(){
    const old=gesture;
    gesture=null;
    if(!old?.offset)return;
    old.node.style.removeProperty('translate');
    if(old.node.isConnected&&!reduced.matches){
      clear();
      track([old.node.animate([{transform:shift(old.offset)},{transform:shift(0)}],{duration:160,easing:ease})]);
    }
  }

  // A página de Configurações é curta; o espaço até a barra também recebe o gesto.
  document.addEventListener('touchstart',event=>{
    release();
    const finger=event.touches[0];
    const page=currentPage(), node=main();
    if(!mobile.matches||!page||!node||event.touches.length!==1||
      event.target.closest('select,input,dialog,.hub-navigation,#app-update-panel,.opening')||finger.clientX<=24||finger.clientX>=innerWidth-24)return;
    clear();
    gesture={page,node,x:finger.clientX,y:finger.clientY,offset:0,axis:null};
  },{passive:true});
  document.addEventListener('touchmove',event=>{
    if(!gesture)return;
    if(event.touches.length!==1||currentPage()!==gesture.page){release();return;}
    const finger=event.touches[0];
    const dx=finger.clientX-gesture.x,dy=finger.clientY-gesture.y;
    if(!gesture.axis&&Math.max(Math.abs(dx),Math.abs(dy))>=10)
      gesture.axis=Math.abs(dx)>Math.abs(dy)*1.4?'x':'y';
    if(gesture.axis!=='x'||reduced.matches)return;
    const target=hubPages[hubPages.indexOf(gesture.page)-Math.sign(dx)];
    gesture.offset=Math.sign(dx)*Math.min(target?36:12,Math.abs(dx)*(target ? .35 : .15));
    gesture.node.style.translate=`${gesture.offset}px 0`;
  },{passive:true});
  document.addEventListener('touchcancel',release,{passive:true});
  document.addEventListener('touchend',event=>{
    if(!gesture)return;
    const {page,x,y,axis}=gesture;
    const finger=event.changedTouches[0];
    const dx=finger.clientX-x,dy=finger.clientY-y;
    const next=hubPages[hubPages.indexOf(page)-Math.sign(dx)];
    if(mobile.matches&&currentPage()===page&&!event.touches.length&&axis!=='y'&&next&&
        Math.abs(dx)>=65&&Math.abs(dx)>=Math.abs(dy)*1.7&&navigate(next,true)){
      gesture=null;
      if(event.cancelable)event.preventDefault();
    }else release();
  },{passive:false});
  reduced.addEventListener('change',()=>{clear();release();});
  return {capture,play,playSwipe,clear};
}
