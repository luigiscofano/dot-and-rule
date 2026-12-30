import { themeIcon } from './entrance.mjs';

export const settingsIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4l.6 2.6 2.1 1.2 2.6-.7 2 3.5-1.9 1.9v2.9l1.9 1.9-2 3.5-2.6-.7-2.1 1.2L14 22h-4l-.6-2.7-2.1-1.2-2.6.7-2-3.5 1.9-1.9v-2.9L2.7 8.6l2-3.5 2.6.7 2.1-1.2z"/><circle cx="12" cy="12" r="3.2"/></svg>';

export function settingsPage({ t, options, save, action }) {
  const themeButton = (name) => {
    const label = t(name === 'auto' ? 'settings-system' : 'menu-theme-' + name);
    const icon =
      name === 'auto'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
        : themeIcon(name === 'light' ? 'sun' : 'moon');
    return action('preference-theme-' + name, icon + `<span>${label}</span>`, {
      label,
      attrs: `aria-pressed="${save.theme === name}"`
    });
  };
  const toggle = (
    id,
    label,
    help,
    value
  ) => `<label class="settings-row settings-row--compact" for="${id}">
    <span class="settings-label"><span id="${id}-title">${t(label)}</span><small id="${id}-help">${t(help)}</small></span>
    <input id="${id}" type="checkbox" role="switch" aria-describedby="${id}-help" aria-labelledby="${id}-title"${value ? ' checked' : ''}>
  </label>`;
  const select = (
    id,
    label,
    help,
    values,
    selected
  ) => `<label class="settings-row settings-row--select" for="${id}">
    <span class="settings-label"><span>${t(label)}</span><small id="${id}-help">${t(help)}</small></span>
    <select id="${id}" aria-labelledby="${id}-title" aria-describedby="${id}-help">${values.map(([value, key]) => `<option value="${value}"${String(selected) === String(value) ? ' selected' : ''}>${t(key)}</option>`).join('')}</select>
  </label>`;
  return `<main class="settings-page settings-editorial" id="settings-page">
    <h1 tabindex="-1">${t('menu-settings')}</h1>
    <div class="settings-layout">
      <div class="settings-column">
        <section class="settings-preferences" aria-labelledby="settings-preferences-title">
          <h2 id="settings-preferences-title">${t('menu-appearance')}</h2>
          <div class="settings-row settings-row--theme">
            <span class="settings-label" id="settings-theme-label">${t('theme')}</span>
            <div class="settings-themes settings-themes--three" role="group" aria-labelledby="settings-theme-label">
              ${themeButton('light')}${themeButton('dark')}${themeButton('auto')}
            </div>
          </div>
          <label class="settings-row settings-row--language" for="menu-language">
            <span class="settings-label">${t('language')}</span><select id="menu-language">${options}</select>
          </label>
        </section>
        <section class="settings-preferences" aria-labelledby="experience-title">
          <h2 id="experience-title">${t('settings-experience')}</h2>
          ${toggle('menu-compact', 'menu-compact', 'menu-compact-help', save.compact)}
          ${toggle('menu-sound', 'settings-sound', 'settings-sound-help', save.sound)}
          ${toggle('menu-vibration', 'settings-vibrate', 'settings-vibrate-help', save.vibration)}
          ${toggle('menu-reduceMotion', 'settings-motion', 'settings-motion-help', save.reduceMotion)}
          ${toggle('menu-timer', 'settings-timer', 'settings-timer-help', save.timer)}
          ${toggle('menu-confirmHint', 'settings-confirm-hint', 'settings-confirm-hint-help', save.confirmHint)}
          ${select(
            'menu-quickRulesOpen',
            'settings-quick-rules',
            'settings-quick-rules-help',
            [
              [true, 'settings-rules-expanded'],
              [false, 'settings-rules-collapsed']
            ],
            save.quickRulesOpen
          )}
        </section>
      </div>
      <div class="settings-column">
        <section class="settings-preferences" aria-labelledby="settings-accessibility-title">
          <h2 id="settings-accessibility-title">${t('settings-accessibility')}</h2>
          ${toggle('menu-boardContrast', 'settings-board-contrast', 'settings-board-contrast-help', save.boardContrast)}
          ${toggle('menu-boardSymbols', 'settings-board-symbols', 'settings-board-symbols-help', save.boardSymbols)}
        </section>
        <section class="settings-preferences" aria-labelledby="settings-print-title">
          <h2 id="settings-print-title">${t('settings-print')}</h2>
          ${select(
            'menu-paperLayout',
            'settings-paper-layout',
            'settings-paper-layout-help',
            [
              [1, 'settings-one-puzzle'],
              [2, 'settings-two-puzzles'],
              [4, 'settings-four-puzzles']
            ],
            save.paperLayout
          )}
        </section>
        <section class="settings-preferences settings-backup" aria-labelledby="settings-data-title">
          <h2 id="settings-data-title">${t('settings-data')}</h2>
          <p>${t('settings-data-help')}</p>
          <div class="settings-data-actions">${action('backup-export', t('settings-export'))}${action('backup-import', t('settings-import'))}</div>
          <input hidden type="file" accept=".json,application/json" id="backup-file"><p id="backup-status" role="status"></p>
        </section>
        <section class="project-about" aria-labelledby="project-about-title">
          <h2 id="project-about-title">${t('about-project')}</h2>
          <p>${t('about-project-text')}</p><p>${t('about-project-purpose')}</p>
          <details class="settings-install"><summary>${t('settings-install')}</summary><p>${t('settings-install-ios')}</p><p>${t('settings-install-others')}</p></details>
        </section>
      </div>
    </div>
  </main>`;
}
