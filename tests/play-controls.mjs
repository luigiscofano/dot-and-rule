// Ações secundárias só ficam visíveis quando o painel correspondente está aberto.
export async function revealPlayControl(page,id) {
  const control=page.locator(`[data-action="${id}"]`).first();
  if(!await control.isVisible() && await control.count()){
    const toggle=/^l\d+$/.test(id)?'levels':'options';
    await page.locator(`[data-action="${toggle}"]`).click();
  }
  return control;
}

export async function selectPlayLanguage(page,lang) {
  const language=page.locator('#language');
  if(!await language.isVisible()) await revealPlayControl(page,'theme');
  await language.selectOption(lang);
}
