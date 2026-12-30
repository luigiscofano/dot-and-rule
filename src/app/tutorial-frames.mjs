import { chooseCell, chooseShape, newSession, won } from './session.mjs';

const snapshot = (session) => structuredClone(session);

/**
 * O tutorial usa jogadas reais em uma sessão descartável, sem acessar o
 * armazenamento nem aceitar referência à fase em andamento.
 */
export function makeTutorialFrames(id, level, steps) {
  const session = newSession(level);
  const frames = [{ session: snapshot(session), focus: [], complete: won(id, level, session) }];
  if (frames[0].complete) throw new Error(`Tutorial ${id}: exemplo já começa resolvido`);
  for (const { moves, focus = [] } of steps) {
    if (!moves.length) throw new Error(`Tutorial ${id}: etapa sem jogada`);
    for (const [kind, value] of moves) {
      const before = JSON.stringify(session);
      let reason;
      if (kind === 'cell') reason = chooseCell(id, level, session, value);
      else if (kind === 'shape') reason = chooseShape(level, session, value, id);
      else if (kind === 'align' && id === '10' && value === true) session.aligned = true;
      else if (kind === 'link' && id === '06' && value === true) session.tool = 'link';
      else throw new Error(`Tutorial ${id}: gesto desconhecido (${kind})`);
      if (reason || before === JSON.stringify(session)) {
        throw new Error(
          `Tutorial ${id}: gesto inválido ${kind} ${value}: ${reason ?? 'sem efeito'}`
        );
      }
    }
    frames.push({
      session: snapshot(session),
      focus: [...focus],
      complete: won(id, level, session)
    });
  }
  return frames;
}
