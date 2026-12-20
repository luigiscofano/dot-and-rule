import {themeIcon} from './entrance.mjs';

export const settingsIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4l.6 2.6 2.1 1.2 2.6-.7 2 3.5-1.9 1.9v2.9l1.9 1.9-2 3.5-2.6-.7-2.1 1.2L14 22h-4l-.6-2.7-2.1-1.2-2.6.7-2-3.5 1.9-1.9v-2.9L2.7 8.6l2-3.5 2.6.7 2.1-1.2z"/><circle cx="12" cy="12" r="3.2"/></svg>';

// O modal vive fora do app para continuar aberto ao trocar idioma, tema ou grade.
export function openMenuSettings({t,getOptions,getState,isDark,onChange,opener}) {
  const dialog = document.createElement('dialog');
  dialog.id = 'menu-settings';
  dialog.className = 'menu-settings';
  dialog.setAttribute('aria-labelledby','menu-settings-title');
  function refresh(focusSelector) {
    const {compact,lang} = getState();
    const dark = isDark();
    const themeButton = (name,selected) => `<button type="button" data-settings-theme="${name}" aria-label="${t('menu-theme-'+name)}" aria-pressed="${selected}">${themeIcon(name==='light'?'sun':'moon')}</button>`;
    dialog.innerHTML = `
      <header><h2 id="menu-settings-title">${t('menu-settings')}</h2>
        <button type="button" data-settings-close aria-label="${t('close')}" autofocus><span aria-hidden="true">×</span></button>
      </header>
      <label class="settings-row" for="menu-compact">
        <span>${t('menu-compact')}<small id="menu-compact-help">${t('menu-compact-help')}</small></span>
        <input id="menu-compact" type="checkbox" role="switch" aria-describedby="menu-compact-help"${compact?' checked':''}>
      </label>
      <label class="settings-row" for="menu-language"><span>${t('language')}</span>
        <select id="menu-language">${getOptions(lang)}</select>
      </label>
      <div class="settings-row"><span>${t('menu-appearance')}</span>
        <div class="settings-themes" role="group" aria-label="${t('menu-appearance')}">
          ${themeButton('light',!dark)}${themeButton('dark',dark)}
        </div>
      </div>`;
    if(focusSelector) dialog.querySelector(focusSelector)?.focus({preventScroll:true});
  }

  dialog.addEventListener('change',event=>{
    const control = event.target;
    if(control.id==='menu-compact') onChange('compact',control.checked);
    else if(control.id==='menu-language') {
      onChange('lang',control.value);
      refresh('#menu-language');
    }
  });
  dialog.addEventListener('click',event=>{
    const control = event.target.closest('button');
    if(control?.hasAttribute('data-settings-close')) dialog.close();
    const theme = control?.dataset.settingsTheme;
    if(theme) {
      onChange('theme',theme);
      refresh(`[data-settings-theme="${theme}"]`);
    }
    if(event.target===dialog) {
      const rect = dialog.getBoundingClientRect();
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close',()=>{
    dialog.remove();
    opener()?.focus({preventScroll:true});
  },{once:true});
  refresh();
  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}
