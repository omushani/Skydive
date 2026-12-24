const {indiaDay}=require('./engine')
function query(ms){
 return `PREFIX wd: <http://www.wikidata.org/entity/>
PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX p: <http://www.wikidata.org/prop/>
PREFIX ps: <http://www.wikidata.org/prop/statement/>
PREFIX psv: <http://www.wikidata.org/prop/statement/value/>
PREFIX wikibase: <http://wikiba.se/ontology#>
PREFIX prov: <http://www.w3.org/ns/prov#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT DISTINCT ?film ?title ?date ?name ?lang WHERE {
 VALUES ?lang {wd:Q8097 wd:Q1860}
 ?film wdt:P577 ?date; wdt:P31 wd:Q11424; wdt:P364 ?lang; wdt:P57 ?director; rdfs:label ?title .
 FILTER(?date >= "${indiaDay(ms-365*86400000)}T00:00:00Z"^^xsd:dateTime && ?date <= "${indiaDay(ms)}T00:00:00Z"^^xsd:dateTime)
 FILTER(?lang=wd:Q8097 || ?date >= "${indiaDay(ms-60*86400000)}T00:00:00Z"^^xsd:dateTime)
 ?film p:P577 ?publication .
 ?publication ps:P577 ?date; psv:P577 ?stamp .
 ?stamp wikibase:timePrecision 11 .
 ?film p:P57 ?credit .
 ?credit ps:P57 ?director; prov:wasDerivedFrom ?ref .
 ?director rdfs:label ?name .
 FILTER(LANG(?name)="en" && LANG(?title)="en")
} ORDER BY DESC(?date) ?film LIMIT 500`
}
function parse(data,ms){
 const rows=data?.results?.bindings
 if(!Array.isArray(rows))throw Error('Invalid response')
 const byId=new Map(),ambiguous=new Set(),titles=new Map()
 const ok=x=>typeof x==='string'&&x.length>=2&&x.length<=80&&/^[\p{L}\p{M}\p{N} .,:’'!?&()–-]+$/u.test(x)&&!/^Q\d+$/.test(x)
 for(let row of rows){
  if(typeof row?.film?.value!=='string'||typeof row?.date?.value!=='string'||typeof row?.lang?.value!=='string')continue
  const id=row?.film?.value?.match(/^https?:\/\/www\.wikidata\.org\/entity\/(Q[1-9]\d*)$/)?.[1]
  const title=row?.title?.value,director=row?.name?.value,date=row?.date?.value?.slice(0,10),lang=row?.lang?.value?.split('/').pop()
  if(!id||!ok(title)||!ok(director)||!['Q8097','Q1860'].includes(lang)||!/^\d{4}-\d\d-\d\d$/.test(date)||date<indiaDay(ms-(lang==='Q8097'?365:60)*86400000)||date>indiaDay(ms)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)continue
  const prev=byId.get(id)
  if(prev&&prev.director!==director)ambiguous.add(id)
  const normalized=title.toLowerCase()
  if(titles.has(normalized)&&titles.get(normalized)!==id){
   ambiguous.add(id);ambiguous.add(titles.get(normalized))
  }
  titles.set(normalized,id)
  byId.set(id,{id,title,director,date:prev&&prev.date<date?prev.date:date,telugu:prev?.telugu||lang==='Q8097'})
 }
 if(rows.length&&!rows.some(r=>['film','name','title','date','lang'].every(k=>typeof r?.[k]?.value==='string'&&r[k].value.length>0)))throw Error('No usable response fields')
 return [...byId.values()].filter(x=>!ambiguous.has(x.id)).sort((a,b)=>Number(b.telugu)-Number(a.telugu)||b.date.localeCompare(a.date)).slice(0,8)
}
function makeFeed(load=fetch,clock=Date.now){
 let last,pending,checked=0,failed=false
 function status(){
  const use=last&&clock()-last.at<86400000
  return {checked,success:last?.at,status:failed?(use&&last.films.length?'cached':'unavailable'):use&&last.films.length?'updated':'empty',films:use?last.films:[]}
 }
 async function refresh(){
  const ms=clock()
  if(pending)return pending
  if(checked&&indiaDay(ms)===indiaDay(checked)&&ms-checked<(failed?900000:21600000))return status()
  checked=ms
  pending=(async()=>{
   try{
    const res=await load('https://query-next.wikidata.org/sparql?format=json&query='+encodeURIComponent(query(ms)),{headers:{Accept:'application/sparql-results+json','User-Agent':'JalsaParty/2.0 (https://github.com/omushani/Skydive)'},signal:AbortSignal.timeout(25000),redirect:'error'})
    if(!res.ok)throw Error('Feed unavailable')
    last={at:ms,films:parse(await res.json(),ms)};failed=false
   }catch{failed=true}
   return status()
  })()
  try{return await pending}finally{pending=null}
 }
 refresh.current=status
 return refresh
}
module.exports={makeFeed,parse,query}
