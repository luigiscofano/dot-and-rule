export function revealHintNotice(root,viewport){
  const note=root.querySelector('[data-active-hint]');
  if(!note)return;
  const {top,bottom}=note.getBoundingClientRect();
  if(top<viewport.top||bottom>viewport.bottom)note.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
}

export function revealHintMark(root,keyboard){
  const target=root.querySelector('.field [data-board-hint]');
  if(!target)return;
  if(keyboard&&!target.disabled)target.focus({preventScroll:true});
  target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
}
