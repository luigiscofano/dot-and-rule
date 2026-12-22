import {catalogIcon} from './catalog-icons.mjs';

const key='dot-and-rule.progress-order.v1';

// A preferência contém somente IDs ativos; novos jogos entram na ordem editorial.
export function normalizeProgressOrder(value,defaults){
  const allowed=new Set(defaults);
  const ordered=Array.isArray(value)?[...new Set(value.filter(id=>allowed.has(id)))]:[];
  return [...ordered,...defaults.filter(id=>!ordered.includes(id))];
}

export function readProgressOrder(storage,defaults){
  try{return normalizeProgressOrder(JSON.parse(storage.getItem(key)),defaults);}
  catch{return [...defaults];}
}

export function writeProgressOrder(storage,order){
  try{storage.setItem(key,JSON.stringify(order));return true;}
  catch{return false;}
}

export function moveProgressGame(order,id,target){
  const from=order.indexOf(id);
  if(from<0||!Number.isInteger(target)||target<0||target>=order.length||target===from)return [...order];
  const next=[...order];
  next.splice(from,1);
  next.splice(target,0,id);
  return next;
}

const grip='<svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><circle cx="7" cy="5" r="1.4"/><circle cx="13" cy="5" r="1.4"/><circle cx="7" cy="10" r="1.4"/><circle cx="13" cy="10" r="1.4"/><circle cx="7" cy="15" r="1.4"/><circle cx="13" cy="15" r="1.4"/></svg>';

export function openProgressOrder({order,defaults,games,t,onSave,onClose}){
  let draft=normalizeProgressOrder(order,defaults),drag=null,frame=0;
  const dialog=document.createElement('dialog');
  dialog.className='progress-order-dialog';
  dialog.setAttribute('aria-labelledby','progress-order-title');
  dialog.innerHTML=`<header><h2 id="progress-order-title">${t('progress-reorder')}</h2><button type="button" data-order-close aria-label="${t('close')}">×</button></header>
    <p>${t('progress-reorder-help')}</p><ol class="progress-order-list"></ol>
    <p class="progress-order-status" role="status"></p>
    <footer><button type="button" data-order-reset>${t('progress-order-reset')}</button><button type="button" class="primary" data-order-save>${t('progress-order-save')}</button></footer>`;
  const list=dialog.querySelector('ol');
  const status=dialog.querySelector('[role="status"]');
  const rows=new Map(games.map(game=>{
    const row=document.createElement('li');
    row.dataset.orderId=game.id;
    row.innerHTML=`<span class="extra-emblem" data-category="${game.group}">${catalogIcon(game.id)}</span><strong>${game.title}</strong>
      <button type="button" data-order-up aria-label="${t('progress-up')} · ${game.title}">↑</button>
      <button type="button" data-order-down aria-label="${t('progress-down')} · ${game.title}">↓</button>
      <button type="button" class="progress-order-grip" tabindex="-1" aria-label="${t('progress-drag')} · ${game.title}">${grip}</button>`;
    return [game.id,row];
  }));
  function showOrder(){
    // Move os nós existentes, sem perder o foco durante a edição por teclado.
    const focused=document.activeElement;
    draft.forEach((id,index)=>{
      const row=rows.get(id);
      if(list.children[index]!==row)list.insertBefore(row,list.children[index]??null);
      row.querySelector('[data-order-up]').disabled=index===0;
      row.querySelector('[data-order-down]').disabled=index===draft.length-1;
    });
    if(focused?.isConnected&&!focused.disabled&&dialog.contains(focused))focused.focus({preventScroll:true});
  }
  function move(id,target){
    draft=moveProgressGame(draft,id,target);
    showOrder();
    status.textContent=games.find(game=>game.id===id).title+' · '+(draft.indexOf(id)+1)+' / '+draft.length;
  }
  function updateDrag(){
    if(!drag)return;
    const bounds=list.getBoundingClientRect(),y=drag.y;
    const delta=y<bounds.top+32?-9:y>bounds.bottom-32?9:0;
    if(delta)list.scrollTop+=delta;
    const target=draft.findIndex(id=>y<rows.get(id).getBoundingClientRect().bottom);
    const index=target<0?draft.length-1:target;
    if(index!==draft.indexOf(drag.id))move(drag.id,index);
    frame=requestAnimationFrame(updateDrag);
  }
  function stopDrag(){
    if(!drag)return;
    rows.get(drag.id).classList.remove('is-dragging');
    if(dialog.hasPointerCapture(drag.pointer))dialog.releasePointerCapture(drag.pointer);
    drag=null;
    cancelAnimationFrame(frame);
  }
  dialog.addEventListener('pointerdown',event=>{
    const handle=event.target.closest('.progress-order-grip');
    if(!handle||event.button!==0||drag)return;
    event.preventDefault();
    const id=handle.closest('li').dataset.orderId;
    drag={id,pointer:event.pointerId,y:event.clientY};
    rows.get(id).classList.add('is-dragging');
    dialog.setPointerCapture(event.pointerId);
    frame=requestAnimationFrame(updateDrag);
  });
  dialog.addEventListener('pointermove',event=>{if(drag?.pointer===event.pointerId)drag.y=event.clientY;});
  dialog.addEventListener('pointerup',stopDrag);
  dialog.addEventListener('pointercancel',stopDrag);
  dialog.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-order-close'))dialog.close();
    else if(button.hasAttribute('data-order-reset')){draft=[...defaults];showOrder();status.textContent=t('progress-order-reset');}
    else if(button.hasAttribute('data-order-save')){
      if(onSave(draft))dialog.close();else status.textContent=t('progress-order-error');
    }else{
      const id=button.closest('li')?.dataset.orderId;
      if(id&&(button.hasAttribute('data-order-up')||button.hasAttribute('data-order-down'))){
        move(id,draft.indexOf(id)+(button.hasAttribute('data-order-up')?-1:1));
        if(button.disabled)rows.get(id).querySelector(button.hasAttribute('data-order-up')?'[data-order-down]':'[data-order-up]').focus({preventScroll:true});
      }
    }
  });
  dialog.addEventListener('close',()=>{stopDrag();dialog.remove();onClose();},{once:true});
  showOrder();
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
