import { createHash } from 'node:crypto';
import { dailyFingerprint } from './daily-fingerprint.mjs';

export const scheduleTiers = Object.freeze(['easy', 'medium', 'hard', 'expert', 'extreme']);
const dayMs = 86_400_000;
const start = Date.UTC(2026, 11, 22);
export function scheduleSeed(material) {
  // Usa o conteúdo da chave, não o relógio ou o aparelho de quem joga.
  return createHash('sha256').update(material).digest().readUInt32BE();
}

export function scheduledTier(stamp, id) {
  // Cada estreia inicia um bloco completo de cinco dificuldades.
  const origin = ['31', '32'].includes(id) ? Date.UTC(2026, 11, 25) : start;
  const day = (Date.parse(stamp + 'T00:00:00Z') - origin) / dayMs;
  if (!Number.isInteger(day) || day < 0) throw new RangeError('Data fora do calendário inédito.');
  const block = Math.floor(day / scheduleTiers.length);
  const weights = scheduleTiers.map((tier) => ({
    tier,
    weight: scheduleSeed(id + '/' + block + '/' + tier)
  }));
  weights.sort((a, b) => a.weight - b.weight);
  // Sorteio determinístico, mas cada bloco exibe as cinco faixas uma vez.
  return weights[day % scheduleTiers.length].tier;
}

export function acceptNovelDaily(seen, id, level) {
  const signature = dailyFingerprint(id, level);
  if (seen.has(signature)) return false;
  seen.add(signature);
  return true;
}

export function isExtremePressure(pressure, campaignPressure, expertUpperQuartile) {
  return (
    Number.isFinite(pressure) && pressure > Math.max(campaignPressure * 1.12, expertUpperQuartile)
  );
}
