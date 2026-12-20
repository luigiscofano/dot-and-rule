// Ações secundárias só ficam visíveis quando o painel correspondente está aberto.
export async function revealPlayControl(page,id) {
  const control=page.locator(`[data-action="${id}"]`).first();
  // O tabuleiro só volta a aceitar ações depois de dispensar as opções modais.
  const panel=page.locator('#game-options[open]');
  if(await panel.count()&&!await panel.locator(`[data-action="${id}"]`).count()) {
    await page.keyboard.press('Escape');
  }
  if(!await control.isVisible() && await control.count()){
    const toggle=/^l\d+$/.test(id)?'levels':'options';
    await page.locator(`[data-action="${toggle}"]`).click();
  }
  return control;
}

async function openPreferences(page,activate=button=>button.click()){
  const panel=page.locator('#menu-settings[open]');
  if(!await panel.count())await activate(await revealPlayControl(page,'menu-settings'));
  return panel;
}

export async function selectPlayLanguage(page,lang) {
  const language=page.locator('#language');
  if(await language.isVisible()){
    // No computador, a opção de idioma do cabeçalho continua presente.
    if(await page.locator('#game-options[open]').count())await page.keyboard.press('Escape');
    await language.selectOption(lang);
    return;
  }
  const panel=await openPreferences(page);
  await panel.locator('#menu-language').selectOption(lang);
  await panel.locator('[data-settings-close]').click();
}

export async function togglePlayTheme(page,activate){
  if(await page.locator('[data-action="theme"]').count()){
    await activate(await revealPlayControl(page,'theme'));
    return;
  }
  const panel=await openPreferences(page,activate);
  const alternate=panel.locator('[data-settings-theme][aria-pressed="false"]');
  await activate(alternate);
  await activate(panel.locator('[data-settings-close]'));
}
