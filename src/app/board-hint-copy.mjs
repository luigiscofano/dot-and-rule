import {orderedGame,pairGame} from '../logic/completion.mjs';
import {reflect} from '../logic/prints.mjs';
import {rotate} from '../logic/rotation-prints.mjs';
import {hintEvidenceCopy} from './hint-evidence-copy.mjs';

// As instruções usam as mesmas coordenadas e nomes de peças do tabuleiro.
export const boardHintCopy={
  ...Object.fromEntries(Object.entries(hintEvidenceCopy).map(([key,value])=>['bh-why-'+key,value])),
  'bh-first':['First move:', 'Primeiro movimento:', 'Primer movimiento:', 'Premier coup :'],
  'bh-next':['Continue from here:', 'Continue daqui:', 'Continúa desde aquí:', 'Continuez ainsi :'],
  'bh-place':['Place this mark at {at}: {piece}.', 'Coloque esta marca em {at}: {piece}.', 'Pon esta marca en {at}: {piece}.', 'Placez cette marque en {at} : {piece}.'],
  'bh-arrow':['Set the arrow at {at} to point {direction}, toward {to}.', 'Em {at}, ajuste a seta {direction}, em direção a {to}.', 'En {at}, orienta la flecha hacia {direction}, en dirección a {to}.', 'En {at}, orientez la flèche {direction}, vers {to}.'],
  'bh-pair':['Connect {at} and {to}.', 'Ligue {at} a {to}.', 'Une {at} con {to}.', 'Reliez {at} à {to}.'],
  'bh-pair-selected':['Complete the connection by selecting {to}.', 'Complete a ligação selecionando {to}.', 'Completa la conexión seleccionando {to}.', 'Terminez le lien en sélectionnant {to}.'],
  'bh-move':['Move to {at}.', 'Avance para {at}.', 'Avanza hasta {at}.', 'Avancez jusqu’à {at}.'],
  'bh-activate':['Activate {at}.', 'Ative {at}.', 'Activa {at}.', 'Activez {at}.'],
  'bh-print':['Mark the difference at {at}.', 'Marque a diferença em {at}.', 'Marca la diferencia en {at}.', 'Marquez la différence en {at}.'],
  'bh-mirror-why':['It mirrors the printed dot at {from}.', 'É o reflexo do ponto impresso em {from}.', 'Es el reflejo del punto impreso en {from}.', 'C’est le reflet du point imprimé en {from}.'],
  'bh-blackout-why':['That dot appears only on print {n}.', 'Esse ponto aparece só na impressão {n}.', 'Ese punto solo aparece en la impresión {n}.', 'Ce point n’apparaît que sur l’impression {n}.'],
  'bh-cross-why':['Replace the × you left there.', 'Troque o × que você marcou ali.', 'Sustituye la × que dejaste ahí.', 'Remplacez le × que vous y avez laissé.'],
  'bh-wrong':['With the other moves in place, your move at {at} makes the puzzle impossible to finish.', 'Mantidas as outras jogadas, sua marcação em {at} impede a conclusão da fase.', 'Con las demás jugadas en su sitio, tu jugada en {at} impide terminar la fase.', 'Avec les autres coups en place, votre choix en {at} empêche de terminer le niveau.'],
  'bh-wrong-pair':['With the other moves in place, the connection between {at} and {to} makes the puzzle impossible to finish.', 'Mantidas as outras jogadas, a ligação entre {at} e {to} impede a conclusão da fase.', 'Con las demás jugadas en su sitio, la conexión entre {at} y {to} impide terminar la fase.', 'Avec les autres coups en place, le lien entre {at} et {to} empêche de terminer le niveau.'],
  'bh-conflict':['Your move at {at} conflicts with other marks. Start by undoing or changing the highlighted move, then check again.', 'A jogada em {at} não funciona junto com outras marcações. Desfaça ou altere a jogada destacada e confira de novo.', 'La jugada en {at} es incompatible con otras marcas. Deshaz o cambia la jugada resaltada y vuelve a comprobar.', 'Le coup en {at} est incompatible avec d’autres marques. Annulez ou modifiez le coup signalé, puis vérifiez de nouveau.'],
  'bh-conflict-pair':['The highlighted connection conflicts with other moves. Undo back through this connection and check again.', 'A ligação destacada é incompatível com outras jogadas. Use Desfazer até removê-la e peça outra dica.', 'La conexión resaltada es incompatible con otras jugadas. Deshaz hasta quitarla y pide otra pista.', 'Le lien signalé est incompatible avec d’autres coups. Annulez les coups jusqu’à l’effacer, puis demandez un nouvel indice.'],
  'bh-wrong-step':['Step {n}, to {at}, leaves no valid continuation. Use Undo until that step is gone.', 'O passo {n}, para {at}, deixa o caminho sem saída válida. Use Desfazer até retirar esse passo.', 'El paso {n}, hacia {at}, no deja ninguna continuación válida. Deshaz hasta quitarlo.', 'Le déplacement {n}, vers {at}, ne laisse aucune suite valable. Annulez les coups jusqu’à le retirer.'],
  'bh-blocked-path':['This route cannot be finished from here. Undo back through step {n}, to {at}, to return to a confirmed position.', 'Não dá para concluir por essa rota. Use Desfazer até retirar o passo {n}, para {at}, e voltar a uma posição verificada.', 'La ruta no puede completarse. Deshaz hasta retirar el paso {n}, hacia {at}, y volver a una posición verificada.', 'Ce trajet ne peut pas être terminé. Annulez le déplacement {n}, vers {at}, pour revenir à une position vérifiée.'],
  'bh-erase':['Remove that mark and ask for another hint.', 'Retire essa marcação e peça outra dica.', 'Quita esa marca y pide otra pista.', 'Retirez cette marque et demandez un nouvel indice.'],
  'bh-undo':['Use Undo until that connection is gone, then ask for another hint.', 'Use Desfazer até retirar essa ligação e peça outra dica.', 'Deshaz hasta quitar esa conexión y pide otra pista.', 'Annulez les coups jusqu’à effacer ce lien, puis demandez un nouvel indice.'],
  'bh-change':['Change it to: {piece}.', 'Troque por: {piece}.', 'Cámbiala por: {piece}.', 'Remplacez-la par : {piece}.'],
  'bh-change-print':['Clear that choice or select a different square on the same print.', 'Limpe essa escolha ou selecione outra casa na mesma impressão.', 'Borra esa elección o selecciona otra casilla en la misma impresión.', 'Effacez ce choix ou sélectionnez une autre case sur la même impression.'],
  'bh-unverified':['I couldn’t verify the current position. Undo the latest move and try Hint again; that move is not necessarily wrong.', 'Não consegui verificar a posição atual. Desfaça a última jogada e peça outra dica; isso não significa que a jogada esteja errada.', 'No he podido verificar la posición actual. Deshaz la última jugada y vuelve a pedir una pista; no significa que sea incorrecta.', 'Je n’ai pas pu vérifier la position actuelle. Annulez le dernier coup, puis redemandez un indice ; cela ne veut pas dire que le coup est faux.'],
  'bh-unverified-start':['I couldn’t verify an opening move on this board. Try another level rather than guessing from this hint.', 'Não consegui verificar um primeiro movimento neste tabuleiro. Tente outra fase em vez de seguir um palpite.', 'No he podido verificar un primer movimiento en este tablero. Prueba otro nivel en vez de seguir una suposición.', 'Je n’ai pas pu vérifier un premier coup sur cette grille. Essayez un autre niveau plutôt que de suivre une supposition.'],
  'bh-complete':['There are no moves left to suggest on this board.', 'Não há mais jogadas para sugerir neste tabuleiro.', 'No quedan jugadas por sugerir en este tablero.', 'Il ne reste aucun coup à suggérer sur cette grille.'],
};

