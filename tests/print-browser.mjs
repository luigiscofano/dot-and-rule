import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser=await chromium.launch({headless:true});
const origin=process.env.APP_URL??'http://127.0.0.1:8765';
try{
  for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce',serviceWorkers:'block'});
    // Exercita a ação real e mantém a folha montada para testar o PDF sem abrir o seletor do sistema.
    await page.addInitScript(()=>{window.print=()=>{window.printRequests=(window.printRequests??0)+1;};});
    for(const id of ['25','27','28']){
      await page.goto(origin+'/?paper='+id+'#game-'+id);
      const button=page.getByRole('button',{name:'Print level',exact:true});
      await button.waitFor();
      const before=await page.locator('.field').innerHTML();
      await button.click();
      assert.equal(await page.evaluate(()=>window.printRequests),1);
      const sheets=page.locator('.paper-print-sheet');
      assert.equal(await sheets.count(),2);
      assert.match(await sheets.nth(0).textContent(),/Worksheet/);
      assert.match(await sheets.nth(1).textContent(),/One valid solution/);
      assert.equal(await sheets.first().isVisible(),false,'A folha não aparece no jogo');
      if(width===1440){
        const pdf=await page.pdf({format:'A4'});
        assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)??[]).length,2,
          'O tabuleiro e a solução ocupam exatamente duas páginas');
      }
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      assert.equal(await sheets.count(),0);
      assert.equal(await page.locator('.field').innerHTML(),before);
    }
    await page.goto(origin+'/#game-06');
    await page.locator('.field').waitFor();
    assert.equal(await page.locator('[data-action="print-phase"]').count(),0);
    await page.goto(origin+'/#paper');
    assert.equal(await page.locator('#paper-add-game option').count(),19);
    assert.equal(await page.locator('#paper-filter option').count(),20);
    await page.locator('[data-action="paper-new"]').click();
    await page.locator('#paper-name').fill('Training <puzzles>');
    await page.locator('#paper-add-level').selectOption('1');
    await page.locator('[data-action="paper-add"]').click();
    await page.locator('#paper-add-level').selectOption('2');
    await page.locator('[data-action="paper-add"]').click();
    await page.locator('[data-action="paper-add"]').click();
    assert.match(await page.locator('#paper-status').textContent(),/already in the booklet/);
    await page.locator('#paper-add-game').selectOption('28');
    await page.locator('#paper-add-level').selectOption('1');
    await page.locator('[data-action="paper-add"]').click();
    await page.locator('#paper-layout').selectOption('4');
    await page.locator('#paper-filter').selectOption('25');
    const openBook=id=>page.locator(`[data-action=paper-open-${id}]`).click();
    await openBook(1);
    assert.equal(await page.locator('.extra-paper-row').count(),3);
    await openBook(2);
    await page.reload();
    assert.equal(await page.locator('#paper-name').inputValue(),'Training <puzzles>');
    assert.equal(await page.locator('#paper-layout').inputValue(),'4');
    assert.equal(await page.locator('#paper-filter').inputValue(),'25');
    assert.equal(await page.locator('.extra-paper-row').count(),3);
    const previewButton=page.locator('[data-action="preview-paper"]');
    const preview=page.locator('.paper-preview-dialog');
    for(const [filter,layout,count,pages] of [['25','4',2,2],['','2',3,4],['','1',3,6]]){
      await page.locator('#paper-filter').selectOption(filter);
      await page.locator('#paper-layout').selectOption(layout);
      await previewButton.click();
      assert.equal(await preview.locator('article').count(),count);
      assert.match(await preview.locator('h2').textContent(),/Training <puzzles>/);
      assert.doesNotMatch(await preview.textContent(),/One valid solution/);
      await preview.locator('[data-print-booklet]').click();
      if(width===1440){
        const pdf=await page.pdf({format:'A4'});
        assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)??[]).length,pages);
      }
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
    }
    if(width===1440){
      // Cinco fases exercitam a grade 2×2 completa e a última folha parcial.
      await page.locator('#paper-add-game').selectOption('28');
      await page.locator('#paper-add-level').selectOption('2');
      await page.locator('[data-action="paper-add"]').click();
      await page.locator('#paper-add-game').selectOption('10');
      await page.locator('#paper-add-level').selectOption({index:49});
      await page.locator('[data-action="paper-add"]').click();
      await page.locator('#language').selectOption('fr');
      await page.locator('#paper-layout').selectOption('4');
      await previewButton.click();
      assert.deepEqual(await preview.locator('.paper-print-page').evaluateAll(sheets=>sheets.map(sheet=>sheet.querySelectorAll('article').length)),[4,1]);
      await preview.locator('[data-print-booklet]').click();
      const printed=page.locator('body > .paper-print > .paper-print-page');
      assert.deepEqual(await printed.evaluateAll(sheets=>sheets.map(sheet=>[...sheet.querySelectorAll('.paper-print-kicker')].map(label=>label.textContent.split(' / ')[1]))),[
        Array(4).fill('Grille de jeu'),['Grille de jeu'],Array(4).fill('Une solution valide'),['Une solution valide'],
      ]);
      const pdf=await page.pdf({format:'A4'});
      assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)??[]).length,4);
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
      // Um caderno misto reúne a fase mais difícil de cada jogo em A4.
      await page.locator('[data-action="paper-new"]').click();
      const selector=page.locator('#paper-add-game');
      const ids=await selector.locator('option').evaluateAll(options=>options.map(option=>option.value));
      for(const id of ids){
        await selector.selectOption(id);
        await page.locator('#paper-add-level').selectOption({index:49});
        await page.locator('[data-action="paper-add"]').click();
      }
      await page.locator('#paper-layout').selectOption('4');
      await previewButton.click();
      assert.equal(await preview.locator('article').count(),19);
      assert.ok(await preview.locator('article svg').evaluateAll(boards=>boards.every(board=>{
        const bounds=board.getBoundingClientRect(),page=board.closest('article').getBoundingClientRect();
        return bounds.width>0&&bounds.height>0&&bounds.left>=page.left-1&&bounds.right<=page.right+1;
      })));
      await preview.locator('[data-print-booklet]').click();
      const bookPdf=await page.pdf({format:'A4'});
      assert.equal((bookPdf.toString('latin1').match(/\/Type\s*\/Page\b/g)??[]).length,10);
      await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
      await preview.locator('form button').click();
    }
    // Cancelar mantém os cadernos; excluir um caderno não mexe nos demais.
    const deleteDialog=page.locator('.paper-delete-dialog');
    const deleteButton=id=>page.locator(`[data-action=paper-delete-${id}]`);
    const initial=await page.locator('.paper-library-row').count();
    await deleteButton(1).click();
    await deleteDialog.locator('[value=cancel]').click();
    await deleteDialog.waitFor({state:'detached'});
    assert.equal(await page.locator('.paper-library-row').count(),initial);
    await deleteButton(1).click();
    await deleteDialog.locator('[value=delete]').click();
    await deleteDialog.waitFor({state:'detached'});
    assert.equal(await page.locator('.paper-library-row').count(),initial-1);
    assert.equal(await deleteButton(1).count(),0);
    await openBook(2);
    assert.equal(await page.locator('#paper-name').inputValue(),'Training <puzzles>');
    await deleteButton(2).click();
    await deleteDialog.locator('[value=delete]').click();
    await deleteDialog.waitFor({state:'detached'});
    if(initial===3){
      assert.equal(await page.locator('[data-action=paper-open-3]').getAttribute('aria-pressed'),'true');
      await deleteButton(3).click();
      await deleteDialog.locator('[value=delete]').click();
      await deleteDialog.waitFor({state:'detached'});
    }
    await page.reload();
    assert.equal(await page.locator('.paper-library-row').count(),0);
    assert.equal(await page.locator('#paper-name').count(),0);
    await page.locator('[data-action="paper-new"]').click();
    assert.equal(await page.locator('.paper-library-row').count(),1);
    assert.equal(await page.locator('.extra-paper-row').count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
  }
  // Duas abas do mesmo perfil, com dados exclusivamente descartáveis.
  const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
  const first=await context.newPage();
  await first.goto(origin+'/#paper');
  await first.locator('[data-action=paper-new]').click();
  await first.locator('#paper-name').fill('Second booklet');
  const stale=await context.newPage();
  await stale.goto(origin+'/#paper');
  await stale.locator('[data-action=paper-delete-1]').click();
  await first.locator('[data-action=paper-delete-1]').click();
  await first.locator('.paper-delete-dialog [value=delete]').click();
  await first.locator('.paper-delete-dialog').waitFor({state:'detached'});
  await first.locator('#paper-name').fill('Current name');
  await stale.locator('.paper-delete-dialog [value=delete]').click();
  await stale.locator('.paper-delete-dialog').waitFor({state:'detached'});
  assert.match(await stale.locator('#paper-status').textContent(),/changed in another tab/);
  assert.equal(await stale.locator('.paper-library-row').count(),1);
  assert.equal(await stale.locator('#paper-name').inputValue(),'Current name');
  await first.reload();
  assert.equal(await first.locator('#paper-name').inputValue(),'Current name');
  await first.locator('#paper-name').fill('Newest name');
  await stale.locator('#paper-name').fill('Outdated name');
  assert.match(await stale.locator('#paper-status').textContent(),/changed in another tab/);
  assert.equal(await stale.locator('#paper-name').inputValue(),'Newest name');
  await stale.locator('#paper-name').fill('Accepted retry');
  await first.reload();
  assert.equal(await first.locator('#paper-name').inputValue(),'Accepted retry');
  await context.close();
}finally{await browser.close();}
