const http=require('node:http'),fs=require('node:fs'),crypto=require('node:crypto')
const {room,act,view}=require('./engine')
const html=fs.readFileSync(__dirname+'/Jalsa.html'),rooms=new Map()
setInterval(()=>{for(let [c,r] of rooms)if(Date.now()-r.last>3600000)rooms.delete(c)},60000).unref()
const server=http.createServer(async(req,res)=>{
res.setHeader('Cache-Control','no-store')
res.setHeader('X-Content-Type-Options','nosniff')
if(req.method==='GET'&&req.url.split('?')[0]==='/'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html)}
res.setHeader('Content-Type','application/json')
function send(d){res.end(JSON.stringify(d))}
try{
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
return send({})
}
if(!['create','join','poll'].includes(d.action))act(r,id,d)
r.last=Date.now()
send(d.action==='poll'&&d.v===r.v?{same:true}:{code,key,...view(r,id)})
}catch(e){send({error:e.message})}
})
if(require.main===module)server.listen(process.env.PORT||3000,process.env.PORT?'0.0.0.0':'127.0.0.1',()=>console.log('Jalsa running'))
module.exports=server
