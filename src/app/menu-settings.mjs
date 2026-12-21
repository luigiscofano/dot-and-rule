import {themeIcon} from './entrance.mjs';

export const settingsIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4l.6 2.6 2.1 1.2 2.6-.7 2 3.5-1.9 1.9v2.9l1.9 1.9-2 3.5-2.6-.7-2.1 1.2L14 22h-4l-.6-2.7-2.1-1.2-2.6.7-2-3.5 1.9-1.9v-2.9L2.7 8.6l2-3.5 2.6.7 2.1-1.2z"/><circle cx="12" cy="12" r="3.2"/></svg>';

export function settingsPage({t,options,compact,dark,action}) {
  const themeButton=(name,selected)=>{
    const label=t('menu-theme-'+name);
    return action('preference-theme-'+name,themeIcon(name==='light'?'sun':'moon')+`<span>${label}</span>`,{
      label,attrs:`aria-pressed="${selected}"`,
    });
  };
  return `<main class="settings-page" id="settings-page">
    <h1 tabindex="-1">${t('menu-settings')}</h1>
    <div class="settings-layout">
      <section class="settings-preferences" aria-labelledby="settings-preferences-title">
        <h2 id="settings-preferences-title">${t('menu-preferences')}</h2>
        <div class="settings-row settings-row--theme">
          <span class="settings-label" id="settings-theme-label">${t('menu-appearance')}</span>
          <div class="settings-themes" role="group" aria-labelledby="settings-theme-label">
            ${themeButton('light',!dark)}${themeButton('dark',dark)}
          </div>
        </div>
        <label class="settings-row settings-row--language" for="menu-language">
          <span class="settings-label">${t('language')}</span>
          <select id="menu-language">${options}</select>
        </label>
        <label class="settings-row settings-row--compact" for="menu-compact">
          <span class="settings-label"><span id="menu-compact-title">${t('menu-compact')}</span><small id="menu-compact-help">${t('menu-compact-help')}</small></span>
          <input id="menu-compact" type="checkbox" role="switch" aria-describedby="menu-compact-help" aria-labelledby="menu-compact-title"${compact?' checked':''}>
        </label>
      </section>
      <section class="project-about" aria-labelledby="project-about-title">
        <h2 id="project-about-title">${t('about-project')}</h2>
        <p>${t('about-project-text')}</p>
        <p>${t('about-project-purpose')}</p>
      </section>
    </div>
  </main>`;
}
