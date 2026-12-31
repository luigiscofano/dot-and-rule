// Estado inicial e histórico de uma tentativa. Um patch gera uma única entrada de desfazer.
export function newSession(level) {
  return {
    board: {
      links: Array(level.w * (level.h ?? level.w)).fill(-1),
      dots: [],
      notes: [],
      shapes: {}
    },
    tool: 'place',
    selected: null,
    undo: [],
    redo: []
  };
}

export function commit(session, patch) {
  if (
    Object.entries(patch).every(([k, v]) => JSON.stringify(session.board[k]) === JSON.stringify(v))
  )
    return;
  // O histórico armazena só a jogada, sem reverter idioma, fase ou outras partidas.
  session.undo.push(session.board);
  session.board = { ...session.board, ...patch };
  session.redo = [];
}

export function undo(session) {
  if (session.selected !== null) {
    session.selected = null;
    return;
  }
  if (!session.undo.length) return;
  session.redo.push(session.board);
  session.board = session.undo.pop();
}

export function redo(session) {
  if (!session.redo.length) return;
  session.undo.push(session.board);
  session.board = session.redo.pop();
  session.selected = null;
}
