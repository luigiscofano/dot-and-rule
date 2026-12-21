import {settingsIcon} from './menu-settings.mjs';
import {calendarButton} from './daily-calendar.mjs';
import {catalogIcon} from './catalog-icons.mjs';
import {dailyPuzzle,dailyStreak} from './daily-menu.mjs';

const chain='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="m7 13 6-6m-4 9-1 1a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0m0-5 1-1a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"/></svg>';
const check='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 9 3 3 7-7"/></svg>';
const arrow='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';

const menuIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><rect x="12" y="12" width="5" height="5" rx="1"/></svg>';
const dailyIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12.5" rx="2"/><path d="M6 3v3m8-3v3M3 8.5h14m-10 4 2 2 4-4"/></svg>';

export function hubNavigation(action,t,page){
  const tab=(key,icon,label)=>action('view-'+key,icon+`<span>${label}</span>`,{
    attrs:page===key?'aria-current="page"':'',
  });
  return `<nav class="hub-navigation" aria-label="${t('hub-nav')}"><div class="hub-navigation-pages">${tab('menu',menuIcon,t('hub-games'))}${tab('dailies',dailyIcon,t('hub-dailies'))}${tab('settings',settingsIcon,t('menu-settings'))}</div></nav>`;
}

export function dailyPage({action,t,games,completed,date,lang}) {
  const dateLabel=new Intl.DateTimeFormat(lang,{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}).format(date);
  const cards=games.map(game=>{
    const round=dailyPuzzle(date,game.id);
    const {solved,streak}=dailyStreak(completed,round);
    const title=game.title;
    const label=title+' · '+t(solved?'menu-daily-done':'hub-play');
    const streakText=streak?t(streak===1?'hub-streak-one':'hub-streak-many').replace('{n}',String(streak)):t('hub-streak-none');
    return `<li class="daily-list-item">${action('open-daily-'+game.id,`<span class="daily-emblem">${catalogIcon(game.id)}${solved?`<span class="daily-medal">${check}</span>`:''}</span><span class="daily-entry-copy"><strong>${title}</strong><span class="daily-streak">${chain}<span>${streakText}</span></span></span><span class="daily-entry-meta"><span>${t(round.difficulty)}</span><span>${solved?t('menu-daily-done'):t('hub-play')}${solved?'':arrow}</span></span>`,{className:'daily-entry',label,attrs:`data-daily-state="${solved?'solved':'open'}" data-category="${game.group}"`})}${calendarButton(action,lang,game)}</li>`;
  }).join('');
  return `<main class="daily-page" id="daily-page"><div class="daily-heading"><p class="eyebrow"><time datetime="${date.toISOString().slice(0,10)}">${dateLabel}</time></p><h1 tabindex="-1">${t('hub-dailies')}</h1><p>${t('hub-intro')}</p></div><ul class="daily-list">${cards}</ul></main>`;
}
