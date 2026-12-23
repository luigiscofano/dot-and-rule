import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { games } from '../src/app/session.mjs';
import { revealPlayControl, togglePlayTheme } from '../tests/play-controls.mjs';

const output=resolve(process.env.GALLERY_DIR??'docs/galeria');
const appUrl=process.env.APP_URL??'http://127.0.0.1:8765';
const python=process.env.PYTHON??'python3';

// Cada sequência usa ações reais na primeira fase. Mostra uma jogada,
// seleção ou vista própria, sem resolver o mapa na imagem editorial.
const interactions={
  '01':['c3'], '02':['c0'], '03':['c4'], '04':['c8'],
  '06':['c0'], '07':['c1'], '08':['c3','c3','c3'],
  '10':['c0'], '11':['c3','c5'], '12':['c0'],
  '13':['c0','c1'],
  '17':['c0'], '20':['c0','c1'],
  '21':['c0'], '22':['c6','c0'], '23':['c6'], '24':['c7','c1'],
  '25':['c0'], '26':['l3','c0'], '27':['c0'],
  '28':['first-cell','first-cell'], '29':['first-cell','first-cell'], '30':['first-cell'],
};
const layout=[
  {device:'desktop',viewport:{width:1440,height:1000},hasTouch:false,isMobile:false},
  {device:'mobile',viewport:{width:390,height:844},hasTouch:true,isMobile:true},
];
const seed=872761;
const records=[];
const screens=[
  ['menu','Catálogo dos jogos'],
  ['levels','Seleção das cem fases'],
  ['random','Tabuleiro gerado em dificuldade média'],
  ['theme','Alternância para o tema escuro'],
  ['hint','Dica de raciocínio durante a partida'],
  ['tutorial','Regras ilustradas de Inflow'],
];
const moment={
  '01':'Marca posicionada para testar a simetria do padrão.',
  '02':'Marca no tabuleiro ao comparar as duas estampas.',
  '03':'Marcação de ponto na grade com pistas de distância.',
  '04':'Primeiro ponto em uma coluna da linha articulada.',
  '05':'Dois passos da rota visualizada com faróis numerados.',
  '06':'Primeira seta orientada pelo canal.',
  '07':'Primeiro traço horizontal em uma casa editável.',
  '08':'Primeira peça da composição triangular.',
  '09':'Primeiro ponto em uma grade de deslocamentos.',
  '10':'Primeira marca; os ângulos das quatro estampas ficam visíveis.',
  '11':'Passo curto e salto longo, sem passar por um losango.',
  '12':'Ativação de uma posição do anel de pulsos.',
  '13':'Primeira união entre duas casas adjacentes.',
  '16':'Vista de uma metade depois da primeira marcação.',
  '17':'Primeiro ponto ao calcular os intervalos das pistas.',
  '18':'Trecho da rota que distingue curvas de retas.',
  '19':'Primeiro algarismo na grade de somas parciais.',
  '20':'Primeiro par selecionado no mostrador circular.',
  '21':'Primeiro traço numa linha com contagem de mudanças.',
  '22':'Primeiro par ligado por um retângulo.',
  '23':'Primeiro avanço da sequência de distâncias.',
  '24':'Primeira ligação com diamante no ponto médio.',
  '25':'Primeira diagonal de um cruzamento.',
  '26':'Uma faixa acionada na fase 3.',
  '27':'Primeiro ponto colocado em relação às linhas de visão.',
  '28':'Hipótese marcada sem confirmar uma ligação.',
  '29':'Primeiro símbolo numa grade de pistas compartilhadas.',
  '30':'Primeira batida na grade de intervalos e cotas por coluna.',
};
const thumbnail=(record,label)=>`[![${label}](${record.preview})](${record.file})`;
function galleryMarkdown(){
  const overview=screens.map(([screen,label])=>{
    const images=layout.map(({device})=>thumbnail(records.find(x=>x.screen===screen&&x.device===device),label+' em '+(device==='desktop'?'computador':'celular')));
    return `| ${label} | ${images.join(' | ')} |`;
  }).join('\n');
  const sections=games.map(({id,title})=>{
    const images=records.filter(x=>x.id===id);
    const get=(device,state)=>thumbnail(images.find(x=>x.device===device&&x.state===state),
      title+' em '+(device==='desktop'?'computador':'celular')+', '+(state==='initial'?'tema claro antes da primeira ação':'tema escuro em interação'));
    return [
      `<details><summary>${id} · ${title}</summary>`,'',
      moment[id],'',
      '| Estado | Computador | Celular |','|---|---|---|',
      `| Início, tema claro | ${get('desktop','initial')} | ${get('mobile','initial')} |`,
      `| Interação, tema escuro | ${get('desktop','interaction')} | ${get('mobile','interaction')} |`,
      '', '</details>','',
    ].join('\n');
  }).join('\n');
  return [
    '# Galeria de Dot and Rule.', '',
    '[Início](../../README.md) · [Documentação](../README.md) · [Manifesto de capturas](capturas.json)', '',
    'Capturas do aplicativo real em Chromium (computador 1440 × 1000 e celular emulado 390 × 844).',
    'O arquivo original sem perdas abre ao clicar em cada miniatura; capturas de página inteira podem exceder a altura da janela.',
    'As imagens de interação mostram ações parciais, não gabaritos. Os exemplos de celular não são evidência de teste em aparelho físico.', '',
    '## Navegação e ajuda', '',
    '| Tela | Computador | Celular |','|---|---|---|',overview,'',
    `## ${games.length} jogos`, '',sections,
    '## Reprodução local','',
    'Sirva a raiz em `http://127.0.0.1:8765` e execute `node tools/capture-gallery.mjs` após instalar Playwright, Chromium e Pillow. Use `GALLERY_DIR` para direcionar os arquivos a uma pasta de trabalho externa.',''
  ].join('\n');
}
const browser=await chromium.launch({
  headless:true,
  ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
});

