import { writeFileSync } from 'node:fs';
import { campaignLevels, originalCampaignEntry } from '../src/app/campaign-order.mjs';
import { dailyStock } from '../src/app/daily-stock.mjs';
import { certifyRipple } from '../src/logic/deductions.mjs';
import { normalizeRipple } from '../src/logic/ripple-minimum.mjs';
import { measure, compare } from './campaign-metrics.mjs';
import { dailyFingerprint } from '../src/logic/level-fingerprint.mjs';

const certify = (level) => certifyRipple(level).level;
const levels = {},
  daily = {},
  seen = new Set();
const entries = campaignLevels('03')
  .map(({ number }) => {
    const original = originalCampaignEntry('03', number).data,
      data = certify(original);
    if (JSON.stringify(original) !== JSON.stringify(data)) levels[number] = data;
    const key = dailyFingerprint('03', data);
    if (seen.has(key)) throw new Error('Fase duplicada');
    seen.add(key);
    return { number, metric: measure('03', data) };
  })
  .sort((a, b) => compare(a.metric, b.metric));
for (let i = 1; i < entries.length; i++)
  if (compare(entries[i - 1].metric, entries[i].metric) >= 0)
    throw new Error('Progressão empatada');
for (const [date, [, original]] of Object.entries(dailyStock['03'])) {
  const data = date > '2026-12-23' ? certify(original) : normalizeRipple(original);
  if (JSON.stringify(data) !== JSON.stringify(original)) daily[date] = data;
  const key = dailyFingerprint('03', data);
  if (seen.has(key)) throw new Error('Diário duplicado');
  seen.add(key);
}
const result = { order: entries.map((e) => e.number), levels, daily };
writeFileSync(
  'src/app/ripple-calibration.mjs',
  '// Gerado por tools/build-ripple-calibration.mjs; sem gabaritos.\nexport const rippleCalibration=' +
    JSON.stringify(result, null, 2) +
    ';\n'
);
console.log('Campanha', Object.keys(levels).length, 'diários', Object.keys(daily).length);
console.log(entries.filter((_, i) => [0, 9, 24, 49, 74, 99].includes(i)));
