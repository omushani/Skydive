const http=require('node:http'),fs=require('node:fs'),crypto=require('node:crypto')
const {room,act,view}=require('./engine')
function buildServer(refresh=require('./feed').makeFeed()){
async function matchFeed(){
 // Allow a slow refresh to finish in the background without delaying a match.
 let timer
 try{
  return await Promise.race([refresh(),new Promise(resolve=>{
   timer=setTimeout(()=>{
    let b=refresh.current?.()
    resolve(b?.films.length?{...b,status:'cached'}:{status:'pending',films:[]})
   },4000)
  })])
 }finally{clearTimeout(timer)}
}
const waiting=new WeakMap()
function notify(r){for(let done of [...waiting.get(r)||[]])done()}
function wait(r,res){return new Promise(resolve=>{
 let set=waiting.get(r)
 if(!set)waiting.set(r,set=new Set())
 if(set.size>=30)return resolve()
 const timer=setTimeout(done,8000)
 function done(){clearTimeout(timer);set.delete(done);res.off('close',done);resolve()}
 set.add(done);res.once('close',done)
})}
const html=fs.readFileSync(__dirname+'/Jalsa.html'),rooms=new Map()
setInterval(()=>{for(let [c,r] of rooms)if(Date.now()-r.last>3600000)rooms.delete(c)},60000).unref()
const server=http.createServer(async(req,res)=>{
res.setHeader('Cache-Control','no-store')
res.setHeader('X-Content-Type-Options','nosniff')
if(req.method==='GET'&&req.url.split('?')[0]==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html)}
res.setHeader('Content-Type','application/json')
function send(d){res.end(JSON.stringify(d))}
try{
if(req.method==='GET'&&req.url==='/daily'){
 const b=await refresh()
 return send({...b,films:b.films.map(({title,date,id,telugu})=>({title,date,id,telugu:!!telugu}))})
}
if(req.method!=='POST'||req.url!=='/game'||req.headers['content-type']!=='application/json')throw Error('Invalid request')
let data='';req.setEncoding('utf8')
for await(let part of req){data+=part;if(data.length>2000)throw Error('Too large')}
let d=JSON.parse(data),code=d.code,r=rooms.get(code),key=d.key
if(d.action==='create'||d.action==='join'){
let name=String(d.name||'').trim()
if(!name||name.length>18)throw Error('Use a name up to 18 characters.')
if(d.action==='create'){
if(rooms.size>=500)throw Error('Room limit reached.')
do{code=Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[crypto.randomInt(32)]).join('')}while(rooms.has(code))
r=room();r.keys=[];rooms.set(code,r)
}
if(!r)throw Error('Room not found. Check the code.')
if(r.stage!=='lobby')throw Error('Wait for the host to return to the lobby.')
if(r.names.length>=12)throw Error('Room full.')
if(r.names.some(x=>x.toLowerCase()===name.toLowerCase()))throw Error('Name taken. Try another.')
key=crypto.randomUUID();r.keys.push(key);r.names.push(name);r.scores.push(0);r.v++
}
let id=r?.keys.indexOf(key)
if(!r||id<0)return send({expired:true})
if(d.action==='leave'){
if(!id)rooms.delete(code)
else if(r.stage==='lobby')act(r,0,{action:'remove',index:id,v:r.v})
notify(r);return send({})
}
if(d.action==='poll'&&d.watch===true&&r.g===16&&r.v===d.v){
 await wait(r,res)
 if(res.destroyed)return
 if(!rooms.has(code)||!r.keys.includes(key))return send({expired:true})
 id=r.keys.indexOf(key)
}
if(!['create','join','poll'].includes(d.action)){
 const feed=d.action==='start'&&id===0&&d.g===16?await matchFeed():undefined
 if(!rooms.has(code)||r.keys[id]!==key)return send({expired:true})
 act(r,id,d,feed)
}
if(d.action!=='poll')notify(r)
r.last=Date.now()
send(d.action==='poll'&&d.v===r.v?{same:true}:{code,key,...view(r,id)})
}catch(e){send({error:e.message})}
})
return server
}
const server=buildServer()
server.buildServer=buildServer
if(require.main===module)server.listen(process.env.PORT||3000,process.env.PORT?'0.0.0.0':'127.0.0.1',()=>console.log('Jalsa running'))
module.exports=server

