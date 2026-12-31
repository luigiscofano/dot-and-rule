import { orderedGame, pairGame } from '../logic/completion.mjs';
import { reflect } from '../logic/prints.mjs';
import { rotate } from '../logic/rotation-prints.mjs';
import { hintEvidenceCopy } from './hint-evidence-copy.mjs';

// As instruções usam as mesmas coordenadas e nomes de peças do tabuleiro.
export const boardHintCopy = {
  ...Object.fromEntries(
    Object.entries(hintEvidenceCopy).map(([key, value]) => ['bh-why-' + key, value])
  ),
  'bh-local-tandem-region': [
    'A region needs exactly two side-adjacent dots.',
    'A região precisa de dois pontos vizinhos pelo lado.',
    'Una región necesita exactamente dos puntos vecinos por un lado.',
    'Une zone doit contenir exactement deux points voisins par un côté.'
  ],
  'bh-local-tandem-border': [
    'These dots touch across a region border.',
    'Estes pontos se encostam pelo lado entre regiões.',
    'Estos puntos se tocan por un lado entre regiones.',
    'Ces points se touchent par un côté entre zones.'
  ],
  'bh-local-ripple-close': [
    'The dot is closer than this clue allows.',
    'O ponto está mais perto do que a pista permite.',
    'El punto está más cerca de lo que permite la pista.',
    'Le point est plus proche que ne le permet l’indice.'
  ],
  'bh-local-inflow-cycle': [
    'This loop cannot reach zero.',
    'Este ciclo não chega ao zero.',
    'Este ciclo no llega a cero.',
    'Cette boucle ne peut pas atteindre le zéro.'
  ],
  'bh-clue-vertex': [
    'Highlighted vertex: {at}.',
    'Vértice destacado: {at}.',
    'Vértice resaltado: {at}.',
    'Sommet signalé : {at}.'
  ],
  'bh-row-short': ['R', 'L', 'F', 'L'],
  'bh-col-short': ['C', 'C', 'C', 'C'],
  'bh-place': [
    'Place {piece} at {at}.',
    'Coloque {piece} em {at}.',
    'Pon {piece} en {at}.',
    'Placez {piece} en {at}.'
  ],
  'bh-replace-cross': [
    'Replace the × at {at} with {piece}.',
    'Troque o × em {at} por {piece}.',
    'Sustituye la × en {at} por {piece}.',
    'Remplacez la × en {at} par {piece}.'
  ],
  'bh-arrow': [
    'Point {direction} from {at} toward {to}.',
    'Em {at}, aponte {direction} até {to}.',
    'Desde {at}, apunta {direction} hacia {to}.',
    'Orientez {direction} de {at} vers {to}.'
  ],
  'bh-pair': [
    'Connect {at} and {to}.',
    'Ligue {at} a {to}.',
    'Une {at} con {to}.',
    'Reliez {at} à {to}.'
  ],
  'bh-pair-selected': [
    'Complete the connection at {to}.',
    'Complete a ligação em {to}.',
    'Completa la conexión en {to}.',
    'Terminez le lien en {to}.'
  ],
  'bh-move': ['Move to {at}.', 'Avance para {at}.', 'Avanza hasta {at}.', 'Avancez jusqu’à {at}.'],
  'bh-activate': ['Activate {at}.', 'Ative {at}.', 'Activa {at}.', 'Activez {at}.'],
  'bh-print': [
    'Mark the difference at {at}.',
    'Marque a diferença em {at}.',
    'Marca la diferencia en {at}.',
    'Marquez la différence en {at}.'
  ],
  'bh-mirror-why': [
    'It mirrors the printed dot at {from}.',
    'É o reflexo do ponto impresso em {from}.',
    'Es el reflejo del punto impreso en {from}.',
    'C’est le reflet du point imprimé en {from}.'
  ],
  'bh-blackout-why': [
    'This dot appears only on print {n}.',
    'Este ponto aparece só na impressão {n}.',
    'Este punto solo aparece en la impresión {n}.',
    'Ce point n’apparaît que sur le tirage {n}.'
  ],
  'bh-wrong': [
    'Keeping the other marks, the current mark makes the puzzle impossible to finish.',
    'A marca atual impede a conclusão com as demais.',
    'La marca actual, junto a las demás, impide terminar el nivel.',
    'La marque actuelle, avec les autres, empêche de terminer le niveau.'
  ],
  'bh-conflict': [
    'The highlighted marks cannot coexist in a solution.',
    'As marcas destacadas não podem coexistir numa solução.',
    'Las marcas resaltadas no pueden coexistir en una solución.',
    'Les marques signalées ne peuvent coexister dans une solution.'
  ],
  'bh-review-together': [
    'Review the highlighted marks together; some may still be correct.',
    'Revise as marcas juntas; algumas podem estar corretas.',
    'Revisa las marcas resaltadas en conjunto; algunas pueden ser correctas.',
    'Examinez les marques signalées ensemble ; certaines peuvent être correctes.'
  ],
  'bh-wrong-step': [
    'Undo through step {n}, to {at}. There is no valid route beyond that step.',
    'Desfaça até retirar o passo {n}, para {at}. A partir dele não há rota válida.',
    'Deshaz hasta quitar el paso {n}, hacia {at}. Tras él no hay ruta válida.',
    'Annulez jusqu’au pas {n}, vers {at}. Il ne reste aucun trajet valable après ce pas.'
  ],
  'bh-blocked-path': [
    'No valid finish was found from here. Undo through step {n}, to {at}, to return to a verified position.',
    'Não foi possível concluir por aqui. Desfaça até retirar o passo {n}, para {at}, e voltar à posição verificada.',
    'No se pudo terminar desde aquí. Deshaz hasta retirar el paso {n}, hacia {at}, y volver a la posición verificada.',
    'Aucune fin valable n’a été trouvée ici. Annulez jusqu’au pas {n}, vers {at}, pour retrouver la position vérifiée.'
  ],
  'bh-erase': [
    'Remove the mark at {at}.',
    'Retire a marca em {at}.',
    'Quita la marca en {at}.',
    'Retirez la marque en {at}.'
  ],
  'bh-undo': [
    'Remove the connection between {at} and {to}.',
    'Retire a ligação entre {at} e {to}.',
    'Quita la conexión entre {at} y {to}.',
    'Retirez le lien entre {at} et {to}.'
  ],
  'bh-change': [
    'At {at}, change to: {piece}.',
    'Em {at}, troque por: {piece}.',
    'En {at}, cambia a: {piece}.',
    'En {at}, remplacez par : {piece}.'
  ],
  'bh-change-print': [
    'Clear the choice at {at}.',
    'Limpe a escolha em {at}.',
    'Borra la elección en {at}.',
    'Effacez le choix en {at}.'
  ],
  'bh-unverified': [
    'I could not verify this position. Undo the last move and try again; it may still be correct.',
    'Não consegui verificar esta posição. Desfaça a última jogada e tente de novo; ela pode estar correta.',
    'No pude verificar esta posición. Deshaz el último paso e inténtalo de nuevo; puede ser correcto.',
    'Je n’ai pas pu vérifier cette position. Annulez le dernier coup et réessayez ; il peut être correct.'
  ],
  'bh-unverified-start': [
    'No opening move could be verified. Try another level.',
    'Não identifiquei um início verificável. Tente outra fase.',
    'No pude verificar un inicio. Prueba otro nivel.',
    'Aucun premier coup n’a pu être vérifié. Essayez un autre niveau.'
  ],
  'bh-complete': [
    'No moves left to suggest.',
    'Não há mais jogadas para sugerir.',
    'No quedan jugadas por sugerir.',
    'Il ne reste aucun coup à suggérer.'
  ]
};

