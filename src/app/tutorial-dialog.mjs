import {renderBoard} from './boards.mjs';
import {tutorialCases} from './tutorial-detail.mjs';

// As figuras usam um estado separado para nunca interferir na partida.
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
  const language=['Close','Fechar','Cerrar','Fermer'].indexOf(t('close'));
  const index=Math.max(0,language);
  const cases=tutorialCases[id]?.[index];
  const rules=cases?document.createElement('section'):null;
  if(rules){
    rules.className='tutorial-section tutorial-cases';
    const h=document.createElement('h3');h.textContent=['Allowed and forbidden','Permitido e proibido','Permitido y prohibido','Permis et interdit'][index];
    rules.append(h,paragraph(cases));
  }
  const firstMove=frames.findIndex(frame=>frame.focus.length);
  // Os desenhos são quadros do exemplo didático, nunca da fase em jogo.
  const comparison=document.createElement('div');
  comparison.className='tutorial-comparison';
  comparison.append(
    figure(0,t('tutorial-before')),
    figure(firstMove,t('tutorial-after')+' '+captions[firstMove]),
  );
  example.append(comparison,paragraph(content.strategy));
  dialog.append(header,goal,actions);
  if(rules)dialog.append(rules);
  dialog.append(example);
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
  dialog.addEventListener('close',()=>{
    dialog.remove();
    opener?.focus({preventScroll:true});
  },{once:true});
  dialog.showModal();
}
