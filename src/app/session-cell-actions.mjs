// Ações de cada família de jogo. Os limites e retornos originais do motor são preservados.
import { silkMillTiles } from '../logic/silkmill.mjs';
import { dialPair } from '../logic/rings.mjs';
import { chooseCoverPair } from '../logic/covers.mjs';
import { rotate, unionInk } from '../logic/rotation-prints.mjs';
import { checkInflow, flowChannels } from '../logic/inflow.mjs';
import { mirrorStatus, blackoutStatus } from '../logic/prints.mjs';
import { deductionStatus } from '../logic/deductions.mjs';
import { placementStatus } from '../logic/placement.mjs';
import { solveRigid } from '../logic/rigid-line.mjs';
import {
  solveStride,
  strideOptions,
  solveHalfway,
  halfwayCanAddLink
} from '../logic/paired-routes.mjs';
import { solveTrail, trailNext } from '../logic/trails.mjs';
import { commit } from './session-history.mjs';
import { tandemBlocked } from './session-tandem.mjs';
import { removePair } from './session-pairing.mjs';

export function chooseCrownOrSilkCell(gameId, level, session, cellIndex) {
  if (
    !Number.isInteger(cellIndex) ||
    cellIndex < 0 ||
    cellIndex >= level.w * level.h ||
    Object.hasOwn(level.givens ?? {}, cellIndex)
  )
    return null;
  const shapes = { ...session.board.shapes },
    cycle = [0, ...(gameId === '31' ? [1, 2] : silkMillTiles(level))];
  const n = cycle[(cycle.indexOf(shapes[cellIndex] ?? 0) + 1) % cycle.length];
  if (!n) delete shapes[cellIndex];
  else shapes[cellIndex] = n;
  commit(session, { shapes });
  session.selected = null;
  return null;
}

export function chooseRingCell(gameId, level, session, cellIndex, free) {
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex >= level.w) return null;
  if (gameId === '12') {
    const active = session.board.dots.includes(cellIndex);
    if (!active && session.board.dots.length === 4) return 'pulse-four';
    commit(session, {
      dots: active
        ? session.board.dots.filter((x) => x !== cellIndex)
        : [...session.board.dots, cellIndex]
    });
    return null;
  }
  if (removePair(session, cellIndex)) return null;
  if (session.selected === cellIndex) {
    session.selected = null;
    return null;
  }
  if (session.selected === null) {
    session.selected = cellIndex;
    return null;
  }
  const { next, error } = dialPair(level, session.board.shapes, session.selected, cellIndex, {
    free
  });
  if (error) return error;
  commit(session, { shapes: next });
  session.selected = null;
  return null;
}

export function chooseCoverCell(gameId, level, session, cellIndex, free) {
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex >= level.w * (level.h ?? level.w))
    return null;
  if (gameId === '07') {
    if (!Object.hasOwn(level.c, cellIndex))
      session.selected = session.selected === cellIndex ? null : cellIndex;
    return null;
  }
  if (gameId === '22' && !level.solid.includes(cellIndex) && !level.hollow.includes(cellIndex))
    return null;
  if (removePair(session, cellIndex)) return null;
  if (session.selected === cellIndex) {
    session.selected = null;
    return null;
  }
  if (session.selected === null) {
    session.selected = cellIndex;
    return null;
  }
  const { error, next } = chooseCoverPair(
    gameId,
    level,
    session.selected,
    cellIndex,
    session.board.shapes,
    { free }
  );
  if (error) return error;
  commit(session, { shapes: next });
  session.selected = null;
  return null;
}

