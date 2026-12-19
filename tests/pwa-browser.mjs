import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const root=new URL('../',import.meta.url);
const types={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png'};
let revision=1;
const server=createServer(async(req,res)=>{
  const prefix='/preview/';
  const address=new URL(req.url,'http://localhost').pathname;
  if(!address.startsWith(prefix)) return res.writeHead(404).end();
  const file=address.slice(prefix.length)||'index.html';
  try{
    let bytes=await readFile(new URL(file,root));
    if(file==='offline-assets.js') bytes=String(bytes).replace(/("version": "[^"]+)/,'$1-'+revision);
    res.writeHead(200,{'content-type':types[file.split('.').at(-1)]??'text/plain','cache-control':'no-store'}).end(bytes);
  }catch {res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+'/preview/';
const browser=await chromium.launch({headless:true});
try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const page=await context.newPage();
  await page.goto(url);
  await page.locator('#install-panel[data-offline-ready="true"]').waitFor({state:'attached'});
  await page.locator('#language').selectOption('pt-BR');
  await page.locator('[data-action="g28"]').tap();
  await page.locator('[data-action="random"]').tap();
  await page.locator('[data-action="generate"]').tap();
  await page.getByText(/Semente/).waitFor();
  let active=await page.locator('.eyebrow').textContent();
  await context.setOffline(true);
  await page.reload();
  assert.equal(await page.locator('.eyebrow').textContent(),active);
  await page.locator('[data-action="hint"]').tap();
  assert.match(await page.locator('.notice').textContent(),/Raciocínio/);
  // O trabalhador e seus módulos precisam estar no cache, não só o mapa anterior.
  await page.locator('[data-action="random"]').tap();
  await page.locator('#difficulty').selectOption('hard');
  await page.locator('[data-action="generate"]').tap();
  await page.waitForFunction(previous=>{
    const label=document.querySelector('.eyebrow')?.textContent;
    return label!==previous&&label?.includes('Difícil')&&label.includes('Semente');
  },active);
  active=await page.locator('.eyebrow').textContent();
  await context.setOffline(false);
  revision=2;
  await page.evaluate(async()=>{const sw=await navigator.serviceWorker.getRegistration();await sw.update();});
  const update=page.locator('[data-pwa="update"]');
  await update.waitFor();
  assert.equal(await page.locator('.eyebrow').textContent(),active);
  await Promise.all([page.waitForEvent('load'),update.tap()]);
  assert.equal(await page.locator('.eyebrow').textContent(),active);
  assert.equal(await page.locator('html').getAttribute('lang'),'pt-BR');
  assert.deepEqual(await page.evaluate(async()=>(await caches.keys()).map(key=>key.slice(-2))),['-2']);
  await context.close();
  console.log('PWA: subdiretório, partida aleatória offline e atualização explícita sem perder idioma ou progresso.');
}finally{
  await browser.close();
  server.close();
}
