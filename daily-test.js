async function verify(engine,feed){
 const {indiaDay,reel,room,act,view}=engine
 function check(v,msg){if(!v)throw Error(msg)}
// Transcribed from the 24 December 2026 QLever table. Includes a date duplicate and a co-directed film.
const captured=[
 ['Q136766457','Jumanji: Open World','2026-12-23','Jake Kasdan'],
 ['Q124714245','Dune: Part Three','2026-12-18','Denis Villeneuve'],
 ['Q124714245','Dune: Part Three','2026-12-17','Denis Villeneuve'],
 ['Q124714245','Dune: Part Three','2026-12-16','Denis Villeneuve'],
 ['Q133885802','The Debut','2026-12-11','Jesse Eisenberg'],
 ['Q136410908','Bad Day','2026-12-11','Jake Szymanski'],
 ['Q138029709','Clarissa','2026-12-11','Chuko Esiri'],
 ['Q138029709','Clarissa','2026-12-11','Arie Esiri'],
 ['Q137356269','Buddy','2026-12-10','Casper Kelly']
]
const rows=captured.map(([id,title,date,name])=>({film:{value:'http://www.wikidata.org/entity/'+id},title:{value:title},date:{value:date+'T00:00:00Z'},name:{value:name},lang:{value:'http://www.wikidata.org/entity/Q1860'}}))
const stamp=Date.parse('2026-12-24T08:00:00Z')
const films=feed.parse({results:{bindings:rows}},stamp)
check(films.length===5&&films[1].date==='2026-12-16'&&films[1].director==='Denis Villeneuve'&&!films.some(f=>f.title==='Clarissa'),'live sample')
const sample=reel(30,{films},'2026-12-24')
check(sample.filter(q=>q.source==='Wikidata').length===5&&sample.find(q=>q.text.includes('Dune: Part Three')).key==='Denis Villeneuve','sample quiz')
check(!feed.query(stamp).includes('NOT EXISTS')&&feed.query(stamp).includes('2026-10-25'),'production query')
 // Telugu results from the 24 Dec 2026 public QLever query.
 const tf=[['Q141682656','Dharmasthala Niyojakavargam','2026-09-04','Jai Jnana Prabha Thota'],['Q135647565','Mana Shankara Vara Prasad Garu','2026-01-12','Anil Ravipudi'],['Q124301053','The RajaSaab','2026-01-09','Maruthi Dasari']]
 const teluguRows=tf.map(([id,title,date,name])=>({film:{value:'http://www.wikidata.org/entity/'+id},title:{value:title},date:{value:date+'T00:00:00Z'},name:{value:name},lang:{value:'http://www.wikidata.org/entity/Q8097'}}))
 const combined=feed.parse({results:{bindings:[...rows,...teluguRows]}},stamp)
 check(combined.length===8&&combined.slice(0,3).every(f=>f.telugu),'Telugu priority')
 const cards=reel(30,{films:combined},'2026-12-24')
 for(const [id,title,date,name] of tf){
  const q=cards.find(q=>q.url.endsWith('/'+id))
  check(q?.language==='Telugu'&&q.text.includes(title)&&q.key===name&&new Set(q.options).size===4,'Telugu quiz credit')
 }
 check(feed.parse({results:{bindings:teluguRows.map(row=>({...row,lang:{value:'http://www.wikidata.org/entity/Q1860'}}))}},stamp).length===0,'60 day English window')
 const bad=await feed.makeFeed(async()=>({ok:false,status:503}),()=>stamp)()
 check(bad.status==='unavailable'&&bad.films.length===0,'cold outage')
 const empty=await feed.makeFeed(async()=>({ok:true,json:async()=>({results:{bindings:[]}})}),()=>stamp)()
 check(empty.status==='empty'&&!empty.films.length,'empty response')
 const broken=await feed.makeFeed(async()=>({ok:true,json:async()=>({results:{bindings:[{}]}})}),()=>stamp)()
 check(broken.status==='unavailable','bad feed rows')
 console.log('PASS: 3 captured Telugu credits in 30 rounds, source links, clean empty result, malformed data and 503')
 let now=Date.parse('2026-12-24T18:29:00Z'),calls=0,fail=false
 const row=(id,title,date,lang)=>({film:{value:'http://www.wikidata.org/entity/Q'+id},title:{value:title},name:{value:'Test Director'},date:{value:date},lang:{value:'http://www.wikidata.org/entity/'+lang}})
 const list=[row(1,'First','2026-12-23','Q1860'),row(2,'Second','2026-12-19','Q8097'),row(2,'Second','2026-12-19','Q8097'),row(3,'Future','2027-01-09','Q8097'),row(4,'<bad>','2026-12-19','Q8097'),row(5,'Old','2020-02-01','Q8097')]
 let refresh=feed.makeFeed(async()=>{calls++;if(fail)throw Error('Offline');return {ok:true,json:async()=>({results:{bindings:list}})}},()=>now)
 let [b]=await Promise.all([refresh(),refresh()])
 check(calls===1&&b.films.length===2&&b.films[0].title==='Second','filter or concurrency')
 let day=indiaDay(now)
 now+=60000;await refresh()
 check(calls===2&&day!==indiaDay(now),'IST rollover')
 fail=true;now+=21600000;check((await refresh()).status==='cached','cache')
 await refresh();check(calls===3,'backoff')
 now+=900000;await refresh();check(calls===4,'retry')
 now+=86400000;check(!(await refresh()).films.length,'cache expiry')
 fail=false;now+=900000;check((await refresh()).films.length===2,'recovery')
 let previous
 for(let i=0;i<365;i++){
  const d=indiaDay(now+i*86400000),set=reel(30,{},d)
  check(new Set(set.map(q=>q.text)).size===30,'duplicates')
  check(set.every(q=>q.options.includes(q.key)&&new Set(q.options).size===4&&q.url.startsWith('https://')),'options')
  check(set[0].text.includes('Doomsday')&&JSON.stringify(set)!==previous,'rotation')
  previous=JSON.stringify(set)
 }
 let r=room(['A','B'])
 act(r,0,{action:'start',g:16,n:30,v:r.v},b)
 b.films.length=0
 check(r.deck[1].text.includes('Second'),'pinned edition')
 for(let i=1;i<=30;i++){
  let q=view(r,1).q
  check(!q.key&&!q.url&&!q.source&&!view(r,1).deck,'hidden answers')
  for(let j=0;j<2;j++)act(r,j,{action:'answer',token:r.token,value:q.options.indexOf(r.q.key)})
  check(r.scores[0]===100*i&&r.scores[1]===100*i&&view(r,0).q.url,'score and citation')
  if(i<30)act(r,0,{action:'next',v:r.v})
 }
 check(r.stage==='final','final')
 return 'PASS: captured movie rows, refresh, filtering, IST midnight, outage, recovery, 365 decks and a 30-round match'
}
verify(require('./engine'),require('./feed')).then(console.log)

