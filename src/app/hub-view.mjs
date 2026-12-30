import { progressPage, progressCount } from './hub-extras.mjs';
import { settingsPage } from './menu-settings.mjs';
import { gameMenu } from './entrance.mjs';
import { gameFor, games } from './session.mjs';
import { campaignLevels } from './campaign-order.mjs';
import { dailyPuzzle, dailyStreak } from './daily-menu.mjs';
import { action } from './ui-controls.mjs';

// Só a página escolhida é composta. O salvamento e a troca de rota ficam na aplicação.
export function renderHubView({
  hub,
  t,
  save,
  language,
  languageOptions,
  date,
  groups,
  numbers,
  progress: {
    progressOrder,
    progressTier,
    progressExpanded,
    recordGame,
    recordMode,
    recordExpanded
  },
  paperController
}) {
  switch (hub) {
    case 'settings':
      return settingsPage({ t, options: languageOptions(save.lang), save, action });
    case 'progress':
      return progressPage({
        t,
        action,
        games: progressOrder.map(gameFor),
        levelsFor: campaignLevels,
        completed: save.completed,
        activityDays: save.activityDays,
        tier: progressTier,
        date,
        progressExpanded,
        records: save.personalBests,
        recordGame,
        recordMode,
        recordExpanded,
        lang: save.lang,
        language
      });
    case 'paper':
      return paperController.renderPage();
    default:
      return gameMenu({
        groups,
        games,
        numbers,
        t,
        action,
        compact: save.compact,
        language,
        lang: save.lang,
        dailyStatus: (id) => {
          const round = dailyPuzzle(date, id);
          return { ...dailyStreak(save.completed, round), difficulty: round?.difficulty };
        },
        campaignProgress: (id) => progressCount(save.completed, id, campaignLevels(id))
      });
  }
}
