// Entrada comum de jogadas: valida o índice e encaminha à ação específica de cada família.
import { silkMillTiles } from '../logic/silkmill.mjs';
import { ringIds } from '../logic/rings.mjs';
import { coverIds, underpassClue } from '../logic/covers.mjs';
import { rotationIds } from '../logic/rotation-prints.mjs';
import { splitVoteHint } from '../logic/split-vote.mjs';
import { deductionIds, dotGames, deductionStatus } from '../logic/deductions.mjs';
import { layoutSize, placementIds } from '../logic/placement.mjs';
import { patternIds, patternStatus } from '../logic/pattern-grids.mjs';
import { trailIds } from '../logic/trails.mjs';
import { commit } from './session-history.mjs';
import {
  chooseCrownOrSilkCell,
  chooseRingCell,
  chooseCoverCell,
  chooseRotationCell,
  chooseOddTracksCell,
  chooseTrailCell,
  chooseRigidCell,
  chooseStrideCell,
  chooseHalfwayCell,
  choosePlacementCell,
  chooseDeductionDotCell,
  chooseShapeSelectionCell,
  choosePrintCell,
  chooseInflowCell,
  chooseTandemCell
} from './session-cell-actions.mjs';

export function setDotMark(gameId, level, session, cellIndex, mark) {
  if (
    !Number.isInteger(cellIndex) ||
    cellIndex < 0 ||
    cellIndex >=
      (gameId === '12'
        ? level.w
        : level.w *
          (placementIds.includes(gameId) ? layoutSize(gameId, level)[1] : (level.h ?? level.w)))
  )
    return null;
  if (
    level.g?.includes(cellIndex) ||
    (gameId === '04' && level.blocks.includes(cellIndex)) ||
    (['03', '17', '27'].includes(gameId) && Object.hasOwn(level.c, cellIndex))
  )
    return null;
  if (
    gameId === '12' &&
    mark === 0 &&
    !session.board.dots.includes(cellIndex) &&
    session.board.dots.length === 4
  )
    return 'pulse-four';
  const { dots, notes } = session.board;
  const changed = (list, on) =>
    on
      ? list.includes(cellIndex)
        ? list
        : [...list, cellIndex]
      : list.filter((x) => x !== cellIndex);
  // Uma batida troca o estado inteiro da casa, inclusive no histórico.
  commit(session, { dots: changed(dots, mark === 0), notes: changed(notes, mark === 1) });
  session.selected = null;
  return null;
}

export function chooseCell(gameId, level, session, cellIndex, { free = false, priorCycle } = {}) {
  if (['31', '32'].includes(gameId))
    return chooseCrownOrSilkCell(gameId, level, session, cellIndex);
  if (ringIds.includes(gameId)) return chooseRingCell(gameId, level, session, cellIndex, free);
  if (coverIds.includes(gameId)) return chooseCoverCell(gameId, level, session, cellIndex, free);
  if (rotationIds.includes(gameId))
    return chooseRotationCell(gameId, level, session, cellIndex, free, priorCycle);
  if (gameId === '26') return chooseOddTracksCell(level, session, cellIndex);
  const placement = placementIds.includes(gameId);
  const count =
    gameId === '08'
      ? (level.w * (level.w + 1)) / 2
      : level.w * (placement ? layoutSize(gameId, level)[1] : (level.h ?? level.w));
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex >= count) return null;
  if (trailIds.includes(gameId)) return chooseTrailCell(gameId, level, session, cellIndex, free);
  if (gameId === '04') return chooseRigidCell(level, session, cellIndex, free);
  if (gameId === '23') return chooseStrideCell(level, session, cellIndex, free);
  if (gameId === '24') return chooseHalfwayCell(level, session, cellIndex, free);
  if (placement) return choosePlacementCell(gameId, level, session, cellIndex, free);
  if (dotGames.includes(gameId))
    return chooseDeductionDotCell(gameId, level, session, cellIndex, free);
  if (gameId === '08' || gameId === '25')
    return chooseShapeSelectionCell(gameId, level, session, cellIndex);
  if (gameId === '01' || gameId === '02')
    return choosePrintCell(gameId, level, session, cellIndex, free);
  if (gameId === '06') return chooseInflowCell(level, session, cellIndex, free, priorCycle);
  if (gameId === '28') return chooseTandemCell(level, session, cellIndex, free);
  if (!Object.hasOwn(level.givens, cellIndex))
    session.selected = session.selected === cellIndex ? null : cellIndex;
  return null;
}

export function chooseShape(level, session, shape, gameId = '29', { free = false } = {}) {
  if (['31', '32'].includes(gameId)) {
    const i = session.selected;
    if (
      i === null ||
      Object.hasOwn(level.givens ?? {}, i) ||
      (shape !== null && !(gameId === '31' ? [1, 2] : silkMillTiles(level)).includes(shape))
    )
      return null;
    const shapes = { ...session.board.shapes };
    if (shape === null) delete shapes[i];
    else shapes[i] = shape;
    commit(session, { shapes });
    session.selected = null;
    return null;
  }
  const values =
    gameId === '19'
      ? Array.from({ length: level.w }, (_, i) => i + 1)
      : gameId === '08'
        ? [0, 1, 2]
        : [0, 1];
  if (session.selected === null || (shape !== null && !values.includes(shape))) return null;
  if (
    (gameId === '30' || patternIds.includes(gameId)) &&
    Object.hasOwn(level.givens ?? {}, session.selected)
  )
    return null;
  const shapes = { ...session.board.shapes };
  if (shape === null) delete shapes[session.selected];
  else shapes[session.selected] = shape;
  commit(session, { shapes });
  session.selected = null;
  if (free) return null;
  if (gameId === '07') {
    const conflict = Object.entries(level.c).some(([i, n]) => {
      const { count, open } = underpassClue(level, shapes, +i);
      return count > n || count + open < n;
    });
    return conflict ? 'cover-conflict' : null;
  }
  if (patternIds.includes(gameId))
    return patternStatus(gameId, level, session.board) === 'conflict'
      ? 'pattern-' + gameId + '-conflict'
      : null;
  if (deductionIds.includes(gameId))
    return deductionStatus(gameId, level, session.board) === 'conflict'
      ? 'reason-' + gameId + '-conflict'
      : null;
  if (gameId === '30') return null;
  const reason = splitVoteHint(level, shapes, { localOnly: true });
  return reason === 'split-count-conflict' ? reason : null;
}