const pieceKeys = {
  '07': ['horizontal', 'vertical'],
  '08': ['dot', 'triangle', 'square'],
  '21': ['vertical', 'horizontal'],
  '25': ['downward', 'upward'],
  '29': ['dot', 'triangle'],
  '30': ['dot', 'cross'],
  '31': ['empty', 'crown-piece', 'cross'],
  '32': ['empty', 'silk-straight', 'silk-bend', 'silk-mirror']
};
const facing = (a, b, w) => (b - a === -w ? 'up' : b - a === w ? 'down' : b > a ? 'right' : 'left');
const location = (i, w, t) =>
  `${t('bh-row-short')}${Math.floor(i / w) + 1}, ${t('bh-col-short')}${(i % w) + 1}`;
// O cartão usa coordenadas de caderno; o anúncio mantém os nomes por extenso.
const spoken = (text, t) =>
  text
    .replace(new RegExp(`\\b${t('bh-row-short')}(\\d+)`, 'g'), (_, n) => `${t('row')} ${n}`)
    .replace(new RegExp(`\\b${t('bh-col-short')}(\\d+)`, 'g'), (_, n) => `${t('col')} ${n}`);
const position = (i, t) => `${t('ring-position')} ${i}`;
const piece = (id, v) => pieceKeys[id]?.[v] ?? 'dot';

