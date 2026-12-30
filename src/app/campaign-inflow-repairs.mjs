// As cinco fases antigas tinham várias orientações válidas. Restringimos
// apenas a rede ou distâncias, preservando dimensões, zero, chave e pistas.
// Os mapas canônicos permanecem intactos para os diários históricos v1.
const repairs = Object.freeze({
  2: { clues: { 0: 2 } },
  4: { remove: [[0, 1]] },
  6: { clues: { 9: 7 } },
  8: {
    clues: { 19: 6, 16: 9, 1: 4 },
    remove: [
      [3, 4],
      [10, 11]
    ]
  },
  10: {
    clues: { 20: 8, 24: 5, 14: 5, 6: 4 },
    remove: [
      [0, 1],
      [4, 5],
      [15, 16]
    ]
  }
});

export function repairInflowCampaign(number, level) {
  const repair = repairs[number];
  if (!repair) return level;
  return {
    ...level,
    clues: { ...level.clues, ...repair.clues },
    channels: level.channels.filter(
      ([a, b]) => !repair.remove?.some(([x, y]) => a === x && b === y)
    )
  };
}

// Um canal retirado pode estar no rascunho ou em uma jogada anterior.
// Apaga apenas essa seta obsoleta, sem retirar o crédito de conclusão.
export function migrateInflowDraft(number, session) {
  const repair = repairs[number];
  if (!repair?.remove?.length) return session;
  const update = (board) =>
    !Array.isArray(board?.links)
      ? board
      : {
          ...board,
          links: board.links.map((to, from) =>
            repair.remove.some(([a, b]) => (from === a && to === b) || (from === b && to === a))
              ? -1
              : to
          )
        };
  return {
    ...session,
    board: update(session.board),
    undo: session.undo.map(update),
    redo: session.redo.map(update)
  };
}
export const repairedInflowNumbers = Object.freeze(Object.keys(repairs).map(Number));