export function chooseRotationCell(gameId, level, session, cellIndex, free, priorCycle) {
  const w = level.w,
    n = w * w;
  const size = gameId === '10' ? 4 * n : gameId === '14' ? 4 : n;
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex >= size) return null;
  if (gameId === '10') {
    const j = Math.floor(cellIndex / n),
      index = rotate(cellIndex % n, w, session.aligned ? 0 : -j);
    const shapes = { ...session.board.shapes },
      notes = session.board.notes,
      key = j * n + index;
    // Cada folha tem uma única escolha; as anotações seguem a folha ao alinhar.
    if (shapes[j] === index || priorCycle === cellIndex) {
      if (shapes[j] === index) delete shapes[j];
      commit(session, { shapes, notes: notes.includes(key) ? notes : [...notes, key] });
    } else if (notes.includes(key)) {
      commit(session, { notes: notes.filter((k) => k !== key) });
    } else {
      shapes[j] = index;
      commit(session, { shapes });
    }
  } else if (gameId === '14') {
    commit(session, {
      shapes: {
        ...session.board.shapes,
        [cellIndex]: ((priorCycle ?? session.board.shapes[cellIndex] ?? 0) + 1) % 4
      }
    });
  } else {
    const dots = session.board.dots.includes(cellIndex)
      ? session.board.dots.filter((j) => j !== cellIndex)
      : [...session.board.dots, cellIndex];
    if (!free && unionInk(w, dots).some((j) => !level.c.includes(j))) return 'overprint-conflict';
    commit(session, { dots });
  }
  return null;
}

export function chooseOddTracksCell(level, session, cellIndex) {
  if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex >= level.g.length) return null;
  const dots = session.board.dots.includes(cellIndex)
    ? session.board.dots.filter((j) => j !== cellIndex)
    : [...session.board.dots, cellIndex];
  commit(session, { dots });
  return null;
}

export function chooseTrailCell(gameId, level, session, cellIndex, free) {
  const start = level.start ?? 0,
    path = [start, ...session.board.dots];
  if (!trailNext(gameId, level, path).includes(cellIndex)) return 'trail-move';
  const dots = [...session.board.dots, cellIndex];
  if (!free) {
    const proof = solveTrail(gameId, level, dots, { limit: 1, budget: 30000 });
    if (proof.exhaustive && !proof.solutions.length) return 'trail-deadend';
  }
  commit(session, { dots });
  return null;
}

export function chooseRigidCell(level, session, cellIndex, free) {
  if (level.blocks.includes(cellIndex)) return null;
  if (session.board.dots.includes(cellIndex)) {
    commit(session, { dots: session.board.dots.filter((x) => x !== cellIndex) });
    return null;
  }
  if (!free && session.board.dots.some((x) => x % level.w === cellIndex % level.w))
    return 'rigid-column';
  const dots = [...session.board.dots, cellIndex];
  if (!free && !solveRigid(level, dots, { limit: 1 }).solutions.length) return 'rigid-conflict';
  commit(session, { dots });
  return null;
}

export function chooseStrideCell(level, session, cellIndex, free) {
  if (!strideOptions(level, [level.start, ...session.board.dots]).includes(cellIndex))
    return 'stride-distance';
  const path = [...session.board.dots, cellIndex];
  if (!free) {
    const proof = solveStride(level, path, { limit: 1 });
    if (proof.exhaustive && !proof.solutions.length) return 'stride-future';
  }
  commit(session, { dots: path });
  return null;
}

export function chooseHalfwayCell(level, session, cellIndex, free) {
  if (!level.solid.includes(cellIndex) && !level.hollow.includes(cellIndex)) return null;
  if (removePair(session, cellIndex)) return null;
  const pairs = Object.entries(session.board.shapes).map(([a, b]) => [+a, b]);
  if (session.selected === cellIndex) {
    session.selected = null;
    return null;
  }
  if (session.selected === null) {
    session.selected = cellIndex;
    return null;
  }
  if (level.solid.includes(cellIndex) === level.solid.includes(session.selected)) {
    session.selected = cellIndex;
    return null;
  }
  const [a, b] = level.solid.includes(cellIndex)
    ? [cellIndex, session.selected]
    : [session.selected, cellIndex];
  if (!halfwayCanAddLink(level, pairs, [a, b])) return 'halfway-no-cross';
  if (!free) {
    const proof = solveHalfway(level, [...pairs, [a, b]], { limit: 1 });
    if (proof.exhaustive && !proof.solutions.length) return 'halfway-conflict';
  }
  commit(session, { shapes: { ...session.board.shapes, [a]: b } });
  session.selected = null;
  return null;
}

