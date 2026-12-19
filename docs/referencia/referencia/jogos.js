
(()=>{
'use strict'
const root=document.getElementById('dr-approved'),main=root.querySelector('#approved-main'),menu=root.querySelector('[data-act="menu"]'),lang=root.querySelector('select')
let L=1,J=27,N=0,opened=false,state,m,current,show,first,done
const gallery=[],states=[],tabs=[]
const T=s=>String(s).split('|')[L]??String(s).split('|')[0]
const arr=(n,f)=>Array.from({length:n},(_,k)=>f(k))
const R=(n,f)=>arr(n,f).join('')
const seq=n=>arr(n,i=>i),pad=n=>String(n).padStart(2,'0')
const tag=(b,c='',s='')=>'<span class="'+c+'" style="'+s+'">'+b+'</span>'
const btn=(a,b,c='',acc='',attrs='')=>'<button type="button" class="cursor-interaction '+c+'" data-act="'+a+'" '+(acc?'aria-label="'+T(acc)+'" ':'')+attrs+'>'+b+'</button>'
const box=(i,w,body,css='',active=true,desc='')=>active?btn('c'+i,body,'box '+css,loc(i,w)+(desc?', '+desc:'')):tag(body,'box '+css)
const board=(n,body,width=264,sty='')=>'<div class="board" style="--n:'+n+';--w:'+width+'px;'+sty+'">'+body+'</div>'
const row=body=>'<div class="row">'+body+'</div>'
const cap=s=>'<div class="cap">'+T(s)+'</div>'
const loc=(i,w)=>T('linha|row|fila')+' '+(Math.floor(i/w)+1)+', '+T('coluna|column|columna')+' '+(i%w+1)
const symbol=i=>'<span class="sig s'+i+'" role="img" aria-label="'+symName(i)+'"></span>'
const symName=i=>T(['ponto|dot|punto','triângulo|triangle|triángulo','quadrado|square|cuadrado','losango|diamond|rombo','círculo|circle|círculo'][i])

let reveal,d

const data=[[{"w":4,"g":[0,5,8],"axis":"v","sol":[3,6,11]},{"w":4,"g":[6,2,3,4,0],"axis":"h","sol":[10,14,15,8,12]},{"w":5,"g":[3,13,1,7,2,19,8],"axis":"d","sol":[15,17,5,11,10,23,16]},{"w":6,"g":[4,35,21,31,1,2,6,18,33,27,17],"axis":"a","sol":[11,0,14,24,29,23,34,32,12,13,3]},{"w":7,"g":[7,41,15,43,44,17,14,28,39,21,18,29,46,38,35],"axis":"d","sol":[1,47,9,13,20,23,2,4,33,3,30,11,34,26,5]}],[{"w":3,"v":[[0,1,4,6],[1,2,4,7]],"sol":[0,2,6,7]},{"w":4,"v":[[11,15,6,7,12,9,1],[0,10,4,7,12,9,1]],"sol":[0,4,6,10,11,15]},{"w":5,"v":[[13,18,16,6,9,15,5,3,1,10,11],[0,2,19,21,9,15,5,3,1,10,11]],"sol":[0,2,6,13,16,18,19,21]},{"w":6,"v":[[5,1,21,17,3,27,7,32,19,12,16,6,26,25,13,31,35],[18,10,0,9,15,23,7,32,19,12,16,6,26,25,13,31,35]],"sol":[0,1,3,5,9,10,15,17,18,21,23,27]},{"w":7,"v":[[1,9,14,5,33,13,21,30,31,41,38,26,18,46,37,44,27,28,40,16,23,42],[39,24,10,2,7,17,15,11,31,41,38,26,18,46,37,44,27,28,40,16,23,42]],"sol":[1,2,5,7,9,10,11,13,14,15,17,21,24,30,33,39]}],[{"w":3,"c":{"0":2,"1":1,"2":1,"7":1},"sol":[4,5]},{"w":4,"c":{"2":1,"4":2,"5":2,"7":1,"11":1},"sol":[3,12,10]},{"w":5,"c":{"6":2,"8":1,"9":1,"13":2,"21":1,"24":3},"sol":[17,3,4,16]},{"w":6,"c":{"1":2,"4":1,"10":1,"11":1,"13":3,"15":1,"16":1,"18":3,"24":2,"26":2},"sol":[3,9,17,31]},{"w":6,"c":{"0":3,"2":1,"5":2,"7":1,"10":1,"14":1,"16":1,"18":2,"20":2,"21":1,"29":2,"32":1,"35":3},"sol":[3,9,13,22,31]}],[{"w":4,"h":3,"d":[2,1,1],"count":[1,1,2],"blocks":[3,7,9,0],"sol":[8,1,6,11]},{"w":5,"h":4,"d":[1,3,1,2],"count":[1,1,1,2],"blocks":[0,17,12,5,6],"sol":[10,16,2,8,19]},{"w":6,"h":5,"d":[1,2,3,4,2],"count":[1,1,2,1,1],"blocks":[16,27,23,8,15,11],"sol":[12,7,20,3,28,17]},{"w":7,"h":5,"d":[4,2,1,1,1,2],"count":[1,2,2,1,1],"blocks":[1,7,21,6,12,5,2],"sol":[0,29,16,10,18,26,13]},{"w":7,"h":6,"d":[1,2,2,1,2,5],"count":[1,1,1,2,1,1],"blocks":[34,11,25,26,40,20,31],"sol":[28,22,9,24,18,5,41]}],[{"w":4,"h":3,"c":{"3":2,"9":1,"10":2},"sol":[0,4,5,1,2,6,7,11]},{"w":4,"h":4,"c":{"6":1,"7":1,"12":2},"sol":[0,4,8,9,13,14,10,11,15]},{"w":5,"h":5,"c":{"3":2,"9":2,"15":1,"16":2,"21":1},"sol":[0,5,10,11,6,1,2,7,8,13,14,19,18,17,22,23,24]},{"w":5,"h":5,"c":{"4":1,"9":2,"10":3,"18":3},"sol":[0,5,6,11,16,15,20,21,22,17,12,7,2,3,8,13,14,19,24]},{"w":6,"h":6,"c":{"3":2,"12":1,"15":4,"18":1,"25":2,"28":3},"sol":[0,1,7,13,19,20,14,8,9,10,4,5,11,17,16,22,21,27,26,32,33,34,35]}],[{"sourceLevel":1,"w":3,"h":3,"root":4,"channels":[[0,1],[0,3],[1,2],[1,4],[2,5],[3,4],[3,6],[4,5],[4,7],[5,8],[6,7],[7,8]],"clues":{"0":4,"1":1,"2":4},"sol":[3,4,5,6,-1,8,7,4,7]},{"sourceLevel":27,"w":4,"h":3,"root":4,"channels":[[0,1],[0,4],[1,2],[2,3],[2,6],[3,7],[4,5],[4,8],[5,6],[5,9],[6,7],[6,10],[7,11],[8,9],[9,10],[10,11]],"clues":{"1":2,"2":3,"3":4,"5":3,"6":8,"9":2,"10":7,"11":6},"sol":[4,0,1,2,-1,9,10,3,4,8,11,7]},{"sourceLevel":44,"w":4,"h":3,"root":5,"channels":[[0,1],[1,2],[1,5],[2,3],[2,6],[3,7],[4,5],[4,8],[5,6],[5,9],[6,10],[7,11],[9,10]],"clues":{"9":1,"10":4},"sol":[1,5,1,2,5,-1,2,3,4,5,6,7]},{"sourceLevel":56,"w":4,"h":4,"root":3,"channels":[[0,1],[1,5],[2,3],[2,6],[3,7],[4,5],[4,8],[5,6],[5,9],[6,7],[6,10],[7,11],[9,10],[9,13],[10,11],[10,14],[11,15],[12,13],[13,14],[14,15]],"clues":{"2":7,"9":8,"13":5},"sol":[1,5,6,-1,5,6,10,3,4,5,14,7,13,14,15,11]},{"sourceLevel":76,"w":5,"h":5,"root":23,"channels":[[0,1],[0,5],[1,2],[1,6],[2,3],[3,4],[3,8],[5,6],[5,10],[6,7],[6,11],[7,8],[7,12],[8,9],[8,13],[9,14],[10,11],[10,15],[11,12],[12,13],[12,17],[13,14],[15,16],[15,20],[16,17],[16,21],[17,18],[17,22],[18,23],[19,24],[20,21],[22,23],[23,24]],"clues":{"6":13,"13":4,"14":13,"16":3,"18":3,"21":8},"sol":[5,0,1,2,3,10,7,8,3,8,11,12,17,12,9,10,17,22,17,24,15,20,23,-1,23]}],[{"w":3,"h":3,"c":{"0":1,"2":1,"4":3,"6":0,"8":0},"sol":{"1":0,"3":0,"5":0,"7":1}},{"w":4,"h":4,"c":{"0":0,"2":1,"5":3,"7":1,"8":0,"10":3,"13":2,"15":0},"sol":{"1":1,"3":1,"4":0,"6":1,"9":1,"11":0,"12":0,"14":1}},{"w":5,"h":5,"c":{"0":1,"2":2,"4":0,"6":1,"8":2,"10":2,"12":4,"14":1,"16":1,"18":1,"20":1,"22":2,"24":1},"sol":{"1":0,"3":1,"5":0,"7":1,"9":0,"11":0,"13":0,"15":1,"17":1,"19":0,"21":1,"23":0}},{"w":6,"h":6,"c":{"0":1,"2":2,"4":2,"7":1,"9":2,"11":2,"12":3,"14":3,"16":1,"19":1,"21":2,"23":1,"24":1,"26":1,"28":3,"31":3,"33":2,"35":0},"sol":{"1":1,"3":0,"5":0,"6":1,"8":1,"10":0,"13":0,"15":1,"17":1,"18":1,"20":1,"22":1,"25":1,"27":1,"29":0,"30":0,"32":0,"34":1}},{"w":7,"h":7,"c":{"0":2,"2":1,"4":1,"6":0,"8":2,"10":3,"12":3,"14":1,"16":1,"18":2,"20":1,"22":3,"24":2,"26":2,"28":0,"30":1,"32":2,"34":2,"36":3,"38":3,"40":2,"42":1,"44":1,"46":1,"48":1},"sol":{"1":0,"3":1,"5":1,"7":1,"9":0,"11":1,"13":0,"15":1,"17":1,"19":1,"21":0,"23":1,"25":1,"27":1,"29":1,"31":1,"33":1,"35":0,"37":0,"39":1,"41":1,"43":0,"45":1,"47":1}}],[{"w":3,"g":[0,1,2],"sol":[0,1,1,2,2,0]},{"w":4,"g":[0,1,2,3],"sol":[0,1,1,2,2,2,0,0,1,2]},{"w":5,"g":[0,1,2,3,4],"sol":[0,1,1,2,0,2,2,0,1,0,1,2,2,0,1]},{"w":6,"g":[4,3,5,12,11,9,19],"sol":[1,0,2,1,2,0,2,1,0,0,1,0,2,1,2,1,0,0,2,1,0]},{"w":7,"g":[0,6,1,20,22,12,7,8],"sol":[2,2,2,0,2,1,0,0,0,1,1,0,2,1,2,2,2,1,0,0,0,0,1,1,1,2,2,0]}],[{"w":3,"c":[[2,1],[1,2]],"g":[3],"sol":[2,3,7]},{"w":4,"c":[[1,2,1],[1,2,1]],"g":[12],"sol":[2,7,9,12]},{"w":5,"c":[[2,1,4,2],[3,4,3,1]],"g":[15],"sol":[1,8,14,15,22]},{"w":6,"c":[[2,1,1,3,4],[2,1,1,3,4]],"g":[],"sol":[5,9,14,19,28,30]},{"w":7,"c":[[1,4,2,3,1,3],[3,4,2,1,5,1]],"g":[],"sol":[5,13,16,21,31,39,43]}],[{"w":2,"v":[0,2],"c":[0,3,1,2]},{"w":3,"v":[1,3,6,5],"c":[7,8,6,3]},{"w":4,"v":[8,10,3,2,7,11,5],"c":[5,1,7,14]},{"w":5,"v":[24,16,18,23,14,4,12,22,1,6,2,10,13],"c":[1,8,3,10]},{"w":6,"v":[1,26,6,31,22,29,8,25,11,2,33,21,24,30,7,23,5,19],"c":[26,23,12,20]}],[{"w":3,"sol":[0,3,5,8],"stars":[3,5]},{"w":5,"sol":[0,5,7,12,14,19,17,22,24],"stars":[5,14]},{"w":5,"sol":[0,1,11,12,22,23,13,14,24],"stars":[1,22]},{"w":7,"sol":[0,7,9,16,14,21,23,30,28,35,37,44,46,39,41,48],"stars":[14,35]},{"w":7,"sol":[0,1,15,14,28,29,43,44,30,31,17,18,4,5,19,20,34,33,47,48],"stars":[14,4]}],[{"w":12,"sol":[0,1,5,6],"c":{"0":1,"1":1,"2":2,"3":1,"4":0,"5":0,"6":2,"7":3,"8":1,"9":0,"10":0,"11":1}},{"w":12,"sol":[0,1,4,9],"c":{"0":0,"1":1,"3":2,"4":0,"5":1,"8":0,"9":0,"10":2,"11":1}},{"w":12,"sol":[0,1,3,7],"c":{"3":1,"4":1,"5":1,"6":1,"9":2,"10":0,"11":0}},{"w":12,"sol":[1,2,6,11],"c":{"0":2,"3":2,"4":1,"5":1,"7":2,"10":0}},{"w":12,"sol":[0,4,8,10],"c":{"2":2,"4":1,"6":2,"10":2,"11":1}}],[{"w":3,"h":2,"sol":[[0,1],[2,5],[3,4]],"c":[[0,1,1]]},{"w":4,"h":3,"sol":[[0,1],[2,3],[4,5],[6,10],[7,11],[8,9]],"c":[[0,0,2],[0,2,1],[1,0,2]]},{"w":4,"h":4,"sol":[[0,4],[1,2],[3,7],[5,6],[8,12],[9,13],[10,11],[14,15]],"c":[[0,0,1],[2,0,2],[1,2,1],[1,0,0]]},{"w":5,"h":6,"sol":[[0,5],[1,2],[3,8],[4,9],[6,11],[7,12],[10,15],[13,18],[14,19],[16,21],[17,22],[20,25],[23,24],[26,27],[28,29]],"c":[[1,3,0],[1,1,2],[3,1,2],[3,3,1],[3,0,1],[0,1,1]]},{"w":6,"h":6,"sol":[[0,1],[2,3],[4,10],[5,11],[6,7],[8,9],[12,18],[13,14],[15,16],[17,23],[19,20],[21,22],[24,30],[25,31],[26,27],[28,34],[29,35],[32,33]],"c":[[4,4,2],[0,3,1],[3,2,1],[2,3,2],[0,1,0],[3,0,0],[2,2,0],[4,3,1]]}],[{"w":2,"v":[[0,2],[3,1],[1,3],[3,2]],"sol":[2,3,0,1],"c":[[1,0,0],[1,3,1],[0,2,2],[1,2,3],[1,1,4],[0,1,1],[0,0,3],[0,3,2]]},{"w":3,"v":[[7,5,8],[0,4,8,1],[6,5,1],[2,7,1,4]],"sol":[2,3,0,1],"c":[[1,5,3],[1,0,3],[0,0,3],[0,5,2],[1,1,2],[1,2,1],[0,1,3],[0,3,1]]},{"w":3,"v":[[6,2,7,3,4,1],[4,2,3,0,6],[3,8,1,7],[7,4,3,5,2]],"sol":[3,0,1,2],"c":[[0,0,3],[1,4,3],[1,5,2],[0,4,5],[1,1,3]]},{"w":4,"v":[[2,6,4,10],[11,1,0,6,5,2],[15,12,1,9,8,10],[14,8,0,9]],"sol":[3,2,1,0],"c":[[1,4,3],[0,2,2],[0,1,4],[1,3,1]]},{"w":5,"v":[[16,14,12,3,4,6,15,23,18],[7,2,4,16,22,14,5,20],[0,17,20,16,19,4,10,23,24],[20,3,24,10,22]],"sol":[3,2,0,1],"c":[[1,5,5],[1,2,3],[0,1,4]]}],[{"w":3,"sol":[2,3,7],"c":[1,2,3,7,8],"v":[[1,1,1],[1,1,1]]},{"w":3,"sol":[0,1,3,5,6],"c":[0,1,2,3,5,6,7],"v":[[2,2,1],[3,1,1]]},{"w":4,"sol":[0,2,4,6,7,8,13],"c":[0,1,2,3,4,6,7,8,10,11,13,14],"v":[[2,3,1,1],[3,1,2,1]]},{"w":5,"sol":[0,2,4,7,10,12,14,16,17,20,23,24],"c":[0,2,4,6,7,10,11,12,13,14,15,16,17,20,22,23,24],"v":[[3,1,3,2,3],[3,1,4,1,3]]},{"w":6,"sol":[0,1,6,7,10,12,14,15,17,21,23,26,28,29,30,31,33,35],"c":[0,1,3,4,5,6,7,10,11,12,13,14,15,17,18,20,21,23,25,26,28,29,30,31,32,33,35],"v":[[2,3,4,2,3,4],[4,3,2,3,2,4]]}],[{"w":6,"c":[0,1,1],"g":[2,11,16],"sol":[2,7,12,3,11,16]},{"w":6,"c":[2,2,0],"g":[13,9],"sol":[2,6,13,5,9,16]},{"w":8,"c":[0,2,1,1],"g":[12,0,19],"sol":[0,9,19,26,7,12,21,30]},{"w":10,"c":[0,1,2,4,1],"g":[27,15,34,20],"sol":[1,13,20,34,42,8,15,27,39,46]},{"w":12,"c":[4,1,2,4,4,1],"g":[11,22,32,43],"sol":[4,14,29,36,49,63,11,22,32,43,54,69]}],[{"w":3,"c":{"6":2,"7":0},"sol":[0,4,8]},{"w":4,"c":{"12":3,"13":3},"sol":[1,4,10,15]},{"w":5,"c":{"1":0,"8":3,"10":3},"sol":[2,6,14,15,23]},{"w":6,"c":{"3":5,"23":4,"25":5},"sol":[1,8,17,18,28,33]},{"w":7,"c":{"12":3,"18":5,"20":6,"25":5,"28":4},"sol":[2,10,15,21,33,41,46]}],[{"w":3,"sol":[0,3,6,7,8],"v":[0,0,0,0,0,0,1,1,1]},{"w":4,"sol":[0,4,8,9,5,6,10,14,15],"v":[0,0,1,1,0,1,0,0,1,0,0,0,1,0,1,0]},{"w":5,"sol":[0,1,2,7,6,5,10,11,16,17,12,13,14,19,24],"v":[1,1,0,1,1,0,1,1,1,1,1,0,1,1,0,1,1,0,0,0,1,0,0,1,1]},{"w":6,"sol":[0,6,7,8,9,10,16,15,14,13,19,20,21,27,33,34,28,22,23,29,35],"v":[0,1,1,0,0,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,0,1,0,1,0,0,0,0,0,0,0,0,1,0,1]},{"w":7,"sol":[0,1,8,9,10,11,12,13,20,19,18,25,26,33,32,31,30,29,36,37,38,45,46,47,48],"v":[1,0,1,0,0,1,0,1,1,1,1,1,1,0,1,1,0,1,0,1,1,1,1,1,1,1,0,0,1,0,1,1,1,1,1,1,1,1,0,0,0,0,1,0,1,1,1,1,1]}],[{"w":3,"g":[0,2,5,6,3],"sol":[2,1,3,3,2,1,1,3,2],"c":[[0,1,5],[0,0,4]]},{"w":4,"g":[4,14,5,11,15,2,1,8,12],"sol":[1,3,4,2,3,1,2,4,4,2,1,3,2,4,3,1],"c":[[0,1,10],[1,0,10],[1,1,0],[2,1,10]]},{"w":4,"g":[5,0,13,4,2],"sol":[3,4,2,1,1,2,4,3,2,1,3,4,4,3,1,2],"c":[[2,0,10],[0,0,10],[2,1,0],[1,2,0]]},{"w":5,"g":[24,15,12,18,19,1,8,10,2,4],"sol":[5,2,1,3,4,3,1,5,4,2,1,3,4,2,5,2,4,3,5,1,4,5,2,1,3],"c":[[1,0,0],[2,3,3],[0,2,13],[2,0,10],[1,1,13],[1,2,7],[2,2,14]]},{"w":5,"g":[10,15,8,6,19],"sol":[2,4,5,3,1,5,2,4,1,3,3,5,1,4,2,1,3,2,5,4,4,1,3,2,5],"c":[[3,2,8],[0,3,0],[2,1,11],[3,1,3],[1,2,0],[3,0,7]]}],[{"w":4,"sol":[[0,1],[2,3]],"v":[3,4,2,1],"c":[3,7]},{"w":6,"sol":[[0,5],[1,2],[3,4]],"v":[4,5,1,6,2,3],"c":[6,7,8]},{"w":8,"sol":[[0,7],[1,6],[2,5],[3,4]],"v":[4,3,2,7,1,5,6,8],"c":[7,8,9,12]},{"w":10,"sol":[[0,9],[1,8],[2,7],[3,6],[4,5]],"v":[10,5,3,8,4,9,2,6,7,1],"c":[9,10,11,12,13]},{"w":12,"sol":[[0,11],[1,10],[2,9],[3,8],[4,7],[5,6]],"v":[4,12,1,5,7,11,2,10,6,9,3,8],"c":[10,11,12,13,15,17]}],[{"w":3,"g":[2,4,5,1],"c":[1,1,1,2,0,2],"sol":[0,0,1,1,0,0,0,0,1]},{"w":4,"g":[6,7,15,5,3],"c":[2,1,3,1,3,2,1,2],"sol":[1,1,0,1,0,0,1,1,1,0,1,0,0,1,1,1]},{"w":5,"g":[5,8,6,16,0,11,15],"c":[4,3,2,0,0,1,2,3,0,1],"sol":[1,0,1,0,1,0,1,0,0,1,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0]},{"w":6,"g":[14,15,24,35,6,27,10,33,5],"c":[5,3,2,1,0,2,4,1,2,0,2,1],"sol":[1,0,1,0,1,0,1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,1,1]},{"w":7,"g":[16,31,34,4,37,45,1,2,48,20,12,22],"c":[0,4,3,6,3,3,4,3,0,5,0,2,0,1],"sol":[0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,1,1,0,1,0,1,0,1,0,0,0,0,1,0,1,0,0,1,0,0,0,1,1,0,1,0,0,0,1]}],[{"w":3,"sol":[[0,6],[7,1],[2,8]]},{"w":4,"sol":[[8,1],[2,14],[7,3],[15,11],[13,12]]},{"w":5,"sol":[[2,0],[13,3],[4,24],[15,7],[23,18],[22,20]]},{"w":6,"sol":[[24,0],[13,2],[21,4],[5,17],[25,20],[35,23],[28,33],[32,30]]},{"w":7,"sol":[[22,0],[2,12],[6,20],[16,31],[18,25],[19,40],[27,48],[28,43],[32,39],[45,37],[47,46]]}],[{"w":3,"c":[2,2,1],"sol":[0,6,8,5]},{"w":4,"c":[1,1,2,1,1],"sol":[14,15,11,9,13,12]},{"w":5,"c":[1,1,1,1,1,1,1,2],"sol":[13,12,7,8,3,4,9,14,24]},{"w":6,"c":[3,2,2,1,1,1,1,1,1,1,2],"sol":[16,34,32,20,19,13,7,8,14,15,21,23]},{"w":7,"c":[2,1,3,2,4,1,1,1,1,1,1,1,4,1],"sol":[32,30,37,40,26,22,21,28,29,36,35,42,43,47,48]}],[{"w":3,"c":[[2,2],[2,1]],"sol":[[7,1],[3,2]]},{"w":4,"c":[[4,1],[5,5],[3,3],[4,3]],"sol":[[5,3],[14,11],[13,2],[15,1]]},{"w":5,"c":[[3,3],[6,4],[3,4],[1,4],[2,3],[2,5]],"sol":[[16,2],[18,8],[22,1],[21,0],[11,6],[15,12]]},{"w":6,"c":[[1,5],[5,6],[4,6],[5,4],[6,4],[4,3],[5,5],[2,5]],"sol":[[13,18],[8,33],[10,30],[7,22],[2,28],[3,19],[21,14],[0,32]]},{"w":7,"c":[[2,7],[3,8],[6,7],[6,10],[10,5],[4,7],[5,9],[11,6],[9,9],[4,2],[7,9]],"sol":[[37,14],[30,29],[45,10],[36,40],[13,32],[28,25],[24,44],[26,27],[41,31],[1,17],[22,48]]}],[{"w":2,"c":{"0":1,"1":1,"5":1,"7":1},"sol":[0,0,0,0]},{"w":3,"c":{"1":1,"4":1,"6":3,"8":1,"10":2,"12":1},"sol":[1,1,1,1,1,0,1,1,0]},{"w":4,"c":{"1":1,"3":2,"5":1,"6":2,"7":3,"8":1,"10":0,"12":2,"13":3,"16":2,"17":2,"18":2},"sol":[0,0,1,0,0,0,0,0,1,1,1,0,1,1,1,0]},{"w":5,"c":{"0":1,"3":0,"8":1,"9":3,"10":0,"13":3,"14":1,"15":2,"17":1,"20":3,"21":1,"22":2,"24":1,"28":2,"31":1,"32":1,"33":1,"35":1},"sol":[0,1,0,1,0,0,0,0,0,1,1,0,1,1,1,0,0,0,1,1,0,0,0,0,0]},{"w":6,"c":{"1":1,"5":1,"6":0,"7":1,"8":2,"9":3,"11":2,"14":0,"16":2,"17":1,"19":1,"24":2,"28":2,"30":3,"31":3,"32":1,"33":1,"36":2,"39":2,"40":2,"45":0,"46":1},"sol":[0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,1,0,1,1,0,0,1,0,0,0,1,0,0,0,1,0,1,1,0,0,1]}],[{"w":2,"g":[0,1,2],"c":[[0,2],[1,3],[0,1]],"v":[0,1,0,1],"sol":[0]},{"w":3,"g":[1,2,5,6,7],"c":[[1,4,7],[2,5,8],[6,7,8],[6,4,2],[7,5]],"v":[1,1,1,1,0,1,0,0,0],"sol":[1,3,4]},{"w":4,"g":[1,2,3,5,6,8,9,10],"c":[[1,5,9,13],[2,6,10,14],[3,7,11,15],[4,5,6,7],[8,9,10,11],[12,9,6,3],[13,10,7],[14,11]],"v":[1,1,0,0,0,0,1,0,1,1,1,0,1,0,0,0],"sol":[1,2,3,6]},{"w":5,"g":[0,1,2,4,5,6,7,9,10,12,13],"c":[[0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[4,9,14,19,24],[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[20,21,22,23,24],[20,16,12,8,4],[22,18,14],[23,19]],"v":[0,1,1,1,0,1,0,0,1,0,1,0,1,0,0,0,0,1,1,0,0,0,0,1,0],"sol":[0,5,6,7,8,10]},{"w":6,"g":[0,1,2,3,4,7,8,9,11,12,13,14,15,16],"c":[[0,6,12,18,24,30],[1,7,13,19,25,31],[2,8,14,20,26,32],[3,9,15,21,27,33],[4,10,16,22,28,34],[6,7,8,9,10,11],[12,13,14,15,16,17],[18,19,20,21,22,23],[30,31,32,33,34,35],[30,25,20,15,10,5],[31,26,21,16,11],[32,27,22,17],[33,28,23],[34,29]],"v":[0,0,0,0,0,1,0,0,0,0,0,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,0],"sol":[0,1,2,3,4,6,7,8]}],[{"w":3,"c":{"2":[4,2],"3":[6,1],"8":[4,0]},"sol":[0,1]},{"w":4,"c":{"0":[2,2],"3":[3,0],"5":[1,1],"13":[7,1],"14":[6,1]},"sol":[4,8,10]},{"w":5,"c":{"2":[2,1],"8":[4,1],"9":[3,0],"10":[0,0],"14":[4,0],"18":[4,2],"20":[6,2],"24":[5,1]},"sol":[0,7,15,16]},{"w":5,"c":{"0":[1,1],"1":[2,2],"10":[0,0],"15":[0,1],"16":[7,0],"18":[0,1],"20":[0,3]},"sol":[6,19,21,22,23]},{"w":6,"c":{"1":[1,2],"2":[1,1],"4":[2,2],"5":[2,1],"7":[0,2],"12":[2,0],"13":[1,2],"14":[1,0],"16":[2,1],"19":[0,0],"20":[1,2]},"sol":[9,10,15,27,29,34]}],[{"w":3,"z":[1,1,0,1,1,0,0,0,0],"sol":[[2,5],[0,3]],"g":[2]},{"w":4,"z":[0,0,0,0,0,1,1,2,1,1,1,2,2,2,2,2],"sol":[[0,4],[10,6],[12,13]],"g":[4]},{"w":5,"z":[4,4,4,1,1,3,3,2,2,1,0,3,2,2,1,0,3,3,2,1,0,0,0,0,1],"sol":[[22,23],[19,14],[8,7],[16,11],[0,1]],"g":[]},{"w":6,"z":[6,5,5,5,2,2,6,5,5,3,3,2,6,0,0,0,3,2,6,6,0,4,3,2,4,6,4,4,1,1,4,4,4,4,1,1],"sol":[[13,14],[34,35],[11,5],[16,22],[26,27],[2,3],[0,6]],"g":[27,34]},{"w":7,"z":[2,2,2,2,2,6,6,0,0,1,4,6,6,6,0,1,1,4,4,4,4,0,9,9,9,5,5,8,0,9,7,9,5,5,8,7,7,7,7,3,8,8,3,3,3,3,3,3,8],"sol":[[14,7],[16,9],[3,4],[42,43],[18,19],[32,33],[13,6],[37,38],[48,41],[29,22]],"g":[]}],[{"w":3,"g":[0,1,3,6],"q":{"0":1,"1":3,"3":2,"4":2},"sol":[0,1,1,0,0,1,1,1,0]},{"w":4,"g":[3,4,9,10,11,12],"q":{"0":1,"1":2,"2":2,"4":1,"5":1,"6":2,"8":2,"10":3},"sol":[1,0,1,0,0,0,1,0,1,0,0,1,0,1,1,1]},{"w":4,"g":[2,5,9,15],"q":{"0":2,"1":2,"2":2,"4":1,"5":1,"6":2,"8":3,"9":2,"10":2},"sol":[1,1,1,1,0,0,0,0,1,0,1,1,1,1,0,0]},{"w":5,"g":[5,8,18,20,22],"q":{"0":1,"1":1,"2":2,"3":1,"7":2,"8":2,"10":2,"11":3,"15":3,"17":3,"18":3},"sol":[1,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,1,1,0,1]},{"w":6,"g":[0,23,28,30],"q":{"1":3,"3":1,"4":1,"6":2,"7":1,"8":1,"10":3,"12":2,"13":2,"15":3,"16":3,"18":2,"19":2,"20":3,"24":2,"25":1,"26":2,"27":3,"28":1},"sol":[1,1,1,0,0,0,1,1,0,1,0,1,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,1,1,0,1,1,0,1,0,0]}]]
const order=["Mirror Line","Blackout","Ripple","Rigid Line","Beacon Run","Inflow","Underpass","Cascade","Offset","Misprint","Skip Turn","Pulse Ring","Seams","Quarter Turn","Overprint","Fold","Margin","Reverse","Core","Dial","Wave","Perforate","Stride","Halfway","Slantwise","Odd Tracks","Sight Line","Tandem","Split Vote"],sections=[[0,1,2,3,8,15,16,23,26,27],[4,5,6,10,12,17,21,22,24],[7,9,11,13,14,18,19,20,25,28]],sectionNames=["Posição|Position|Posición","Traços|Lines|Trazos","Padrões|Patterns|Patrones"],menuTitle="Seleção de jogos|Game selection|Selección de juegos"
const add=(name,rule,game)=>gallery.push({name,rule,game})
const fresh=()=>({moves:[],sel:[],hint:0,error:'',won:false})
function good(){state.error='';state.hint=0}
function play(x){m.push(x);good();state.sel=[]}
function bad(s){state.error=s;state.hint=0}
const pack=(b,g,h,reveal,act,win,msg='')=>({b,g,h,reveal,act,win,msg})
const ask='Dedução concluída. Tente o próximo nível ou use as setas para mudar de jogo.|Puzzle complete. Try the next level or use the arrows to switch games.|Deducción completa. Prueba el siguiente nivel o usa las flechas para cambiar de juego.'
const same=(i,j,w)=>Math.floor(i/w)===Math.floor(j/w)
const far=(i,j,w)=>Math.abs(i%w-j%w)+Math.abs(Math.floor(i/w)-Math.floor(j/w))
const adj=(i,w,h=w)=>[i-w,i-1,i+1,i+w].filter(j=>j>=0&&j<w*h&&far(i,j,w)===1)
const xy=(i,w,h=w)=>[(i%w+.5)/w,(Math.floor(i/w)+.5)/h]
const pct=x=>(100*x)+'%'
const flt=(x,y,b)=>tag(b,'float','left:'+x+';top:'+y)
const pLabel=(v,met,highlight=false)=>tag(v,'noteMark'+(met?' ok':'')+(highlight?' evidence':''))
const clue=(i)=>T('Pista|Clue|Pista')+' '+i
const spot=(i,w)=>T('Toque na|Tap|Toca la')+' '+loc(i,w)+'.'
const marks=(i,reason,hints=[])=>reveal&&i===reason?' aim':show&&hints.includes(i)?' light':''
const countLabel=(val,n)=>'<div class="legend">'+T('Marcados|Marked|Marcados')+' '+val+' / '+n+'</div>'
const ln=k=>T('linha|row|fila')+' '+(k+1),cn=k=>T('coluna|column|columna')+' '+(k+1)
const sum=x=>x.reduce((a,b)=>a+b,0)
function subsets(values,k){
 let result=[]
 function visit(from,set){if(set.length===k){result.push(set);return}
 for(let j=from;j<=values.length-k+set.length;j++)visit(j+1,set.concat(values[j]))}
 visit(0,[]);return result
}
function frameEdges(w,h,paths){
 return '<svg class="linework" aria-hidden="true">'+paths.map(([a,b])=>{let [x,y]=xy(a,w,h),[u,v]=xy(b,w,h);return '<line x1="'+pct(x)+'" y1="'+pct(y)+'" x2="'+pct(u)+'" y2="'+pct(v)+'" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'}).join('')+'</svg>'
}
const noMatch='Essa escolha impede que todas as pistas sejam atendidas. Use a dica para encontrar uma jogada obrigatória.|That choice would make some clues impossible. Try the hint to find a forced move.|Esa opción dejaría pistas sin cumplir. Usa la pista para encontrar una jugada obligatoria.'
const keys=(vals,k,word=false)=>row(vals.map((v,i)=>btn('p'+i,T(v),'chip'+(word?' text':'')+(reveal&&k===i?' aim':''),v==='━'?'Horizontal|Horizontal|Horizontal':v==='┃'?'Vertical|Vertical|Vertical':'')).join(''))




const aim=(i,n)=>reveal&&i===n?' aim':''
const section=(s,txt='')=>'<div class="smallboard">'+(txt?cap(txt):'')+s+'</div>'
const turn=(i,n,k=1)=>{while(k-->0)i=i%n*n+n-1-Math.floor(i/n);return i}
const pt=(i,w)=>[i%w,Math.floor(i/w)]
const delta=(a,b)=>Math.abs(a-b)
const X=(i,w)=>pct((i+.5)/w)
const marked=i=>m.includes(i)
const target=(v)=>T('Meta|Goal|Meta')+' '+v
const directions=(options,next,names=options)=>row(options.map((v,i)=>btn('p'+i,v,'chip'+aim(i,next),names[i])).join(''))
const phr=(i,w,value)=>loc(i,w)+' → '+value+'.'
const boxes=(w,h,fn,more='',size=272,style='')=>board(w,R(w*h,fn)+more,size,style)
const crossPin=(x,y,value,ok=false)=>flt(pct(x),pct(y),tag(value,'edge'+(ok?' lit':'')))
const rim=(w,h,row,col,met=()=>false)=>R(h,k=>flt('-17px',X(k,h),pLabel(row[k],met(k))))+R(w,k=>flt(X(k,w),'-17px',pLabel(col[k],met(h+k))))
const offsetStyle='margin:23px 0 0 23px;max-width:calc(100% - 28px)'
const miss='Essa escolha impede completar o tabuleiro. Confira as pistas que se cruzam nessa casa.|This choice would prevent a solution. Check the clues that meet at that cell.|Esta opción impide completar el tablero. Revisa las pistas que se cruzan en esa casilla.'
const select=i=>{state.sel=state.sel[0]===i?[]:[i];good()}
const sz=n=>[0,0,131,183,215,250,274,304,311][n]||307
const rack=(vals,k,cls)=>row(vals.map((v,i)=>btn('p'+i,v,'chip '+(cls||'')+aim(i,k))).join(''))
const pairName=(a,b,w)=>loc(a,w)+' ↔ '+loc(b,w)+'.'
const pairsOf=sol=>{
 const sel=state.sel[0],used=m.flat(),next=sol.find(t=>sel!=null?t.includes(sel):!used.includes(t[0])),n=next?.find(x=>x!==sel)
 const act=(a,i)=>{
  if(sel==null||sel===i)return select(i)
  if(next?.includes(i))return play([sel,i])
  bad('Essa ligação bloqueia outra dupla. Toque de novo na seleção para soltá-la.|That link blocks another pair. Tap the selected point again to release it.|Ese enlace bloquea otra pareja. Toca otra vez el punto elegido para soltarlo.')
 }
 return {sel,used,next,n,act,done:!next}
}
const pairGuide='Toque no outro ponto do par. Para trocar o primeiro, toque nele de novo.|Tap its partner. To change the first point, tap it again.|Toca su pareja. Para cambiar el primer punto, tócalo de nuevo.'
const edgeCounts=(w,h,pairs,r,c)=>pairs.filter(p=>p.every(i=>i%w>=c&&i%w<=c+1&&Math.floor(i/w)>=r&&Math.floor(i/w)<=r+1)).length
const angleName=k=>T(['superior esquerda|top left|superior izquierda','superior direita|top right|superior derecha','inferior esquerda|bottom left|inferior izquierda','inferior direita|bottom right|inferior derecha'][k])
const nextFree=(sol,g=[])=>sol.find(i=>!g.includes(i)&&!marked(i))
const dirSym=k=>tag('','direction','--deg:'+k+'deg')


function reduceChoices(n,values,known,relations){
 let pool=arr(n,i=>known(i)?[d.sol[i]]:values.slice()),note={},changed=true
 let order=[]
 for(let k=0;changed&&k<=n;k++){
  changed=false
  for(const rel of relations){
   const {ids,cases}=rel
   let allow=cases.filter(p=>p.every((x,j)=>pool[ids[j]].includes(x)))
   for(let j=0;j<ids.length;j++){
    const i=ids[j]
    if(pool[i].length===1)continue
    const rem=pool[i].filter(v=>allow.some(p=>v===p[j]))
    if(rem.length===pool[i].length)continue
    pool[i]=rem;changed=true
    if(rem.length===1){order.push(i);note[i]=rel}
   }
  }
 }
 const free=seq(n).filter(i=>!known(i)),pick=state.sel[0],suggest=order[0]??free.sort((x,y)=>pool[x].length-pool[y].length)[0]
 let id=pick!=null&&(!show||pool[pick].length===1)?pick:suggest
 return {id,info:note[id],free,pool}
}
const casesOf=(size,vals)=>size?casesOf(size-1,vals).flatMap(a=>vals.map(v=>a.concat(v))):[[]]
const uniqueValues=s=>s.filter(t=>s.filter(x=>x===t).length===1)
const keyTap=(id,values,hint)=>(a,j)=>{
 if(a==='c')return select(j)
 if(values[j]===d.sol[id])play(id)
 else bad(hint||miss)
}
const chooseMsg='Toque em outra casa livre para mudar a seleção ou responda na casa marcada.|Tap any open cell to change the selection or solve the marked one.|Toca otra casilla vacía para cambiar la selección o resuelve la marcada.'

add('Ripple','Encontre os pontos escondidos. Cada número mede a distância até o ponto mais próximo. Conte passos pelos lados, inclusive sobre números. Os × estão perto demais.|Find the hidden dots. Each number gives the distance to its nearest dot. Count steps along sides, even across clues. A × is too close.|Encuentra los puntos ocultos. Cada número mide la distancia al punto más cercano. Cuenta pasos por los lados, incluso sobre pistas. Las × están demasiado cerca.',()=>{
 const {w,c,sol}=d,cs=Object.keys(c).map(Number),hit=(i,j)=>far(i,j,w)===c[j],pool=seq(w*w).filter(i=>!(i in c)&&cs.every(j=>far(i,j,w)>=c[j])&&!m.includes(i)),need=sol.length-m.length
 const open=cs.filter(j=>!m.some(k=>hit(k,j)))
 let subset=[],n=-1,proof='',area=[]
 if(need){
  const options=subsets(pool,need)
  seek:for(let r=1;r<=open.length;r++)for(const g of subsets(open,r)){
   const possible=options.filter(p=>g.every(j=>p.some(i=>hit(i,j))))
   if(!possible.length)continue
   const f=pool.find(i=>possible.every(p=>p.includes(i)))
   if(f!==undefined){subset=g;n=f;break seek}
  }
  area=pool.filter(i=>subset.some(j=>hit(i,j)))
  if(subset.length===1){
   const j=subset[0]
   proof=clue(c[j])+' · '+loc(j,w)+'. '+T('Apenas uma casa permitida está à distância exata.|Only one allowed cell is exactly that far away.|Solo una casilla válida está a esa distancia exacta.')
  }else if(need===1)proof=T('Só falta um ponto. Encontre a casa que fica à distância exata de todas as pistas em destaque ao mesmo tempo.|Only one dot remains. Find the cell at the exact distance from every highlighted clue at once.|Solo falta un punto. Busca la casilla a la distancia exacta de todas las pistas marcadas a la vez.')
  else proof=T('Pontos que faltam|Dots left|Puntos que faltan')+' · '+need+'. '+T('Para alcançar todas as pistas em vermelho com esses pontos, uma casa é obrigatória em todas as combinações.|To cover the red clues with these dots, one cell is needed in every combination.|Para cubrir las pistas rojas con esos puntos, una casilla es necesaria en todas las combinaciones.')
 }
 const b=board(w,R(w*w,i=>{
  if(i in c)return box(i,w,pLabel(c[i],!open.includes(i),show&&subset.includes(i)),'halo',false)
  if(m.includes(i))return box(i,w,tag('','dot'),'',false)
  return box(i,w,pool.includes(i)?'':'×',(pool.includes(i)?'empty':'boardCross')+marks(i,n,area))
 }),w===3?217:w===6?288:265)+countLabel(m.length,sol.length)
 return pack(b,first?'O 1 do alto, no meio, só tem uma vizinha livre. Toque na casa central.|The top middle 1 has only one free neighbor. Tap the center cell.|El 1 central de arriba solo tiene una vecina libre. Toca el centro.':'Uma pista com fundo preenchido já tem um ponto na distância certa. Procure a próxima pista sem par.|A filled clue already has a dot at the right distance. Look for an unmet clue.|Una pista rellena ya tiene un punto a la distancia correcta. Busca una pista pendiente.',proof,spot(n,w),(a,i)=>{
  if(sol.includes(i))return play(i)
  const j=cs.find(t=>far(i,t,w)<c[t])
  if(j!==undefined)return bad(loc(j,w)+' · '+T('Distância mínima|Minimum distance|Distancia mínima')+' '+c[j]+'. '+T('Sua escolha fica a|Your choice is at|Tu elección queda a')+' '+far(i,j,w)+'.')
  bad(proof)
 },!need)
})
add('Rigid Line','Marque um ponto por coluna. No alto, o número entre duas colunas mede quantas linhas o caminho sobe ou desce. À esquerda está o total de pontos por linha. Evite as listras.|Mark one dot per column. Each top clue gives the vertical step between columns. Left clues count dots per row. Avoid striped cells.|Marca un punto por columna. Arriba se indica cuántas filas sube o baja el camino. A la izquierda está el total por fila. Evita las rayas.',()=>{
 const {w,h,d:gaps,count,blocks,sol}=d,rows=i=>Math.floor(i/w),num=r=>m.filter(i=>rows(i)===r).length
 const placed=seq(w).map(j=>m.find(i=>i%w===j)),paths=[],all=seq(w*h),available=all.filter(i=>!blocks.includes(i)&&placed[i%w]===undefined&&num(rows(i))<count[rows(i)])
 const cand=seq(w).map(j=>placed[j]!==undefined?[placed[j]]:available.filter(i=>i%w===j))
 let n=-1,why='',light=[],edge=-1
 for(let j=0;j<w;j++)if(placed[j]===undefined&&cand[j].length===1){
   n=cand[j][0];light=all.filter(i=>i%w===j)
   why=cn(j)+' · '+T('Com as listras e as linhas completas, só resta uma casa livre.|After stripes and full rows, only one cell remains.|Tras descartar las rayas y las filas completas, solo queda una casilla.');break
 }
 let progress=true
 while(n<0&&progress){
  progress=false
  scan:for(let j=0;j<gaps.length;j++)for(const [a,b] of [[j,j+1],[j+1,j]]){
   if(placed[a]!==undefined)continue
   const prev=cand[a];cand[a]=prev.filter(i=>cand[b].some(v=>Math.abs(rows(v)-rows(i))===gaps[j]))
   if(cand[a].length<prev.length)progress=true
   if(cand[a].length===1){
    n=cand[a][0];edge=j;light=all.filter(i=>[a,b].includes(i%w))
    why=cn(a)+' ↔ '+cn(b)+' · '+T('Desnível|Vertical gap|Desnivel')+' '+gaps[j]+'. '+T('Compare as alturas livres e descarte as que não têm par na outra coluna.|Compare free heights and eliminate those with no partner in the other column.|Compara las alturas libres y descarta las que no tienen pareja en la otra columna.')
    break scan
   }
  }
 }
 if(n<0&&m.length<w){
  const j=placed.findIndex(z=>z===undefined);n=sol[j];light=cand[j]
  why=cn(j)+' · '+T('Teste as alturas possíveis seguindo os saltos até a borda. Só uma respeita também os totais das linhas.|Follow each possible height to the edge. Only one path also matches the row totals.|Sigue las alturas posibles hasta el borde. Solo una respeta los totales de fila.')
 }
 for(let j=1;j<w;j++)if(placed[j]!=null&&placed[j-1]!=null)paths.push([placed[j-1],placed[j]])
 const b=board(w,R(w*h,i=>box(i,w,m.includes(i)?tag('','dot'):'',blocks.includes(i)?'hole':m.includes(i)?'':(!available.includes(i)?'halo':'empty')+marks(i,n,light),!m.includes(i)&&!blocks.includes(i)))+frameEdges(w,h,paths)+R(h,r=>flt('-17px',pct((r+.5)/h),pLabel(count[r],num(r)===count[r])))+R(w-1,j=>flt(pct((j+1)/w),'-18px',pLabel(gaps[j],placed[j]!=null&&placed[j+1]!=null,show&&edge===j))),w===4?226:w===5?250:308,'margin:24px 0 0 24px;max-width:calc(100% - 28px)')
 return pack(b,first?'Na última coluna, as duas casas de cima estão bloqueadas. Toque no canto inferior direito. O salto de 1 já indica a altura do ponto anterior.|The top two cells of the last column are blocked. Tap the bottom right. The step of 1 tells you where the previous dot goes.|Las dos casillas superiores de la última columna están bloqueadas. Toca la esquina inferior derecha. El salto de 1 ya indica la altura del punto anterior.':'Um salto de 1 liga linhas vizinhas. Confira também quantas vagas ainda há em cada linha.|A step of 1 connects neighboring rows. Check the remaining space in each row too.|Un salto de 1 conecta filas vecinas. Comprueba también las plazas que quedan en cada fila.',why,spot(n,w),(a,i)=>{
  const j=i%w
  if(placed[j]!=null)return bad('Essa coluna já tem um ponto.|This column already has a dot.|Esa columna ya tiene un punto.')
  if(num(rows(i))===count[rows(i)])return bad('A linha já atingiu seu total.|The row is full.|La fila ya está completa.')
  for(const k of [j-1,j+1])if(placed[k]!=null&&Math.abs(rows(placed[k])-rows(i))!==gaps[Math.min(j,k)])return bad(T('O salto exigido é|The required step is|El salto necesario es')+' '+gaps[Math.min(j,k)]+'.')
  if(sol[j]===i)play(i);else bad(why)
 },m.length===w)
})
function routes(level){
 const {w,h,c}=level,all=[],end=w*h-1
 function walk(p){
  const last=p.at(-1)
  if(last===end){all.push(p);return}
  for(const i of adj(last,w,h))if(!(i in c)&&!p.includes(i))walk([...p,i])
 }
 walk([0]);return all
}
const pathPool=data[4].map(routes)
add('Beacon Run','Ligue o círculo ao quadrado, pelos lados, sem repetir casas nem pisar em números. Cada pista conta quantas casas vizinhas por um lado fazem parte da rota, incluindo início e fim.|Connect the circle to the square along edges. Skip numbered cells and never revisit a cell. Clues count side neighbors on the route, including its endpoints.|Conecta el círculo al cuadrado por los lados. Evita los números y no repitas casillas. Las pistas cuentan vecinas de la ruta por un lado, incluidos inicio y fin.',()=>{
 const {w,h,c,sol}=d,end=w*h-1,p=[0,...m],tail=p.at(-1),n=sol[p.length],cs=Object.keys(c).map(Number),all=seq(w*h)
 const legal=adj(tail,w,h).filter(i=>!(i in c)&&!p.includes(i)),others=legal.filter(i=>i!==n)
 const near=(t,i)=>adj(i,w,h).filter(j=>t.includes(j)).length
 const reasons=k=>{
   const group=pathPool[N].filter(t=>p.every((a,j)=>a===t[j])&&t[p.length]===k)
   for(let z=0;z<=cs.length;z++)for(const s of subsets(cs,z))if(!group.some(t=>s.every(i=>near(t,i)===c[i])))return s
   return []
 }
 const test=others.map(i=>({i,keys:reasons(i)})),focus=[...new Set(test.flatMap(x=>x.keys))]
 const reject=t=>loc(t.i,w)+' · '+T(t.keys.length?'Seguindo por aqui, nenhuma continuação satisfaz|No continuation this way can satisfy|Desde aquí ninguna ruta cumple':'Por aqui não há saída até o fim.|There is no way to finish from here.|Desde aquí no hay salida hasta el final.')+(t.keys.length?' '+t.keys.map(i=>clue(c[i])+' ('+loc(i,w)+')').join(', ')+'.':'')
 const explain=!others.length?'Só uma vizinha livre é acessível pelo lado.|Only one free side neighbor remains.|Solo queda una vecina libre por un lado.':reject(test[0])
 const b=board(w,R(w*h,i=>{
  if(i in c)return box(i,w,pLabel(c[i],near([...new Set([...p,end])],i)===c[i],show&&focus.includes(i)),'halo',false)
  let v=p.includes(i)||i===end?tag('','dot'+(i===0?' start':i===end?' end':'')+(i===tail?' tail':'')):''
  return box(i,w,v,(p.includes(i)||i===end?'':legal.includes(i)?'pathcell':'empty')+marks(i,n),!p.includes(i))
 })+frameEdges(w,h,m.map((t,k)=>[p[k],t])),w===4?242:286)
 return pack(b,first?'O 1 de baixo exige que a rota passe logo acima dele, pois o canto é um beco sem saída. Comece descendo uma casa.|The lower 1 needs one neighbor on the route. The lower left is a dead end. Start down to pass above the 1.|El 1 de abajo necesita una vecina en la ruta. La esquina inferior izquierda no tiene salida. Baja primero para pasar por encima del 1.':'Toque ao lado da ponta do caminho. Pistas com fundo preenchido já têm todos os vizinhos necessários.|Tap next to the tip of the path. Filled clues already have all their neighbors.|Toca junto al extremo de la ruta. Las pistas rellenas ya tienen todas sus vecinas.',explain,spot(n,w),(a,i)=>{
  if(!legal.includes(i))return bad('Ande apenas uma casa na horizontal ou vertical.|Take just one horizontal or vertical step.|Avanza una casilla horizontal o vertical.')
  if(i===n)play(i)
  else bad(reject(test.find(t=>t.i===i)))
 },tail===end)
})



function flowGraph(level){
 const {w,h,channels}=level
 const graph=arr(w*h,()=>[])
 for(const [a,b] of channels){graph[a].push(b);graph[b].push(a)}
 return graph.map((list,i)=>[i-w,i+1,i+w,i-1].filter(j=>list.includes(j)))
}
function flowCheck(level,links){
 const {root,clues}=level
 let pending=0
 const distance=Array(links.length).fill(null),loops=new Set(),wrong=[]
 distance[root]=0
 for(let i=0;i<links.length;i++){
  if(i===root)continue
  if(links[i]===-1){pending++;continue}
  let j=i,path=[]
  while(j!==-1&&j!==root&&!path.includes(j)){
   path.push(j)
   j=links[j]
  }
  if(j===root){
   distance[i]=path.length
   if(i in clues&&clues[i]!==path.length)wrong.push(i)
  }else if(j!==-1)for(let k of path.slice(path.indexOf(j)))loops.add(k)
 }
 return {pending,distance,loops,wrong,valid:pending===0&&!loops.size&&!wrong.length}
}
const flowName=(i,w)=>String.fromCharCode(65+i%w)+(1+Math.floor(i/w))
const flowDir=(a,b,w)=>[a-w,a+1,a+w,a-1].indexOf(b)
const flowGlyph=['↑','→','↓','←']
const flowTools=['Ligar pontos|Link points|Unir puntos','Alternar seta|Cycle arrow|Alternar flecha','↑ Cima|↑ Up|↑ Arriba','→ Direita|→ Right|→ Derecha','↓ Baixo|↓ Down|↓ Abajo','← Esquerda|← Left|← Izquierda','Apagar seta|Erase arrow|Borrar flecha']
function flowAdvice(level,links,graph,report,sel){
 const {w,root,sol,clues}=level,code=i=>flowName(i,w)
 const suggest=(a,h,also=[])=>({a,b:sol[a],h,also})
 const wrong=seq(links.length).find(i=>links[i]>=0&&links[i]!==sol[i])
 if(sel!=null&&links[sel]===sol[sel])return {a:sel,b:sel,h:T('Essa seta já está correta. Toque na origem novamente para soltá-la.|That arrow is already correct. Tap the source again to release it.|Esa flecha ya es correcta. Vuelve a tocar el origen para soltarlo.'),also:[],deselect:true}
 if(sel!=null&&links[sel]!==-1||sel==null&&wrong!=null){
  const a=sel??[...report.loops].find(i=>links[i]!==sol[i])??wrong
  if(report.loops.has(a))return suggest(a,T('Seguindo a seta de|Following the arrow from|Si sigues la flecha de')+' '+code(a)+T(', você volta ao mesmo ponto. Mude a saída para romper o ciclo.| brings you back to that point. Reroute it to break the loop.| vuelves al mismo punto. Cambia la salida para romper el ciclo.'),[...report.loops])
  if(report.wrong.length){
   const j=report.wrong[0]
   return suggest(a,code(j)+' · '+T('A pista pede|The clue needs|La pista pide')+' '+clues[j]+T(' trechos e a rota tem | steps but the path has | tramos y la ruta tiene ')+report.distance[j]+'. '+T('Confira a saída de|Check the arrow at|Revisa la salida de')+' '+code(a)+'.',[j])
  }
  return suggest(a,code(a)+' · '+T('Este desvio impede completar todas as rotas. Experimente mudar a saída desse ponto.|This detour prevents a complete solution. Try changing this outgoing arrow.|Este desvío impide completar todas las rutas. Prueba otra salida de este punto.'))
 }
 const ready=i=>i!==root&&links[i]===-1&&(sel==null||i===sel)
 const numbered=Object.keys(clues).map(Number).sort((a,b)=>clues[a]-clues[b])
 for(const i of numbered)if(ready(i)&&clues[i]===1){
  return suggest(i,code(i)+' · '+T('A pista 1 precisa chegar ao 0 em um único trecho. Procure o canal direto.|A 1 must reach 0 in one step. Find the direct channel.|El 1 tiene que llegar al 0 en un solo tramo. Busca el canal directo.'))
 }
 for(let i=0;i<links.length;i++)if(ready(i)&&graph[i].length===1)return suggest(i,code(i)+' · '+T('Este ponto só tem um canal. A seta precisa sair por ele.|Only one channel touches this point. Its arrow must follow it.|Solo hay un canal en este punto. La flecha debe salir por él.'))
 for(const start of numbered){
  if(report.distance[start]!==null)continue
  const paths=[]
  function trace(path,left){
   let at=path.at(-1)
   if(at===root){if(!left)paths.push(path);return}
   if(!left||at in clues&&clues[at]!==left||far(at,root,w)>left)return
   for(const j of graph[at])if((links[at]<0||links[at]===j)&&!path.includes(j))trace(path.concat(j),left-1)
  }
  trace([start],clues[start])
  if(!paths.length)continue
  for(const a of paths[0].slice(0,-1)){
   if(!ready(a)||!paths.every(p=>p.includes(a)&&p[p.indexOf(a)+1]===sol[a]))continue
   if(paths.length===1)return suggest(a,code(start)+' · '+clues[start]+' '+T('trechos. Só uma rota mantém essa distância sem passar duas vezes pelo mesmo ponto. Confira|steps. Only one route fits without repeating a point. Check|tramos. Solo una ruta encaja sin repetir puntos. Revisa')+' '+code(a)+'.',[start])
   return suggest(a,code(start)+' · '+T('Todas as rotas de |All paths of |Todas las rutas de ')+clues[start]+T(' trechos usam a mesma saída de | steps share the same exit from | tramos usan la misma salida de ')+code(a)+'.',[start])
  }
 }
 for(let i=0;i<links.length;i++)if(ready(i)){
  const reachable=new Set([root]),todo=[root]
  while(todo.length){
   const t=todo.pop()
   for(const u of graph[t])if(u!==i&&!reachable.has(u)&&(links[u]===-1||links[u]===t)){reachable.add(u);todo.push(u)}
  }
  if(graph[i].filter(t=>reachable.has(t)).length===1)return suggest(i,code(i)+' · '+T('Só uma saída ainda chega ao 0 sem precisar voltar a este ponto.|Only one exit can still reach 0 without circling back here.|Solo una salida permite llegar al 0 sin volver aquí.'))
 }
 const a=links.findIndex((v,i)=>ready(i))
 return suggest(a,code(a)+' · '+T('Teste cada saída. Ao unir duas rotas, a distância que falta até o 0 deve ser a mesma para as duas a partir da junção.|Try each exit. Once two paths meet, they must share the same remaining distance to 0.|Prueba cada salida. Cuando dos rutas se unen, deben compartir la distancia que falta hasta el 0.'))
}

add('Inflow','Cada ponto, exceto o 0, precisa de uma seta de saída por um canal. Todas as rotas devem chegar ao 0. Elas podem se unir, mas não formar ciclos. Cada número indica a distância exata até o 0 em trechos.|Give every point except 0 one outgoing arrow along a channel. Every path must reach 0. Paths may merge but cannot loop. Each number gives the exact number of steps to 0.|Cada punto, salvo el 0, necesita una flecha de salida por un canal. Todas las rutas deben llegar al 0. Pueden unirse, pero no formar ciclos. Cada número indica la cantidad exacta de tramos hasta el 0.',()=>{
 const {w,h,root:sink,clues,sol}=d,size=w*h,graph=flowGraph(d),nodes=seq(size),tool=state.tool??1
 const latest=m.at(-1),links=latest?.links??Array(size).fill(-1),sel=state.sel[0],report=flowCheck(d,links),complete=report.valid
 const code=i=>flowName(i,w),direction=(a,b)=>flowGlyph[flowDir(a,b,w)],picked=sel!=null
 const tip=show&&!complete?flowAdvice(d,links,graph,report,sel):null
 const proposed=tip?(picked?tip.b:tip.a):-1
 const solutionShown=!!latest?.assisted
 const isIssue=i=>state.checked&&(report.loops.has(i)||report.wrong.includes(i))
 const field='<div class="graph flowMap'+(w===5?' tight':'')+'" style="--sz:'+([0,0,0,243,274,306][w])+'px;--n:'+w+';--node:'+(w===3?44:w===4?41:35)+'px">'+nodes.map(i=>{
  let strokes=''
  if(i<w)strokes+=tag(String.fromCharCode(65+i),'faxis x')
  if(i%w===0)strokes+=tag(1+Math.floor(i/w),'faxis y')
  for(const j of graph[i]){
   const sent=links[i]===j,back=links[j]===i
   if(!sent&&(back||i>j))continue
   const cls='edgepath'+(sent?' sentEdge':'')+(sent&&back?' twoway':'')
   const arrow=sent?tag('','flowArrow'):''
   strokes+=tag(arrow,cls,'transform:rotate('+(flowDir(i,j,w)*90-90)+'deg)')
  }
  const outlet=i===sink,num=clues[i],val=outlet?'0':num??tag('','seed')
  let cls='point'+(outlet?' flowSink':num!=null?' flowKnown':'')+(links[i]>=0?' sent':'')+(sel===i?' from':picked&&graph[sel].includes(i)?' reach':'')
  if(isIssue(i))cls+=' flowClash'
  if((tip&&(i===tip.a||tip.also.includes(i)))||(first&&tool<=1&&i===1))cls+=' witness'
  if(reveal&&proposed===i)cls+=' aim'
  const desc=code(i)+' · '+(outlet?T('Saída 0, fixa|Outlet 0, fixed|Salida 0, fija'):(num==null?T('Sem pista|No clue|Sin pista'):clue(num))+' · '+(links[i]<0?T('Sem seta|No arrow|Sin flecha'):T('Seta para|Arrow to|Flecha hacia')+' '+code(links[i])))
  return tag(strokes+btn('c'+i,val,cls,desc,'data-flow="'+i+'" aria-pressed="'+(i===sel)+'"'),'gpos')
 }).join('')+'</div>'
 const counts='<div class="flowCap">'+tag(T('Setas|Arrows|Flechas')+' '+(size-1-report.pending)+' / '+(size-1))+(state.failures&&!complete?tag(T('Verificações sem acerto|Failed checks|Comprobaciones fallidas')+' '+state.failures):'')+'</div>'
 const chooser='<label class="picker">'+T(flowTools[tool])+tag('','carat')+'<select class="cursor-interaction" data-flow-tool="1" aria-label="'+T('Modo de seta|Arrow tool|Modo de flecha')+'">'+[1,0,2,3,4,5,6].map(i=>'<option value="'+i+'"'+(tool===i?' selected':'')+'>'+T(flowTools[i])+'</option>').join('')+'</select></label>'
 const toolbar='<div class="flowDock">'+chooser+btn('p0',T('Conferir|Check|Comprobar'),'flowOp')+btn('p1','↷','flowOp redo','Refazer|Redo|Rehacer',state.future?.length?'':'disabled')+((state.failures||0)>=3?btn('p2',T('Ver solução|Show solution|Ver solución'),'flowOp answer'):'')+'</div>'
 const b=field+counts+(complete?'':toolbar)
 function verifyText(){
  if(report.loops.size)return T('Há um ciclo em |A loop passes through |Hay un ciclo en ')+[...report.loops].map(code).join(', ')+'. '+T('Mude uma das saídas para que o caminho siga até o 0.|Change one of those arrows to lead the path toward 0.|Cambia una de las salidas para que el camino avance hacia el 0.')
  if(report.wrong.length){
   const j=report.wrong[0]
   return code(j)+' · '+T('Distância pedida|Required distance|Distancia pedida')+' '+clues[j]+'. '+T('Distância atual|Current distance|Distancia actual')+' '+report.distance[j]+'.'
  }
  return T('Setas que faltam|Missing arrows|Flechas que faltan')+' · '+report.pending+'. '+T('Todo ponto, menos o 0, precisa de uma saída.|Each point except 0 needs an outgoing arrow.|Cada punto salvo el 0 necesita una salida.')
 }
 const cycleGuide=first?'Toque duas vezes no 1 em B1. A seta aponta primeiro para a direita e depois para o 0. De cada 4 até o 0, conte exatamente quatro trechos.|Tap the 1 at B1 twice. Its arrow points right first, then down to 0. Each 4 must reach 0 in exactly four steps.|Toca dos veces el 1 de B1. La flecha apunta primero a la derecha y luego hacia el 0. Cada 4 debe llegar al 0 en exactamente cuatro tramos.':!N&&m.length===1&&links[1]===2?'Toque em B1 mais uma vez para apontar a seta para baixo, até o 0.|Tap B1 once more to point its arrow down to 0.|Toca B1 otra vez para que la flecha apunte hacia abajo, al 0.':'Cada toque no mesmo círculo move a seta para o próximo canal em sentido horário. Depois do último, a seta some. Toque de novo para recomeçar.|Tap the same circle to move its arrow clockwise to the next channel. After the last one, the arrow disappears. Tap again to start over.|Cada toque en el mismo círculo mueve la flecha al siguiente canal en sentido horario. Después del último se borra. Toca otra vez para volver a empezar.'
 const guide=picked?code(sel)+' · '+T('Toque em um vizinho ligado por canal. Toque na origem de novo para cancelar.|Tap a neighbor connected by a channel. Tap the source again to cancel.|Toca un vecino conectado por un canal. Toca de nuevo el origen para cancelar.'):tool===1?cycleGuide:tool===6?'Toque na origem da seta que quer apagar.|Tap the point where the arrow starts to erase it.|Toca el origen de la flecha que quieres borrar.':tool?T('Toque em um ponto que tenha canal nesta direção|Tap a point with a channel in this direction|Toca un punto con un canal en esta dirección')+' '+flowGlyph[tool-2]+'.':first?'Toque no 1 em B1 e depois no 0 em B2. Essa rota tem um trecho. As duas pistas 4 exigem caminhos mais longos.|Tap 1 at B1, then 0 at B2. That route takes one step. Both 4s need longer paths.|Toca el 1 de B1 y luego el 0 de B2. Esa ruta tiene un tramo. Los dos 4 requieren caminos más largos.':!report.pending?'Todas as setas foram colocadas. Confira os caminhos ou toque na origem para mudar uma seta.|All arrows are placed. Check the routes or tap a source to redirect its arrow.|Ya están todas las flechas. Comprueba las rutas o toca un origen para cambiar su flecha.':'Toque na origem e depois em um vizinho para criar ou mudar uma seta. Os números permanecem fixos.|Tap a source and then a neighbor to set or change its arrow. Clue numbers stay fixed.|Toca el origen y luego un vecino para poner o cambiar una flecha. Los números de las pistas son fijos.'
 let shown=''
 if(tip){
  const ring=graph[tip.a].concat(-1)
  const taps=(ring.indexOf(tip.b)-ring.indexOf(links[tip.a])+ring.length)%ring.length
  shown=code(tip.a)+' '+direction(tip.a,tip.b)+' '+code(tip.b)+' · '+T('Toques em |Taps on |Toques en ')+code(tip.a)+' × '+taps
 }
 function commit(next,assisted=false){
  if(next.every((t,k)=>links[k]===t)){state.sel=[];good();return}
  state.future=[];state.checked=false;play({links:next,assisted})
 }
 const blocked='Não há canal nessa direção. Escolha um vizinho conectado.|No channel runs that way. Choose a connected neighbor.|No hay canal en esa dirección. Elige un vecino conectado.'
 const act=(a,i)=>{
  state.checked=false
  if(a==='p'){
   if(i===0){
    state.sel=[];state.failures=(state.failures||0)+1;state.checked=true;bad(verifyText())
   }else if(i===1&&state.future?.length){state.sel=[];play(state.future.pop())}
   else if(i===2&&state.failures>=3)commit(sol.slice(),true)
   return
  }
  if(a!=='c'||!nodes.includes(i))return
  if(!picked&&i===sink)return bad('O 0 é fixo e não tem seta de saída.|The outlet 0 is fixed and has no outgoing arrow.|El 0 es fijo y no tiene flecha de salida.')
  if(!tool&&(!picked||i===sel)){state.sel=picked?[]:[i];good();return}
  const source=picked?sel:i,allowed=graph[source]
  let to=i
  if(tool===1){const cycle=allowed.concat(-1);to=cycle[(cycle.indexOf(links[i])+1)%cycle.length]}
  else if(tool===6)to=-1
  else if(tool>=2)to=i+[-w,1,w,-1][tool-2]
  if(to!==-1&&!allowed.includes(to)||to===-1&&tool!==1&&tool!==6)return bad(blocked)
  const next=links.slice();next[source]=to
  commit(next)
 }
 return pack(b,guide,tip?.h||guide,shown,act,complete,solutionShown?'Solução exibida. Desfaça para retomar sua tentativa.|Solution shown. Undo to return to your attempt.|Solución mostrada. Deshaz para retomar tu intento.':'Todas as rotas chegam ao 0 e as distâncias conferem.|All paths reach 0 and every distance matches.|Todas las rutas llegan al 0 y coinciden las distancias.')
})
const indexMap=()=>Object.fromEntries(m)
function forcedHint(reason,where,choice,w){return loc(where,w)+' → '+choice+'. '+T(reason)}
add('Underpass','Complete as casas vazias com um traço horizontal ou vertical. Cada número conta as pontas de traços que chegam a ele pelos lados.|Fill the empty cells with horizontal or vertical strokes. A number counts stroke ends pointing at it from neighboring cells.|Completa las casillas vacías con rayas horizontales o verticales. Cada número cuenta los extremos que le llegan por los lados.',()=>{
 const {w,h,c,sol}=d,fixed=indexMap(),cs=Object.keys(c).map(Number)
 const clues=cs.map(j=>{
  let cells=adj(j,w,h),free=cells.filter(i=>!(i in fixed)),need=c[j]-cells.filter(i=>fixed[i]===+(!same(i,j,w))).length
  return {j,cells,free,need}
 })
 const forced=clues.filter(x=>x.free.length&&(x.need===0||x.free.length===x.need)),picked=state.sel[0],manual=forced.find(x=>x.free.includes(picked)),q=manual??forced[0]
 const n=manual?picked:show?q?.free[0]:(picked??q?.free[0]),t=sol[n]
 const why=q?loc(q.j,w)+' · '+T(q.need===0?'Nenhuma outra ponta pode tocar essa pista. O traço precisa passar de lado.|No more ends may touch this clue. The next stroke must run alongside it.|Ningún extremo más puede tocar esta pista. La raya debe pasar de lado.':'O número de pontas que faltam é igual ao de vizinhas vazias. Todas precisam apontar para a pista.|There are as many missing ends as blank neighbors. All must point to the clue.|Hay tantos extremos pendientes como vecinas vacías. Todas deben apuntar a la pista.'):''
 const b=board(w,R(w*h,i=>{
  const o=clues.find(p=>p.j===i)
  if(o)return box(i,w,pLabel(c[i],o.need===0&&o.free.length===0,show&&o===q),'halo',false)
  return box(i,w,i in fixed?tag('','beam'+(fixed[i]?' vert':'')):i===n?'?':'',i===n?'chosenCell':show&&q?.free.includes(i)?'light':i in fixed?'':'empty',N>0&&!(i in fixed))
 }),w===3?198:w===4?226:w===5?256:306)+(q?keys(['━','┃'],t):'')
 return pack(b,first?'O zero no canto inferior esquerdo não pode receber nenhuma ponta. O traço logo acima dele precisa ficar na horizontal.|The lower-left zero forbids a stroke above it from pointing down. Use a horizontal stroke.|El cero inferior izquierdo impide que la raya de arriba apunte hacia abajo. Usa una raya horizontal.':'Escolha a orientação para a casa marcada. Um único traço pode tocar dois números.|Choose a direction for the marked cell. A single stroke can touch two numbers.|Elige la orientación de la casilla marcada. Una sola raya puede tocar dos números.',why,forcedHint('',n,t?'┃':'━',w),(a,i)=>i===t?play([n,i]):bad(manual||picked==null||show?why:noMatch),m.length===Object.keys(sol).length)
})


add('Mirror Line','Complete o reflexo dos pontos em relação à linha vermelha. Cada par fica à mesma distância do eixo, um de cada lado.|Reflect every dark dot across the red line. Partners sit the same distance from the line, on opposite sides.|Refleja cada punto respecto a la línea roja. Cada pareja queda a la misma distancia del eje, en lados opuestos.',()=>{
 const {w,g,sol,axis}=d,n=nextFree(sol),from=g[sol.indexOf(n)]
 const b=boxes(w,w,i=>box(i,w,g.includes(i)||marked(i)?symbol(0):'',(g.includes(i)?'fixed':marked(i)?'filled':'empty')+marks(i,n,[from])+((first&&i===from)?' light':''),!g.includes(i)&&!marked(i)),tag('','hatch '+axis),sz(w))+countLabel(m.length,sol.length)
 let why=axis==='v'?'Mantenha a linha e inverta a coluna. A primeira vira a última.|Stay in the same row and reverse the column. First becomes last.|Conserva la fila e invierte la columna. La primera pasa a ser la última.':axis==='h'?'Mantenha a coluna. Conte as linhas a partir da borda oposta.|Stay in the same column and count rows from the opposite edge.|Conserva la columna y cuenta las filas desde el borde opuesto.':axis==='d'?'Troque o número da linha pelo da coluna. A distância até o eixo se conserva.|Swap the row and column numbers. The distance to the line stays the same.|Intercambia el número de fila por el de columna. Se conserva la distancia al eje.':'Troque linha e coluna. Depois conte a partir de baixo e da direita.|Swap row and column, then count from the bottom and right.|Intercambia fila y columna. Luego cuenta desde abajo y desde la derecha.'
 return pack(b,first?'O ponto do canto superior esquerdo se reflete no canto superior direito. Toque ali.|The upper-left dot reflects to the upper-right corner. Tap there.|El punto de arriba a la izquierda se refleja arriba a la derecha. Toca allí.':'Procure os pontos escuros que ainda estão sem par.|Look for dark dots without a partner.|Busca los puntos oscuros que aún no tienen pareja.',why,phr(from,w,loc(n,w)),(a,i)=>sol.includes(i)?play(i):bad(why),n==null)
})
add('Blackout','Sobreponha as duas grades de cima. Dois pontos na mesma casa se apagam. Na grade de baixo, marque só os pontos que sobraram.|Overlay the two top grids. Two dots in the same cell cancel out. Mark the surviving dots in the bottom grid.|Superpón las dos cuadrículas superiores. Dos puntos en la misma casilla se anulan. Marca solo los que quedan en la cuadrícula inferior.',()=>{
 const {w,sol,v}=d,n=nextFree(sol)
 const b='<div class="printrow">'+v.map(s=>section(boxes(w,w,i=>box(i,w,s.includes(i)?symbol(0):'',show&&i===n?'focused':'',false),'',116))).join('+')+'</div>'+boxes(w,w,i=>box(i,w,marked(i)?symbol(0):'',(marked(i)?'filled':'empty')+aim(i,n),!marked(i)),'',sz(w))+countLabel(m.length,sol.length)
 const twice='Dois pontos na mesma casa se anulam.|Two dots in the same cell cancel out.|Dos puntos en la misma casilla se anulan.'
 return pack(b,first?'No alto à esquerda há só um ponto. Marque esse canto. Na casa ao lado, os dois se anulam.|Only one print has a top-left dot. Mark that corner. The next cell has two, so leave it blank.|Solo hay un punto arriba a la izquierda. Marca esa esquina. En la siguiente casilla los dos se anulan.':'Compare uma linha por vez, sempre na mesma posição das duas grades.|Compare one row at a time, checking matching positions.|Compara una fila a la vez en ambas cuadrículas.',T('Compare as casas destacadas. Só uma tem um ponto.|Compare the two marked cells. Only one contains a dot.|Compara las dos casillas marcadas. Solo una tiene un punto.'),spot(n,w),(a,i)=>sol.includes(i)?play(i):bad(v[0].includes(i)?twice:'As duas casas estão vazias.|Both cells are empty.|Ambas casillas están vacías.'),n==null)
})
add('Misprint',"Uma mesma figura foi impressa em quatro ângulos. Cada cópia perdeu ou ganhou um ponto. Toque no erro de cada uma.|One pattern was printed at four angles. Each copy gained or lost one dot. Tap each misprint.|Una figura se imprimió en cuatro ángulos. Cada copia ganó o perdió un punto. Toca el error en cada una.",()=>{
 const {w,c,v}=d,flat=!!state.flip,expanded=state.zoom!=null,rem=expanded?state.zoom:seq(4).find(i=>!marked(i)),num=w*w
 const b='<div class="'+(expanded?'expanded':'twins')+'">'+R(4,j=>{
 if(expanded&&state.zoom!==j)return ''
 const ang=flat?0:j,err=turn(c[j],w,ang),printed=v.map(i=>turn(i,w,ang))
 return section(boxes(w,w,i=>{
  const dot=printed.includes(i)!==(err===i)
  const cls=(marked(j)&&i===err?'tick':dot?'':'empty')+aim(j*num+i,rem*num+turn(c[rem],w,flat?0:rem))
  return marked(j)?tag(dot?symbol(0):'','box '+cls):btn('c'+(j*num+i),dot?symbol(0):'','box '+cls,j*90+'° · '+loc(i,w)+' · '+(dot?symName(0):T('vazio|empty|vacío')))
 },'',expanded?272:145),N>1&&!marked(j)?btn('z'+j,(expanded?T('Ver todas|Show all|Ver todas'):T('Ampliar|Enlarge|Ampliar'))+' '+j*90+'°'+(flat&&j?' → 0°':''),'zoom'):j*90+'°'+(flat&&j?' → 0°':''))
 })+'</div>'+row(btn('flip',T(flat?'Restaurar giros|Restore rotations|Restaurar giros':'Alinhar cópias|Align copies|Alinear copias'),'miniText'))
 const why='Alinhe as cópias. Na mesma posição, três concordam e uma destoa. O erro também pode ser uma casa vazia.|Align the prints. At a given position, three agree and one differs. A blank cell can be the error too.|Alinea las copias. En una posición, tres coinciden y una difiere. El error también puede ser una casilla vacía.'
 return pack(b,first?'Toque em “Alinhar cópias”. Compare o mesmo canto nas quatro figuras e toque na exceção.|Tap “Align copies”. Compare the same corner on each print and tap the odd one out.|Toca “Alinear copias”. Compara la misma esquina en las cuatro figuras y toca la excepción.':why,rem*90+'° · '+T(v.includes(c[rem])?'Procure uma ausência.|Find a missing dot.|Busca un punto que falta.':'Procure um ponto extra.|Find an extra dot.|Busca un punto de más.'),rem*90+'° · '+spot(turn(c[rem],w,flat?0:rem),w),(a,i)=>{
  if(a==='z'){state.zoom=expanded?null:i;return good()}
  if(a==='f'){state.flip=!state.flip;return good()}
  let j=Math.floor(i/num)
  if(i%num===turn(c[j],w,flat?0:j)){state.zoom=null;play(j)}else bad(why)
 },m.length===4)
})
add('Quarter Turn',"Cada toque gira uma peça 90° à direita. Use 0°, 90°, 180° e 270° uma vez cada. As pistas contam os pontos da linha ou coluna inteira.|Tap a tile for a 90° clockwise turn. Use 0°, 90°, 180° and 270° once each. Clues count dots in a full row or column.|Cada toque gira una pieza 90° a la derecha. Usa 0°, 90°, 180° y 270° una vez cada uno. Las pistas cuentan los puntos de la fila o columna completa.",()=>{
 const {w,v,c,sol}=d,rot=arr(4,i=>m.filter(x=>x===i).length%4),p=v.map((a,j)=>a.map(t=>turn(t,w,rot[j]))),n=rot.findIndex((v,i)=>v!==sol[i])
 const cells=p.flatMap((a,j)=>a.map(t=>[Math.floor(t/w)+Math.floor(j/2)*w,t%w+j%2*w]))
 const dotgrid='<div class="checker">'+R(4,j=>btn('c'+j,section(boxes(w,w,i=>box(i,w,p[j].includes(i)?symbol(0):'','',false),'',160)),aim(j,n),angleName(j)+' · '+rot[j]*90+'°'))+c.map(([a,i,x])=>flt(a?X(i,2*w):'-16px',a?'-16px':X(i,2*w),pLabel(x,cells.filter(t=>t[a]===i).length===x))).join('')+'</div>'
 const b=dotgrid+'<div class="degree keypad">'+R(4,j=>btn('q'+j,['↖','↗','↙','↘'][j]+' '+rot[j]*90+'°',rot.filter(v=>v===rot[j]).length>1?'duplicate':'',angleName(j)+' '+rot[j]*90+'°'))+'</div>'
 return pack(b,first?'Toque numa peça. O número abaixo mostra o giro acumulado. Uma pista preenchida já bate.|Tap a tile. Its angle appears below. Filled clues already match.|Toca una pieza. El número inferior muestra el giro acumulado. Las pistas rellenas ya coinciden.':'Os ângulos em destaque se repetem. Cada peça deve terminar em um ângulo diferente.|Highlighted angles are repeated. Each tile must finish at a different angle.|Los ángulos marcados se repiten. Cada pieza debe terminar en un ángulo distinto.',angleName(n)+' · '+T('Ao girar, as linhas viram colunas. Conte as duas peças que dividem a pista.|A turn makes rows into columns. Count both tiles that share the clue.|Al girar, las filas se vuelven columnas. Cuenta las dos piezas que comparten la pista.'),angleName(n)+' → '+sol[n]*90+'°.',(a,i)=>play(i),n<0)
})
add('Overprint','Reconstrua o original pelos totais das linhas e colunas. A impressão combina o original e uma cópia girada 90° à direita. Sobreposições viram um só ponto.|Rebuild the original using its row and column totals. The print combines it with a copy turned 90° clockwise. Overlapping dots count as one.|Reconstruye el original con los totales de filas y columnas. La impresión lo combina con una copia girada 90° a la derecha. Los puntos superpuestos cuentan como uno.',()=>{
 const {w,c,sol,v}=d,n=nextFree(sol),out=new Set(m.flatMap(x=>[x,turn(x,w)]))
 const print=section(boxes(w,w,i=>box(i,w,c.includes(i)?symbol(out.has(i)?0:4):'',(out.has(i)?'filled':'')+(show&&[n,turn(n,w)].includes(i)?' focused':''),false),'',w<=4?105:132),'Impressão|Print|Impresión')
 const original=boxes(w,w,i=>box(i,w,marked(i)?symbol(0):'',(marked(i)?'filled':'empty')+aim(i,n),!marked(i)),rim(w,w,...v,k=>m.filter(t=>k<w?Math.floor(t/w)===k:t%w===k-w).length===v[+(k>=w)][k%w]),sz(w),offsetStyle)
 return pack(print+original,first?'Marque um ponto na grade de baixo. Ele e a cópia girada devem preencher círculos na impressão acima.|Place a dot below. It and its rotated copy must land in circles in the print above.|Marca un punto abajo. El punto y su copia girada deben caer en círculos de la impresión superior.':'Os círculos vazios ainda precisam de tinta. Confira também os totais da grade de baixo.|Empty rings still need ink. Check the totals on the lower grid too.|Los círculos vacíos todavía necesitan tinta. Comprueba también los totales inferiores.','Um ponto no canto superior esquerdo também imprime no superior direito. Aplique esse giro aos círculos destacados.|A top-left dot also prints at top right. Apply that turn to the highlighted circles.|Un punto arriba a la izquierda también se imprime arriba a la derecha. Aplica el giro a los círculos marcados.',phr(n,w,loc(turn(n,w),w)),(a,i)=>sol.includes(i)?play(i):bad(!c.includes(i)||!c.includes(turn(i,w))?'O ponto ou a cópia cairia fora do desenho.|The dot or its copy would fall outside the design.|El punto o su copia quedaría fuera del dibujo.':miss),n===undefined)
})


function placement(mode){
 const {w,sol,c,g=[]}=d,set=[...g,...m],fold=mode===2,margin=mode===1,h=fold?w/2:w
 const side=state.zoom??0,focus=fold&&side>0
 const n=first&&fold?3:first&&margin?4:focus?sol.find(j=>!set.includes(j)&&Math.floor(j%w/h)===side-1)??nextFree(sol,g):nextFree(sol,g)
 const y=i=>Math.floor(i/w),x=i=>i%w,axis=i=>Math.abs(x(i)-(w-1)/2)-.5
 const sameHalf=(i,j)=>!fold||Math.floor(x(i)/h)===Math.floor(x(j)/h)
 const hasR=i=>set.some(j=>y(j)===i),hasC=i=>set.some(j=>x(j)===i)
 const edges=margin?'':fold?R(h,i=>flt('calc(100% + 16px)',X(i,h),pLabel(c[i],set.filter(j=>y(j)===i).length===2,show&&i===y(n))))+tag('','hatch '+(focus?(side===1?'endFold':'startFold'):'v')):R(w-1,i=>flt('-17px',pct((i+1)/w),pLabel(c[0][i],hasR(i)&&hasR(i+1)))+flt(pct((i+1)/w),'-17px',pLabel(c[1][i],hasC(i)&&hasC(i+1))))
 let b=boxes(focus?h:w,h,j=>{
  const i=focus?Math.floor(j/h)*w+j%h+h*(side-1):j
  if(margin&&i in c)return box(i,w,pLabel(c[i],hasR(y(i))&&hasC(x(i)),show&&(y(i)===y(n)||x(i)===x(n))),'halo',false)
  return box(i,w,set.includes(i)?symbol(0):'',(g.includes(i)?'fixed':marked(i)?'filled':'empty')+aim(i,n),!set.includes(i))
 },edges,fold?Math.min(310,w*42):sz(w),fold?'margin-right:24px;max-width:calc(100% - 27px)':margin?'':offsetStyle)
 if(fold&&N>1)b=row([T("Inteiro|Full|Todo"),T("Esquerda|Left|Izquierda"),T("Direita|Right|Derecha")].map((v,i)=>btn("z"+i,v,"zoom"+(i===side?" chosen":""),"",'aria-pressed="'+(i===side)+'"')).join(""))+b
 if(fold)b+=section(boxes(h,h,i=>{let num=set.filter(j=>y(j)===Math.floor(i/h)&&axis(j)===i%h).length;return box(i,h,num===2?'◎':num?symbol(0):'','',false)},'',Math.min(150,30*h)),'Após a dobra|After folding|Tras el pliegue')
 const start=['O ponto da segunda linha está na coluna 1. A pista 2 à esquerda pede um salto de duas colunas. Marque o canto superior direito.|The second row has a dot in column 1. The left 2 asks for a two-column jump. Mark the top-right corner.|La segunda fila tiene un punto en la columna 1. El 2 izquierdo pide un salto de dos columnas. Marca la esquina superior derecha.','O zero de baixo exige dois vizinhos imediatos. Acima dele, o ponto só pode estar no centro da grade.|The bottom zero needs two immediate neighbors. The dot above it has to be in the center.|El cero inferior necesita dos vecinos inmediatos. El punto de arriba tiene que ir en el centro.','Na primeira linha, 0 significa que os pontos se sobrepõem. Marque a casa ao lado da dobra, na metade direita.|In row 1, 0 means both dots overlap. Mark the cell next to the fold on the right.|En la primera fila, el 0 indica que los puntos se superponen. Marca la casilla junto al pliegue a la derecha.']
 const hint=['Uma distância de 1 significa posições vizinhas. Comece pelos saltos maiores, que têm menos combinações.|A gap of 1 means adjacent positions. Start with large jumps, which have fewer options.|Una distancia de 1 indica posiciones vecinas. Empieza por los saltos mayores, con menos opciones.','Desconte as duas pontas de cada intervalo. Se o ponto estiver ao lado da pista, ele contribui com zero.|Count only cells strictly between the clue and each dot. A dot right beside the clue contributes zero.|Cuenta solo las casillas entre la pista y cada punto. Un punto contiguo aporta cero.','Conte a partir da dobra, de zero até a borda. A diferença entre as duas posições deve ser a pista da linha.|Count from the fold starting at zero. The two positions must differ by the row clue.|Cuenta desde el pliegue a partir de cero. La diferencia de posiciones debe ser la pista de la fila.'][mode]
 const msg=fold?'A grade menor mostra a dobra. Um anel duplo vale dois pontos na mesma posição.|The smaller grid shows the fold. A double ring means two dots coincide.|La cuadrícula pequeña muestra el pliegue. Un anillo doble son dos puntos superpuestos.':'Cada ponto elimina as demais casas da própria linha e coluna.|Each dot rules out the rest of its row and column.|Cada punto descarta las demás casillas de su fila y columna.'
 return pack(b,first?start[mode]:msg,ln(y(n))+' · '+T(hint),spot(n,w),(a,i)=>{
 if(a==='z'){state.zoom=i;return good()}
 if(set.some(j=>x(j)===x(i)||y(j)===y(i)&&sameHalf(i,j)))return bad('Já existe um ponto nessa linha ou coluna da grade.|That row or column of the grid already has a dot.|Esa fila o columna de la cuadrícula ya tiene un punto.')
 if(sol.includes(i)){if(focus&&!sol.some(j=>!set.includes(j)&&i!==j&&sameHalf(i,j)))state.zoom=0;play(i)}else bad(hint)
 },n==null)
}
add('Offset',"Um ponto por linha e por coluna. Cada pista à esquerda mede quantas colunas separam os pontos de duas linhas vizinhas. No alto, conte a distância em linhas.|One dot per row and column. Left clues give the column gap between neighboring rows’ dots. Top clues give the row gap between neighboring columns’ dots.|Un punto por fila y columna. Las pistas de la izquierda miden la diferencia de columnas entre puntos de filas vecinas. Arriba, mide la diferencia de filas.",()=>placement(0))
add('Margin',"Um ponto por linha e coluna, só nas casas vazias. Cada pista soma as casas entre ela e os dois pontos da sua linha e coluna. Conte também outras pistas no caminho.|One dot per row and column, on empty cells only. Each clue adds the gaps to its row and column dots. Count other clues in the gaps.|Un punto por fila y columna, solo en casillas vacías. Cada pista suma los espacios hasta los puntos de su fila y columna. Cuenta otras pistas intermedias.",()=>placement(1))
add('Fold',"Em cada metade, ponha um ponto por linha e coluna. Dobre mentalmente no eixo vermelho. A pista mede a distância entre os dois pontos após a dobra.|Place one dot per row and column on each side. Fold along the red line. Each clue measures the distance between the two dots after folding.|Pon un punto por fila y columna en cada mitad. Dobla por el eje rojo. La pista mide la distancia entre los dos puntos tras el pliegue.",()=>placement(2))
function trail(skip){
 const {w,sol,v,stars=[]}=d,p=[0,...m],a=p.at(-1),prev=p.at(-2),n=sol[p.length],last=w*w-1,s=skip?1+m.length%2:1
 const straight=!skip&&prev!=null&&v[prev]===v[a],used=new Set(p)
 if(skip)for(let i=2;i<p.length;i+=2)used.add((p[i]+p[i-1])/2)
 const legal=i=>{
  if(used.has(i)||far(i,a,w)!==s||(!same(a,i,w)&&i%w!==a%w))return false
  if(s===2&&(used.has((a+i)/2)||[last,...stars].includes((a+i)/2)))return false
  return prev==null|| (straight?i-a===a-prev:same(prev,a,w)!==same(a,i,w))
 }
 const b=boxes(w,w,i=>{
 let z=skip?(i===0?symbol(4):i===last?symbol(0):stars.includes(i)?symbol(3):''):symbol(v[i]?0:4)
 return box(i,w,z,'dotted '+(i===a?'now':i===last?'target':p.includes(i)?'trail':legal(i)?'next':'')+(!z?' open':'')+aim(i,n),!used.has(i),skip&&stars.includes(i)?symName(3):skip?'':symName(v[i]?0:4))
 },frameEdges(w,w,m.map((j,i)=>[p[i],j])),sz(w))+cap(skip?T('Próximo passo|Next step|Paso siguiente')+' × '+s+'   ·   ◆ '+stars.filter(i=>marked(i)).length+'/2':'Início ↖   ·   Fim ↘|Start ↖   ·   Finish ↘|Inicio ↖   ·   Fin ↘')
 const why=prev==null?'O primeiro passo pode ser para a direita ou para baixo. Teste qual direção deixa saída para o próximo passo.|Start right or down. Look ahead to see which direction leaves a way forward.|Empieza hacia la derecha o hacia abajo. Mira qué dirección deja una salida.':skip?T('Vire 90° e ande|Turn 90° and move|Gira 90° y avanza')+' '+s+'. '+T('Não pule um losango nem cruze o traçado.|Never skip a diamond or cross the path.|No saltes un rombo ni cruces el camino.'):straight?'Os últimos dois círculos são iguais. Continue no mesmo sentido.|The last two circles match. Keep going straight.|Los dos últimos círculos son iguales. Sigue recto.':'Os dois últimos círculos são diferentes. Vire para uma das laterais.|The last two circles differ. Turn to either side.|Los dos últimos círculos son distintos. Gira a un lado.'
 const start=skip?'Desça até o primeiro losango. Depois vire e avance duas casas até o segundo.|Move down to the first diamond. Then turn and move two cells to the other one.|Baja al primer rombo. Luego gira y avanza dos casillas hasta el otro.':T('Comece no alto à esquerda. Vá para|Start at the top left. Move to|Empieza arriba a la izquierda. Ve a')+' '+loc(n,w)+'.'
 return pack(b,first?start:skip?'A casa contornada é a ponta da rota. Toque no destino de cada passo.|The outlined cell is the tip of your route. Tap the landing point of each step.|La casilla marcada es el extremo de la ruta. Toca el destino de cada paso.':why,why,spot(n,w),(t,i)=>i===n?play(i):bad(legal(i)?'Por aqui a rota fica sem saída mais adiante.|This way leads to a dead end later.|Por aquí la ruta se queda sin salida más adelante.':why),a===last)
}
add('Skip Turn',"Ligue o círculo vazio ao ponto preto, parando nos dois losangos. Alterne passos de 1 e 2 casas. Vire 90° após cada passo e não repita pontos.|Connect the open circle to the dot, landing on both diamonds. Alternate steps of 1 and 2. Turn 90° after each step and never revisit a point.|Une el círculo vacío con el punto negro, parando en los dos rombos. Alterna pasos de 1 y 2. Gira 90° tras cada paso y no repitas puntos.",()=>trail(true))
add('Reverse',"Vá do canto superior esquerdo ao inferior direito, uma casa por vez. Círculos iguais pedem que você siga reto. Se o tipo mudar, vire 90°. Sem repetir casas.|Go from top left to bottom right, one step at a time. Keep going straight if the last two circles match. Otherwise turn 90°. Do not revisit cells.|Ve de arriba a la izquierda hacia abajo a la derecha. Si los dos últimos círculos son iguales, sigue recto. Si cambian, gira 90°. No repitas casillas.",()=>trail(false))
add('Pulse Ring',"Ative quatro posições do relógio. Cada uma envia pulsos às duas seguintes no sentido horário e à oposta. Em cada fração, faça o primeiro número chegar ao segundo.|Activate four clock positions. Each sends pulses to the next two clockwise and to the opposite one. Match each count to its target.|Activa cuatro posiciones del reloj. Cada una envía pulsos a las dos siguientes y a la opuesta. Haz coincidir cada cuenta con su meta.",()=>{
 const {w,c,sol}=d,hit=i=>[1,2,6].map(t=>(i+t)%w),count=j=>m.filter(i=>hit(i).includes(j)).length,n=nextFree(sol)
 const b=ring(w,m.flatMap(i=>hit(i).map(j=>[i,j])),i=>{
 let goal=i in c?count(i)+'/'+c[i]:''
 return peg(i,w,(i||12)+(goal?'<small>'+goal+'</small>':''),(marked(i)?'picked':goal&&count(i)===c[i]?'ok':'')+aim(i,n),String(i||w)+' '+goal)
 },m.length+' / 4')
 const why='Um zero exclui as duas posições anteriores e a oposta. Uma meta 3 exige as três. Cada posição só pode emitir uma vez.|A zero rules out the two preceding positions and the opposite one. A target of 3 requires all three. Each position fires once.|Un cero descarta las dos posiciones anteriores y la opuesta. Una meta de 3 obliga a usar las tres. Cada posición emite una vez.'
 return pack(b,first?'Toque no 12. Ele envia pulsos para 1, 2 e 6. Agora veja quais posições podem atingir a meta 3 no 7.|Tap 12. It sends pulses to 1, 2 and 6. See which positions can meet the target of 3 at 7.|Toca el 12. Envía pulsos al 1, 2 y 6. Mira cómo alcanzar la meta de 3 en el 7.':'A fração mostra quantos pulsos chegaram e quantos são necessários.|Each fraction shows pulses received and pulses needed.|Cada fracción indica los pulsos recibidos y los necesarios.',why,(n||w)+' → '+hit(n).map(t=>t||w).join(', ')+'.',(a,i)=>{
 if(marked(i))return bad('Você já usou essa posição.|That position has already fired.|Ya usaste esa posición.')
 let excess=hit(i).find(j=>count(j)>=c[j])
 if(sol.includes(i))play(i);else bad(excess!=null?T('Passaria da meta em|This exceeds the target at|Superaría la meta en')+' '+(excess||12)+'.':miss)
 },n==null)
})
function rp(i,n){return [.5+.42*Math.sin(i*2*Math.PI/n),.5-.42*Math.cos(i*2*Math.PI/n)]}
function ring(w,lines,fn,center=''){
 return '<div class="ring" style="max-width:'+Math.min(313,160+w*14)+'px"><svg aria-hidden="true" class="linework">'+lines.map(([i,j])=>{const [x,y]=rp(i,w),[u,v]=rp(j,w);return '<line x1="'+pct(x)+'" y1="'+pct(y)+'" x2="'+pct(u)+'" y2="'+pct(v)+'" stroke="currentColor" stroke-width="'+(center?'1.6':'2.5')+'"/>'}).join('')+'</svg>'+R(w,fn)+(center?tag(center,'heart'):'')+'</div>'
}
function peg(i,w,v,cls,desc){
 let [x,y]=rp(i,w)
 return btn('c'+i,v,'peg '+cls,desc,'style="left:'+pct(x)+';top:'+pct(y)+'"')
}
add('Dial',"Ligue os números aos pares para obter cada soma da lista uma única vez. As linhas não podem se cruzar.|Pair the numbers to make each listed sum once. Lines must never cross.|Une los números por parejas para obtener cada suma una vez. Las líneas no pueden cruzarse.",()=>{
 const {w,v,c,sol}=d,{n,sel,next,act,done,used}=pairsOf(sol)
 const b=ring(w,m,i=>peg(i,w,v[i],(i===sel?'picked':used.includes(i)?'ok':'')+aim(i,n),String(v[i])))+'<div class="targets">'+c.map(k=>tag(k,m.some(([a,b])=>v[a]+v[b]===k)?'met':'')).join('')+'</div>'
 let [x,y]=next||[]
 return pack(b,sel!=null?pairGuide:first?T('Toque em|Tap|Toca')+' '+v[x]+' + '+v[y]+' = '+(v[x]+v[y])+'.':'Risque todas as somas formando pares sem cruzar as linhas.|Cross off every total by pairing numbers without crossing lines.|Tacha todas las sumas formando parejas sin cruzar líneas.','Cada ligação divide o círculo. Precisa sobrar um número par de pontos livres em cada lado.|Each line divides the circle. Each side must have an even number of free dots.|Cada línea divide el círculo. Debe quedar una cantidad par de puntos libres a cada lado.',v[x]+' + '+v[y]+' = '+(v[x]+v[y])+'.',(a,i)=>used.includes(i)?bad('Par já usado.|Pair already used.|Pareja ya usada.'):act(a,i),done)
})
add('Seams',"Una os pontos em pares horizontais ou verticais. Cada número conta os pares inteiros dentro das quatro casas que o cercam.|Pair the dots horizontally or vertically. Each number counts complete pairs inside its four surrounding cells.|Une los puntos en parejas horizontales o verticales. Cada número cuenta las parejas completas dentro de las cuatro casillas que lo rodean.",()=>{
 const {w,h,c,sol}=d,{sel,n,used,next,done,act}=pairsOf(sol)
 const b=boxes(w,h,i=>box(i,w,symbol(0),'dotted '+(i===sel?'focused':used.includes(i)?'filled':'')+aim(i,n),!used.includes(i)),frameEdges(w,h,m)+c.map(([y,x,k])=>crossPin((x+1)/w,(y+1)/h,k,edgeCounts(w,h,m,y,x)===k&&k>0)).join(''),sz(w))
 return pack(b,sel!=null?pairGuide:first?'O 1 só admite um par inteiramente no bloco da direita. Una os dois primeiros pontos da linha de cima.|Only one pair fits entirely in the right block. Join the first two dots in the top row.|Solo cabe una pareja entera en el bloque derecho. Une los dos primeros puntos de arriba.':'Conte só pares que tenham as duas pontas no bloco de quatro casas.|Count only pairs with both ends inside the four-cell block.|Cuenta solo parejas con ambos extremos en el bloque de cuatro casillas.','O 0 obriga as quatro pontas a sair do bloco. O 2 prende os quatro pontos dentro dele. O 1 deixa dois saírem.|At 0, every point must connect outside. At 2, all four stay inside. At 1, two must leave.|Con 0, todas las conexiones salen del bloque. Con 2, todas quedan dentro. Con 1, dos salen.',next?pairName(...next,w):'',(a,i)=>sel!=null&&i!==sel&&far(sel,i,w)!==1?bad('Escolha um vizinho pelo lado.|Choose a side neighbor.|Elige una casilla contigua por un lado.'):act(a,i),done)
})
add('Perforate',"Toque em um ponto preto e em um círculo vazio para marcar os cantos opostos de um retângulo. Cubra a grade sem sobrepor retângulos nem cercar marcas extras.|Tap a dot and an open circle as opposite corners of a rectangle. Cover the grid without overlaps or extra marks inside.|Toca un punto y un círculo vacío como esquinas opuestas. Cubre el tablero sin solapamientos ni marcas sobrantes.",()=>{
 const {w,sol}=d,{sel,n,used,next,done,act}=pairsOf(sol),black=sol.map(p=>p[0]),white=sol.map(p=>p[1])
 const b=boxes(w,w,i=>box(i,w,black.includes(i)?symbol(0):white.includes(i)?symbol(4):'',(i===sel?'focused':'')+aim(i,n),sol.flat().includes(i)&&!used.includes(i)),m.map(([a,b])=>{
 const [x,y]=pt(a,w),[u,v]=pt(b,w)
 return tag('','territory','left:'+pct(Math.min(x,u)/w)+';top:'+pct(Math.min(y,v)/w)+';width:'+pct((delta(x,u)+1)/w)+';height:'+pct((delta(y,v)+1)/w))
 }).join(''),sz(w))
 return pack(b,sel!=null?pairGuide:first?'Una as duas marcas da primeira coluna. Um retângulo pode ter a largura de uma única casa.|Join the two marks in the first column. A rectangle may be just one cell wide.|Une las dos marcas de la primera columna. Un rectángulo puede tener una sola casilla de ancho.':'Cada retângulo inclui as duas casas tocadas e todas as casas entre elas.|Each rectangle includes both tapped cells and all cells between them.|Cada rectángulo incluye ambas casillas y todas las que quedan entre ellas.','Comece por uma borda e descarte os retângulos que isolam uma casa ou englobam uma terceira marca.|Start at an edge. Rule out rectangles that isolate a cell or enclose a third mark.|Empieza por un borde. Descarta los rectángulos que aíslan una casilla o encierran una tercera marca.',next?pairName(...next,w):'',(a,i)=>sel!=null&&sel!==i&&black.includes(i)===black.includes(sel)?bad('Una um ponto cheio a um círculo vazio.|Join a solid dot to a hollow one.|Une un punto lleno a un círculo vacío.'):act(a,i),done)
})


add('Cascade','Se os dois símbolos acima forem diferentes, use o terceiro. Se forem iguais, avance uma posição no ciclo. A regra vale para cada trio.|If the two shapes above differ, use the missing shape. If they match, move one step along the cycle. Every trio follows this rule.|Si las dos figuras de arriba son distintas, usa la que falta. Si son iguales, avanza un paso en el ciclo. Cada trío sigue esta regla.',()=>{
 const {w,sol,g}=d,known=i=>g.includes(i)||marked(i),values=[0,1,2],rel=[],pos=[]
 const cases=casesOf(3,values).filter(([a,b,c])=>c===(a===b?(a+1)%3:3-a-b))
 for(let j=0;j<w;j++)for(let k=0;k<w-j;k++){
 const i=pos.length;pos.push([j,k])
 if(j)rel.push({ids:[i-(w-j+1),i-(w-j),i],cases})
 }
 const {id,info,free}=reduceChoices(sol.length,values,known,rel)
 let parent=info||rel.find(q=>q.ids.includes(id)),[a,b,c]=parent?.ids||[],z=0
 const board='<div class="cycle">'+[0,1,2,0].map(symbol).join('→')+'</div><div class="strips" style="--wide:'+w+'">'+R(w,j=>'<div class="striprow">'+R(w-j,k=>{
 const i=z++,v=known(i)?symbol(sol[i]):i===id?'?':'',cls=i===id?'focused':(show||first)&&parent?.ids.includes(i)?'light':marked(i)?'filled':known(i)?'fixed':'empty'
 return known(i)?tag(v,'box '+cls):btn('c'+i,v,'box '+cls,loc(j*w+k,w))
 })+'</div>')+'</div>'+(!free.length?'':directions(values.map(symbol),sol[id],values.map(symName)))
 const guide='Abaixo de ● e △ falta o quadrado. Abaixo de dois △ iguais, siga a seta do ciclo.|Below ● and △, the missing shape is a square. Below two matching triangles, follow the cycle.|Debajo de ● y △ falta el cuadrado. Bajo dos triángulos iguales, sigue el ciclo.'
 const h=known(a)&&known(b)?(sol[a]===sol[b]?'As figuras são iguais. Avance uma seta. Depois do quadrado vem o ponto.|The shapes match. Move one arrow forward. A square is followed by a dot.|Las figuras coinciden. Avanza una flecha. Después del cuadrado viene el punto.':'Os símbolos são diferentes. Qual dos três ainda não apareceu no par?|The shapes differ. Which of the three is missing from this pair?|Las figuras son distintas. ¿Cuál falta en la pareja?'):'Teste os três símbolos no topo e leve cada hipótese até o símbolo já conhecido abaixo. Descarte as que não batem.|Try each shape above and follow it down to a known shape. Reject the ones that disagree.|Prueba las figuras de arriba y sigue cada opción hasta una figura conocida. Descarta las que no coinciden.'
 return pack(board,first?guide:N>2?'Há lacunas no alto. Use também os símbolos já impressos nas linhas de baixo.|There are gaps at the top. Use the shapes already printed below as clues too.|Hay huecos arriba. Usa también las figuras ya impresas en las filas inferiores.':chooseMsg,h,free.length?phr(pos[id][0]*w+pos[id][1],w,symName(sol[id])):'',keyTap(id,values,h),!free.length)
})
function linesOf(w){return arr(2*w,t=>arr(w,i=>t<w?w*t+i:w*i+t-w))}
function fillGrid(core){
 const {w,c,sol,g}=d,known=i=>g.includes(i)||marked(i),values=core?arr(w,i=>i+1):[0,1],lines=linesOf(w)
 const cases=core?casesOf(w,values).filter(p=>new Set(p).size===w):casesOf(w,values)
 let rel=lines.map((ids,k)=>({ids,k,cases:core?cases:cases.filter(p=>p.slice(1).filter((v,i)=>v!==p[i]).length===c[k])}))
 if(core){
 const small=casesOf(4,values).filter(([a,b,c,e])=>a!==b&&a!==c&&e!==b&&e!==c)
 for(const [x,y,k] of c){let a=x*w+y;rel.push({ids:[a,a+1,a+w,a+w+1],pin:k,cases:small.filter(p=>sum(uniqueValues(p))===k)})}
 }
 const {id,info,free}=reduceChoices(w*w,values,known,rel)
 const rimMarks=core?c.map(([x,y,k])=>crossPin((y+1)/w,(x+1)/w,k,show&&info?.ids[0]===x*w+y&&info?.pin===k)).join(''):rim(w,w,c.slice(0,w),c.slice(w),k=>lines[k].every(known))
 const board=boxes(w,w,i=>box(i,w,known(i)?core?sol[i]:dirSym(sol[i]*90):id===i?'?':'',i===id?'focused':(show&&info?.ids.includes(i)?'light ':known(i)&&!marked(i)?'fixed ':'')+(marked(i)?'filled':!known(i)?'empty':''),!known(i)),rimMarks,sz(w),core?'':offsetStyle)+(!free.length?'':core?rack(values,sol[id]-1):directions([dirSym(0),dirSym(90)],sol[id],['Vertical|Vertical|Vertical','Horizontal|Horizontal|Horizontal']))
 let h=core?(info?.pin!=null?clue(info.pin)+' · '+T('Elimine as diagonais iguais antes de somar. Dois pares dão 0.|Remove equal diagonals before adding. Two pairs give 0.|Elimina los pares diagonales antes de sumar. Dos parejas dan 0.'):info?T('Nessa faixa, elimine o que já apareceu e confira as casas que os outros números podem ocupar.|In this line, exclude used values and see where the remaining digits can fit.|En esta línea, descarta lo que ya está y revisa dónde caben los demás valores.'):'Cruze os números possíveis com a soma das quatro casas. Um par repetido não entra na soma.|Compare the candidates with the four-cell sum. A repeated pair adds nothing.|Cruza los valores posibles con la suma de cuatro casillas. Las parejas repetidas no suman.'):info?(info.k<w?ln(info.k):cn(info.k-w))+' · '+clue(c[info.k])+'. '+T('Conte as trocas entre vizinhos. Um zero mantém todos iguais. A pista máxima alterna todos.|Count changes between neighbors. Zero means all alike. The maximum means they alternate.|Cuenta los cambios entre vecinos. Cero implica trazos iguales y el máximo obliga a alternar.'):'Se duas pontas são iguais, há um número par de trocas entre elas. Se são diferentes, o total é ímpar.|Equal ends require an even number of changes between them. Different ends require an odd number.|Dos extremos iguales exigen un número par de cambios. Si son distintos, es impar.'
 const guide=core?'Na primeira linha já há 2 e 3. Escolha 1. No bloco da esquerda, os dois 2 se anulam e 1 + 3 dá 4.|Row one already has 2 and 3. Pick 1. In the left block the two 2s cancel, leaving 1 + 3 = 4.|En la primera fila ya están 2 y 3. Elige 1. En el bloque izquierdo se anulan los dos 2 y queda 1 + 3 = 4.':'Na primeira linha já há uma mudança. O primeiro traço deve ser igual ao segundo. Escolha o vertical.|Row one already changes once. The first stroke must match the second. Choose vertical.|La primera fila ya tiene un cambio. El primer trazo debe ser igual al segundo. Elige el vertical.'
 return pack(board,first?guide:chooseMsg,h,phr(id,w,core?sol[id]:sol[id]?'━':'┃'),keyTap(id,values,h),!free.length)
}
add('Core',"Use 1 a {n} uma vez por linha e coluna. Cada círculo soma os valores que aparecem uma única vez nas quatro casas ao redor. Ignore os repetidos.|Use 1–{n} once in each row and column. Each circle adds values that occur only once in the four surrounding cells. Skip repeated values.|Usa del 1 al {n} una vez por fila y columna. Cada círculo suma solo los valores que aparecen una vez en las cuatro casillas vecinas. Ignora los repetidos.",()=>fillGrid(true))
add('Wave',"Complete com traços verticais e horizontais. As pistas contam as mudanças de direção, de uma casa para a próxima, ao longo da linha ou coluna.|Fill with vertical and horizontal strokes. Each clue counts direction changes between neighbors along a row or column.|Rellena con rayas verticales y horizontales. Cada pista cuenta los cambios de orientación al recorrer una fila o columna.",()=>fillGrid(false))

add('Stride','Comece no círculo vazio. Visite cada ponto uma vez, seguindo as distâncias da lista em ordem. Vá na horizontal ou vertical. Uma casa vale 1. Não pule pontos, mesmo os já visitados.|Start at the hollow circle. Visit each dot once, following the listed distances in order. Move horizontally or vertically. One cell is one step. Never jump over a dot, even a visited one.|Empieza en el círculo vacío. Visita cada punto una vez siguiendo las distancias en orden. Avanza en horizontal o vertical. Cada casilla vale 1. No saltes puntos, ni los ya visitados.',()=>{
 const {w,c,sol}=d,p=[sol[0],...m],a=p.at(-1),n=sol[p.length],step=c[m.length]
 const options=sol.filter(i=>!p.includes(i)&&(same(a,i,w)||a%w===i%w)&&far(i,a,w)===step&&!sol.some(t=>a!==t&&t!==i&&far(i,t,w)+far(t,a,w)===step&&far(i,a,w)===step))
 const b='<div class="steptrack">'+c.map((v,j)=>tag(v,'length'+(j===m.length?' current':j<m.length?' past':''))).join('')+'</div>'+boxes(w,w,i=>{
 let v=sol.includes(i)?symbol(i===sol[0]?4:0):''
 return box(i,w,v,(v?'pin ':'empty ')+(i===a?'now':p.includes(i)?'filled':'')+marks(i,n,options),!!v&&!p.includes(i))
 },frameEdges(w,w,m.map((v,i)=>[p[i],v])),sz(w))
 let why=options.length===1?'Apenas um ponto fica à distância pedida sem outro ponto no meio.|Just one dot is the right distance away with no dot in between.|Solo un punto está a la distancia pedida sin otro en medio.':'Há mais de um destino possível. Veja de onde ainda seria possível cumprir o próximo número.|Several dots are in range. Which one lets you take the next listed step?|Hay varios destinos posibles. Mira desde dónde se puede cumplir también el siguiente número.'
 return pack(b,first?'A lista começa com 2. Do círculo, desça duas casas até o ponto no canto inferior esquerdo.|The list starts with 2. From the circle, go down two cells to the lower-left dot.|La lista empieza por 2. Desde el círculo baja dos casillas hasta el punto inferior izquierdo.':T('Distância da vez|Current distance|Distancia actual')+' · '+step+'. '+T('Conte os espaços entre os centros das casas.|Count gaps between cell centers.|Cuenta los espacios entre los centros.'),why,spot(n,w),(t,i)=>i===n?play(i):bad(options.includes(i)?'Esse caminho deixa algum ponto sem visita.|That path would leave a dot unvisited.|Esa ruta dejaría algún punto sin visitar.':'Confira distância, direção e pontos no meio.|Check the distance, direction and any intervening dots.|Revisa la distancia, la dirección y los puntos intermedios.'),p.length===sol.length)
})
add('Halfway','Ligue cada ponto cheio a um círculo vazio. A reta pode ter qualquer inclinação, mas o meio exato dela deve cair em um losango. Use cada losango uma vez. Cruzamentos são permitidos.|Pair each solid dot with a hollow circle. Lines may run at any angle, but each midpoint must land exactly on a diamond. Use every diamond once. Lines may cross.|Une cada punto lleno con un círculo vacío. La línea puede tener cualquier inclinación, pero su punto medio debe caer en un rombo. Usa cada rombo una vez. Se permiten cruces.',()=>{
 const {w,c,sol}=d,{sel,n,next,used,act,done}=pairsOf(sol),solid=sol.map(p=>p[0]),hollow=sol.map(p=>p[1])
 const find=(a,b)=>c.findIndex(([x,y])=>a%w+b%w===x&&Math.floor(a/w)+Math.floor(b/w)===y)
 const crossed=m.map(p=>find(...p))
 const b=boxes(w,w,i=>{
 let z=solid.includes(i)?symbol(0):hollow.includes(i)?symbol(4):''
 return box(i,w,z,(z?'pin ':'empty ')+(sel===i?'focused':used.includes(i)?'filled':'')+marks(i,n,sel==null?[]:sol.flat().filter(t=>find(sel,t)>=0&&!used.includes(t)&&solid.includes(t)!==solid.includes(sel))),!!z&&!used.includes(i))
 },frameEdges(w,w,m)+c.map(([a,b],i)=>flt(X(a/2,w),X(b/2,w),tag('','jewel'+(crossed.includes(i)?' used':'')))).join(''),sz(w))+countLabel(m.length,sol.length)
 const hint='Imagine um espelho no losango. Repita o deslocamento até ele, no mesmo sentido, para achar a outra ponta.|From a dot, measure the move to a diamond. Repeat that exact move beyond it to find the other end.|Mide el desplazamiento desde un punto hasta un rombo. Repite ese desplazamiento para hallar el otro extremo.'
 return pack(b,sel!=null?pairGuide:first?'Comece no ponto cheio de baixo. O losango central fica exatamente no meio do caminho até o círculo de cima.|Start with the bottom dot. The central diamond is exactly halfway to the top middle circle.|Empieza por el punto lleno de abajo. El rombo central está justo a medio camino del círculo superior central.':'Losangos vazados já foram usados. Só o ponto médio da reta decide qual losango conta.|Hollow diamonds are used. Only the midpoint of each line counts.|Los rombos vacíos ya se usaron. Solo cuenta el punto medio de cada línea.',hint,next?pairName(...next,w):'',(t,i)=>{
 if(sel==null||i===sel)return select(i)
 if(solid.includes(sel)===solid.includes(i))return bad('Use um ponto cheio e um círculo vazio.|Use a solid dot and a hollow circle.|Usa un punto lleno y un círculo vacío.')
 if(find(sel,i)<0||crossed.includes(find(sel,i)))return bad('Não há losango livre no ponto médio dessa reta.|No free diamond sits at this midpoint.|No hay un rombo libre en el punto medio.')
 act(t,i)
 },done)
})

add('Slantwise','Trace uma diagonal em cada casa. Os números nos cantos contam quantas pontas de diagonais se encontram ali. Todos os números precisam bater ao mesmo tempo.|Draw one diagonal per cell. Each corner number counts how many diagonal ends meet there. Match all the numbers at once.|Traza una diagonal en cada casilla. Cada número de esquina indica cuántos extremos coinciden allí. Cumple todos los números al mismo tiempo.',()=>{
 const {w,c,sol}=d,known=i=>marked(i),values=[0,1]
 const rel=Object.entries(c).map(([q,v])=>{
 const [x,y]=pt(+q,w+1),ids=[],dirs=[]
 for(const a of [y-1,y])for(const b of [x-1,x])if(a>=0&&b>=0&&a<w&&b<w){ids.push(a*w+b);dirs.push(Number((a===y)!==(b===x)))}
 const cases=casesOf(ids.length,values).filter(t=>t.filter((a,i)=>a===dirs[i]).length===v)
 return {ids,cases,x,y,v,dirs}
 })
 const {id,info,free}=reduceChoices(sol.length,values,known,rel)
 const pins=rel.map(q=>{
  const ok=q.ids.every(known)
  return crossPin(q.x/w,q.y/w,q.v,ok||show&&q===info)
 }).join('')
 const opts=[dirSym(-45),dirSym(45)]
 const b=boxes(w,w,i=>box(i,w,marked(i)?tag('','slash'+(sol[i]?' other':'')):i===id?'?':'',i===id?'focused':show&&info?.ids.includes(i)?'light':marked(i)?'':'empty',!marked(i)),pins,sz(w),'margin:12px;max-width:calc(100% - 26px)')+(!free.length?'':directions(opts,sol[id],['Diagonal descendente|Downward diagonal|Diagonal descendente','Diagonal ascendente|Upward diagonal|Diagonal ascendente']))
 let why='Se o número já recebeu todas as pontas, afaste as próximas diagonais dele. Se faltam tantas pontas quanto casas, todas devem tocá-lo.|Once a corner is full, aim the other diagonals away. If it needs as many ends as there are empty cells, all must touch.|Si una esquina ya está completa, aleja las demás diagonales. Si faltan tantos extremos como casillas, todas deben tocarla.'
 if(info){
  const drawn=info.ids.filter((a,i)=>known(a)&&sol[a]===info.dirs[i]).length,remain=info.ids.filter(i=>!known(i)).length
  why=clue(info.v)+' · '+T('Pontas que faltam|Ends needed|Extremos que faltan')+' '+(info.v-drawn)+' / '+remain+'. '+T(! (info.v-drawn)?'A próxima diagonal deve evitar esse canto.|The next diagonal must miss this corner.|La diagonal debe evitar esta esquina.':info.v-drawn===remain?'Todas as casas em volta devem apontar para esse canto.|Every open neighbor must point to this corner.|Todas las casillas libres deben apuntar a la esquina.':why)
 }
 return pack(b,first?'O canto superior esquerdo só toca uma casa e exige uma ponta. Escolha o traço que desce da esquerda para a direita.|The upper-left corner touches just one cell and needs one end. Choose the stroke that slopes down to the right.|La esquina superior izquierda toca una sola casilla y pide una punta. Elige el trazo que baja hacia la derecha.':chooseMsg,why,phr(id,w,sol[id]?'╱':'╲'),keyTap(id,values,why),!free.length)
})
add('Odd Tracks','Preencha todos os círculos. Cada seta inverte os pontos até a borda, trocando cheio por vazio e vice-versa. Tocar de novo desfaz o efeito. Duas inversões na mesma casa se anulam.|Fill every circle. An arrow flips every dot in its path to the edge, turning solid into hollow and vice versa. Tap again to reverse it. Two flips on one dot cancel out.|Llena todos los círculos. Cada flecha invierte los puntos hasta el borde, de llenos a vacíos y viceversa. Tócala de nuevo para deshacerlo. Dos cambios en una casilla se anulan.',()=>{
 const {w,v,c,g,sol}=d,active=g.map((_,j)=>m.filter(z=>z===j).length%2===1)
 const live=v.map((x,i)=>(x+c.filter((a,j)=>a.includes(i)&&active[j]).length)%2)
 const n=active.findIndex((p,i)=>p!==sol.includes(i))
 const desc=j=>j<w?'↓ '+cn(j):j<2*w?'→ '+ln(j-w):'↗ '+cn(j-2*w)
 const switches=g.map((j,i)=>{
  const x=j<w?X(j,w):j<2*w?'-25px':X(j-2*w,w),y=j<w?'-25px':j<2*w?X(j-w,w):'calc(100% + 25px)'
  return flt(x,y,btn('c'+i,j<w?'↓':j<2*w?'→':'↗','switch'+(active[i]?' pressed':'')+aim(i,n),desc(j),'aria-pressed="'+active[i]+'"'))
 }).join('')
 const b=boxes(w,w,i=>box(i,w,symbol(live[i]?0:4),show&&c[n]?.includes(i)?'light':m.length&&c[m.at(-1)].includes(i)?'currentPulse':'',false),switches,sz(w)+15,'margin:48px 0 '+(g.some(i=>i>=w*2)?'46px':'3px')+' 44px;max-width:calc(100% - 50px)')+countLabel(sum(live),w*w)
 const h=active[n]?'Desligue a seta que cruza a faixa iluminada. Ela inverteu os pontos uma vez a mais.|Switch off the highlighted track. Its dots have been flipped once too often.|Desactiva la flecha de la franja marcada. Invirtió los puntos una vez de más.':'Procure um círculo atingido por uma só seta. Se estiver vazio, essa seta é obrigatória. Nas interseções, conte se o total é par ou ímpar.|Find a circle reached by just one arrow. If hollow, that arrow is essential. At intersections, check whether the number of flips is odd or even.|Busca un círculo alcanzado por una sola flecha. Si está vacío, debes activarla. En los cruces, cuenta si hay un total par o impar de cambios.'
 return pack(b,first?'Os dois círculos da coluna esquerda estão vazios. Toque na seta acima deles para preencher os dois juntos.|Both circles in the left column are empty. Tap the arrow above them to fill both at once.|Los dos círculos de la izquierda están vacíos. Toca la flecha sobre ellos para llenar ambos.':'As setas preenchidas estão ativas. Você pode ligá-las ou desligá-las em qualquer ordem.|Solid arrows are active. Toggle them in any order.|Las flechas rellenas están activas. Puedes cambiarlas en cualquier orden.',h,desc(g[n])+' · '+T(active[n]?'Desative|Turn off|Desactiva':'Ative|Turn on|Activa'),(t,i)=>play(i),live.every(Boolean))
})
add('Sight Line','Encontre os pontos escondidos. Cada seta conta os pontos em linha reta até a borda, inclusive na diagonal. As setas enxergam através de outras pistas. Um ponto pode ser visto por várias setas.|Find the hidden dots. Each arrow counts dots along its ray to the edge, including diagonals. Arrows see through other clues. Several arrows can see the same dot.|Encuentra los puntos ocultos. Cada flecha cuenta los puntos hasta el borde en línea recta, incluso en diagonal. Las otras pistas no tapan la vista. Varias flechas pueden ver un mismo punto.',()=>{
 const {w,c,sol}=d,dirs=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]]
 const rays=Object.entries(c).map(([q,[k,v]])=>{
  const [dx,dy]=dirs[k],ray=[]
  for(let x=q%w+dx,y=Math.floor(q/w)+dy;x>=0&&y>=0&&x<w&&y<w;x+=dx,y+=dy)if(!(x+y*w in c))ray.push(x+y*w)
  return {q:+q,k,v,ray,left:v-ray.filter(marked).length}
 })
 let blocked=rays.filter(t=>!t.left).flatMap(t=>t.ray)
 const available=i=>!marked(i)&&!blocked.includes(i)
 const full=rays.find(t=>t.left>0&&t.left===t.ray.filter(available).length)
 const n=first?0:full?full.ray.find(available):nextFree(sol)
 const evidence=full?[full]:rays.filter(t=>t.ray.includes(n))
 let lit=evidence.flatMap(t=>t.ray.concat(t.q))
 const b=boxes(w,w,i=>{
 const a=rays.find(t=>t.q===i)
 if(a)return box(i,w,tag('<i>'+['→','↘','↓','↙','←','↖','↑','↗'][a.k]+'</i>'+a.v,'arrowhint'+(!a.left?' ok':'')),show&&lit.includes(i)?'light':'halo',false)
 return box(i,w,marked(i)?symbol(0):show&&blocked.includes(i)?'×':'',(marked(i)?'filled':show&&blocked.includes(i)?'boardCross':'empty')+marks(i,n,lit),!marked(i))
 },'',sz(w)+14)+countLabel(m.length,sol.length)
 const why=full?'A seta marcada ainda precisa de tantos pontos quantas casas disponíveis. Todas devem receber um ponto.|The marked arrow needs as many dots as it has open cells. Fill them all.|La flecha marcada necesita tantos puntos como casillas disponibles. Llénalas todas.':'Descarte as casas vistas por pistas já completas. Cruze as linhas restantes e compare com o número de pontos que faltam.|Exclude cells seen by completed clues. Compare the remaining intersections with the number of dots left.|Descarta las casillas vistas por pistas completas. Compara los cruces restantes con los puntos que faltan.'
 return pack(b,first?'A seta 2 no alto aponta para duas casas. As duas precisam de pontos. Comece no canto superior esquerdo.|The top 2 points at exactly two cells. Both must hold dots. Start in the top-left corner.|El 2 de arriba apunta a dos casillas. Ambas necesitan puntos. Empieza en la esquina superior izquierda.':'Uma seta sublinhada já enxerga todos os pontos que pediu.|An underlined arrow already sees all the dots it needs.|Una flecha subrayada ya ve todos los puntos que necesita.',why,spot(n,w),(t,i)=>sol.includes(i)?play(i):bad(blocked.includes(i)?'Uma seta que vê essa casa já está completa.|An arrow watching that cell is already full.|Una flecha que ve esa casilla ya está completa.':miss),n==null)
})

{
const nCells=()=>seq(d.w*d.w)
const inside=(a,b)=>a.filter(x=>b.includes(x)),outside=(a,b)=>a.filter(x=>!b.includes(x))
const readable=['●','△','□','◆','○']
function infer(groups,allowZero=false){
 for(const a of groups)if(a.open.length&&a.need===a.open.length)return {a,spots:a.open,v:1}
 for(const a of groups)if(a.open.length&&!a.need)return {a,spots:a.open,v:0}
 for(const a of groups)for(const b of groups){
  if(a.need<=b.need||!inside(a.open,b.open).length)continue
  const rest=outside(a.open,b.open)
  if(rest.length===a.need-b.need)return {a,b,spots:rest,v:1}
 }
 if(allowZero)for(const a of groups)for(const b of groups){
  if(a.need===b.need&&a.open.length>b.open.length&&!outside(b.open,a.open).length)
   return {a,b,spots:outside(a.open,b.open),v:0}
 }
}
const toolsForDots=()=>{
 const pencil=!!state.pencil
 return row([T('Ponto|Dot|Punto'),T('Riscar|Cross out|Tachar')].map((s,i)=>btn('x'+i,tag(i?'×':'●','modeIcon')+s,'pickmode'+(pencil===!!i?' chosen':''),'','aria-pressed="'+(pencil===!!i)+'"')).join(''))
}
const excluded=i=>m.filter(x=>x===-1-i).length%2===1
const spotBody=(i,on,off)=>on?symbol(0):off?tag('×','autox'):excluded(i)?tag('×','notex'):''
const spotStyle=(i,on,off)=>on?'filled':off?'ruled':excluded(i)?'written':'empty'
const noteMessage='Toque para marcar um × provisório. Outro toque apaga a anotação. Os × claros são exclusões automáticas.|Tap to pencil in a cross. Tap again to erase it. Faint crosses are automatic exclusions.|Toca para anotar una cruz y vuelve a tocar para borrarla. Las cruces claras son automáticas.'
function spotPlay(sol,err){
 return (a,i)=>{
  if(a==='x'){state.pencil=!!i;good();return}
  if(state.pencil)return play(-i-1)
  if(sol.includes(i))return play(i)
  bad(err(i))
 }
}
const shareSide=(p,q,w)=>p.some(i=>q.some(j=>far(i,j,w)===1))
function findPair(opts,regions,on,w){
 const choices=opts.map(ps=>ps.slice()),conflicts=[]
 for(let k=0;k<=w*w;k++){
  const candidates=[]
  choices.forEach((ps,r)=>{
   const pinned=regions[r].find(i=>on(i))
   const core=ps[0]?.filter(i=>!on(i)&&ps.every(p=>p.includes(i)))||[]
   if(core.length)candidates.push({r,ps,id:core[0],pinned,depth:k,conflict:conflicts[r]})
  })
  if(candidates.length)return candidates.sort((a,b)=>Number(b.pinned!=null)-Number(a.pinned!=null)||a.ps.length-b.ps.length)[0]
  let change=false
  for(const [z,ps] of choices.entries()){
   choices[z]=ps.filter(p=>{
    const blocked=choices.findIndex((qs,j)=>j!==z&&qs.every(q=>shareSide(p,q,w)))
    if(blocked===-1)return true
    conflicts[z]={pair:p,other:blocked}
    change=true
    return false
   })
  }
  if(!change)break
 }
}
function dividers(i,z,w){
 const l=i%w&&z[i]!==z[i-1],t=i>=w&&z[i]!==z[i-w]
 return (l?tag('','regionLine v'):'')+(t?tag('','regionLine h'):'')
}
add('Tandem','Cada região de borda grossa precisa de dois pontos que se tocam por um lado. Pontos de regiões diferentes só podem se tocar na diagonal. Os pontos pretos já contam.|Each bold region needs two dots that share a side. Dots in different regions may touch only diagonally. Black dots count toward the pair.|Cada región de borde grueso necesita dos puntos que compartan un lado. Los puntos de distintas regiones solo pueden tocarse en diagonal. Los puntos negros ya cuentan.',()=>{
 const {w,z,sol,g}=d,all=nCells(),targets=sol.flat(),on=i=>g.includes(i)||marked(i)
 const zones=sol.map((_,k)=>all.filter(i=>z[i]===k)),used=targets.filter(on)
 const opts=zones.map((r,k)=>r.flatMap(i=>adj(i,w).filter(j=>j>i&&z[j]===k).map(j=>[i,j])).filter(p=>r.filter(on).every(i=>p.includes(i))&&!p.some(i=>adj(i,w).some(j=>on(j)&&z[j]!==k))))
 const off=i=>!on(i)&&!opts[z[i]].some(p=>p.includes(i)),finished=targets.every(on)
 const tip=findPair(opts,zones,on,w),id=tip?.id??targets.find(i=>!on(i))
 const connections=sol.filter(p=>p.every(on))
 const active=tip?zones[tip.r]:[],against=tip?.conflict?zones[tip.conflict.other]:[]
 const view=boxes(w,w,i=>{
  let css=g.includes(i)?'fixed':spotStyle(i,on(i),off(i))
  css+=marks(i,id,active)+(show&&against.includes(i)?' peer':'')
  let body=spotBody(i,on(i),off(i))+dividers(i,z,w)
  if(show&&!reveal&&tip?.conflict?.pair.includes(i))body+=tag('','rejected')
  return box(i,w,body,css,!on(i)&&!off(i),T('região|region|región')+' '+(z[i]+1)+(excluded(i)?T(', riscada|, crossed out|, tachada'):''))
 },frameEdges(w,w,connections),sz(w)+24,'border:2px solid var(--ink)')+(finished?'':toolsForDots())
 const guide=state.pencil?noteMessage:first?'O ponto preto no alto à direita precisa de um par na própria região. A borda grossa à esquerda só deixa uma opção logo abaixo.|The black dot at the top right needs a partner in its own region. The thick border on its left leaves only the cell below.|El punto negro de arriba a la derecha necesita pareja en su región. El borde grueso a la izquierda solo deja libre la casilla de abajo.':'Toque para pôr um ponto. A linha une o par completo. Use Riscar nas casas que não podem formar uma dupla.|Tap to place a dot. A line joins a finished pair. Cross out cells that cannot form a pair.|Toca para poner un punto. Una línea une cada pareja completa. Tacha las casillas que no puedan formar pareja.'
 const h=tip?.conflict?'Descarte o par tracejado. Ele impediria qualquer dupla na região listrada. Repita a comparação nas bordas até encontrar uma casa obrigatória.|Rule out the dashed pair. It would block every possible pair in the striped region. Compare the other borders the same way to find a forced cell.|Descarta el par discontinuo. Bloquearía todas las parejas de la región rayada. Compara los demás bordes hasta encontrar una casilla obligatoria.':tip?.pinned!=null?'A dupla precisa ficar do mesmo lado da borda. O ponto destacado só tem um vizinho livre na própria região.|Both dots must stay on the same side of the border. The marked dot has only one available partner in its region.|Ambos puntos deben quedar al mismo lado del borde. Al punto marcado solo le queda una pareja en su región.':tip?.ps.length===1?'Só resta um par lado a lado nessa região. Descarte as casas que encostariam em pontos vizinhos de fora.|Only one side-by-side pair fits in this region. Rule out cells that would touch dots across the border.|Solo cabe una pareja en esta región. Descarta las casillas que tocarían puntos al otro lado del borde.':'Compare as duplas possíveis na área destacada. Uma casa faz parte de todas elas, qualquer que seja a direção do par.|Compare all possible pairs in the highlighted region. One cell belongs to every pair, whichever way it runs.|Compara las parejas de la región marcada. Una casilla pertenece a todas, sea cual sea su orientación.'
 const err=i=>zones[z[i]].some(on)?'O par ficaria no caminho de outra região. Confira os pontos dos dois lados da borda.|The pair would block another region. Check the dots on both sides of the border.|Esa pareja bloquearía otra región. Comprueba ambos lados del borde.':'Nenhuma dupla que passa por essa casa deixa espaço para todas as outras. Compare as regiões vizinhas.|No pair through that cell leaves room for all the others. Check neighboring regions.|Ninguna pareja por esa casilla deja sitio para todas las demás. Compara las regiones vecinas.'
 return pack(view,guide,h,finished?'':phr(id,w,'●'),spotPlay(targets,err),finished)
})

const switchShape='Toque em uma casa livre e escolha o símbolo abaixo do tabuleiro. A borda vermelha indica onde ele vai entrar.|Tap any open cell, then choose a symbol below the board. The red outline shows which cell you are filling.|Toca una casilla libre y elige un símbolo debajo del tablero. El borde rojo indica dónde irá.'
function shapePanel(values,known,focus,proof,more,padding=''){
 const {w,sol}=d
 const grid=boxes(w,w,i=>{
  const has=known(i)
  const cls=has?(marked(i)?'filled':'fixed'):i===focus?'focused':'empty'
  return box(i,w,has?symbol(sol[i]):'',cls+(show&&proof.includes(i)&&i!==focus?' involved':''),!has,i===focus?T('selecionada|selected|seleccionada'):'')
 },more,sz(w)+26,padding)
 return grid+(focus==null?'':directions(values.map(symbol),values.indexOf(sol[focus]),values.map(symName)))
}
const voteGlyph=k=>['','●','=','△'][k]
const voteName=k=>T(['','três pontos|three dots|tres puntos','dois de cada|two of each|dos de cada','três triângulos|three triangles|tres triángulos'][k])
add('Split Vote','Complete o tabuleiro com ● e △. Cada pista vale para as quatro casas ao redor. Uma forma na pista exige três iguais a ela e uma diferente. O sinal = pede duas de cada.|Fill the board with ● and △. Each clue applies to the four cells around it. A shape means three of that shape and one of the other. An = means two of each.|Completa con ● y △. Cada pista se aplica a las cuatro casillas que la rodean. Una figura exige tres iguales a ella y una distinta. El signo = pide dos de cada.',()=>{
 const {w,g,q,sol}=d,known=i=>g.includes(i)||marked(i),free=nCells().filter(i=>!known(i))
 const clues=Object.entries(q).map(([v,goal])=>{
  const pos=+v,cells=[pos,pos+1,pos+w,pos+w+1]
  const open=cells.filter(i=>!known(i)),need=goal-cells.filter(i=>known(i)&&sol[i]===1).length
  return {pos,goal,cells,open,need}
 })
 const tip=infer(clues,true),a=tip?.a,b=tip?.b
 const guided=first?4:tip?.spots[0]??free[0],id=show||first?guided:state.sel[0]??free[0]
 const proof=[...(a?.cells||[]),...(b?.cells||[])]
 const pins=clues.map(c=>{
  const hi=show&&(a===c||b===c)
  const label=voteName(c.goal)+' · '+T('a partir da|starting at|desde la')+' '+loc(c.pos,w)
  const follows=!show&&c.open.includes(id)
  return flt(pct((c.pos%w+1)/w),pct((Math.floor(c.pos/w)+1)/w),'<span role="img" aria-label="'+label+'" class="vote'+(hi?' keypin':!c.open.length?' complete':follows?' nearpin':'')+'">'+voteGlyph(c.goal)+'</span>')
 }).join('')
 const grid=shapePanel([0,1],known,id,proof,pins)
 const why=b&&tip.v===0?'Os dois blocos precisam da mesma quantidade de triângulos nas casas livres. Em um deles, só restam casas compartilhadas. Fora da interseção, complete com pontos.|Both groups need the same number of additional triangles. One has only shared cells left, so every open cell outside the overlap must be a dot.|Ambos grupos necesitan la misma cantidad de triángulos más. A uno solo le quedan casillas compartidas. Completa con puntos las que no se comparten.':
  b?'As duas pistas compartilham casas. A pista '+voteGlyph(a.goal)+' precisa de mais triângulos. Para cobrir a diferença, todas as casas livres exclusivas dela precisam ser △.|The two clues overlap. The '+voteGlyph(a.goal)+' clue needs more triangles. To make up the difference, all open cells unique to that clue must be △.|Las dos pistas se superponen. La pista '+voteGlyph(a.goal)+' necesita más triángulos. Para cubrir la diferencia, todas sus casillas libres exclusivas deben ser △.':
  a?T('A pista|The clue|La pista')+' '+voteGlyph(a.goal)+' '+T('pede|needs|pide')+' '+voteName(a.goal)+'. '+T(a.need?'Já há pontos suficientes. Complete as casas livres desse grupo com triângulos.|There are enough dots already. Fill the remaining cells of this group with triangles.|Ya hay suficientes puntos. Completa los huecos de este grupo con triángulos.':'Já há triângulos suficientes. As casas livres desse grupo só podem receber pontos.|There are enough triangles already. All open cells in this group must be dots.|Ya hay suficientes triángulos. Las casillas libres de este grupo deben llevar puntos.'):''
 const guide=first?'No bloco superior esquerdo, a pista ● pede três pontos. Já há dois e um triângulo. Escolha ● para o centro.|The upper-left clue calls for three dots. You already have two dots and a triangle. Choose ● for the center.|La pista de arriba a la izquierda pide tres puntos. Ya hay dos puntos y un triángulo. Elige ● para el centro.':switchShape
 const act=(a,j)=>{
  if(a==='c')return select(j)
  if(sol[id]===j)return play(id)
  const impossible=clues.find(x=>x.open.includes(id)&&((j===1&&!x.need)||(j===0&&x.need===x.open.length)))
  if(impossible)return bad(T('Esse símbolo passaria do limite da pista|That would exceed the limit for clue|Eso superaría el límite de la pista')+' '+voteGlyph(impossible.goal)+'. '+T('O grupo precisa de|This group needs|El grupo necesita')+' '+voteName(impossible.goal)+'.')
  bad('Confira as pistas que se sobrepõem. Cada casa compartilhada precisa valer para todos os grupos que a incluem.|Check the overlapping clues. A shared cell must work for every group it belongs to.|Revisa las pistas superpuestas. Una casilla compartida debe servir para todos sus grupos.')
 }
 return pack(grid,guide,why,id==null?'':phr(id,w,readable[sol[id]]),act,!free.length)
})
}

const byName=Object.fromEntries(gallery.map(k=>[k.name,k]))
gallery.splice(0,gallery.length,...order.map(v=>byName[v]))
const total=order.length,category=j=>sections.findIndex(a=>a.includes(j))
sections.forEach(g=>tabs.push(g.includes(J)?J:g[0]))
const family=k=>T(sectionNames[k])
const caption=k=>T(['Guiado|Guided|Guiado','Fácil|Easy|Fácil','Médio|Medium|Medio','Difícil|Hard|Difícil','Mestre|Expert|Experto'][k])
const key=()=>5*J+N
function go(j,n=0){J=j;N=n;tabs[category(j)]=j;opened=false}
function draw(){
 root.lang=['pt-BR','en','es'][L]
 root.querySelector('#approved-l').textContent=['PT','EN','ES'][L]
 lang.setAttribute('aria-label',T('Idioma|Language|Idioma'))
 menu.innerHTML=(opened?T('Fechar ×|Close ×|Cerrar ×'):total+' '+T('jogos|games|juegos'))+(opened?'':tag('','carat'))
 menu.setAttribute('aria-expanded',String(opened))
 if(opened){
  main.innerHTML='<div class="menuhead"><h2>'+T(menuTitle)+'</h2></div><div class="groups">'+sections.map((g,k)=>'<div class="tag">'+family(k)+'</div>'+g.map(j=>{
   const count=seq(5).filter(t=>states[5*j+t]?.won).length
   return btn('g'+j,'<small>'+(count===5?'✓':pad(j+1))+'</small>'+gallery[j].name,J===j?'here':'')
  }).join('')).join('')+'</div>'
  return
 }
 state=states[key()]??(states[key()]=fresh())
 const cat=category(J),item=gallery[J]
 m=state.moves;show=state.hint;reveal=show===2;d=data[J][N]
 first=!N&&!m.length&&!state.sel.length&&!state.pencil
 current=item.game()
 if(N>0&&item.name==='Underpass')current.g='Toque numa casa livre e escolha o traço. Ele pode atingir duas pistas de uma vez.|Choose an open cell, then a stroke. It can touch two clues at once.|Toca una casilla libre y elige la raya. Puede tocar dos pistas a la vez.'
 done=state.won=current.win
 const nav='<div class="tabs">'+R(sections.length,i=>btn('t'+i,family(i)+'<small>'+pad(sections[i].length)+'</small>',cat===i?'active':'','','aria-pressed="'+(cat===i)+'"'))+'</div>'
 const lv='<div class="levels"><span class="stage">'+caption(N)+'</span>'+R(5,i=>btn('l'+i,states[5*J+i]?.won&&i!==N?'✓':i+1,i===N?'chosen':'',T('Fase|Level|Nivel')+' '+(i+1)+' · '+caption(i),'aria-pressed="'+(i===N)+'"'))+'</div>'
 const top='<div class="intro"><div class="bar"><div class="tag">'+pad(J+1)+' / '+pad(total)+'</div>'+lv+'</div><div class="strip"><h2>'+item.name+'</h2><div class="nav">'+btn('prev','←','','Jogo anterior|Previous game|Juego anterior')+btn('next','→','','Próximo jogo|Next game|Juego siguiente')+'</div></div><div class="description">'+T(item.rule).replaceAll('{n}',String(d.w))+'</div></div>'
 const message=done?T(current.msg||'Tudo certo. Experimente o próximo nível ou use as setas para trocar de jogo.|All set. Try the next level or use the arrows to change games.|Todo correcto. Prueba el siguiente nivel o usa las flechas para cambiar de juego.'):T(state.error||(reveal?current.reveal:show?current.h:current.g))
 const label=done?(inFlow()&&m.at(-1)?.assisted?'Solução|Solution|Solución':'Resolvido|Solved|Resuelto'):state.error?'Confira a pista|Check the clue|Revisa la pista':reveal?'Jogada|Move|Jugada':show?'Raciocínio|Reasoning|Razonamiento':first?'Primeira jogada|First move|Primera jugada':'Sua vez|Your turn|Tu turno'
 const notice='<div class="notice'+(state.error?' warning':'')+'" role="'+(state.error?'alert':'status')+'" aria-live="polite"><b>'+T(label)+'</b>'+message+'</div>'
 const undo=btn('undo',T('↶ Desfazer|↶ Undo|↶ Deshacer'),'','',!m.length&&!state.sel.length?'disabled':'')
 const reset=btn('reset',T('Reiniciar|Restart|Reiniciar'))
 const action=done?btn(N<4?'advance':'next',N<4?T('Nível|Level|Nivel')+' '+(N+2)+' →':T('Próximo →|Next →|Siguiente →'),'action'):btn('help',T(reveal?'Ocultar|Hide|Ocultar':show?'Mostrar jogada|Show move|Ver jugada':'Ver pista|Hint|Ver pista'),'action')
 const area='<div class="field" role="group" aria-label="'+item.name+'">'+current.b+'</div>'
 main.innerHTML=nav+'<div class="bodygrid">'+top+area+notice+'</div><div class="feet"><div class="actions">'+undo+reset+'</div>'+action+'</div>'
 if(done)main.querySelectorAll('.field button').forEach(el=>{el.disabled=true;el.style.opacity='1'})
}
root.addEventListener('click',evt=>{
 const b=evt.target.closest('button[data-act]')
 if(!b||b.disabled)return
 const a=b.dataset.act,i=Number(a.slice(1))
 if(a==='menu')opened=!opened
 else if(a==='next'||a==='prev')go((J+(a==='next'?1:total-1))%total)
 else if(a==='advance')go(J,N+1)
 else if(/^g[0-9]/.test(a))go(i)
 else if(/^t[0-2]/.test(a)){if(i!==category(J))go(tabs[i])}
 else if(/^l[0-4]/.test(a))go(J,i)
 else if(a==='help'){if(state.pencil)state.pencil=false;if(inFlow()){state.tool=1;state.sel=[];state.checked=false}if(gallery[J].name==='Fold'&&state.zoom&& !d.sol.some(j=>Math.floor(j%d.w/(d.w/2))===state.zoom-1&&!m.includes(j)&&!d.g.includes(j)))state.zoom=0;state.error='';state.hint=(state.hint+1)%3}
 else if(a==='undo'){
  if(inFlow())state.checked=false
  if(state.sel.length)state.sel.pop()
  else if(inFlow()&&m.length)(state.future??=[]).push(m.pop())
  else m.pop()
  good()
 }else if(a==='reset')states[key()]=inFlow()?{...fresh(),failures:state.failures||0}:fresh()
 else if(!done&&gallery[J].name==='Underpass'&&N>0&&a[0]==='c'){state.sel=[i];good()}
 else if(!done)current.act(a[0],i)
 draw()
 if(evt.detail===0){
  const back=root.querySelector('button[data-act="'+a+'"]:not(:disabled)')||main.querySelector('.field button:not(:disabled)')||main.querySelector('.action')
  back?.focus({preventScroll:true})
 }
})

function inFlow(){return !opened&&gallery[J].name==='Inflow'}
main.addEventListener('change',event=>{
 if(!inFlow()||!event.target.matches('select[data-flow-tool]'))return
 state.tool=Number(event.target.value);state.sel=[];state.checked=false;good()
 draw()
 main.querySelector('select[data-flow-tool]')?.focus({preventScroll:true})
})
root.addEventListener('keydown',event=>{
 if(!inFlow()||event.target.matches('select'))return
 const cell=event.target.closest('button[data-flow]')
 const k=event.key
 if((event.ctrlKey||event.metaKey)&&!event.altKey&&['z','y'].includes(k.toLowerCase())){
  event.preventDefault()
  main.querySelector('[data-act="'+(k.toLowerCase()==='y'||event.shiftKey?'p1':'undo')+'"]')?.click()
  if(cell)main.querySelector('[data-flow="'+cell.dataset.flow+'"]')?.focus({preventScroll:true})
  return
 }
 if(!cell||done)return
 const i=Number(cell.dataset.flow),w=d.w,count=w*d.h
 const next={ArrowUp:i-w,ArrowRight:i%w===w-1?i:i+1,ArrowDown:i+w,ArrowLeft:i%w===0?i:i-1,Home:d.root===0?1:0,End:d.root===count-1?count-2:count-1}[k]
 if(Number.isInteger(next)){
  event.preventDefault()
  if(next>=0&&next<count)main.querySelector('[data-flow="'+next+'"]')?.focus({preventScroll:true})
  return
 }
 if(k==='Escape'||k==='Delete'||k==='Backspace'){
  event.preventDefault()
  state.sel=[];state.checked=false;good()
  if(k!=='Escape'&&i!==d.root){
   const tool=state.tool;state.tool=6
   const action=gallery[J].game().act
   action('c',i);state.tool=tool
  }
  draw();main.querySelector('[data-flow="'+i+'"]')?.focus({preventScroll:true})
 }
})
lang.addEventListener('change',()=>{L=Number(lang.value);for(const s of states)if(s)s.error='';draw()})
draw()
})()
