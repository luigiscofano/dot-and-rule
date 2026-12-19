const fs=require('fs'),vm=require('vm'),assert=require('assert')
const src=fs.readFileSync(require('path').join(__dirname,'..','referencia','jogos.js'),'utf8'),all={},events={}
const el=name=>all[name]??(all[name]={querySelector:el,querySelectorAll:()=>[],setAttribute(){},addEventListener(k,cb){events[name+'-'+k]=cb;events[k]=cb},focus(){},innerHTML:''})
const app=vm.createContext({document:{getElementById:()=>el('root')},console})
vm.runInContext(src.replace(/draw\(\)\s*\}\)\(\)\s*$/,'draw();globalThis.read=()=>({m,states,state,current,done,J,N,show,first,opened,draw,d,data,gallery,flowCheck,flowGraph})})()'),app)
const read=app.read
const html=()=>el('#approved-main').innerHTML
function click(a){
 if(!html().includes('data-act="'+a+'"')&&a!=='menu')throw Error('missing '+a+' '+JSON.stringify(read().current))
 const evt={target:{closest:()=>({dataset:{act:a}})},detail:1}
 events.click(evt)
 if(/NaN|undefined|\{n\}|\[object Object\]/.test(html()))throw Error('problem in '+read().J+' '+a+' '+html().match(/.{0,20}(?:undefined|NaN|\[object Object\]).{0,40}/g))
 if(html().replace(/<[^>]*>/g,'').includes('|'))throw Error('text includes delimiter')
 return html()
}
const getMark=()=>[...html().matchAll(/<button [^>]*class="[^"]*\baim\b[^"]*" data-act="([^"]+)"/g)].map(x=>x[1])
const part=(s)=>s.split('<div class="field"')[1].split('<div class="notice')[0]
let steps=0
const expected=["Mirror Line","Blackout","Ripple","Rigid Line","Beacon Run","Inflow","Underpass","Cascade","Offset","Misprint","Skip Turn","Pulse Ring","Seams","Quarter Turn","Overprint","Fold","Margin","Reverse","Core","Dial","Wave","Perforate","Stride","Halfway","Slantwise","Odd Tracks","Sight Line","Tandem","Split Vote"]
assert.deepStrictEqual(Array.from(read().gallery,g=>g.name),expected)
assert.strictEqual(el('root').lang,'en');assert.strictEqual(read().J,27);click('next');assert.strictEqual(read().gallery[read().J].name,'Split Vote');click('prev')
assert(read().data.length===29 && read().data.every(p=>p.length===5))
click('menu')
assert.strictEqual((html().match(/data-act="g[0-9]+"/g)||[]).length,29)
for(let i=0;i<29;i++)assert(html().includes(expected[i]))
click('menu')


const total=read().gallery.length
for(let l of [1,0,2]){
 el('select').value=l;events.change()
 for(let j=0;j<total;j++){
  click('menu');click('g'+j)
  for(let n=0;n<5;n++){
   click('l'+n);click('reset')
   let count=0,game=read().gallery[j].name
   if(read().done)throw Error('Already solved '+game+' '+n)
   while(!read().done&&count++<160){
    click('help');assert(read().current.h,'missing hint '+game+' '+n)
    click('help');let a=getMark()[0]
    if(!a)throw Error('no guide '+game+' '+n+' '+read().current.h+' '+read().current.reveal)
    if(l===1&&count===1&&n===0)console.log(game,n,a,read().current.reveal)
    click(a)
    if(read().state.error)throw Error('err '+game+' '+n+' '+read().state.error)
    steps++
   }
   assert(read().done,'failed level '+n+' '+game);click('undo');assert(!read().done);click('reset')
  }
 }
 console.log('Passed',total*5,'at language',l,'inputs',steps)
}
console.log('all levels complete')
for(let j=0;j<total;j++){
 click('menu');click('g'+j);click('next');assert(read().J===(j+1)%total);click('prev')
 for(let n=0;n<5;n++){
  click('l'+n);click('reset')
  let actions=[...part(html()).matchAll(/data-act="([^"]+)"/g)].map(x=>x[1])
  for(let a of actions){
   click('reset');click(a)
   if(!read().done){click('help');click('help');assert(getMark()[0],'no guide after '+j+' '+n+' '+a)}
   click('reset')
  }
 }
}
console.log('all opening branches ok')
