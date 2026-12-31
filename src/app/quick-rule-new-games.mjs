import { printCrown, printSilk } from './new-game-boards.mjs';
// Os jogos circulares e de tear compartilham a geometria usada na impressão.
export function drawNewGamePlate(id, example, kind) {
  const level = example.level,
    focus = kind === 'good' ? example.focus : example.badFocus;
  const svg = (id === '31' ? printCrown : printSilk)(level, example[kind].board.shapes)
    .replace('<svg ', '<svg class="quick-rule-plate" ')
    .replaceAll('#111', 'var(--ink)')
    .replaceAll('white', 'var(--paper)')
    .replaceAll('#fff', 'var(--paper)');
  // Mesmo espaço interno dos desenhos de impressão: o realce nunca
  // intercepta as pistas externas, nem ultrapassa a casa ou o anel.
  const color = kind === 'good' ? 'var(--rule-positive)' : 'var(--red)';
  const border = `class="quick-change" fill="none" stroke="${color}" stroke-width="1.8"`;
  const marks = focus
    .map((i) => {
      if (id === '31') {
        const angle = (i * 2 * Math.PI) / level.size,
          radius = Math.min(15, 110 / level.size) - 2;
        return `<circle ${border} cx="${100 + 64 * Math.sin(angle)}" cy="${100 - 64 * Math.cos(angle)}" r="${radius}"/>`;
      }
      return `<rect ${border} x="${((i % level.w) + 1) * 32 + 2.5}" y="${(Math.floor(i / level.w) + 1) * 32 + 2.5}" width="27" height="27" rx="2"/>`;
    })
    .join('');
  return svg.replace('</svg>', marks + '</svg>');
}