async function capture(page,folder,name,data){
  await page.evaluate(()=>document.fonts.ready);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' tem rolagem horizontal');
  assert.equal(await page.locator('html').getAttribute('data-theme'),data.theme,name);
  const directory=resolve(output,folder);
  await mkdir(directory,{recursive:true});
  const file=folder+'/'+name+'.webp', preview=folder+'/'+name+'-mini.webp';
  const result=spawnSync(python,[new URL('./gallery-webp.py',import.meta.url).pathname,
    resolve(output,file),resolve(output,preview)],{
    input:await page.screenshot({fullPage:true,animations:'disabled',caret:'hide'}),encoding:'utf8',
  });
  if(result.status!==0) throw new Error(result.error?.message??result.stderr);
  records.push({...data,file,preview,...JSON.parse(result.stdout)});
}

try{
  for(const {device,viewport,hasTouch,isMobile} of layout){
    const context=await browser.newContext({viewport,hasTouch,isMobile,colorScheme:'light',
      deviceScaleFactor:1,reducedMotion:'reduce',locale:'en-US',serviceWorkers:'block'});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',error=>errors.push(String(error)));
    page.on('response',response=>{if(response.status()>=400&&response.url().includes(new URL(appUrl).origin)) errors.push(response.status()+' '+response.url());});
    await page.addInitScript(value=>{
      const original=Crypto.prototype.getRandomValues;
      Crypto.prototype.getRandomValues=function(array){
        if(array instanceof Uint32Array&&array.length===1){array[0]=value;return array;}
        return original.call(this,array);
      };
    },seed);
    const el=action=>page.locator(`#app [data-action="${action}"]`).first();
    const activate=locator=>hasTouch?locator.tap():locator.click();
    const press=async action=>{
      // No celular, o tema fica na página de Configurações, fora do jogo.
      if(action==='theme') return togglePlayTheme(page,activate);
      const locator=action==='first-cell'?page.locator('#app .field .cell:not([disabled])').first():await revealPlayControl(page,action);
      assert.equal(await locator.getAttribute('disabled'),null,`Ação desabilitada: ${action}`);
      await activate(locator);
    };
    await page.goto(appUrl);
    const go=async id=>{await press('menu');await press('g'+id);};
    const record=(page,folder,name,data)=>capture(page,folder,name,{device,viewport,...data});
    // A preferência inicial 'auto' é resolvida para claro pelo contexto;
    // alternar duas vezes registra explicitamente o estado claro no aplicativo.
    await press('theme');
    await press('theme');
    await record(page,'interface','01-menu-'+device,{screen:'menu',theme:'light'});
    await press('g06');
    await press('l5');
    await press('levels');
    assert.equal(await (await revealPlayControl(page,'l5')).getAttribute('aria-pressed'),'true');
    await record(page,'interface','02-levels-'+device,{screen:'levels',theme:'light'});
    await press('random');
    await page.locator('#difficulty').selectOption('medium');
    await press('generate');
    await el('campaign').waitFor({state:'attached'});
    assert.equal(await page.locator('.phase-toggle .eyebrow').textContent(),'Medium');
    // A semente continua fazendo parte da identidade interna, não do cabeçalho.
    const randomKey=await page.evaluate(()=>JSON.parse(localStorage.getItem('dot-and-rule.save.v1')).active);
    assert.match(randomKey,new RegExp('^06:medium:.*'+seed+'
    await record(page,'interface','03-random-'+device,{screen:'random',theme:'light',seed});
    await press('campaign');
    await press('theme');
    await record(page,'interface','04-theme-'+device,{screen:'theme',theme:'dark'});
    await press('hint');
    await page.locator('.notice').getByText('Reasoning',{exact:true}).waitFor();
    await record(page,'interface','05-hint-'+device,{screen:'hint',theme:'dark'});
    await press('tutorial');
    const tutorial=page.getByRole('dialog',{name:/Inflow/});
    // O guia compara configurações válidas e inválidas dentro das regras, sem etapas navegáveis.
    await tutorial.waitFor();
    assert.ok(await tutorial.locator('.tutorial-comparison figure').count()>=4);
    await record(page,'interface','06-tutorial-'+device,{screen:'tutorial',theme:'dark'});
    await page.keyboard.press('Escape');
    await tutorial.waitFor({state:'detached'});
    for(const {id,title} of games){
      await go(id);
      await page.getByRole('heading',{name:title,exact:true}).waitFor();
      await press('l1');
      await press('theme');
      const data={id,title,screen:'game',level:1};
      await record(page,'jogos',id+'-'+device+'-light',{...data,theme:'light',state:'initial'});
      await press('theme');
      const before=await page.locator('.field').innerHTML();
      for(const action of interactions[id]) await press(action);
      const after=await page.locator('.field').innerHTML();
      assert.notEqual(after,before,id+' não mudou o tabuleiro ou a ferramenta');
      assert.equal(await el('advance').count(),0,id+' resolveu a fase na captura interativa');
      await record(page,'jogos',id+'-'+device+'-dark',{...data,
        level:id==='26'?3:1,theme:'dark',state:'interaction',actions:interactions[id]});
    }
    assert.deepEqual(errors,[]);
    await context.close();
  }
  assert.equal(records.length,games.length*4+12);
  await writeFile(resolve(output,'capturas.json'),JSON.stringify({browser:browser.version(),records},null,2)+'\n');
  await writeFile(resolve(output,'README.md'),galleryMarkdown());
  console.log(`${records.length} capturas e ${records.length} miniaturas geradas.`);
}finally{await browser.close();}
));
    await record(page,'interface','03-random-'+device,{screen:'random',theme:'light',seed});
    await press('campaign');
    await press('theme');
    await record(page,'interface','04-theme-'+device,{screen:'theme',theme:'dark'});
    await press('hint');
    await page.locator('.notice').getByText('Reasoning',{exact:true}).waitFor();
    await record(page,'interface','05-hint-'+device,{screen:'hint',theme:'dark'});
    await press('tutorial');
    const tutorial=page.getByRole('dialog',{name:/Inflow/});
    // O guia compara configurações válidas e inválidas dentro das regras, sem etapas navegáveis.
    await tutorial.waitFor();
    assert.ok(await tutorial.locator('.tutorial-comparison figure').count()>=4);
    await record(page,'interface','06-tutorial-'+device,{screen:'tutorial',theme:'dark'});
    await page.keyboard.press('Escape');
    await tutorial.waitFor({state:'detached'});
    for(const {id,title} of games){
      await go(id);
      await page.getByRole('heading',{name:title,exact:true}).waitFor();
      await press('l1');
      await press('theme');
      const data={id,title,screen:'game',level:1};
      await record(page,'jogos',id+'-'+device+'-light',{...data,theme:'light',state:'initial'});
      await press('theme');
      const before=await page.locator('.field').innerHTML();
      for(const action of interactions[id]) await press(action);
      const after=await page.locator('.field').innerHTML();
      assert.notEqual(after,before,id+' não mudou o tabuleiro ou a ferramenta');
      assert.equal(await el('advance').count(),0,id+' resolveu a fase na captura interativa');
      await record(page,'jogos',id+'-'+device+'-dark',{...data,
        level:id==='26'?3:1,theme:'dark',state:'interaction',actions:interactions[id]});
    }
    assert.deepEqual(errors,[]);
    await context.close();
  }
  assert.equal(records.length,games.length*4+12);
  await writeFile(resolve(output,'capturas.json'),JSON.stringify({browser:browser.version(),records},null,2)+'\n');
  await writeFile(resolve(output,'README.md'),galleryMarkdown());
  console.log(`${records.length} capturas e ${records.length} miniaturas geradas.`);
}finally{await browser.close();}
