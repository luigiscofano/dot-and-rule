import {settingsIcon} from './menu-settings.mjs';
const menuIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><rect x="12" y="12" width="5" height="5" rx="1"/></svg>';
export function hubNavigation(action,t,page){
  const tab=(key,icon,label)=>action('view-'+key,icon+`<span>${label}</span>`,{
    attrs:page===key?'aria-current="page"':'',
  });
  return `<nav class="hub-navigation" aria-label="${t('hub-nav')}"><div class="hub-navigation-pages">${tab('menu',menuIcon,t('hub-games'))}${tab('settings',settingsIcon,t('menu-settings'))}</div></nav>`;
}

