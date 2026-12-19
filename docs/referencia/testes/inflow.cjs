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
click('menu');click('g5')

const getLinks=()=>read().m.at(-1)?.links??Array(read().d.w*read().d.h).fill(-1)
const dirs=[-90,0,90,180]
let seen=0,deg4=0
for(let n=0;n<5;n++){
 click('l'+n);click('reset')
 const {d}=read(),w=d.w
 for(let i=0;i<w*d.h;i++){
  click('reset')
  assert(html().includes('value="1" selected>Cycle arrow'))
  if(i===d.root){click('c'+i);assert(read().m.length===0);continue}
  const ring=[i-w,i+1,i+w,i-1].filter(x=>d.channels.some(e=>e.includes(i)&&e.includes(x)))
  if(ring.length===4)deg4++
  for(let j of [...ring,-1,ring[0]]){
   click('c'+i)
   const links=getLinks()
   assert.strictEqual(links[i],j)
   assert(links.every((value,pos)=>i===pos||value===-1))
   assert.strictEqual((html().match(/class="flowArrow"/g)||[]).length,j===-1?0:1)
   if(j!==-1){
    let angle=dirs[[i-w,i+1,i+w,i-1].indexOf(j)]
    assert(html().includes('class="edgepath sentEdge" style="transform:rotate('+angle+'deg)"'))
   }
   seen++
  }
 }
}
assert(deg4>0)
click('l0');click('reset')
const {d,flowCheck}=read()
const sol=Array.from(d.sol)
for(let [path,len] of [[[0,1,4],2],[[0,3,6,7,4],4],[[0,3,6,7,8,5,4],6]]){
 const attempt=sol.slice()
 path.slice(1).forEach((x,i)=>attempt[path[i]]=x)
 const r=flowCheck(d,attempt)
 assert(r.distance[0]===len)
 assert.strictEqual(r.wrong.includes(0),len!==4)
 assert.strictEqual(r.valid,len===4)
}
click('c1');assert.strictEqual(getLinks()[1],2)
click('c1');assert.strictEqual(getLinks()[1],4)
click('c0');click('p0')
assert(html().includes('Required distance 4. Current distance 2.'))
click('c0');assert.strictEqual(getLinks()[0],3)
click('c3');click('c3');click('c3');click('c6');click('c6');click('c7')
assert(flowCheck(d,getLinks()).distance[0]===4)
click('reset')
click('c0');click('c1');click('c1');click('c1')
assert.strictEqual((html().match(/class="edgepath sentEdge twoway"/g)||[]).length,2)
click('p0');assert(html().includes('A loop passes through'))
console.log({seen,deg4,exactFour:true,shorterAndLongerRejected:true,cyclesRejected:true})
