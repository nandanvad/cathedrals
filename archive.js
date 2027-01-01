import foreignStories from './foreignStories.js'
import {englishStories,englishSources} from './england.js'
import englishPhotos from './english-photos.js'
import {crest} from './clubs.js'
import {showManagers} from './managers.js'
import legends from './legends.js'
import credits from './credits.js'
import matchCredits from './matchCredits.js'
Object.assign(credits,matchCredits)
const playerSizes=[[[850, 600], [720, 720], [1440, 1015], [720, 564], [1440, 1014], [1024, 685], [1200, 667], [850, 991], [1440, 938], [660, 660], [954, 1024]], [[1440, 973], [799, 599], [1440, 810], [1002, 560], [1024, 683], [640, 480], [1440, 1080], [1280, 962], [1440, 956], [1440, 934], [1200, 800]], [[1440, 1132], [1200, 675], [1000, 750], [1200, 1200], [1200, 1173], [1440, 810], [1080, 722], [943, 709], [1440, 1440], [1440, 1079], [1280, 960]], [[1050, 702], [990, 743], [1050, 738], [1050, 591], [1050, 1050], [540, 540], [1050, 700], [980, 658], [1050, 700], [1050, 701]], [[1050, 591], [1050, 693], [1050, 591], [1050, 656], [891, 1100], [893, 1100], [1050, 656], [870, 580], [761, 540], [900, 900]], [[1050, 1050], [1050, 590], [1050, 591], [1050, 796], [1024, 683], [897, 681], [1050, 1050], [961, 1100], [1050, 696], [1050, 848]], [[512, 512], [768, 768], [648, 768], [679, 768], [432, 512], [960, 640], [768, 768], [1024, 682], [409, 512], [768, 531]], [[768, 512], [720, 720], [512, 343], [768, 497], [768, 552], [768, 511], [775, 516], [680, 510], [531, 600], [768, 768]], [[768, 512], [768, 512], [512, 512], [453, 512], [381, 512], [768, 768], [512, 448], [768, 577], [513, 768], [606, 768]], [[512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512]], [[512, 512], [1208, 725], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512]], [[512, 512], [512, 512], [512, 512], [512, 512], [900, 900], [512, 512], [512, 512], [512, 512], [512, 512], [512, 512]]]
const stories=[
[
[
['1892','A ground in search of a team','Everton left Anfield for Goodison Park. John Houlding had a stadium and no tenants, so he founded Liverpool. The new side wore blue and white.','l1','Liverpool’s original colours, on display at the club museum'],
['1901','The first championship','On the last day of the season, Alex Raisbeck led Liverpool out at West Bromwich Albion. A 1–0 win brought the league title to Anfield for the first time.','l7','Anfield and the city beyond the Main Stand'],
['1959–1974','Shankly builds a dynasty','Bill Shankly arrived in the Second Division. Promotion came in 1962, the league title in 1964 and a first FA Cup in 1965. His staff kept talking football in a little room where the boots were stored.','l3','A museum tribute to Bill Shankly'],
['1977–1984','Four nights in Europe','In Rome, a Tommy Smith header and a Phil Neal penalty helped beat Borussia Mönchengladbach 3–1. Liverpool defended the European Cup at Wembley, won again in Paris and returned to Rome for a fourth in 1984.','trophy','European silverware in the Anfield museum'],
['1989','Hillsborough','On 15 April, a crush at the FA Cup semi-final in Sheffield led to the deaths of 97 Liverpool supporters. Their families fought for decades for the truth. In 2016, a jury ruled that the 96 people who had died by then were unlawfully killed.','l4','Tributes at the Hillsborough memorial'],
['2005','Six minutes in Istanbul','Milan led 3–0 at half-time. Steven Gerrard headed in, Vladimír Šmicer struck from distance and Xabi Alonso scored from the rebound of his own penalty. Jerzy Dudek saved twice in the shootout.','l5','The European Cup returns to Liverpool in 2005'],
['2019–2020','From Madrid to the league','Mohamed Salah opened the scoring against Tottenham in Madrid. Divock Origi finished it. A year after lifting their sixth European Cup, Jürgen Klopp’s side ended a 30-year wait for the English title.','l8','Six European Cups at Anfield'],
['2025','Champions in front of the Kop','The stands were empty when Liverpool lifted the trophy in 2020. Five years later, Arne Slot’s team beat Tottenham 5–1 at a packed Anfield to seal the club’s twentieth league title.','gates','The Shankly Gates at Anfield']
],
[
['1959–1974','Bill Shankly','Shankly rebuilt the training ground at Melwood and made small-sided games central to training. The side he took over in the second tier won three league titles under him.','shank','The Bill Shankly statue at Anfield'],
['1974–1983','Bob Paisley','A former Liverpool player and physiotherapist, Paisley stepped up from Shankly’s staff. In nine seasons he won six league titles and three European Cups.','paisley','Paisley carrying an injured Emlyn Hughes, commemorated in bronze'],
['2015–2024','Jürgen Klopp','Klopp made winning the ball back high up the pitch a way to attack. His team won the Champions League in 2019 and collected 99 points on the way to the league title a year later.','klopp','Jürgen Klopp during his Liverpool years']
],
[
['Forward','Kenny Dalglish','Dalglish chipped the winning goal over the Bruges goalkeeper in the 1978 European Cup final. As player-manager in 1986, he scored the goal at Chelsea that secured the league before completing the double.','dalglish','Kenny Dalglish in the 1980s'],
['Midfielder','Steven Gerrard','A local academy graduate, Gerrard captained the Istanbul comeback. A year later his stoppage-time strike from distance took the FA Cup final against West Ham into extra time.','mo','Steven Gerrard in Liverpool red'],
['Forward','Mohamed Salah','Salah scored 32 league goals in his first Liverpool season. His early penalty in Madrid in 2019 helped the club win its sixth European Cup.','l6','Mohamed Salah at the 2019 UEFA Super Cup']
]
],
[
[
['1878–1902','From the railway yard','Workers at the Lancashire and Yorkshire Railway formed Newton Heath. Financial trouble nearly ended the club in 1902. A group of investors helped it survive under a new name, Manchester United.','m1','The Manchester United side of 1905–06'],
['1908–1910','A new home for champions','Ernest Mangnall led United to their first league championship in 1908 and a first FA Cup a year later. In February 1910 the team moved to Old Trafford.','m2','Old Trafford in its early years'],
['1945–1957','The Busby Babes','Matt Busby put his faith in players developed at the club. The young side took consecutive titles in 1956 and 1957 and became the first English entrants in the European Cup.','m3','The Busby Babes in 1955'],
['1958','Munich','On 6 February, the plane carrying United home from a European Cup tie in Belgrade crashed after a refuelling stop in Munich. Twenty-three people died, including eight United players.','m4','The Munich memorial at Old Trafford'],
['1968','Wembley, ten years on','Bobby Charlton scored twice as United beat Benfica 4–1 after extra time. Matt Busby had built England’s first European Cup winners a decade after surviving Munich.','m5','George Best, Denis Law and Bobby Charlton outside Old Trafford'],
['1993–1999','Three trophies in ten days','Alex Ferguson ended the 26-year league drought in 1993. In 1999 United won the league and FA Cup, then Teddy Sheringham and Ole Gunnar Solskjær scored in stoppage time to beat Bayern in Barcelona.','treble','United celebrate the 1999 Champions League victory'],
['2008–2013','Moscow to number twenty','Edwin van der Sar saved Nicolas Anelka’s penalty in Moscow to win a third European Cup. Ferguson retired five years later with United’s twentieth English championship secured.','m6','A Champions League winner’s medal'],
['2017–2024','A first in Stockholm','Paul Pogba and Henrikh Mkhitaryan scored against Ajax to deliver United’s first Europa League. In 2024, academy graduates Alejandro Garnacho and Kobbie Mainoo scored in an FA Cup final win over Manchester City.','m8','The trophy collection at Old Trafford']
],
[
['1945–1969 · 1970–1971','Matt Busby','Busby and coach Jimmy Murphy built a side around youth. After Munich, Busby rebuilt around survivors including Bobby Charlton and Bill Foulkes, both starters in the 1968 European Cup final.','busby','Matt Busby in 1957'],
['1986–2013','Alex Ferguson','Ferguson won thirteen Premier League titles, rebuilding his team across generations. Ryan Giggs appeared in every one of those title-winning campaigns.','ferguson','Alex Ferguson on the touchline']
],
[
['Midfielder','Bobby Charlton','Charlton survived Munich and captained the side that won the European Cup ten years later. He scored 249 goals for United, a club record that stood until 2017.','charlton','Bobby Charlton in 1966'],
['Winger','George Best','Best rounded Benfica goalkeeper José Henrique in extra time at Wembley in 1968. That year, at 22, he won the Ballon d’Or.','best','George Best in 1976'],
['Forward','Wayne Rooney','A hat-trick against Fenerbahçe on his debut announced Rooney at Old Trafford. He finished with 253 United goals, more than any player before him.','rooney','Wayne Rooney against Everton']
]
],
[
[
['1909','A meeting at the pub','Eighteen young men met at Zum Wildschütz in Dortmund on 19 December. They broke away from their church youth group to form a football club. A local brewery supplied the name Borussia.','d1','An early Borussia Dortmund team in 1913'],
['1956–1963','The same eleven','Dortmund beat Karlsruhe to become German champions for the first time. The same starting eleven retained the title the following year. In 1963, Dortmund won the last championship before the Bundesliga began.','d8','The Borusseum, Dortmund’s club museum'],
['1966','A looping winner in Glasgow','Reinhard Libuda’s extra-time shot struck the bar and went in off Liverpool captain Ron Yeats. Dortmund’s 2–1 win at Hampden Park made them the first German club to win a European competition.','d6','Dortmund supporters on the Südtribüne'],
['1974','A home beside Rote Erde','The Westfalenstadion opened for the World Cup while Dortmund were in the second division. Its south terrace would grow into the Yellow Wall.','d7','The Westfalenstadion from above'],
['1995–1997','Ricken’s first touch','After back-to-back Bundesliga titles, Dortmund faced Juventus in Munich. Karl-Heinz Riedle scored twice. Substitute Lars Ricken chipped Angelo Peruzzi with his first touch for a 3–1 Champions League victory.','hitzfeld','Ottmar Hitzfeld, coach of the European champions'],
['2005–2008','The club survives','A financial crisis put Dortmund’s future at risk. A deal with stadium investors gave the club time to restructure. In 2008, Jürgen Klopp took over a team that had finished thirteenth.','d3','The squad in 2007–08, before Klopp’s arrival'],
['2011–2012','The double','A young side won the league in 2011 and retained it with 81 points. Robert Lewandowski scored a hat-trick in the 5–2 cup final win over Bayern that completed Dortmund’s first domestic double.','d4','Dortmund lift the championship shield in 2011'],
['2013–2024','Two trips to Wembley','Dortmund lost the 2013 Champions League final to Bayern. Between that night and a return to Wembley against Real Madrid in 2024, they won the German Cup in 2017 and 2021.','d5','The travelling support at Wembley']
],
[
['1991–1997','Ottmar Hitzfeld','Hitzfeld brought the championship back to Dortmund after 32 years. In 1997 he delivered the club’s first Champions League title.','hitzfeld','Ottmar Hitzfeld'],
['2008–2015','Jürgen Klopp','Klopp built a pressing side around young players such as Mats Hummels and Mario Götze. They won two titles and reached the 2013 Champions League final.','jurgen','Jürgen Klopp in Dortmund colours']
],
[
['Midfielder','Michael Zorc','Born in Dortmund, Zorc played his entire senior career at Borussia. He captained the European champions and later helped shape the squad as sporting director.','zorc','Michael Zorc in 2014'],
['Sweeper','Matthias Sammer','Sammer stepped out of defence to start attacks for Hitzfeld’s champions. The 1996 Ballon d’Or winner later coached Dortmund to the 2002 Bundesliga title.','sammer','Matthias Sammer'],
['Forward','Marco Reus','Reus returned to his hometown club in 2012. He captained Dortmund and won two German Cups before his farewell in the 2024 Champions League final.','reus','Marco Reus in 2013']
]
]]
legends.forEach(([pos,name,bio],i)=>stories[Math.floor(i/8)][2].push([pos,name,bio,'leg'+i,name]))
stories.push(...foreignStories)
stories.forEach(([, ,players],team)=>players.forEach((player,i)=>{
 player[3]='play'+team+'_'+i
 player[4]=player[1]
}))
stories.push(...englishStories)
for(const [key,[url,author,lic]] of Object.entries(englishPhotos))credits[key]=[url,author,lic]
const photoSrc=key=>englishPhotos[key]?.[3]||'archive/'+key+'.jpg'
const page=document.querySelector('#archive'),light=document.querySelector('dialog')
let club,group,photos,index
function openImage(n){
 const step=n<index?-1:1
 index=(n+photos.length)%photos.length
 while(!photos[index][3])index=(index+photos.length+step)%photos.length
 const [,,,key,caption]=photos[index], [src,author,lic]=credits[key]
 light.className=group===2?'photoBox playerPhoto':'photoBox'
 light.innerHTML='<button class=x aria-label="Close photograph">×</button><img src="'+photoSrc(key)+'" alt=""><div class="photoNav"><button aria-label="Previous photograph">‹</button><div><strong></strong><div class=byline><a target="_blank" rel="noopener">Source</a> · <a target="_blank" rel="noopener">Licence</a></div></div><button aria-label="Next photograph">›</button></div>'
 light.querySelector('strong').textContent=caption
 light.querySelector('img').alt=caption
 let [source,license]=light.querySelectorAll('a')
 source.href=src;source.textContent=author+(src.includes('commons.wikimedia.org')?' · Wikimedia Commons':' · Source')
 if(!lic){license.previousSibling.remove();license.remove()}
 else {license.href=lic
 license.textContent=lic.includes('licenses/')?'CC '+lic.split('licenses/')[1].split('/').slice(0,2).join(' ').toUpperCase():'Public domain'}
 const [close,prev,next]=light.querySelectorAll('button')
 close.onclick=()=>light.close();prev.onclick=()=>openImage(index-1);next.onclick=()=>openImage(index+1)
 light.onkeydown=e=>{if(e.key==='ArrowLeft')openImage(index-1);if(e.key==='ArrowRight')openImage(index+1)}
 if(!light.open)light.showModal()
}
const narrow=matchMedia('(max-width:740px)'), medium=matchMedia('(max-width:980px)')
function arrangePlayers(){
 const panel=page.querySelector('.profiles')
 if(!panel)return
 const cards=[...panel.querySelectorAll('.moment')]
 const columns=narrow.matches?1:medium.matches?2:3
 const rows=[]
 for(let i=0;i<cards.length;i+=columns){
  const row=document.createElement('div')
  row.className='playerRow'
  const batch=cards.slice(i,i+columns)
  batch.forEach((card,j)=>{
   const [w,h]=playerSizes[club]?.[i+j]||[720,720]
   const img=card.querySelector('img')
   img.width=w;img.height=h
   card.style.flex=w/h+' 1 0%'
   row.append(card)
  })
  if(batch.length<columns)row.style.width='calc('+100*batch.length/columns+'% - '+3*(columns-batch.length)/columns+'vw)'
  rows.push(row)
 }
 panel.replaceChildren(...rows)
}
for(const query of [narrow,medium])query.addEventListener('change',arrangePlayers)
function paint(tab){
 group=tab;photos=stories[club][tab]
 page.querySelectorAll('.archiveTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
 let panel=page.querySelector('.chapters')
 panel.className='chapters '+(tab===1?'dugout':tab?'profiles':'timeline')
 if(tab===1){showManagers(panel,club,photos,light,page);return}
 panel.innerHTML=photos.map(([date,title,body,key,caption],i)=>'<div class="moment"><button class="print" aria-label="Enlarge photograph · '+caption+'"><img loading="'+(i<2?'eager':'lazy')+'" src="'+(key?photoSrc(key):crest(club))+'" alt="'+caption+'"><span aria-hidden=true>＋</span></button><div class="copy"><em>'+date+'</em><h2>'+title+'</h2><p>'+body+'</p></div></div>').join('')
 panel.querySelectorAll('button').forEach((b,i)=>{
  if(!photos[i][3]){b.disabled=true;b.innerHTML=club>=12?'<img class=archiveGhost alt=""><span class=archivePlaceholder aria-hidden=true>'+photos[i][0]+'</span>':'<img style="object-fit:contain;padding:12%" src="'+crest(club)+'" alt="">';b.removeAttribute('aria-label')}
  else b.onclick=()=>openImage(i)
 })
 if(tab===2)arrangePlayers()
 if(club>=12){panel.insertAdjacentHTML('beforeend','<p class=archiveSource><a href="'+englishSources[club-12]+'" target=_blank rel=noopener>Club archive ↗</a></p>');panel.querySelectorAll('img[src^="https://upload.wikimedia.org"]').forEach(im=>im.addEventListener('error',()=>{im.style.display='none';const b=im.closest('button');if(b){b.classList.add('photoUnavailable');b.setAttribute('aria-label','Open photo source')}}))}
 page.scrollTop=0;panel.scrollTop=0
}
export function closeArchive(){page.hidden=true;light.close()}
export function showArchive(id,name){
 club=id;document.body.classList.add('gallery');page.hidden=false
 page.innerHTML='<div class=archiveTabs><div><img alt="" src="'+crest(id)+'">'+name+'</div><button>Timeline</button><button>Managers</button><button>Legends</button></div><div class=chapters></div>'
 page.querySelectorAll('.archiveTabs button').forEach((b,i)=>b.onclick=()=>paint(i))
 paint(0);page.focus({preventScroll:true})
}

