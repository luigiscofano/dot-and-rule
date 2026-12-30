import { completeBoard, orderedGame } from './completion.mjs';

// O limiar se refere a decisões comprovadamente incompatíveis, não ao
// número de toques ou de edições feitas depois de um erro.
export const recoveryThreshold = 3;
const maxCandidateProofs = 24,
  maxHistoryProofs = 64;
const blank = (board) => ({ dots: [], notes: [], links: board.links.map(() => -1), shapes: {} });
const decisions = (board) => [
  ...board.dots.map((cell) => ({ kind: 'dots', cell })),
  ...Object.entries(board.shapes).map(([cell, value]) => ({ kind: 'shapes', cell: +cell, value })),
  ...board.links.flatMap((value, cell) => (value < 0 ? [] : [{ kind: 'links', cell, value }]))
];
const contains = (board, { kind, cell, value }) =>
  kind === 'dots' ? board.dots.includes(cell) : board[kind][cell] === value;
const only = (board, { kind, cell, value }) =>
  kind === 'dots'
    ? { ...board, dots: [cell] }
    : kind === 'links'
      ? { ...board, links: board.links.map((v, i) => (i === cell ? value : v)) }
      : { ...board, shapes: { [cell]: value } };
const omit = (board, marks) =>
  marks.reduce((next, { kind, cell }) => {
    if (kind === 'dots') return { ...next, dots: next.dots.filter((i) => i !== cell) };
    if (kind === 'links')
      return { ...next, links: next.links.map((v, i) => (i === cell ? -1 : v)) };
    const shapes = { ...next.shapes };
    delete shapes[cell];
    return { ...next, shapes };
  }, board);
const usable = (board, links) =>
  board &&
  Array.isArray(board.dots) &&
  Array.isArray(board.notes) &&
  Array.isArray(board.links) &&
  board.links.length === links &&
  board.shapes &&
  typeof board.shapes === 'object' &&
  !Array.isArray(board.shapes);

function solutionContains(solution, { kind, cell, value }) {
  return kind === 'dots' ? solution.dots?.includes(cell) : solution[kind]?.[cell] === value;
}

// Esta busca só começa depois de o motor provar que a posição atual é
// impossível. Anotações X são lembretes, não restrições do solucionador.
export function planHintRecovery(
  id,
  level,
  s,
  prove = (b) => completeBoard(id, level, b, { budget: 60000 })
) {
  const { board, undo } = s;
  if (
    !usable(board, board?.links?.length) ||
    !Array.isArray(undo) ||
    undo.length < recoveryThreshold ||
    orderedGame(id)
  )
    return null;
  const active = decisions(board);
  if (active.length < recoveryThreshold) return null;
  const start = blank(board),
    opening = prove(start);
  if (opening.status !== 'possible') return null;

  // Uma solução encontrada permite descartar decisões sabidamente viáveis,
  // mas divergência dela não é prova de erro: outras soluções podem existir.
  const candidates = active.filter((mark) => !solutionContains(opening.solution, mark));
  if (candidates.length < recoveryThreshold) return null;
  const wrong = [];
  for (const mark of candidates.slice(0, maxCandidateProofs)) {
    if (prove(only(start, mark)).status === 'impossible') wrong.push(mark);
    if (wrong.length === recoveryThreshold) break;
  }
  if (wrong.length < recoveryThreshold) {
    // Ainda pode haver diversas contradições em conjunto, mesmo se várias
    // soluções admitirem cada marca isoladamente. Só contamos grupos
    // disjuntos comprovados: cada grupo exige pelo menos uma correção.
    const remaining = omit(board, wrong);
    const groups = recoveryThreshold - wrong.length;
    const rest = decisions(remaining);
    if (rest.length < groups * 2) return null;
    const partitions = Array.from({ length: groups }, () => []);
    rest.forEach((mark, i) => partitions[i % groups].push(mark));
    if (
      !partitions.every(
        (group) =>
          prove(
            omit(
              remaining,
              rest.filter((mark) => !group.includes(mark))
            )
          ).status === 'impossible'
      )
    )
      return null;
  }

  // Remover suposições pode voltar a tornar um tabuleiro possível, portanto
  // nunca fazemos busca binária no histórico. O primeiro estado viável
  // percorrido em ordem inversa é o último efetivamente alcançado.
  let checks = 0;
  for (let i = undo.length - 1; i >= 0; i--) {
    const candidate = undo[i];
    if (!usable(candidate, board.links.length)) return null;
    if (wrong.some((mark) => contains(candidate, mark))) continue;
    if (++checks > maxHistoryProofs) return null;
    const { status } = prove(candidate);
    // Não pulamos posições desconhecidas: elas podem ser mais recentes e
    // válidas. Quando a prova não termina, conservamos a dica habitual.
    if (status === 'unknown') return null;
    if (status === 'possible') return { status: 'restored', board: candidate };
  }
  return null;
}

// A volta é uma única ação no histórico, reversível por Desfazer. Não
// substituímos a sessão inteira: tempo, créditos e assistência sobrevivem.
export function applyHintRecovery(s, proposal) {
  if (proposal?.status !== 'restored' || !s.undo.includes(proposal.board)) return false;
  s.undo.push(s.board);
  s.board = proposal.board;
  s.redo = [];
  s.selected = null;
  s.assistanceUsed = true;
  return true;
}
