import {seasons} from './classics.js'
import {crest} from './clubs.js'
import shirts from './shirts.js'
import {studio} from './tailoring.js'
const page=document.querySelector('#jerseys')
let viewer
export function closeKits(){viewer?.dispose();viewer=null;page.hidden=true;page.replaceChildren()}
export function showKits(id,name){
 document.body.classList.add('gallery');page.hidden=false
 const rows=id<3?shirts[id]:seasons[id-3]
 page.innerHTML=`<div class=kitIntro><em><img src="${crest(id)}" alt="">${name}</em>
 <h2>Jersey <br>evolution</h2><div class=kitDate><small>Home shirt</small><b aria-live=polite></b></div>
 <div class=paging><button aria-label="Newer shirt">‹</button><span></span><button aria-label="Older shirt">›</button></div>
 <a target=_blank rel=noopener>Design reference ↗</a></div>
 <div class=atelier><div class=kitTools><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button><button aria-label="Reset view">↺</button></div>
 <span class=kitHelp>Drag to rotate · Scroll or pinch to zoom</span></div>
 <div class=seasonDock><div>${id<3?"Home collection":"Selected home shirts"} <span>3D reconstructions · Some details are approximate</span></div><div class=yearStrip></div></div>`
 const host=page.querySelector('.atelier'),strip=page.querySelector('.yearStrip'),link=page.querySelector('a')
 strip.innerHTML=rows.map(([date])=>'<button>'+date.replace('-','–')+'</button>').join('')
 const buttons=[...strip.children], [prev,next,plus,minus,reset]=page.querySelectorAll('button')
 viewer=studio(host,id)
 let current
 function select(i){
  if(i<0||i>=rows.length)return
  current=i
  const [date,key,url]=rows[i]
  page.querySelector('.kitDate b').textContent=date.replace('-','–')
  page.querySelector('.paging span').textContent=String(i+1).padStart(2,'0')+' / '+rows.length
  link.href=url;prev.disabled=i===0;next.disabled=i===rows.length-1
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  strip.scrollTo({left:buttons[i].offsetLeft-strip.clientWidth/2+buttons[i].offsetWidth/2,behavior:'smooth'})
  host.classList.add('switching')
  viewer.load(rows[i]).then(()=>{if(i===current)host.classList.remove('switching')})
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i))
 prev.onclick=()=>select(current-1);next.onclick=()=>select(current+1)
 plus.onclick=()=>viewer.adjust(1.25);minus.onclick=()=>viewer.adjust(.8);reset.onclick=viewer.reset
 strip.onwheel=e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();strip.scrollLeft+=e.deltaY}}
 select(0);page.focus({preventScroll:true})
}
