import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const baseline = process.argv[2];
if (!baseline) throw Error('Uso: node tools/compare-session-actions.mjs pasta-da-referencia');
const candidate = fileURLToPath(new URL('../', import.meta.url));
async function modules(directory) {
  const [session, campaign, assist, cycles, data] = await Promise.all(
    ['session', 'campaign-order', 'assist', 'cell-cycles', 'campaign'].map(
      (file) => import(pathToFileURL(resolve(directory, 'src/app/' + file + '.mjs')))
    )
  );
  return { session, campaign, assist, cycles, data };
}
const [old, next] = await Promise.all([modules(baseline), modules(candidate)]);
assert.deepEqual(Object.keys(next.session), Object.keys(old.session), 'API pública da sessão');

let levels = 0;
let moves = 0;
let assisted = 0;
const ids = old.data.campaign
  .map(({ id }) => id)
  .filter((id) => old.session.validSavedKey(old.session.campaignKey(id, 1)));

function assertMove(left, right, operation, label) {
  const a = operation(old, left);
  const b = operation(next, right);
  assert.deepEqual(b, a, label + ': resposta');
  assert.deepEqual(right, left, label + ': estado');
  moves++;
}

for (const gameId of ids) {
  const entries = old.campaign.campaignLevels(gameId);
  const active = old.session.games.some(({ id }) => id === gameId);
  // Os jogos históricos também preservam o código, embora não apareçam no catálogo.
  const selected = active ? entries : entries.slice(0, 3);
  for (const [index, entry] of selected.entries()) {
    const level = old.session.getLevel(old.session.campaignKey(gameId, entry.number));
    const maximum = level.w * (level.h ?? level.w);
    const cells = [...new Set([-1, 0, Math.floor(maximum / 2), maximum - 1, maximum])];
    const start = old.session.newSession(level);
    const left = structuredClone(start);
    const right = structuredClone(start);
    for (const cell of cells) {
      const label = gameId + ':' + entry.number + '/' + cell;
      assertMove(
        left,
        right,
        ({ session }, attempt) => session.chooseCell(gameId, level, attempt, cell, { free: true }),
        label + ' célula'
      );
      // O seletor de símbolo atual troca apenas com uma casa selecionada.
      assertMove(
        left,
        right,
        ({ session }, attempt) => session.chooseShape(level, attempt, 1, gameId, { free: true }),
        label + ' símbolo'
      );
    }
    assertMove(left, right, ({ session }, attempt) => session.undo(attempt), gameId + ' desfazer');
    assertMove(left, right, ({ session }, attempt) => session.redo(attempt), gameId + ' refazer');
    // Amostra de entrada real em níveis iniciais, intermediários e extremos.
    // A assistência aciona o mesmo motor de completude, sem criar históricos diferentes.
    if (active && [0, Math.floor(entries.length / 2), entries.length - 1].includes(index)) {
      const cycle = old.cycles.usesCellCycle(gameId) ? 'cycle' : 'cell';
      for (const free of [true, false]) {
        const before = old.session.newSession(level);
        const after = next.session.newSession(level);
        for (const cell of [0, Math.floor(maximum / 2)]) {
          assertMove(
            before,
            after,
            ({ assist }, attempt) =>
              assist.playMove(gameId, level, attempt, cycle, cell, { assisted: !free }),
            gameId + ':' + entry.number + ' jogada ' + (free ? 'livre' : 'assistida')
          );
          if (!free) assisted++;
        }
      }
    }
    levels++;
  }
  console.log('Movimentos equivalentes: ' + gameId);
}
console.log(JSON.stringify({ games: ids.length, levels, moves, assisted }));
