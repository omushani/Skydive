// Replay public QLever results through the real parser, HTTP routes and clients.
const {makeFeed}=require('./feed')
const sample=[
 ['Q141682656','Dharmasthala Niyojakavargam','2026-09-04','Jai Jnana Prabha Thota'],
 ['Q135647565','Mana Shankara Vara Prasad Garu','2026-01-12','Anil Ravipudi'],
 ['Q124301053','The RajaSaab','2026-01-09','Maruthi Dasari']
]
const bindings=sample.map(([id,title,date,name])=>({film:{value:'http://www.wikidata.org/entity/'+id},title:{value:title},date:{value:date+'T00:00:00Z'},name:{value:name},lang:{value:'http://www.wikidata.org/entity/Q8097'}}))
let fail=false,now=Date.parse('2026-12-24T08:00:00Z')
const refresh=makeFeed(async()=>({ok:!fail,json:async()=>({results:{bindings}})}),()=>now)
const server=require('./server').buildServer(refresh),assert=require('node:assert/strict'),vm=require('node:vm')
const html=require('fs').readFileSync(__dirname+'/Jalsa.html','utf8')
server.listen(0,'127.0.0.1',async()=>{
try{
let origin='http://127.0.0.1:'+server.address().port
assert.equal(await (await fetch(origin)).text(),html)
function client(search){
let elements={},ctx=vm.createContext({URLSearchParams,location:{origin,protocol:'http:',search},document:{querySelector:s=>elements[s]??={innerHTML:'',close(){},style:{}},createElement:()=>({style:{},remove(){}}),body:{append(){}}},sessionStorage:{},AbortSignal,fetch:(path,opt)=>fetch(origin+path,opt),setInterval(){},scrollTo(){},setTimeout(){},clearTimeout(){}})
let run=s=>vm.runInContext(s,ctx)
run(html.split('<script>')[1].split('</script>')[0])
return run}
let a=client('')
await a("setup(true);request({action:'create',name:'Host'})")
let b=client('?room='+a('r.code'))
assert(b("main.innerHTML.includes('Join the gang')"))
await b("request({action:'join',name:'Guest',code:linkCode})")
let poll="request({action:'poll'})"
await a(poll)
for(let g=0;g<17;g++){
let rounds=g===16?30:3;await a("chosen="+g+";lengthChoice="+rounds+";send('start',{g:chosen,n:lengthChoice})")
for(let n=1;n<=rounds;n++){
await b(poll)
assert.equal(a('r.stage'),'play')
assert.equal(b('r.round'),n)
assert.equal(a('r.q.text'),b('r.q.text'))
if(g===16){
assert.equal(a('r.edition.count'),3);assert.equal(b('r.edition.telugu'),3)
assert.equal(b('r.q.url'),undefined)
assert.equal(b('r.q.key'),undefined)
if([2,5,9].includes(n))assert(b('r.q.text').includes(sample[[2,5,9].indexOf(n)][1]))
if(n===3){
 fail=true;now+=21600000
 let stale=await (await fetch(origin+'/daily')).json()
 assert.equal(stale.status,'cached');assert.equal(stale.films.length,3)
 assert(stale.films.every(f=>f.telugu&&!f.director))
 now+=86400000
 let expired=await (await fetch(origin+'/daily')).json()
 assert.equal(expired.status,'unavailable');assert.equal(expired.films.length,0)
}
let push=b("request({action:'poll',watch:true})")
await a("send('answer',{value:0})")
await push
assert.equal(b("r.answers[0]"),true)
await b("send('answer',{value:1})")
}else await Promise.all([a("send('answer',{value:0})"),b("send('answer',{value:1})")])
await Promise.all([a(poll),b(poll)])
assert.equal(a('r.stage'),n===rounds?'final':'result')
assert.equal(a('r.stage'),b('r.stage'));assert.equal(a('JSON.stringify(r.scores)'),b('JSON.stringify(r.scores)'))
if(g===16&&[2,5,9].includes(n)){
 let item=sample[[2,5,9].indexOf(n)]
 assert.equal(b('r.q.key'),item[3]);assert(a('r.q.url').endsWith('/'+item[0]))
}
if(n<rounds)await a("send('next')")
}
await a("send('lobby')")
}
await a("send('start',{g:16,n:30})")
await b(poll)
assert.equal(a('r.edition.count'),0)
assert(b("main.innerHTML.includes('Feed unavailable')"))
let c=client('')
c("r=room(['A','B']);choose(16);start();for(let i=0;i<30;i++){question();send('answer',{value:0});question();send('answer',{value:1});if(i<29)send('next')}")
assert(c("main.innerHTML.includes('Check on')&&r.stage==='final'&&main.innerHTML.includes('30 / 30')"))
console.log('PASS: 3 Telugu reveals during a feed outage, expiry, next room fallback and offline 30-round game')
console.log('Local HTTP test passed across 17 games with two simulated browsers')
}finally{server.close()}})

