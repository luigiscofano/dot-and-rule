// Representação dos jogos circulares e seus indicadores de seleção.
import { pulseTargets, pulses } from '../logic/rings.mjs';
import { range } from '../logic/generate.mjs';
import { lineLayer, matchedLabel, button, crossed } from './board-primitives.mjs';

export function circularBoard(id, level, session, translate, done) {
  const pulse = id === '12',
    { dots, shapes } = session.board,
    pairs = Object.entries(shapes).map(([a, b]) => [+a, b]);
  const position = (i) => [
    50 + 41 * Math.sin((i * 2 * Math.PI) / level.w),
    50 - 41 * Math.cos((i * 2 * Math.PI) / level.w)
  ];
  const paths = pulse ? dots.flatMap((i) => pulseTargets(i).map((j) => [i, j])) : pairs;
  const lines = paths
    .map(([a, b]) => {
      const [x1, y1] = position(a),
        [x2, y2] = position(b);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ring-link ${pulse ? 'pulse-link' : ''}"/>`;
    })
    .join('');
  const matched = pairs.map(([a, b]) => level.v[a] + level.v[b]);
  const display = pulse
    ? `<div class="ring-count" aria-label="${translate('ring-active')}">${dots.length}/4</div>`
    : '';
  const pegs = range(level.w)
    .map((i) => {
      const [x, y] = position(i),
        value = pulse ? i || 12 : level.v[i],
        target = pulse ? level.c[i] : undefined;
      const count = pulse && target !== undefined ? pulses(dots, i) : null;
      const met = count !== null && count === target,
        used = !pulse && pairs.some((p) => p.includes(i));
      const active = pulse ? dots.includes(i) : i === session.selected,
        crossedOut = pulse && session.board.notes.includes(i);
      const label =
        [
          translate('ring-position') + ' ' + (pulse ? value : i + 1),
          ...(!pulse ? [String(value)] : []),
          ...(count === null ? [] : [count + '/' + target]),
          ...(used ? [translate('paired')] : []),
          ...(crossedOut ? [translate('cross')] : [])
        ].join(', ') + matchedLabel(translate, met);
      const inner =
        String(value) +
        (count === null ? '' : `<small>${count}/${target}</small>`) +
        (crossedOut ? crossed : '');
      return `<div class="ring-slot" style="left:${x}%;top:${y}%">${button('c' + i, label, inner, {
        className:
          'ring-peg ' +
          (met ? 'matching clue-met ' : '') +
          (active ? 'selected ' : '') +
          (used ? 'played' : '') +
          (crossedOut ? ' crossed' : ''),
        pressed: active,
        off: done
      })}</div>`;
    })
    .join('');
  const targets = pulse
    ? ''
    : `<div class="ring-targets" role="list" aria-label="${translate('dial-goals')}">${level.c
        .map((n, i) => {
          const completed =
            level.c.slice(0, i + 1).filter((k) => k === n).length <=
            matched.filter((k) => k === n).length;
          return `<span role="listitem" aria-label="${n}${matchedLabel(translate, completed)}" class="${completed ? 'matching clue-met' : ''}">${n}</span>`;
        })
        .join('')}</div>`;
  return (
    `<div class="game-ring" style="--ring-limit:${240 / level.w}cqi">${lineLayer(100, 100, lines)}${display}${pegs}</div>` +
    targets
  );
}
