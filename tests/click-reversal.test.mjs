import assert from 'node:assert/strict';
import { test } from 'node:test';
import { playMove } from '../src/app/assist.mjs';
import { usesCellCycle, cellMark } from '../src/app/cell-cycles.mjs';
import { getLevel, games, newSession, undo } from '../src/app/session.mjs';
import { campaignLevels } from '../src/app/campaign-order.mjs';
import { flowChannels } from '../src/logic/inflow.mjs';
import { solveCovers } from '../src/logic/covers.mjs';
import { solveRings } from '../src/logic/rings.mjs';
import { solveHalfway } from '../src/logic/paired-routes.mjs';

export function pairSolution(id, level) {
  if (id === '24') return solveHalfway(level).solutions[0];
  const result = id === '20' ? solveRings(id, level) : solveCovers(id, level);
  return Object.entries(result[0]).map(([a, b]) => [+a, b]);
}

const pairs = ['13', '20', '22', '24'];
const retiring = ['02', '10', '23'];

test('cada jogo ativo suporta retornar ao estado vazio ou cancelar a ação local', () => {
  const verified = [];
  for (const { id } of games.filter((g) => !retiring.includes(g.id))) {
    const level = getLevel(id + ':1'),
      s = newSession(level);
    if (pairs.includes(id)) continue;
    if (usesCellCycle(id)) {
      const i = Array.from({ length: level.w * (level.h ?? level.w) }, (_, i) => i).find((i) => {
        const trial = newSession(level);
        return (
          playMove(id, level, trial, 'cycle', i).reason === null && cellMark(id, trial, i) !== null
        );
      });
      assert.ok(Number.isInteger(i), id);
      const marks =
        id === '31'
          ? [1, 2, null]
          : id === '32'
            ? [...level.tiles, null]
            : [0, 1, ...(id === '08' ? [2] : []), null];
      for (const mark of marks) {
        assert.equal(playMove(id, level, s, 'cycle', i).reason, null, id);
        assert.equal(cellMark(id, s, i), mark, id);
      }
      assert.deepEqual(s.board, newSession(level).board, id);
      assert.equal(s.undo.length, marks.length, id);
    } else if (id === '06') {
      const graph = flowChannels(level),
        i = graph.findIndex((options, i) => i !== level.root && options.length);
      for (const edge of [...graph[i], -1]) {
        assert.equal(playMove(id, level, s, 'cell', i).reason, null);
        assert.equal(s.board.links[i], edge);
      }
      assert.deepEqual(s.board, newSession(level).board);
    } else if (id === '26') {
      playMove(id, level, s, 'cell', 0);
      assert.deepEqual(s.board.dots, [0]);
      playMove(id, level, s, 'cell', 0);
      assert.deepEqual(s.board, newSession(level).board);
    } else assert.fail('Controle não auditado: ' + id);
    verified.push(id);
  }
  assert.equal(verified.length, 14);
});

for (const id of pairs)
  test(id + ' cancela seleção e remove pares por ambas as pontas sem afetar outras jogadas', () => {
    // O primeiro mapa de Halfway tem só um par; escolha uma fase com
    // três pares para testar a remoção sem perder outra ligação.
    const fixture =
      id === '24' ? campaignLevels(id).find(({ data }) => data.solid.length >= 3) : null;
    if (id === '24') assert.ok(fixture, 'Halfway precisa de uma fase com três pares');
    const level = fixture?.data ?? getLevel(id + ':1'),
      [first, second] = pairSolution(id, level);
    for (const assisted of [false, true])
      for (const endpoint of first) {
        const s = newSession(level);
        const click = (i) =>
          assert.equal(playMove(id, level, s, 'cell', i, { assisted }).reason, null);
        click(first[0]);
        assert.equal(s.selected, first[0]);
        click(first[0]);
        assert.equal(s.selected, null);
        assert.equal(s.undo.length, 0);
        second.forEach(click);
        const before = structuredClone(s.board);
        first.forEach(click);
        assert.equal(Object.keys(s.board.shapes).length, 2);
        assert.equal(s.undo.length, 2);
        click(endpoint);
        assert.deepEqual(s.board, before);
        assert.equal(s.selected, null);
        assert.equal(s.undo.length, 3);
        undo(s);
        assert.equal(Object.keys(s.board.shapes).length, 2);
        click(endpoint);
        assert.deepEqual(s.board, before);
        first.forEach(click);
        assert.equal(Object.keys(s.board.shapes).length, 2);
      }
  });
