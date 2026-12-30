import { crownwakeFingerprint } from './crownwake.mjs';
import { silkMillFingerprint } from './silkmill.mjs';
import { rippleMinimum } from './ripple-minimum.mjs';

// A assinatura compara as pistas visíveis, não a semente nem a ordem de gravação.
const sortedNumbers = (values) => [...values].sort((a, b) => a - b);
const sortedRows = (rows) =>
  [...rows].sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b), 'en'));

export function dailyFingerprint(id, level) {
  if (id === '31') return crownwakeFingerprint(level);
  if (id === '32') return silkMillFingerprint(level);
  const visible = { ...level };
  if (id === '03') visible.count = rippleMinimum(level).count;
  for (const key of ['g', 'solid', 'hollow', 'points']) {
    if (Array.isArray(visible[key])) visible[key] = sortedNumbers(visible[key]);
  }
  if (id === '02') visible.v = sortedRows(visible.v.map(sortedNumbers));
  if (id === '10') visible.prints = visible.prints.map(sortedNumbers);
  if (id === '06') visible.channels = sortedRows(visible.channels.map(sortedNumbers));
  if (id === '13') visible.c = sortedRows(visible.c.map((row) => [...row]));
  if (id === '26') delete visible.c; // O tabuleiro e as trilhas usam apenas w, v e g.
  if (id === '28') {
    // Os rótulos internos das regiões não aparecem ao jogador.
    const labels = new Map();
    visible.z = visible.z.map((label) => {
      if (!labels.has(label)) labels.set(label, labels.size);
      return labels.get(label);
    });
  }
  const ordered = Object.fromEntries(
    Object.keys(visible)
      .sort()
      .map((key) => [key, visible[key]])
  );
  return JSON.stringify(ordered);
}
