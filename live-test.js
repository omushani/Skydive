'use strict'
const server=require('./server')
const assert=require('node:assert/strict')
server.listen(0,'127.0.0.1',async()=>{
 try{
  const base='http://127.0.0.1:'+server.address().port
  const info=await (await fetch(base+'/daily',{signal:AbortSignal.timeout(32000)})).json()
  console.log('Movie feed:',info.status,info.films.length,'records')
  assert.equal(info.status,'updated','No live results. Check the connection and query service.')
  assert(info.films.length>0&&info.films.every(f=>!f.director))
  async function play(d){
   const x=await (await fetch(base+'/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})).json()
   assert(!x.error&&!x.expired,x.error||'Room expired');return x
  }
  let a=await play({action:'create',name:'Tester A'})
  const b=await play({action:'join',name:'Tester B',code:a.code})
  function send(p,action,extra={}){return play({action,code:p.code,key:p.key,v:p.v,token:p.token,...extra})}
  a=await send(a,'poll')
  a=await send(a,'start',{g:16,n:30})
  assert.equal(a.edition.count,info.films.length)
  let seen=0,telugu=0
  for(let i=1;i<=30;i++){
   const guest=await send(b,'poll')
   assert.deepEqual(guest.q,a.q);assert(!guest.q.key&&!guest.q.url)
   await send(guest,'answer',{value:0})
   a=await send(a,'answer',{value:1})
   if(a.q.source==='Wikidata'){
    seen++;if(a.q.language==='Telugu')telugu++;assert(info.films.some(f=>a.q.url.endsWith('/'+f.id)&&a.q.text.includes(f.title)))
    console.log(a.q.text,a.q.key,a.q.url)
   }
   if(i<30)a=await send(a,'next')
  }
  assert.equal(a.stage,'final');assert.equal(seen,info.films.length)
  assert(telugu>0,'No Telugu film questions reached the room')
  assert.equal(telugu,info.films.filter(f=>f.telugu).length)
  console.log(telugu,'Telugu questions')
  console.log('PASS: external records through a 30-round room')
 }catch(err){console.error(err.message);process.exitCode=1}finally{server.close()}
})
