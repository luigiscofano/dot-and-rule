// Ações secundárias só ficam visíveis quando o painel correspondente está aberto.
export async function revealPlayControl(page, id) {
  const phase = /^l\d+$/.test(id);
  const control = page
    .locator(`${phase ? '.catalog-campaign-dialog[open] ' : ''}[data-action="${id}"]`)
    .first();
  // O tabuleiro só volta a aceitar ações depois de dispensar as opções modais.
  const panel = page.locator('#game-options[open]');
  if ((await panel.count()) && !(await panel.locator(`[data-action="${id}"]`).count())) {
    await page.keyboard.press('Escape');
  }
  const campaign = page.locator('.catalog-campaign-dialog[open]');
  if (!phase) {
    if (await campaign.count()) await page.keyboard.press('Escape');
    // O evento close remove o diálogo e restaura o foco de forma assíncrona.
    await page.locator('.catalog-campaign-dialog').waitFor({ state: 'detached' });
  }
  if (
    phase &&
    !(await campaign.count()) &&
    (await page.locator('[data-action="levels"]').count())
  ) {
    await page.locator('.catalog-campaign-dialog:not([open])').waitFor({ state: 'detached' });
    await page.locator('[data-action="levels"]').click();
    await campaign.waitFor();
  }
  if (
    !(await control.isVisible()) &&
    (await control.count()) &&
    !(await control.evaluate((el) => Boolean(el.closest('.catalog-campaign-dialog'))))
  ) {
    const toggle = /^l\d+$/.test(id) ? 'levels' : 'options';
    const trigger = page.locator(`[data-action="${toggle}"]`);
    if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
  }
  if (phase && (await control.count()) && !(await control.isVisible())) {
    const tier = control.locator('xpath=ancestor::details[1]');
    if ((await tier.count()) && (await tier.getAttribute('open')) === null)
      await tier.locator('summary').click();
  }
  return control;
}

async function usePreferences(page, update) {
  const game = new URL(page.url());
  const difficulty = page.locator('#difficulty');
  const random = (await difficulty.isVisible()) ? await difficulty.inputValue() : null;
  if (await page.locator('#game-options[open],.catalog-campaign-dialog[open]').count())
    await page.keyboard.press('Escape');
  await page.locator('.play-heading [data-action="menu"]').click();
  await page.locator('[data-action="view-settings"]').click();
  await update(page.locator('#settings-page'));
  await page.goto(game.href);
  // Depois de sair da partida para mudar preferências, reabra o sorteio em edição.
  if (random) {
    await (await revealPlayControl(page, 'random')).click();
    await difficulty.selectOption(random);
  }
}

export async function selectPlayLanguage(page, lang) {
  const language = page.locator('#language');
  if (await language.isVisible()) {
    // No computador, a opção de idioma do cabeçalho continua presente.
    if (await page.locator('#game-options[open]').count()) await page.keyboard.press('Escape');
    await language.selectOption(lang);
    return;
  }
  await usePreferences(page, (panel) => panel.locator('#menu-language').selectOption(lang));
}

export async function togglePlayTheme(page, activate) {
  if (await page.locator('[data-action="theme"]').count()) {
    await activate(await revealPlayControl(page, 'theme'));
    return;
  }
  const dark = await page.evaluate(
    () =>
      document.documentElement.dataset.theme === 'dark' ||
      (document.documentElement.dataset.theme === 'auto' &&
        matchMedia('(prefers-color-scheme: dark)').matches)
  );
  await usePreferences(page, (panel) =>
    activate(panel.locator('[data-action="preference-theme-' + (dark ? 'light' : 'dark') + '"]'))
  );
}

// No Firefox, page.reload() pode navegar a uma nova entrada após pushState.
// Recarregue o documento pelo próprio navegador; os testes conferem a sessão depois.
export async function reloadDocument(page) {
  await Promise.all([page.waitForEvent('load'), page.evaluate(() => location.reload())]);
}
