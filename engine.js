const games=[
['Emoji Talkies','TFI','Decode the movie','🍿','#ffae76'],
['Mass Meter','TFI','Name the lead actor','🎬','#c5b3ff'],
['Most Likely','Party','Vote for a friend','👑','#ffabcc'],
['Colour Clash','Brain','Pick the ink colour','🎨','#81e3cd'],
['Director’s Cut','TFI','Who called action?','📣','#ffda66'],
['First Show','TFI','Pick the release year','🎟️','#95cdff'],
['Title Twist','TFI','Unscramble film titles','🎞️','#ffaac9'],
['TFI Showdown','TFI','Back the crowd favourite','⚔️','#a6e68c'],
['Would You Rather','Party','Find the popular choice','🤔','#c3b0ff'],
['Quick Maths','Brain','Solve mental puzzles','⚡','#ffdb68'],
['Word Mixer','Brain','Untangle the letters','🔠','#90d5ff'],
['Odd One Out','Brain','Spot the impostor','👀','#ffad82'],
['Hand Battle','Party','Rock, paper, scissors','✌️','#85e0c9'],
['Next Number','Brain','Crack the sequence','🔢','#fda2ba'],
['Movie Pitch','Party','Pick a wild plot twist','🎤','#fed469'],
['Tiny Details','Brain','Count the symbols','🔍','#c4b2ff']
]
const movies=`Eega|🪰❤️🔁|Nani|S. S. Rajamouli|2012
Jersey|🏏👕👦|Nani|Gowtam Tinnanuri|2019
Pushpa: The Rise|🌲🪓🚚|Allu Arjun|Sukumar|2021
RRR|🔥🤝💧🐅|Ram Charan|S. S. Rajamouli|2022
Baahubali: The Beginning|👶🌊⛰️👑|Prabhas|S. S. Rajamouli|2015
Magadheera|🐎⚔️❤️🔁|Ram Charan|S. S. Rajamouli|2009
Rangasthalam|👂📻🌾|Ram Charan|Sukumar|2018
Arjun Reddy|🩺💔🏍️|Vijay Deverakonda|Sandeep Reddy Vanga|2017
Sita Ramam|💌🪖❄️|Dulquer Salmaan|Hanu Raghavapudi|2022
Kalki 2898 AD|🤖🚗🏹🔮|Prabhas|Nag Ashwin|2024
Hanu-Man|🐒💎💪|Teja Sajja|Prasanth Varma|2024
Lucky Baskhar|🏦💵📈|Dulquer Salmaan|Venky Atluri|2024
Guntur Kaaram|🌶️🔥🏭|Mahesh Babu|Trivikram Srinivas|2024
Gabbar Singh|👮🕶️🔫|Pawan Kalyan|Harish Shankar|2012
1: Nenokkadine|1️⃣🎸🧠|Mahesh Babu|Sukumar|2014
Ala Vaikunthapurramuloo|👶🔄🏠💰|Allu Arjun|Trivikram Srinivas|2020
Mahanati|🎥👸🏆|Keerthy Suresh|Nag Ashwin|2018
Agent Sai Srinivasa Athreya|🕵️🚉🔎|Naveen Polishetty|Swaroop RSJ|2019
Karthikeya 2|2️⃣🦚🪈🧭|Nikhil Siddhartha|Chandoo Mondeti|2022
Hi Nanna|👋👨‍👧📷|Nani|Shouryuv|2023
DJ: Duvvada Jagannadham|👨‍🍳🙏🕶️|Allu Arjun|Harish Shankar|2017
Orange|🍊📷🇦🇺|Ram Charan|Bhaskar|2010
Mirchi|🌶️❤️⚔️|Prabhas|Koratala Siva|2013
Businessman|💼🏙️🔫|Mahesh Babu|Puri Jagannadh|2012
Janatha Garage|🌱🔧🚗|Jr NTR|Koratala Siva|2016
Temper|😡👮⚖️|Jr NTR|Puri Jagannadh|2015
Bheemla Nayak|👮🌲🥊|Pawan Kalyan|Saagar K Chandra|2022
Kushi (2001)|📚❤️😤|Pawan Kalyan|S. J. Suryah|2001
Balagam|👪🐦‍⬛🌾|Priyadarshi|Venu Yeldandi|2023
Dasara|🚂⛏️🔥|Nani|Srikanth Odela|2023`.split('\n').map(x=>x.split('|'))
const likely='sleep through their bus stop|become a film director|order food during a chase scene|start a dance at a wedding|go viral by accident|forget why they called|book first-day tickets at 3 AM|win a reality show|laugh during a serious scene|ask the driver for the aux cable|be ready last for a trip|make a great villain|carry snacks for everyone|turn a five-minute story into a trilogy|start a fan club|take 100 selfies in one day|befriend a stranger on the bus|guess the climax before the interval'.split('|')
const rather='Fly/Teleport|Live in the past/See the future|Free movies/Free biryani|Window seat/Aisle seat|Give up memes/Give up sweets|Always whisper/Always sing|Beach trip/Hill station|Read minds/Pause time|Run a café/Own a theatre|No phone for a week/No snacks for a month|Road trip/Train ride|Be famous/Be secretly rich|Win a dance battle/Win a quiz show|Unlimited sleep/Unlimited energy|Speak every language/Talk to animals'.split('|')
const pitch='A bus starts flying. Who is driving?|The villain unmasks. Who is it?|A ghost enters your group chat. What does it want?|Your college is a secret base. What’s inside?|The hero opens a mysterious lunch box…|A wedding gets interrupted by…|The interval twist nobody saw coming?|What saves Hyderabad from aliens?|The hero’s unexpected sidekick?|What is hidden in the cinema seat?|The secret behind a time loop?|What steals the show at a music launch?'.split('|')
const twists='A talking auto|A retired spy|An angry cat|A dancing robot|An invisible teacher|A tiny dinosaur|An alien chef|A time traveller|A cricket umpire|A hungry ghost|A secret twin|A magic slipper|A confused astronaut|A giant pigeon|A runaway magician|A superhero grandma'.split('|')
const words='planet cinema popcorn winter garden monkey rocket coconut festival cricket pillow ticket puzzle wizard laptop journey camera forest mangoes peanut dolphin beach traffic college cricket rainbow galaxy silver biscuit captain travel jungle'.toUpperCase().split(' ')
const groups='apple pear orange banana mango|tiger lion leopard cheetah jaguar|red blue pink green purple|copper iron gold silver zinc|Mars Venus Saturn Earth Jupiter|violin guitar flute piano drum|Monday Friday Tuesday Sunday Saturday|India Japan Nepal France Spain|square triangle circle oval rectangle|rose lily daisy tulip lotus|milk tea coffee juice lemonade|bus car train scooter bicycle|king queen rook knight pawn|tennis hockey cricket rugby football'.split('|').map(x=>x.split(' '))
const colors={Red:'#db213c',Blue:'#2450db',Green:'#008555',Purple:'#9321c5',Orange:'#e76500'}
const rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)]
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(text,key,pool,extra={}){return {text,key,options:mix([key,...mix(new Set(pool)).filter(x=>x!==key).slice(0,3)]),...extra}}
function scramble(s){if(new Set(s).size<2)return s;let t;do{t=mix(s).join('')}while(t===s);return t}
const REEL=16
games.push(['Daily Reel','Movies','30 rounds • TFI + global','🎥','#ffcf63'])
const indiaDay=(ms=Date.now())=>new Date(ms+19800000).toISOString().slice(0,10)
const telugu=[
['Peddi','83075036','Ram Charan','Janhvi Kapoor','Shiva Rajkumar','An athlete fights for recognition of his village.','What gives the labourer in Peddi an edge?','Sporting talent','Legal training','A political office','An inheritance'],
['Epic','82673568','Anand Deverakonda','Vaishnavi Chaitanya','Sivaji','Aditya meets Kadali while studying abroad.','Where does Aditya study in Epic?','London','Paris','Toronto','Sydney'],
['Funky','82673779','Vishwak Sen','Kayadu Lohar','Naresh','A director tries romance as a way to fund a debut.','Whose daughter does the filmmaker pursue in Funky?','A producer’s','A singer’s','A doctor’s','A lawyer’s'],
['Ustaad Bhagat Singh','82180524','Pawan Kalyan','Sreeleela','Raashi Khanna','A cop raised by a teacher takes on a politician.','Who brought up the hero in Ustaad Bhagat Singh?','A teacher','A pilot','A dancer','A judge'],
['Kingdom','81678097','Vijay Deverakonda','Satyadev','Bhagyashri Borse','An officer haunted by family loss infiltrates a crime ring.','Which relative disappeared in the backstory of Kingdom?','Brother','Sister','Father','Mother'],
['The Girlfriend','82050268','Rashmika Mandanna','Dheekshith Shetty','Anu Emmanuel','A college student gets trapped in a controlling relationship.','What does the student in The Girlfriend study?','Literature','Law','Physics','Architecture'],
['HIT: The Third Case','81999621','Nani','Srinidhi Shetty','Rao Ramesh','An undercover investigation in the third film of a crime series.','Which HIT instalment pairs Nani and Srinidhi Shetty?','Third','First','Second','Fourth']
]
const doom=[
['Who directed Avengers: Doomsday?','Anthony and Joe Russo','The Daniels','The Coen brothers','Phil Lord and Chris Miller'],
['How many universes meet in Disney’s Doomsday synopsis?','Three','Two','Four','Five'],
['What U.S. release date does Disney list for Avengers: Doomsday?','18 December 2026','16 December 2026','25 December 2026','1 May 2026'],
['Which duo wrote Doomsday according to Disney?','Stephen McFeely and Michael Waldron','James Gunn and Nicole Perlman','Joss Whedon and Zak Penn','Ryan Coogler and Joe Robert Cole'],
['Who shares producing credits with Louis D’Esposito and Jonathan Schwartz on Doomsday?','Kevin Feige','Peter Safran','Jerry Bruckheimer','David Heyman'],
['Which pair appears in Disney’s Doomsday cast list?','Ian McKellen and Patrick Stewart','Ryan Gosling and Emma Stone','Mark Hamill and Harrison Ford','Daniel Radcliffe and Emma Watson'],
['What is the U.S. rating listed by Disney for Doomsday?','PG-13','PG','R','G'],
['Which role did Marvel announce for Robert Downey Jr. in Doomsday?','Victor von Doom','Hank Pym','Reed Richards','Stephen Strange']]
const ocean=[
['Who directed Moana (2026)?','Thomas Kail','Jon Favreau','Guy Ritchie','Kenneth Branagh'],
['Who plays the title role in the live-action Moana?','Catherine Lagaʻaia','Auliʻi Cravalho','Rena Owen','Frankie Adams'],
['Which island is home to Moana in the 2026 film?','Motunui','Oahu','Kauai','Te Fiti'],
['Which demigod joins Moana on her voyage?','Maui','Hercules','Achilles','Perseus'],
['When does Disney list the U.S. theatrical debut of the 2026 Moana?','10 July','10 August','10 June','10 September'],
['Which live-action Moana cast member is also a producer?','Dwayne Johnson','John Tui','Rena Owen','Frankie Adams']]
function reel(n,feed={},day=indiaDay()){
 let seed=+day.replaceAll('-','')
 function shuffle(xs){
  let a=xs.slice()
  for(let i=a.length-1;i>0;i--){seed=(Math.imul(1664525,seed)+1013904223)>>>0;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}
  return a
 }
 function card([text,key,...wrong],source,url){return {text,key,options:shuffle([key,...wrong]),source,url}}
 const marvel=shuffle(doom).map(x=>x===doom[7]?card(x,'D23','https://d23.com/marvel-studios-announces-avengers-doomsday-cast/'):card(x,'Disney','https://movies.disney.com/avengers-doomsday'))
 const disney=shuffle(ocean).map(x=>card(x,'Disney','https://movies.disney.com/moana-2026'))
 const packs=shuffle(telugu).map(f=>{
  const [t,id,a,b,c,p,...detail]=f,others=shuffle(telugu.filter(x=>x!==f)).slice(0,3),alt=i=>others.map(x=>x[i])
  return shuffle([['Which film fits this clue? '+p,t,...alt(0)],['Which film pairs '+a+' and '+b+'?',t,...alt(0)],['Who stars with '+a+' in '+t+'?',b,...alt(3)],['Who joins '+b+' and '+c+' in '+t+'?',a,...alt(2)],['Who completes the Netflix trio alongside '+a+' and '+b+' in '+t+'?',c,...alt(4)],detail]).map(x=>card(x,'Netflix India','https://www.netflix.com/in/title/'+id))
 })
 const local=Array.from({length:42},(_,i)=>packs[i%7][Math.floor(i/7)])
 const current=(feed.films||[]).slice(0,8).map(f=>{
  const alt=shuffle([...new Set([...feed.films.map(x=>x.director),'Sukumar','Nag Ashwin','Thomas Kail','S. S. Rajamouli','Hanu Raghavapudi'])].filter(x=>x!==f.director)).slice(0,3)
  return {...card(['Who does Wikidata credit as director of '+f.title+' ('+f.date.slice(0,4)+')?',f.director,...alt],'Wikidata','https://www.wikidata.org/wiki/'+f.id),language:f.telugu?'Telugu':'English'}
 })
 return Array.from({length:n},(_,i)=>[0,9,18,27].includes(i)?marvel.shift():[5,15,25].includes(i)?disney.shift():current.length&&[1,4,8,12,16,20,24,28].includes(i)?current.shift():local.shift())
}
function deck(g,n,names,feed){
if(g===REEL)return reel(n,feed)
let pool=[movies,movies,likely,words,movies,movies,movies,movies,rather,words,[...new Set(words)],groups,words,words,pitch,words][g]
if(g===6)pool=pool.filter(m=>m[0]!=='RRR');return mix(pool).slice(0,n).map((item,i)=>{
let [title,emoji,actor,director,year]=item, titles=movies.map(x=>x[0])
const vote=(text,options)=>({text,options,mode:'vote'})
let a=rand(17)+3,b=rand(8)+2,k,opts=Object.keys(colors)
const numeric=(t,x)=>quiz(t,String(x),[-3,-2,-1,1,2,3,5,10].map(d=>String(x+d)))
switch(g){
case 0:return quiz('Which film fits these clues?',title,titles.filter(x=>!(title==='Mirchi'&&x==='Guntur Kaaram')),{big:emoji})
case 1:return quiz('Who plays a lead role in '+title+'?',actor,movies.map(m=>m[2]).filter(x=>!(title==='RRR'&&x==='Jr NTR')))
case 2:return vote('Who is most likely to '+item+'?',names)
case 3:k=pick(opts);return quiz('What colour is the ink?',k,opts,{big:pick(opts.filter(x=>x!==k)),ink:colors[k]})
case 4:return quiz('Who directed '+title+'?',director,movies.map(m=>m[3]))
case 5:return numeric('When did '+title.replace(' (2001)',' (Pawan Kalyan)')+' release?',+year)
case 6:return quiz('Unscramble this film title',title,titles,{big:scramble(title.toUpperCase().replace(/[^A-Z0-9]/g,''))})
case 7:return vote('Which film wins a group rewatch?',[title,pick(titles.filter(x=>x!==title))])
case 8:return vote('Would you rather…',item.split('/'))
case 9:return i%3===0?numeric(a+' × '+b+' = ?',a*b):i%3===1?numeric(a+' + '+b+' × 3 = ?',a+b*3):numeric((a*b)+' ÷ '+b+' + 7 = ?',a+7)
case 10:return quiz('Which word is hiding here?',item,words.filter(x=>x.length===item.length).concat(words),{big:scramble(item)})
case 11:return quiz('Which one doesn’t belong?',pick(pick(groups.filter(x=>x!==item))),item)
case 12:return {text:'Beat as many friends as you can!',options:['✊ Rock','🖐 Paper','✌ Scissors'],mode:'battle'}
case 13:let seq=[a];for(let j=1;j<=4;j++)seq.push(i%3===0?seq[j-1]+b:i%3===1?seq[j-1]*2:seq[j-1]+j*b);return numeric(seq.slice(0,4).join(' ,  ')+' ,  ?',seq[4])
case 14:return vote(item,mix(twists).slice(0,4))
case 15:k=rand(7)+3;return quiz('How many stars?',String(k),[2,3,4,5,6,7,8,9,10].map(String),{big:mix([...Array(k).fill('⭐'),...Array(18-k).fill('🌟')].map(x=>x==='🌟'?'🌼':x)).join(' '),small:true})
}
})}
function room(names=[]){return {names,scores:names.map(()=>0),stage:'lobby',v:1,round:0,g:0,n:5,answers:[]}}
function check(ok,msg='That round has changed.'){if(!ok)throw Error(msg)}
function act(r,id,d,feed={}){
let host=id===0,play=r.stage==='play'
if(d.action==='answer'){
check(play&&r.token===d.token&&r.answers[id]==null&&Number.isInteger(d.value)&&r.q.options[d.value]!=null)
r.answers[id]=d.value
if(r.names.every((_,i)=>r.answers[i]!=null))reveal(r)
}else{
check(host,'Only the host can do this.'); check(d.v===r.v)
if(d.action==='lobby'){r.stage='lobby';r.answers=[]}
else if(d.action==='remove'){check(r.stage==='lobby'&&d.index>0&&r.names[d.index]);for(let a of [r.names,r.scores,r.keys])a?.splice(d.index,1)}
else if(d.action==='reveal'){check(play);reveal(r)}
else if(d.action==='start'||d.action==='next'){
if(d.action==='start'){
check(['lobby','final'].includes(r.stage)&&r.names.length>=2&&Number.isInteger(d.g)&&games[d.g]&&(d.g===REEL?[3,5,10,30]:[3,5,10]).includes(d.n))
r.g=d.g;r.n=d.n;r.deck=deck(d.g,d.n,r.names,feed);r.edition=d.g===REEL?{day:indiaDay(),status:feed.status||'offline',telugu:r.deck.filter(q=>q.language==='Telugu').length,count:r.deck.filter(q=>q.source==='Wikidata').length}:null;r.scores=r.names.map(()=>0);r.round=0
}else check(r.stage==='result')
r.q=r.deck[r.round++];r.answers=[];r.stage='play';r.token=r.v+1
}else throw Error('Unknown action')
}
r.v++
}
function reveal(r){
let {q,answers,names}=r,counts=q.options.map((_,j)=>answers.filter(x=>x===j).length)
r.gains=names.map((_,i)=>{
let x=answers[i];if(x==null)return 0
if(q.mode==='vote')return counts[x]===Math.max(...counts)?100:0
if(q.mode==='battle')return answers.filter(y=>(x-y+3)%3===1).length*50
return q.options[x]===q.key?100:0})
r.scores=r.scores.map((s,i)=>s+r.gains[i]);r.stage=r.round===r.n?'final':'result'
}
function view(r,id){
let {keys,deck,...s}=r
if(s.stage==='play'){let {key,url,source,...q}=r.q;s.q=q;s.answers=r.names.map((_,i)=>r.answers[i]!=null)}
return {...s,id}
}
if(typeof module!=='undefined')module.exports={room,act,view,games,REEL,reel,indiaDay}


