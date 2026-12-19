// Prioriza a direção visual e uma distância curta, inclusive quando há casas desabilitadas.
export function directionalIndex(origin,centres,key){
  const axes={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const axis=axes[key];
  if(!axis) return -1;
  let best=-1, rank=Infinity;
  for(const [i,point] of centres.entries()){
    const x=point.x-origin.x, y=point.y-origin.y;
    const along=x*axis[0]+y*axis[1];
    if(along<1) continue;
    const across=Math.abs(x*axis[1]-y*axis[0]);
    const score=along+3*across;
    if(score<rank){best=i;rank=score;}
  }
  return best;
}

export const selectionGames=new Set(['07','08','19','21','25','29']);

export function boardKeydown(event,root){
  if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!/^Arrow/.test(event.key)) return;
  const current=event.target.closest('.field button[data-action]');
  if(!current||!/^c\d+$/.test(current.dataset.action)) return;
  const controls=[...root.querySelectorAll('.field button[data-action]:not(:disabled)')]
    .filter(button=>/^c\d+$/.test(button.dataset.action));
  const centre=button=>{
    const {left,top,width,height}=button.getBoundingClientRect();
    return {x:left+width/2,y:top+height/2};
  };
  const next=directionalIndex(centre(current),controls.map(centre),event.key);
  if(next>=0){
    event.preventDefault();
    controls[next].focus();
  }
}

export function focusAfterAction(root,{action,game,session,priorSelection,menu}){
  const byAction=id=>[...root.querySelectorAll('button[data-action]:not(:disabled)')]
    .find(button=>button.dataset.action===id);
  const cell=/^c\d+$/.test(action);
  if(selectionGames.has(game)){
    if(cell&&session.selected!==null) return root.querySelector('.tools button:not(:disabled)');
    if(action.startsWith('tool-')&&priorSelection!==null){
      return byAction('c'+priorSelection)??root.querySelector('footer .primary');
    }
  }
  if(action==='menu'&&menu) return root.querySelector('.catalog button');
  if(cell){
    return byAction(action)??root.querySelector('.path-option:not(:disabled)')??
      root.querySelector('.field button[data-action]:not(:disabled)')??root.querySelector('footer .primary');
  }
  return byAction(action)??root.querySelector('h1');
}
