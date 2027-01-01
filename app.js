import {countries,earth} from './globe.js'
import {clubs,crest,crestFallback} from './clubs.js'
import {closeKits,showKits} from './kits.js'
import {showArchive,closeArchive} from './archive.js'
import {displayHall,closeHall} from './honours.js'
import {makeRenderer} from "./renderer.js"
import * as T from './three.module.js'
import {ground} from './model.js'
const data=[
['Liverpool FC','Anfield','Liverpool, England','1884','61,276',[
['Main Stand','The expanded Main Stand opened in 2016. Its huge roof truss spans the length of the pitch, leaving the upper tier free of supporting columns.'],
['The Kop','Named after Spion Kop in South Africa, this end became the voice of Anfield. The old standing terrace held its final match in 1994. Today the seats still rise in one uninterrupted bank.'],
['Sir Kenny Dalglish Stand','The former Centenary Stand took its new name in 2017. Dalglish won the league here as both a player and a manager.'],
['Anfield Road End','Across the pitch from the Kop, the lower tier welcomes visiting supporters. The new upper tier opened in stages from December 2023.']],
[['1892','Everton moved to Goodison Park. John Houlding had a ground without a team, so he founded Liverpool Football Club at Anfield.'],['1959','Bill Shankly took charge of a Second Division side. Within five years Liverpool were champions of England.'],['2005','Three goals down at half-time in Istanbul, Liverpool drew level in six minutes. Jerzy Dudek saved Andriy Shevchenko’s penalty to win the club’s fifth European Cup.'],['2025','A 5–1 win over Tottenham at Anfield secured a twentieth league title. The Kop finally got to celebrate a Premier League title inside the ground.']],[20,6,8]],
['Manchester United','Old Trafford','Manchester, England','1910','74,240',[
['Sir Alex Ferguson Stand','The three-tier north stand was renamed in 2011 to mark Sir Alex Ferguson’s 25 years in charge.'],
['Stretford End','The west end is home to many of United’s most vocal supporters. A statue of Denis Law looks out from the upper tier.'],
['Sir Bobby Charlton Stand','The old south stand carries the name of a Munich survivor and European Cup winner. The railway running behind it has constrained expansion.'],
['East Stand','The United Trinity statue outside this end brings George Best, Denis Law and Bobby Charlton together on the forecourt.']],
[['1878','Railway workers formed Newton Heath. The club took the name Manchester United in 1902 and moved into Old Trafford in 1910.'],['1958','Eight United players died as a result of the Munich air disaster. Matt Busby survived and rebuilt the team.'],['1968','Two goals from Bobby Charlton helped United beat Benfica 4–1 after extra time at Wembley, making them the first English European Cup winners.'],['1999','Teddy Sheringham and Ole Gunnar Solskjær scored in stoppage time against Bayern Munich. In three minutes United turned defeat into a historic treble.']],[20,3,13]],
['Borussia Dortmund','Westfalenstadion','Dortmund, Germany','1974','81,365',[
['West Stand','The main stand overlooks the dugouts and halfway line. The stadium was built beside Dortmund’s previous home, Stadion Rote Erde.'],
['South Stand','The Yellow Wall holds more than 24,000 standing fans for domestic matches. On European nights, the configuration has traditionally changed to meet competition rules.'],
['East Stand','From this touchline the Yellow Wall is visible in profile. An upper tier added in the 1990s helped turn a World Cup venue into one of Europe’s largest grounds.'],
['North Stand','Visiting supporters gather at the north end, directly opposite the Yellow Wall. The enclosed corners help carry the sound between them.']],
[['1909','A group of young men founded Borussia Dortmund at the Zum Wildschütz pub in the city’s north-east.'],['1974','The Westfalenstadion opened for the World Cup. Dortmund were still playing in the second division when they moved in.'],['1997','Karl-Heinz Riedle scored twice before substitute Lars Ricken chipped Juventus goalkeeper Angelo Peruzzi with his first touch. Dortmund lifted the European Cup in Munich.'],['2012','Jürgen Klopp’s side followed their league title with a 5–2 cup final win over Bayern Munich, completing the club’s first domestic double.']],[8,1,5]]]
data.push(...clubs)
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],stage=$('#stage'),panel=$('article'),dlg=$('dialog'),tabs=all('nav button'),views=all('.views button'),controls=all('aside button')
all('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin','<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+e.dataset.i+'"/></svg>'))
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,1200),renderer=makeRenderer(),ray=new T.Raycaster()
stage.append(renderer.domElement)
let id,d,model,tags,W,H,scale,angle=.61,elev=.76,zoom=1,a=angle,e=elev,z=1,dirty=true,selected=-1,hide=false,top=false,ox,oy
function change(n,neutral=false){
 if(model){scene.remove(model.root);model.root.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}
 id=(n+data.length)%data.length;d=data[id];model=ground(neutral?3:id>=3?id+1:id);$('main h1').classList.toggle('longName',id>2&&d[1].length>11);scene.add(model.root)
 $('#club').textContent=d[0];$('main h1').innerHTML=id===2?'Westfalen<wbr>stadion':d[1];$('#city').replaceChildren($('#city svg'),d[2])
 $('dl').innerHTML='<dt>Opened</dt><dd>'+d[3]+'</dd><dt>Capacity</dt><dd>'+d[4]+'</dd>'
 $('small').innerHTML='<b>'+String(id+1).padStart(2,'0')+'</b> / '+data.length
 $('#labels').innerHTML=d[5].map(([t])=>'<button class=tag>'+t+'</button>').join('')
 tags=neutral?[]:all('.tag');tags.forEach((el,i)=>el.onclick=()=>focus(i));angle=.27;zoom=.81;reset()
}
function size(){
 W=stage.clientWidth;H=stage.clientHeight;renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(W,H)
 const m=W<=740;scale=m?Math.min(W/240,H/350):Math.min(W/325,H/248)
 ox=W*(m?.5:.55);oy=H*(m?.54:.535)
 if(document.body.classList.contains('intro')){ox=W*.5;oy=H*(m?.704:.684);scale=Math.min(W/245,H/380)}
 cam.left=-ox/scale;cam.right=(W-ox)/scale;cam.top=oy/scale;cam.bottom=(oy-H)/scale;dirty=true
}
function mode(t){top=t;views.forEach((b,i)=>b.classList.toggle('active',+t===i))}
function clear(){selected=-1;panel.hidden=true;model.stands.forEach(s=>s.material.color.set(0xffffff));dirty=true}
function reset(t=false){clear();mode(t);a=t?0:.61;e=t?Math.PI/2:.76;z=1;dirty=true}
const close='<button aria-label="Close" class=x>×</button>'
function focus(i){
 clear();mode(false);selected=i;a=i*Math.PI/2;e=.83;z=1.13
 model.stands.forEach((s,j)=>s.material.color.set(j===i?0xffffff:0x99999d))
 panel.hidden=false;panel.innerHTML=close+'<em>'+d[1]+'</em><h2>'+d[5][i][0]+'</h2><p>'+d[5][i][1]+'</p>';panel.querySelector('button').onclick=()=>reset()
}
let last=0
function draw(now=0){
 requestAnimationFrame(draw);if(document.body.classList.contains("choose")||body.classList.contains("gallery"))return
 let diff=Math.atan2(Math.sin(a-angle),Math.cos(a-angle))
 if(!dirty&&Math.abs(diff)+Math.abs(e-elev)+Math.abs(z-zoom)<.0001)return
 dirty=false;let f=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-Math.min(55,now-last)/115);last=now
 if(Math.abs(diff)+Math.abs(e-elev)+Math.abs(z-zoom)<.004)f=1;angle+=diff*f;elev+=(e-elev)*f;zoom+=(z-zoom)*f
 cam.position.setFromSphericalCoords(500,Math.max(.00001,Math.PI/2-elev),angle);cam.lookAt(0,0,0);cam.zoom=zoom;cam.updateProjectionMatrix();renderer.render(scene,cam,f!==1&&Math.abs(diff)+Math.abs(e-elev)+Math.abs(z-zoom)>.00012)
 let used=[]
 tags.forEach((el,i)=>{
 let p=model.anchors[i].clone().project(cam),x=(p.x+1)*W/2,y=(1-p.y)*H/2,low=y>oy-12,len=W<=740&&!top?Math.min(H*.097,scale*43):low&&!top&&W>740?Math.min(38*scale,145):Math.min(H*.085,W*.054,76)
 el.classList.toggle('low',low);el.style.left=x+'px';el.style.top=y+'px';el.style.setProperty('--l',len+'px')
 let r=el.getBoundingClientRect(),off=hide||selected!==-1||r.left<2||r.right>W-2||r.top<stage.offsetTop||r.bottom>innerHeight-56||used.some(u=>u.left<r.right&&u.right>r.left&&u.bottom>r.top&&u.top<r.bottom)
 el.style.visibility=off?'hidden':'visible';if(!off)used.push(r)
 })
}
let pointers=new Map(),moved=0
function pinch(){let [p,q]=pointers.values();return Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY)}
function magnify(v){z=T.MathUtils.clamp(z*v,.68,2.8)}
stage.onpointerdown=p=>{pointers.set(p.pointerId,p);stage.setPointerCapture(p.pointerId);moved=0}
stage.onpointermove=p=>{
 let old=pointers.get(p.pointerId);if(!old)return
 let dist=pointers.size===2?pinch():0;pointers.set(p.pointerId,p)
 if(dist){magnify(pinch()/dist);moved=10;return}
 let x=p.clientX-old.clientX,y=p.clientY-old.clientY;moved+=Math.abs(x)+Math.abs(y)
 if(moved>3){clear();mode(false);a-=x*.009;e=T.MathUtils.clamp(e+y*.006,.18,1.57)}
}
stage.onpointercancel=p=>pointers.delete(p.pointerId)
stage.onpointerup=p=>{pointers.delete(p.pointerId);if(moved>3)return
 ray.setFromCamera({x:p.clientX/W*2-1,y:1-(p.clientY-stage.offsetTop)/H*2},cam)
 let hit=ray.intersectObjects(model.stands)[0];if(hit)focus(hit.object.userData.index);else if(selected!==-1)reset()}
