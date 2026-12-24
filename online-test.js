const server=require('./server'),assert=require('node:assert/strict'),vm=require('node:vm')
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
for(let g=0;g<16;g++){
await a("chosen="+g+";lengthChoice=3;send('start',{g:chosen,n:3})")
for(let n=1;n<=3;n++){
await b(poll)
assert.equal(a('r.stage'),'play')
assert.equal(b('r.round'),n)
assert.equal(a('r.q.text'),b('r.q.text'))
await Promise.all([a("send('answer',{value:0})"),b("send('answer',{value:1})")])
await Promise.all([a(poll),b(poll)])
assert.equal(a('r.stage'),n===3?'final':'result')
assert.equal(a('r.stage'),b('r.stage'))
if(n<3)await a("send('next')")
}
await a("send('lobby')")
}
console.log('Local HTTP test passed across 16 games with two simulated browsers')
}finally{server.close()}})