const pieceKeys={
  '07':['horizontal','vertical'],
  '08':['dot','triangle','square'],
  '21':['vertical','horizontal'],
  '25':['downward','upward'],
  '29':['dot','triangle'],
  '30':['dot','cross'],
};
const facing=(a,b,w)=>b-a===-w?'up':b-a===w?'down':b>a?'right':'left';
const location=(i,w,t)=>`${t('row')} ${Math.floor(i/w)+1}, ${t('col')} ${i%w+1}`;
const position=(i,t)=>`${t('ring-position')} ${i}`;
const piece=(id,v)=>pieceKeys[id]?.[v]??'dot';

export function describeBoardHint(id,l,s,hint,t){
  let token;
  // O mesmo modelo monta o texto acessível e a dica com a peça desenhada.
  const words=(key,values={})=>t('bh-'+key).replace(/\{(\w+)\}/g,(_,p)=>{
    if(p!=='piece'&&p!=='direction') return values[p];
    const name=values[p];
    token={name,label:t(name)};
    return '\uE000';
  });
  if(!hint.move) return {
    text:words(hint.status==='complete'?'complete':s.undo?.length?'unverified':'unverified-start'),cells:[],
  };
  const {cell,value,kind}=hint.move;
  const pair=kind==='shapes'&&pairGame(id);
  let a=cell,b=value;
  if(pair&&s.selected===b) [a,b]=[b,a];
  const w=l.w, area=w*w;
  const printIndex=typeof value==='number'?rotate(value,w,s.aligned?0:cell):0;
  const printLabel=cell===0?t('misprint-original'):t('misprint-rotation').replace('{angle}',cell*90);
  const coord=i=>id==='12'?position(i||12,t):id==='20'?position(i+1,t):location(i,w,t);
  const at=id==='10'?`${printLabel} · ${coord(printIndex)}`:
    id==='26'?trackLocation(l.g[cell],w,t):
    id==='08'?triangleLocation(cell,w,t):coord(a);
  const to=pair||kind==='links'?coord(b):'';
  const cells=id==='10'?[cell*area+printIndex]:pair?[a,b]:[a];
  const direction=kind==='links'?facing(a,b,w):'';
  const info={at,to,direction,n:hint.step,piece:piece(id,value)};

  let text;
  if(hint.status==='next'){
    let action, why='';
    if(pair){
      action=s.selected===a?'pair-selected':'pair';
    }else if(kind==='links') action='arrow';
    else if(id==='10') action='print';
    else if(id==='12'||id==='26') action='activate';
    else if(orderedGame(id)){
      action='move';
    }else{
      action='place';
      if(id==='01') why=words('mirror-why',{from:coord(reflect(cell,w,l.axis))});
      if(id==='02') why=words('blackout-why',{n:l.v[0].includes(cell)?1:2});
    }
    if(hint.evidence){
      const {key,at:clue,...data}=hint.evidence;
      why=words('why-'+key,{...data,at:clue!==undefined?coord(clue):''});
    }else if(!why){
      const n=id==='20'?l.v[a]+l.v[b]:
        id==='23'?l.c[s.board.dots.length]:id==='11'?1+s.board.dots.length%2:undefined;
      why=[words('why-'+id,{n}),words('why-'+(hint.unique?(hint.first?'only-start':'only-current'):'option'))].join(' ');
    }
    const note=kind==='dots'&&s.board.notes.includes(cell)?words('cross-why'):'';
    text=[words(hint.first?'first':'next'),words(action,info),why,note].filter(Boolean).join(' ');
  }else if(hint.status==='wrong'&&hint.step){
    text=words('wrong-step',info);
  }else if(hint.status==='blocked-path'){
    text=words('blocked-path',info);
  }else if(hint.status==='wrong'){
    const {replacement}=hint;
    const fix=pair?words('undo'):id==='10'?words('change-print'):
      kind==='links'&&replacement>=0?words('arrow',{at,to:coord(replacement),direction:facing(cell,replacement,w)}):
      kind==='shapes'&&replacement!==undefined?words('change',{piece:piece(id,replacement)}):words('erase');
    text=words(pair?'wrong-pair':'wrong',info)+' '+fix;
  }else if(hint.status==='conflict'){
    text=words(pair?'conflict-pair':'conflict',info);
  }else text=words('unverified');
  if(!token) return {text,cells};
  const [before,after]=text.split('\uE000');
  return {text:before+token.label+after,cells,illustration:{...token,before,after}};
}

function triangleLocation(i,w,t){
  let row=0;
  while(i>=row+1) i-=++row;
  return location(row*w+i,w,t);
}

function trackLocation(d,w,t){
  if(d<w) return '↓ '+t('col')+' '+(d+1);
  if(d<2*w) return '→ '+t('row')+' '+(d-w+1);
  return '↗ '+t('col')+' '+(d-2*w+1);
}
