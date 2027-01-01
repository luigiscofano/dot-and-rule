import { rippleCalibration } from './ripple-calibration.mjs';
import { campaign } from './campaign.mjs';
import { campaignExpansion } from './campaign-expansion.mjs';
import { repairInflowCampaign } from './campaign-inflow-repairs.mjs';
import { halfwayCalibration } from './campaign-halfway-calibration.mjs';
import { halfwayAccessible } from './campaign-halfway-accessible.mjs';
import { splitVoteCalibration } from './campaign-split-vote-calibration.mjs';
import { tandemCalibration } from './campaign-tandem-calibration.mjs';

// O número salvo continua identificando o mesmo tabuleiro, mesmo quando
// uma fase inédita entra antes dele na ordem apresentada ao jogador.
const definitions = new Map(
  campaign.map(({ id, levels }) => {
    const entries = new Map(levels.map((entry) => [entry.number, entry]));
    const original =
      campaignExpansion[id]?.map(({ number, difficulty, data }) => {
        const entry = entries.get(number) ?? { number, data, revision: 1 };
        return {
          ...entry,
          difficulty,
          data: id === '06' ? repairInflowCampaign(number, entry.data) : entry.data
        };
      }) ?? levels;
    // Os mapas históricos continuam disponíveis para auditar e reabrir os diários.
    const calibration =
      id === '24'
        ? halfwayAccessible
        : id === '28'
          ? tandemCalibration
          : id === '29'
            ? splitVoteCalibration
            : id === '03'
              ? rippleCalibration.levels
              : null;
    let ordered = original.map((entry) =>
      calibration?.[entry.number]
        ? {
            ...entry,
            data: calibration[entry.number],
            rebalance: true,
            // A edição acessível de Halfway sucede a revisão geral e a
            // calibração intermediária (aplicada apenas a parte dos IDs).
            revision:
              (entry.revision ?? 1) + (id === '24' ? (halfwayCalibration[entry.number] ? 3 : 2) : 1)
          }
        : entry
    );
    if (id === '03') {
      const byNumber = new Map(ordered.map((entry) => [entry.number, entry]));
      ordered = rippleCalibration.order.map((number, i) => ({
        ...byNumber.get(number),
        difficulty:
          i < 10 ? 'easy' : i < 25 ? 'medium' : i < 50 ? 'hard' : i < 75 ? 'expert' : 'extreme'
      }));
    }
    return [
      id,
      {
        ordered,
        byNumber: new Map(ordered.map((entry) => [entry.number, entry])),
        originalByNumber: new Map(original.map((entry) => [entry.number, entry]))
      }
    ];
  })
);

export const campaignLevels = (id) => definitions.get(id)?.ordered ?? [];
export const campaignEntry = (id, number) => definitions.get(id)?.byNumber.get(number);
export const originalCampaignEntry = (id, number) =>
  definitions.get(id)?.originalByNumber.get(number);
export const campaignPosition = (id, number) =>
  campaignLevels(id).findIndex((entry) => entry.number === number) + 1;
export function campaignNeighbor(id, number, direction) {
  const position = campaignPosition(id, number);
  return position ? campaignLevels(id)[position - 1 + direction]?.number : undefined;
}