stage.onwheel=p=>{p.preventDefault();magnify(Math.exp(-p.deltaY*.0015))}
views.forEach((b,i)=>b.onclick=()=>reset(!!i))
controls.forEach((b,i)=>b.onclick=[()=>magnify(1.2),()=>magnify(1/1.2),()=>reset(),()=>{hide=!hide;b.classList.toggle('active',hide);dirty=true},()=>document.fullscreenElement?document.exitFullscreen():(document.documentElement.requestFullscreen?.()||Promise.reject()).catch(()=>{document.body.classList.toggle('expanded');size()})][i])
all('.step button').forEach((b,i)=>b.onclick=()=>{change(id+2*i-1);current=id;history.replaceState({club:id},'')})
dlg.onclick=p=>{if(p.target===dlg&& !dlg.matches(':hover'))dlg.close()}
document.addEventListener('error',event=>{
 const im=event.target
 if(im instanceof HTMLImageElement){
  const id=Array.from({length:data.length-12},(_,i)=>i+12).find(i=>im.src===crest(i))
  if(id!==undefined)im.src=crestFallback(id)
 }
},true)
const body=document.body,crowd=$('#crowd'),audioButton=$('#audio'),reel=$('#reel')
let logos=[],dots=[]
let current=0,muted=false,transitionTime=0
function play(){
 if(!muted&&!body.classList.contains('inside'))crowd.play().catch(()=>{})
}
function status(){
 audioButton.classList.toggle('playing',!crowd.paused)
 audioButton.lastChild.textContent=crowd.paused?'Sound off':'Sound on'
 audioButton.setAttribute('aria-pressed',String(!crowd.paused))
}
crowd.volume=.36;crowd.onplaying=crowd.onpause=status
audioButton.onclick=()=>{muted=!crowd.paused;if(muted)crowd.pause();else play()}
let region=0
const regionFor=n=>countries.findIndex(c=>c.slice(4).includes(n))
const startEarth=earth(i=>{
 play();history.replaceState({world:true,region:i},'');history.pushState({select:countries[i][4]},'');showSelection(countries[i][4])
})
function showWorld(){
 leaveGallery();dlg.close();body.className='choose world';$('main').inert=true;$('#earth').hidden=false;startEarth();play()
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
}
const clubList=()=>countries[region].slice(4)
const glows=['#580d1e99','#751e0a88','#67520088','#42387d88','#34208488','#94122a77','#13256b88','#074a5988','#71071d88','#07177788','#870d1588','#12337588','#88142a99','#163c9e99','#317da999','#8e9db166']
function rotate(n){
 current=n
 const list=clubList()
 logos.forEach((button,i)=>{
  button.tabIndex=list[i]===current?0:-1
  button.classList.toggle('center',list[i]===current)
  button.setAttribute('aria-current',String(list[i]===current))
  dots[i].classList.toggle('on',list[i]===current)
 })
 $('#region em').textContent=countries[region][0]+' · Choose your club'
 $('#selection').style.setProperty('--glow',glows[current])
}
function buildReel(){
 const list=clubList()
 reel.replaceChildren(...list.map((id,i)=>{
  const b=document.createElement('button'),im=new Image()
  b.setAttribute('aria-label',data[id][0]);im.alt='';im.src=crest(id)
  im.onerror=()=>{im.onerror=null;im.src=crestFallback(id)}
  b.append(im);b.onclick=p=>{
   if(blocked&&p.detail)return
   play();if(pairIndex()===i)visit(current);else slide(i)
  }
  return b
 }))
 const nav=$('#selectNav span')
 nav.replaceChildren(...list.map(()=>document.createElement('i')))
 logos=all('#reel button');dots=all('#selectNav i')
}
const pairIndex=()=>Math.max(0,clubList().indexOf(current))
const extent=()=>Math.max(0,reel.scrollWidth-reel.clientWidth)
const lastIndex=()=>Math.max(0,clubList().length-1)
const nearestIndex=()=>Math.max(0,Math.min(lastIndex(),Math.round(reel.scrollLeft/Math.max(extent(),1)*lastIndex())))
function slide(i,animate=true){
 const index=Math.max(0,Math.min(lastIndex(),i))
 reel.scrollTo({left:extent()*index/Math.max(lastIndex(),1),behavior:animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
}
reel.onscroll=()=>{
 if(body.className!=='choose'||!extent())return
 const i=nearestIndex()
 if(i!==pairIndex()){
  rotate(clubList()[i])
  if(reel.contains(document.activeElement))logos[i].focus({preventScroll:true})
 }
}
new ResizeObserver(()=>{if(body.className==='choose')slide(pairIndex(),false)}).observe(reel)
function showSelection(n){
 leaveGallery();$('#earth').hidden=true;region=Math.max(0,regionFor(n))
 dlg.close();body.className='choose';$('main').inert=true;buildReel();rotate(n)
 slide(pairIndex(),false);transitionTime=performance.now()
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 play()
}
function enter(){
 if(document.documentElement.classList.contains("booting"))return
 if(body.className!=='intro')return
 history.replaceState({world:true},'');showWorld()
}
function visit(n,push=true){
 leaveGallery();$('#earth').hidden=true
 if(push){history.replaceState({select:n},'');history.pushState({club:n},'')}
 body.className='inside';$('main').inert=false
 crowd.pause();size();change(n);current=n
}
function back(){if(history.state?.club!=null)history.back();else showSelection(id)}
onpopstate=({state})=>{
 if(state?.intro){intro();return}
 if(state?.club!=null)visit(state.club,false)
 else if(state?.select!=null){
  const selected=body.classList.contains('inside')?id:state.select
  history.replaceState({select:selected},'');showSelection(selected)
 }
 else showWorld()
}
$('#worldBack').onclick=()=>{history.back()}
$('#clubs').onclick=()=>{if(history.state?.club!=null)history.go(-2);else showWorld()}
function leaveGallery(){
 closeKits();closeArchive()
 closeHall();tabs.forEach((b,i)=>b.classList.toggle('active',i===0))
}
tabs.forEach((b,i)=>b.onclick=()=>{
 leaveGallery()
 if(i===3){tabs[0].classList.remove("active");b.classList.add("active");showKits(id,d[0]);return}
 if(i===1){tabs[0].classList.remove("active");b.classList.add("active");showArchive(id,d[0]);return}
 if(i===2){
  tabs[0].classList.remove('active');b.classList.add('active');displayHall(id,d[0])
 }else{size();reset()}
})
function intro(){
 $('#earth').hidden=true
 dlg.close();leaveGallery()
 body.className='';void body.offsetWidth;body.className='intro'
 $('main').inert=true;size();change(0,true);angle=a=.47;zoom=z=1;elev=e=.56;crowd.currentTime=0;play()
}
$('#home').onclick=()=>{
 if(body.classList.contains('choose')){history.pushState({intro:true},'')}
 else if(history.state?.club!=null)history.replaceState({intro:true},'')
 intro()
}
$('#enter').onclick=enter
$('#opening').onclick=play
let down,blocked=false,hoverTimer,hoverSide
function cancelHover(){
 clearTimeout(hoverTimer)
 hoverSide=undefined
}
reel.addEventListener('pointermove',p=>{
 if(p.pointerType!=='mouse'||p.buttons||down||body.className!=='choose')return
 const box=reel.getBoundingClientRect(),x=p.clientX-box.left
 const idx=pairIndex(),side=x<box.width*.19?Math.max(0,idx-1):x>box.width*.81?Math.min(lastIndex(),idx+1):logos.indexOf(p.target.closest('button'))
 if(side<0||side===pairIndex())return cancelHover()
 if(hoverSide===side)return
 cancelHover()
 hoverSide=side
 hoverTimer=setTimeout(()=>{
  if(body.className==='choose'&&reel.matches(':hover')&&!down)slide(side)
 },220)
})
reel.addEventListener('pointerleave',cancelHover)
reel.addEventListener('pointerdown',cancelHover)
addEventListener('blur',cancelHover)
addEventListener('wheel',cancelHover,{passive:true})
addEventListener('keydown',cancelHover)
addEventListener('popstate',cancelHover)
reel.onpointerdown=p=>{
 blocked=false
 if(p.pointerType==='touch'||p.button!==0)return
 down={x:p.clientX,left:reel.scrollLeft,index:pairIndex()}
}
reel.onpointermove=p=>{
 if(!down||!(p.buttons&1))return
 const dx=p.clientX-down.x
 if(!blocked&&Math.abs(dx)<5)return
 if(!blocked){blocked=true;reel.setPointerCapture(p.pointerId);reel.classList.add('dragging')}
 reel.scrollLeft=down.left-dx
}
function finishDrag(p){
 if(!down)return
 const dx=p.clientX-down.x,start=down.index
 down=null
 reel.classList.remove('dragging')
 if(blocked)slide(Math.abs(dx)>Math.min(64,extent()*.2)?start+(dx<0?1:-1):nearestIndex())
}
reel.onpointerup=reel.onpointercancel=reel.onlostpointercapture=finishDrag
let introY
$('#opening').onpointerdown=p=>introY=p.clientY
$('#opening').onpointerup=p=>{if(p.clientY<introY-25)enter()}
let wheelEnd=0
addEventListener('wheel',p=>{
 if(p.ctrlKey)return
 if(body.className==='intro'&&p.deltaY>0){enter();return}
 if(body.className!=='choose')return
 if(reel.contains(p.target)&&Math.abs(p.deltaX)>Math.abs(p.deltaY))return
 p.preventDefault()
 const now=performance.now(),delta=Math.abs(p.deltaX)>Math.abs(p.deltaY)?p.deltaX:p.deltaY
 if(now-transitionTime>450&&now-wheelEnd>140&&Math.abs(delta)>1)slide(pairIndex()+(delta>0?1:-1))
 wheelEnd=now
},{passive:false})
onkeydown=p=>{
 if(document.documentElement.classList.contains("booting"))return
 if(body.classList.contains('inside')){if(p.key==='Escape'&&!dlg.open){p.preventDefault();back()}return}
 if(p.key==='Escape'&&body.className==='choose'){history.back();return}
 if(p.target.closest('button')&&['Enter',' '].includes(p.key))return
 if(body.className==='intro'&&['ArrowDown','Enter','PageDown',' '].includes(p.key)){p.preventDefault();enter()}
 else if(body.className==='choose'){
 if(p.key==='ArrowRight'||p.key==='ArrowLeft'){p.preventDefault();slide(pairIndex()+(p.key==='ArrowRight'?1:-1))}
 if(p.key==='Enter'||p.key===' '){p.preventDefault();visit(current)}
 }
}
onresize=size
if(history.state?.club!=null)visit(history.state.club,false)
else if(history.state?.select!=null)showSelection(history.state.select)
else if(history.state?.world)showWorld()
else intro()
draw();document.fonts.ready.then(()=>dirty=true)

window.finishKickoff()