export function choosePlacementCell(gameId, level, session, cellIndex, free) {
  if (level.g?.includes(cellIndex) || (gameId === '17' && Object.hasOwn(level.c, cellIndex)))
    return null;
  const dots = session.board.dots.includes(cellIndex)
    ? session.board.dots.filter((j) => j !== cellIndex)
    : [...session.board.dots, cellIndex];
  commit(session, { dots });
  if (free) return null;
  return placementStatus(gameId, level, dots) === 'conflict'
    ? 'placement-' + gameId + '-conflict'
    : null;
}

export function chooseDeductionDotCell(gameId, level, session, cellIndex, free) {
  if (Object.hasOwn(level.c, cellIndex)) return null;
  const dots = session.board.dots.includes(cellIndex)
    ? session.board.dots.filter((x) => x !== cellIndex)
    : [...session.board.dots, cellIndex];
  commit(session, { dots });
  if (free) return null;
  return deductionStatus(gameId, level, session.board) === 'conflict'
    ? 'reason-' + gameId + '-conflict'
    : null;
}

export function chooseShapeSelectionCell(gameId, level, session, cellIndex) {
  if (gameId === '08' && Object.hasOwn(level.givens, cellIndex)) return null;
  session.selected = session.selected === cellIndex ? null : cellIndex;
  return null;
}

export function choosePrintCell(gameId, level, session, cellIndex, free) {
  if (level.g?.includes(cellIndex)) return null;
  const dots = session.board.dots.includes(cellIndex)
    ? session.board.dots.filter((dot) => dot !== cellIndex)
    : [...session.board.dots, cellIndex];
  commit(session, { dots });
  if (free) return null;
  const result = (gameId === '01' ? mirrorStatus : blackoutStatus)(level, dots);
  return result === 'conflict' ? (gameId === '01' ? 'mirror-conflict' : 'blackout-conflict') : null;
}

export function chooseInflowCell(level, session, cellIndex, free, priorCycle) {
  if (cellIndex === level.root && !(session.tool === 'link' && session.selected !== null))
    return null;
  const graph = flowChannels(level);
  if (session.tool === 'link') {
    if (session.selected === cellIndex) {
      session.selected = null;
      return null;
    }
    if (session.selected === null) {
      session.selected = cellIndex;
      return null;
    }
    if (!graph[session.selected].includes(cellIndex)) return 'flow-channel-conflict';
    const links = session.board.links.slice();
    links[session.selected] = cellIndex;
    session.selected = null;
    commit(session, { links });
  } else {
    const links = session.board.links.slice();
    const choices = [...graph[cellIndex], -1];
    links[cellIndex] =
      session.tool === 'erase'
        ? -1
        : choices[(choices.indexOf(priorCycle ?? links[cellIndex]) + 1) % choices.length];
    commit(session, { links });
    if (session.tool === 'erase') return null;
  }
  if (free) return null;
  const reason = checkInflow(level, session.board.links).reason;
  return reason === 'flow-pending' ? null : reason;
}

export function chooseTandemCell(level, session, cellIndex, free) {
  const { dots, notes } = session.board;
  if (level.g.includes(cellIndex)) return null;
  if (session.tool === 'cross') {
    if (!dots.includes(cellIndex))
      commit(session, {
        notes: notes.includes(cellIndex)
          ? notes.filter((x) => x !== cellIndex)
          : [...notes, cellIndex]
      });
    return null;
  }
  if (dots.includes(cellIndex)) {
    commit(session, { dots: dots.filter((x) => x !== cellIndex) });
    return null;
  }
  if (!free && tandemBlocked(level, dots).includes(cellIndex)) return 'tandem-border-conflict';
  commit(session, { dots: [...dots, cellIndex], notes: notes.filter((x) => x !== cellIndex) });
  return null;
}
