const assert=require('node:assert/strict'),vm=require('node:vm'),server=require('./server'),{games,room,act,view}=require('./engine')
const html=require('fs').readFileSync(__dirname+'/Jalsa.html','utf8')
const src=html.split('<script>')[1].split('</script>')[0]
assert(src.includes(require('fs').readFileSync(__dirname+'/engine.js','utf8')))
for(let g=0;g<16;g++){
for(let repeat=0;repeat<10;repeat++){
let r=room(['A','B','C'])
let go=(action,x={})=>act(r,0,{action,v:r.v,...x})
go('start',{g,n:10})
for(let j=1;j<=10;j++){
let q=r.q
assert(q&&q.text)
assert.equal(new Set(q.options).size,q.options.length)
assert(!('key' in view(r,1).q))
let idx=q.mode?0:q.options.indexOf(q.key)
assert(idx>=0)
for(let id=0;id<3;id++)act(r,id,{action:'answer',value:id===0?idx:q.mode==='battle'?2:idx,token:r.token})
assert.equal(r.scores[0],100*j)
if(j<10)go('next')
}
assert.equal(r.stage,'final')
}}
console.log('160 matches, 1600 rounds passed')
function api(obj){return new Promise(resolve=>server.emit('request',{method:'POST',url:'/game',headers:{'content-type':'application/json'},setEncoding(){},async *[Symbol.asyncIterator](){yield JSON.stringify(obj)}},{setHeader(){},end(x){resolve(JSON.parse(x))}}))}
async function test(){
let h=await api({action:'create',name:'Om'});assert(h.key,h.error)
let send=(p,action,d={})=>api({key:p.key,code:h.code,action,v:p.v,...d})
let b=await api({action:'join',name:'Sai',code:h.code})
assert.equal(b.id,1);assert((await send(b,'start',{g:0,n:3})).error)
h=await send(h,'poll')
h=await send(h,'start',{g:0,n:3})
assert.equal(h.stage,'play')
for(let i=0;i<3;i++){
b=await send(b,'poll')
assert.deepEqual(b.q,h.q)
b=await send(b,'answer',{value:1,token:b.token})
assert.equal(b.answers[1],true)
assert((await send(b,'answer',{value:0,token:b.token})).error)
h=await send(h,'answer',{value:2,token:h.token})
assert.deepEqual(h.answers,[2,1])
if(i<2)h=await send(h,'next')
}
assert.equal(h.stage,'final')
h=await send(h,'lobby');h=await send(h,'remove',{index:1});assert((await send(b,'poll')).expired)
console.log('Room API passed')
let els={},dom={querySelector:s=>els[s]??={innerHTML:'',close(){},insertAdjacentHTML(){},children:[]},createElement:()=>({style:{},remove(){}}),body:{append(){}}}
let ctx=vm.createContext({document:dom,URLSearchParams,location:{search:'',protocol:'file:'},setInterval(){},scrollTo(){},setTimeout(){}})
vm.runInContext(src,ctx)
assert.equal(els['.grid'].innerHTML.split('class=card').length,17)
vm.runInContext("setup(false);r=room(['A','B']);lengthChoice=3;start();for(let j=0;j<3;j++){question();send('answer',{value:0});question();send('answer',{value:1});if(j<2)send('next')}",ctx)
assert(els.main.innerHTML.includes('Play again'))
vm.runInContext("send('lobby')",ctx);assert(els.main.innerHTML.includes('Next game'))
console.log('Offline screen flow passed')
}
test()

