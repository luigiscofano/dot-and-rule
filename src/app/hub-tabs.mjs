import {settingsIcon} from './menu-settings.mjs';
const menuIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><rect x="12" y="12" width="5" height="5" rx="1"/></svg>';
const collectionsIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5h14v10H3zM5 4h10M7 1.5h6M7 10h6"/></svg>';
const progressIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 16h14M5 13V9m5 4V6m5 7V3"/></svg>';
const paperIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 2.5h8l4 4v11H4zM12 2.5v4h4M7 10h6m-6 4h6"/></svg>';
export function hubNavigation(action,t,page){
  const tab=(key,icon,label,short=label)=>action('view-'+key,icon+`<span class="hub-label-long">${label}</span><span class="hub-label-short" aria-hidden="true">${short}</span>`,{
    attrs:`aria-label="${label}"${page===key?' aria-current="page"':''}`,
  });
  return `<nav class="hub-navigation" aria-label="${t('hub-nav')}"><div class="hub-navigation-pages">${tab('menu',menuIcon,t('hub-games'))}${tab('collections',collectionsIcon,t('hub-collections'))}${tab('progress',progressIcon,t('hub-progress'))}${tab('paper',paperIcon,t('hub-paper'))}${tab('settings',settingsIcon,t('menu-settings'),t('settings-short'))}</div></nav>`;
}