export function describeBoardHint(id, l, s, hint, t) {
  let token;
  // O mesmo modelo monta o texto acessível e a dica com a peça desenhada.
  const words = (key, values = {}) =>
    t('bh-' + key).replace(/\{(\w+)\}/g, (_, p) => {
      if (p !== 'piece' && p !== 'direction') return values[p];
      const name = values[p];
      token = { name, label: t(name) };
      return '\uE000';
    });
  if (!hint.move)
    return {
      text: words(
        hint.status === 'complete' ? 'complete' : s.undo?.length ? 'unverified' : 'unverified-start'
      ),
      cells: []
    };
  const { cell, value, kind } = hint.move;
  const pair = kind === 'shapes' && pairGame(id);
  let a = cell,
    b = value;
  if (pair && s.selected === b) [a, b] = [b, a];
  const w = l.w,
    area = w * w;
  const printIndex = typeof value === 'number' ? rotate(value, w, s.aligned ? 0 : cell) : 0;
  const printLabel =
    cell === 0 ? t('misprint-original') : t('misprint-rotation').replace('{angle}', cell * 90);
  const coord = (i) =>
    id === '12'
      ? position(i || 12, t)
      : ['20', '31'].includes(id)
        ? position(i + 1, t)
        : location(i, w, t);
  const at =
    id === '10'
      ? `${printLabel} · ${coord(printIndex)}`
      : id === '26'
        ? trackLocation(l.g[cell], w, t)
        : id === '08'
          ? triangleLocation(cell, w, t)
          : coord(a);
  const to = pair || kind === 'links' ? coord(b) : '';
  const cells =
    id === '10' ? [cell * area + printIndex] : pair ? [a, b] : kind === 'links' ? [a, b] : [a];
  const wrong = hint.status === 'wrong' || hint.status === 'conflict';
  // O conjunto provado incompatível deve ficar inteiro em evidência, inclusive pontas e destinos.
  if (wrong)
    for (const mark of hint.conflictMoves ?? []) {
      if (id === '10')
        cells.push(mark.cell * area + rotate(mark.value, w, s.aligned ? 0 : mark.cell));
      else {
        cells.push(mark.cell);
        if (mark.kind === 'links' || (mark.kind === 'shapes' && pairGame(id)))
          cells.push(mark.value);
      }
    }
  // Em Tandem, destaque também a região atingida, não somente uma única casa.
  if (wrong && hint.diagnosis) cells.push(...hint.diagnosis.cells);
  if (wrong && id === '28' && l.z) {
    const regions = new Set(cells.map((i) => l.z[i]));
    l.z.forEach((reg, i) => {
      if (regions.has(reg)) cells.push(i);
    });
  }
  const marked = [...new Set(cells.filter(Number.isInteger))];
  // O vértice é uma pista entre casas, não uma casa jogável. Mantenha seu
  // realce separado da diagonal indicada e nomeie a posição no anúncio.
  const vertex =
    id === '25' && hint.status === 'next' && Number.isInteger(hint.evidence?.vertex)
      ? hint.evidence.vertex
      : null;
  const vertices = vertex === null ? [] : [vertex];
  const announce = (text) =>
    spoken(
      text +
        (vertex === null ? '' : ' ' + words('clue-vertex', { at: location(vertex, w + 1, t) })),
      t
    );
  const direction = kind === 'links' ? facing(a, b, w) : '';
  const info = { at, to, direction, n: hint.step, piece: piece(id, value) };

  let text;
  if (hint.status === 'next') {
    let action,
      why = '';
    if (pair) {
      action = s.selected === a ? 'pair-selected' : 'pair';
    } else if (kind === 'links') action = 'arrow';
    else if (id === '10') action = 'print';
    else if (id === '12' || id === '26') action = 'activate';
    else if (orderedGame(id)) {
      action = 'move';
    } else {
      action = 'place';
      if (id === '01') why = words('mirror-why', { from: coord(reflect(cell, w, l.axis)) });
      if (id === '02') why = words('blackout-why', { n: l.v[0].includes(cell) ? 1 : 2 });
    }
    if (hint.evidence) {
      const { key, at: clue, ...data } = hint.evidence;
      why = words('why-' + key, { ...data, at: clue !== undefined ? coord(clue) : '' });
    } else if (!why) {
      const n =
        id === '20'
          ? l.v[a] + l.v[b]
          : id === '23'
            ? l.c[s.board.dots.length]
            : id === '11'
              ? 1 + (s.board.dots.length % 2)
              : undefined;
      const focus = words('why-' + id, { n });
      why = words(
        'why-' + (hint.unique ? (hint.first ? 'only-start' : 'only-current') : 'option'),
        { focus }
      );
    }
    if (action === 'place' && kind === 'dots' && s.board.notes.includes(cell))
      action = 'replace-cross';
    text = [words(action, info), why].filter(Boolean).join(' ');
  } else if (hint.status === 'wrong' && hint.step) {
    text = words('wrong-step', info);
  } else if (hint.status === 'blocked-path') {
    text = words('blocked-path', info);
  } else if (hint.status === 'wrong') {
    const { replacement } = hint;
    const fix = pair
      ? words('undo', info)
      : id === '10'
        ? words('change-print', info)
        : kind === 'links' && replacement >= 0
          ? words('arrow', { at, to: coord(replacement), direction: facing(cell, replacement, w) })
          : kind === 'shapes' && replacement !== undefined
            ? words('change', { at, piece: piece(id, replacement) })
            : words('erase', info);
    // A remoção desta marca já foi comprovada pelo solucionador. Uma
    // causa local é preferível à repetição de toda a regra do jogo.
    text = fix + ' ' + words(hint.diagnosis ? 'local-' + hint.diagnosis.key : 'wrong', info);
  } else if (hint.status === 'conflict') {
    // A prova é do conjunto; não atribua o conflito à primeira marca escolhida.
    text =
      words(hint.diagnosis ? 'local-' + hint.diagnosis.key : 'conflict', info) +
      ' ' +
      words('review-together');
  } else text = words('unverified');
  if (!token) return { text, accessibleText: announce(text), cells: marked, vertices, wrong };
  const [before, after] = text.split('\uE000');
  text = before + token.label + after;
  return {
    text,
    accessibleText: announce(text),
    cells: marked,
    vertices,
    wrong,
    illustration: { ...token, before, after }
  };
}

function triangleLocation(i, w, t) {
  let row = 0;
  while (i >= row + 1) i -= ++row;
  return location(row * w + i, w, t);
}

function trackLocation(d, w, t) {
  if (d < w) return '↓ ' + t('bh-col-short') + (d + 1);
  if (d < 2 * w) return '→ ' + t('bh-row-short') + (d - w + 1);
  return '↗ ' + t('bh-col-short') + (d - 2 * w + 1);
}
