// Consulta de dicas e vitória pelos motores; estas operações não escrevem no histórico.
import { crownwakeWon, crownwakeHint } from '../logic/crownwake.mjs';
import { silkMillVictory, silkMillHint } from '../logic/silkmill.mjs';
import { backbeatHint, backbeatWon } from '../logic/backbeat.mjs';
import { inflowJunctionReason, misprintReason, underpassReason } from '../logic/junction-hints.mjs';
import { dialReason, pulseReason, quarterReason } from '../logic/ring-hints.mjs';
import { positionHint } from '../logic/position-hints.mjs';
import { halfwayLinkHint, perforateHint, seamsHint, strideHint } from '../logic/link-hints.mjs';
import { ringIds, ringsWon } from '../logic/rings.mjs';
import { coverIds, coversWon } from '../logic/covers.mjs';
import { rotationIds, rotationWon } from '../logic/rotation-prints.mjs';
import { checkInflow } from '../logic/inflow.mjs';
import { tandemHint, tandemVictory } from '../logic/tandem.mjs';
import { splitVoteHint, splitVoteVictory } from '../logic/split-vote.mjs';
import { mirrorStatus, blackoutStatus, mirrorHint, blackoutHint } from '../logic/prints.mjs';
import { deductionIds, deductionStatus, deductionHint } from '../logic/deductions.mjs';
import { placementIds, placementStatus } from '../logic/placement.mjs';
import { patternIds, patternHint, patternStatus } from '../logic/pattern-grids.mjs';
import { solveRigid } from '../logic/rigid-line.mjs';
import { solveStride, solveHalfway } from '../logic/paired-routes.mjs';
import { solveTrail, trailIds } from '../logic/trails.mjs';
import { routeHint } from '../logic/route-hints.mjs';

export function hint(gameId, level, session) {
  if (gameId === '31') {
    const reason = crownwakeHint(level, session.board)?.reason;
    return reason === 'crown-count'
      ? 'bh-why-crown-count'
      : reason === 'clue-contradiction'
        ? 'bh-why-crown-contradiction'
        : 'bh-why-crown-clue';
  }
  if (gameId === '32') {
    const reason = silkMillHint(level, session.board.shapes);
    return (
      'bh-why-' +
      (['silk-wire-constraint', 'silk-global-constraint'].includes(reason)
        ? reason
        : 'silk-wire-constraint')
    );
  }
  if (gameId === '30') return backbeatHint(level, session.board.shapes);
  if (gameId === '12') return pulseReason(level, session.board.dots);
  if (gameId === '14') return quarterReason(level, session.board.shapes);
  if (gameId === '20') return dialReason(level, session.board.shapes, session.selected);
  if (gameId === '13') return seamsHint(level, session.board.shapes);
  if (gameId === '22') return perforateHint(level, session.board.shapes);
  if (gameId === '07') return underpassReason(level, session.board.shapes);
  if (gameId === '10') return misprintReason(level, session);
  if (trailIds.includes(gameId)) return routeHint(gameId, level, session.board.dots);
  if (gameId === '23') return strideHint(level, session.board.dots);
  if (gameId === '04' || placementIds.includes(gameId))
    return positionHint(gameId, level, session.board.dots);
  if (gameId === '24') return halfwayLinkHint(level, session.board.shapes);
  if (patternIds.includes(gameId)) return patternHint(gameId, level, session.board);

  if (deductionIds.includes(gameId)) return deductionHint(gameId, level, session.board);
  if (gameId === '01') return mirrorHint(level, session.board.dots);
  if (gameId === '02') return blackoutHint(level, session.board.dots);
  if (gameId === '06') return inflowJunctionReason(level, session.board.links);
  if (gameId === '28') return tandemHint(level, session.board.dots, session.board.notes);
  return splitVoteHint(level, session.board.shapes);
}

export function won(gameId, level, session) {
  if (gameId === '31')
    return crownwakeWon(
      level,
      Array.from({ length: level.size }, (_, i) => session.board.shapes[i] ?? 0)
    );
  if (gameId === '32') return silkMillVictory(level, session.board.shapes);
  if (gameId === '30') return backbeatWon(level, session.board.shapes);
  if (ringIds.includes(gameId)) return ringsWon(gameId, level, session.board);
  if (coverIds.includes(gameId)) return coversWon(gameId, level, session.board.shapes);
  if (rotationIds.includes(gameId)) return rotationWon(gameId, level, session.board);
  if (trailIds.includes(gameId)) {
    const end = level.end ?? level.w * (level.h ?? level.w) - 1;
    return (
      session.board.dots.at(-1) === end &&
      solveTrail(gameId, level, session.board.dots, { limit: 1 }).solutions.length === 1
    );
  }
  if (gameId === '04')
    return (
      session.board.dots.length === level.w &&
      solveRigid(level, session.board.dots, { limit: 1 }).solutions.length === 1
    );
  if (gameId === '23')
    return (
      session.board.dots.length === level.c.length &&
      solveStride(level, session.board.dots, { limit: 1 }).solutions.length === 1
    );
  if (gameId === '24') {
    const pairs = Object.entries(session.board.shapes).map(([a, b]) => [+a, b]);
    return (
      pairs.length === level.solid.length &&
      solveHalfway(level, pairs, { limit: 1 }).solutions.length === 1
    );
  }
  if (patternIds.includes(gameId))
    return patternStatus(gameId, level, session.board) === 'complete';
  if (placementIds.includes(gameId))
    return placementStatus(gameId, level, session.board.dots) === 'complete';
  if (deductionIds.includes(gameId))
    return deductionStatus(gameId, level, session.board) === 'complete';
  if (gameId === '01') return mirrorStatus(level, session.board.dots) === 'complete';
  if (gameId === '02') return blackoutStatus(level, session.board.dots) === 'complete';
  if (gameId === '06') return checkInflow(level, session.board.links).valid;
  if (gameId === '28') return tandemVictory(level, session.board.dots);
  return splitVoteVictory(level, session.board.shapes);
}
