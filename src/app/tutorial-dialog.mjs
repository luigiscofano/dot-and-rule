import {renderBoard} from './boards.mjs';

// Cada demonstração recebe cópias da grade e do estado; nenhum botão dela
// entra no despachante de ações da partida.
export function openTutorial({id,title,level,frames,captions,notes,t,opener}) {
  const dialog=document.createElement('dialog');
  dialog.className='tutorial';
  dialog.setAttribute('aria-labelledby','tutorial-title');
  const header=document.createElement('header');
  const titleNode=document.createElement('h2'); titleNode.id='tutorial-title'; titleNode.textContent=t('tutorial')+' · '+title;
  const close=makeButton('close',()=>dialog.close()); close.autofocus=true;
  header.append(titleNode,close);
  const notesList=document.createElement('ul'); notesList.className='tutorial-notes';
  for(const note of notes){
    const item=document.createElement('li'); item.textContent=note; notesList.append(item);
  }
  const board=document.createElement('div');
  board.className='field tutorial-board'; board.inert=true; board.setAttribute('aria-hidden','true');
  const caption=document.createElement('p'); caption.className='tutorial-caption'; caption.setAttribute('aria-live','polite');
  const controls=document.createElement('div'); controls.className='tutorial-controls';
  let index=0, timer=null;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const previous=makeButton('tutorial-back',()=>move(index-1));
  const restart=makeButton('tutorial-restart',()=>move(0));
  const play=makeButton('tutorial-play',togglePlay);
  const next=makeButton('tutorial-next',()=>move(index+1));
  const count=document.createElement('span'); count.className='tutorial-count';
  controls.append(previous,restart,play,next,count);
  dialog.append(header,notesList,board,caption,controls);
  document.body.append(dialog);

  function makeButton(key,handler){
    const button=document.createElement('button'); button.type='button'; button.textContent=t(key);
    button.addEventListener('click',handler);
    return button;
  }
  function stop(){
    if(timer!==null){clearInterval(timer);timer=null;}
    play.textContent=t('tutorial-play');
    play.setAttribute('aria-pressed','false');
  }
  function show(){
    const {session,focus,complete}=frames[index];
    board.innerHTML=renderBoard(id,level,session,t,complete);
    const effects=focus.map(cell=>board.querySelector(`[data-action="c${cell}"]`)).filter(Boolean);
    for(const item of effects) item.setAttribute('data-tutorial-focus','');
    const labels=effects.map(item=>item.getAttribute('aria-label')).filter(Boolean);
    caption.textContent=[captions[index],...labels].join(' · ');
    count.textContent=`${index+1} / ${frames.length}`;
    previous.setAttribute('aria-disabled',String(index===0));
    next.setAttribute('aria-disabled',String(index===frames.length-1));
  }
  function move(to){
    stop();
    if(to>=0&&to<frames.length){index=to;show();}
  }
  function togglePlay(){
    if(reduced.matches||timer!==null){stop();return;}
    if(index===frames.length-1){index=0;show();}
    play.textContent=t('tutorial-pause'); play.setAttribute('aria-pressed','true');
    timer=setInterval(()=>{
      index++;show();
      if(index===frames.length-1) stop();
    },2600);
  }
  function motion(){
    play.hidden=reduced.matches;
    if(reduced.matches) stop();
  }
  reduced.addEventListener('change',motion);
  dialog.addEventListener('close',()=>{
    stop();
    reduced.removeEventListener('change',motion);
    dialog.remove();
    opener?.focus({preventScroll:true});
  },{once:true});
  show();stop();motion();dialog.showModal();
}
