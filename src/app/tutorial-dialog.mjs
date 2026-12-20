import {renderBoard} from './boards.mjs';

// Cada demonstração recebe cópias da grade e do estado; nenhum botão dela
// entra no despachante de ações da partida.
export function openTutorial({id,title,level,frames,captions,content,t,opener}) {
  const dialog=document.createElement('dialog');
  dialog.className='tutorial';
  dialog.setAttribute('aria-labelledby','tutorial-title');
  const header=document.createElement('header');
  const titleNode=document.createElement('h2'); titleNode.id='tutorial-title'; titleNode.textContent=t('tutorial')+' · '+title;
  const close=makeButton('close',()=>dialog.close()); close.autofocus=true;
  header.append(titleNode,close);
  const goal=section('tutorial-goal',content.goal);
  const actions=section('tutorial-actions',content.gesture);
  const example=section('tutorial-example',content.detail);
  const firstMove=frames.findIndex(frame=>frame.focus.length);
  // Os desenhos são estados reais da demonstração, nunca da fase em jogo.
  const comparison=document.createElement('div');
  comparison.className='tutorial-comparison';
  comparison.append(
    figure(0,t('tutorial-before')),
    figure(firstMove,t('tutorial-after')+' '+captions[firstMove]),
  );
  example.append(comparison,paragraph(content.strategy));
  const demo=section('tutorial-demo',t('tutorial-demo-intro'));
  const jump=document.createElement('a');
  jump.href='#tutorial-demo'; jump.className='tutorial-jump'; jump.textContent=t('tutorial-jump');
  // Rolar dentro do diálogo não altera o endereço da fase.
  jump.addEventListener('click',event=>{
    event.preventDefault();
    demo.firstElementChild.tabIndex=-1;
    demo.firstElementChild.focus({preventScroll:true});
    demo.scrollIntoView({block:'start'});
  });
  demo.id='tutorial-demo';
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
  demo.append(board,caption,controls);
  dialog.append(header,jump,goal,actions,example,demo);
  document.body.append(dialog);

  function paragraph(text){
    const p=document.createElement('p');p.textContent=text;return p;
  }
  function section(key,text){
    const region=document.createElement('section');region.className='tutorial-section';
    const h=document.createElement('h3');h.textContent=t(key);
    region.append(h,paragraph(text));return region;
  }
  function illustrate(target,frame){
    const {session,focus,complete}=frame;
    target.innerHTML=renderBoard(id,level,session,t,complete);
    const effects=focus.map(cell=>target.querySelector(`[data-action="c${cell}"]`)).filter(Boolean);
    for(const item of effects) item.setAttribute('data-tutorial-focus','');
    return effects.map(item=>item.getAttribute('aria-label')).filter(Boolean);
  }
  function figure(i,label){
    const container=document.createElement('figure');
    const picture=document.createElement('div');
    picture.className='field tutorial-picture';picture.inert=true;picture.setAttribute('aria-hidden','true');
    const labels=illustrate(picture,frames[i]);
    const caption=document.createElement('figcaption');caption.textContent=[label,...labels].join(' · ');
    container.append(picture,caption);
    return container;
  }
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
    const labels=illustrate(board,frames[index]);
    board.classList.toggle('tutorial-finished',frames[index].complete);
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
