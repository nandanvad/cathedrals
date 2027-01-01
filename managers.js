import {crest} from './clubs.js'
import coaches from './coaches.js'
import englishCoaches from './english-coaches.js'
import englishPhotos from './english-photos.js'
coaches.push(...englishCoaches)
import credits from './credits.js'
import {competitions} from './honours.js'
import results from './results.js'

const imageFormats={"boss560": "png", "boss525": "png", "boss320": "png", "boss543": "png", "boss480": "png", "boss473": "png", "boss487": "png", "boss555": "png", "boss548": "png", "boss485": "png", "boss348": "png", "boss522": "png", "boss565": "png", "boss474": "png", "boss461": "png", "boss476": "png", "boss573": "png", "boss469": "png", "boss561": "png", "boss472": "png", "boss318": "png", "boss539": "png", "boss460": "png", "boss544": "png", "boss546": "png", "boss549": "png", "boss553": "png"}

export function showManagers(panel,club,photos,light,page){
 panel.className='chapters managers'
 panel.innerHTML='<div class="managerBar"><h2>Managers</h2><input aria-label="Search managers" type="search" placeholder="Search managers"><div class="paging"><button aria-label="Previous page">‹</button><span aria-live="polite"></span><button aria-label="Next page">›</button></div></div><div class="coachGrid"></div>'
 const input=panel.querySelector('input'),grid=panel.querySelector('.coachGrid'),[prev,next]=panel.querySelectorAll('button')
 const simplify=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const image=key=>englishPhotos[key]?'<img class=face src="'+englishPhotos[key][3]+'" alt="" data-photo-fallback="'+crest(club)+'">':key?'<img class=face src="archive/'+key+'.'+(imageFormats[key]||'jpg')+'" alt="">':'<img class=badge alt="" src="'+crest(club)+'">'
 function details([name,start,end,key,stats,wins,summary]){
  const bio=summary||photos.find(x=>x[1]===name&&x[0].startsWith(start.slice(-4)))?.[2]
  const groups={}
  for(const win of wins.slice().sort((a,b)=>+b.slice(-4)-a.slice(-4))){
   const type=win.slice(0,-4)
   ;(groups[type]??=[]).push(win)
  }
  light.className='record';light.onkeydown=null
  light.innerHTML='<button class=x aria-label="Close manager">×</button><div class=profileHead>'+image(key)+'<div><em>'+start+' – '+end+'</em><h2>'+name+'</h2></div></div>'+
  (bio?'<p>'+bio+'</p>':'')+
  (stats.length?'<div class=stats>'+stats.map((n,i)=>'<div>'+n+'<small>'+['Played','Won','Drawn','Lost'][i]+'</small></div>').join('')+'</div>':'')+
  '<h3>'+'Honours'+' · '+wins.length+'</h3>'+
  (wins.length?Object.entries(groups).map(([type,keys])=>'<details><summary>'+keys.length+'× '+competitions[type]+'<small>'+keys.map(k=>k.slice(-4)).join(' · ')+'</small></summary>'+keys.map(k=>{
    const record=results[club][k];if(!record)return '<p><em>'+k.slice(-4)+'</em> · Confirmed honour; match details not yet archived.</p>'
    const [team,score,venue,note]=record
    return '<p><em>'+k.slice(-4)+'</em> · '+score+' '+(score==='★'?' ':score==='1st'||/pts/.test(score)?' · Runners-up ':' vs ')+team+'<br>'+[venue,note].filter(Boolean).join(' · ')+'</p>'
  }).join('')+'</details>').join(''):'<p>'+'No honours recorded here for this spell.'+'</p>')+'<div class=byline></div>'
  if(englishPhotos[key]||credits[key]){
   const [url,author,lic,...other]=(englishPhotos[key]?englishPhotos[key].slice(0,3):credits[key]),line=light.querySelector('.byline')
   const links=[[author||'Photograph',url],['Licence',lic]]
   for(let i=0;i<other.length;i+=2)links.push([other[i+1]||'Photograph',other[i]])
   for(const [text,href] of links){
    if(!href)continue
    const a=document.createElement('a');a.target='_blank';a.rel='noopener';a.href=href;a.textContent=text;line.append(a,' ')
   }
  }
  light.querySelector('.x').onclick=()=>light.close()
  light.showModal();light.scrollTop=0
 }
 function paint(n){
  const q=simplify(input.value.trim()),matches=coaches[club].filter(row=>simplify(row.slice(0,3).join(' ')).includes(q))
  const entries=matches.slice(n*6,n*6+6),count=Math.ceil(matches.length/6)
  prev.disabled=n===0;next.disabled=n+1>=count
  prev.onclick=()=>paint(n-1);next.onclick=()=>paint(n+1)
  panel.querySelector('.paging span').textContent=(count?n+1:0)+' / '+count
  grid.innerHTML=entries.map(([name,start,end,key,,wins])=>'<button class=coach>'+image(key)+'<span class=expand>＋</span><span class=identity><em>'+start.slice(-4)+(start.slice(-4)===end.slice(-4)?'':' – '+(end==='Present'?end:end.slice(-4)))+'</em><b>'+name+'</b><span>'+wins.length+' '+(wins.length===1?'honour':'honours')+'</span></span></button>').join('')||'<p>No managers match that search.</p>'
  grid.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>details(entries[i]))
  page.scrollTop=0
 }
 if(club>2)panel.querySelector('.managerBar').insertAdjacentHTML('afterend','<p class="scope">'+coaches[club].length+' spells · League and cup honours</p>')
 input.oninput=()=>paint(0);paint(0)
}

