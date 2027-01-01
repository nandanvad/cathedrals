import land from './land.js'
export const countries=[
 ['England','gb-eng',-1.5,52.7,0,1,12,13,14,15],['Spain','es',-3.7,40,3,4],['Germany','de',10.3,51,2,5],
 ['France','fr',2.3,46.8,6,7],['Italy','it',12.6,42.7,8,9],['Portugal','pt',-8,39.5,10,11]
]
const groups=Array.from({length:7},(_,index)=>({type:'MultiPolygon',coordinates:land.filter(a=>a[0]===index-1).map(a=>[a[1]])}))
export function earth(open){
 const canvas=document.querySelector('#planet'),g=canvas.getContext('2d'),list=document.querySelector('#nations')
 const projection=d3.geoOrthographic().precision(.45),path=d3.geoPath(projection,g),grid=d3.geoGraticule().step([10,10])()
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let lon=-20,lat=35,target=0,scale=1,active=-1,drag,last=0,hold=0,run=0,focus=false,w,h,r,dirty=true
 list.innerHTML=countries.map(([name,code])=>'<button><img alt="" src="flag-'+code+'.svg">'+name+'<span aria-hidden=true>↗</span></button>').join('')
 const buttons=[...list.children]
 function highlight(i,move){
  focus=move&&i>=0;active=i
  if(focus)target=i
  buttons.forEach((b,j)=>b.classList.toggle('lit',i===j))
  hold=performance.now()+3500;dirty=true
 }
 buttons.forEach((b,i)=>{
  b.onmouseenter=b.onfocus=()=>highlight(i,true)
  b.onclick=()=>open(i)
 })
 list.onmouseleave=()=>{if(!list.contains(document.activeElement))highlight(-1,false)}
 list.onfocusout=()=>highlight(-1,false)
 function size(){
  w=canvas.clientWidth;h=canvas.clientHeight
  if(!w||!h)return
  const d=Math.min(devicePixelRatio,1.8)
  canvas.width=w*d;canvas.height=h*d;g.setTransform(d,0,0,d,0,0);r=Math.min(w,h)*.443;dirty=true
 }
 new ResizeObserver(size).observe(canvas)
 function draw(){
  g.clearRect(0,0,w,h)
  const x=w/2,y=h/2,R=r*scale
  projection.translate([x,y]).scale(R).rotate([-lon,-lat,0])
  function geo(data,fill,stroke,width){
   g.beginPath();path(data)
   if(fill){g.fillStyle=fill;g.fill()}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
  }
  const ocean=g.createRadialGradient(x-R*.32,y-R*.38,1,x,y,R)
  ocean.addColorStop(0,'#27313a');ocean.addColorStop(.77,'#0c1016');ocean.addColorStop(1,'#242930')
  g.shadowColor='#afbfd848';g.shadowBlur=40;geo({type:'Sphere'},ocean,'#afbed577',1);g.shadowBlur=0
  const rock=g.createLinearGradient(0,y-R,0,y+R)
  rock.addColorStop(0,'#89949e');rock.addColorStop(.42,'#46515d');rock.addColorStop(1,'#252a30')
  geo(groups[0],rock,'#111721',.67)
  geo(grid,null,'#bbc8d524',.6)
  for(let i=0;i<6;i++)if(i!==active)geo(groups[i+1],'#83794a','#ffdf68',.85)
  const shade=g.createRadialGradient(x-R*.32,y-R*.33,R*.11,x,y,R*1.04)
  shade.addColorStop(0,'#00000000');shade.addColorStop(.66,'#03050964');shade.addColorStop(.91,'#000000bc');shade.addColorStop(1,'#26394a29')
  geo({type:'Sphere'},shade,'#b5c3d199',.75)
  if(active>=0){
   g.shadowColor='#ffce27';g.shadowBlur=21;geo(groups[active+1],'#ffce20','#fff1a3',1.5);g.shadowBlur=0
  }
  countries.forEach((c,i)=>{
   const pos=c.slice(2,4)
   if(d3.geoDistance([lon,lat],pos)>1.54)return
   const [u,v]=projection(pos)
   g.beginPath();g.arc(u,v,active===i?5:3.1,0,Math.PI*2)
   g.fillStyle=active===i?'#13110b':'#ffda36';g.fill();g.strokeStyle=active===i?'white':'#000';g.lineWidth=1;g.stroke()
  })
 }
 const wrap=n=>((n+540)%360+360)%360-180
 function tick(t){
  if(!document.body.classList.contains('world')){run=0;return}
  run=requestAnimationFrame(tick)
  if(!w||!h)return
  const dt=Math.min(50,t-last);last=t
  const ease=calm?1:1-Math.exp(-dt/230)
  const old=[lon,lat,scale]
  if(!drag){
   if(focus){
    const c=countries[target]
    lon=wrap(lon+wrap(c[2]-lon)*ease);lat+=(c[3]-lat)*ease
   }else if(!calm&&t>hold&&active<0){lon=wrap(lon+dt*.003);lat+=(37-lat)*ease*.1}
   scale+=((focus?3.55:1)-scale)*ease
  }
  if(dirty||Math.abs(old[0]-lon)+Math.abs(old[1]-lat)+Math.abs(old[2]-scale)>.0004){draw();dirty=false}
 }
 function hit(e){
  const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
  if(Math.hypot(x-w/2,y-h/2)>r*scale)return -1
  const point=projection.invert([x,y])
  for(let i=0;i<6;i++)if(d3.geoContains(groups[i+1],point))return i
  let near=-1,dist=14
  countries.forEach((c,i)=>{let d=d3.geoDistance(point,c.slice(2,4))*r*scale;if(d<dist){near=i;dist=d}})
  return near
 }
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,lon,lat,hit(e),false];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(drag){
   let dx=e.clientX-drag[0],dy=e.clientY-drag[1]
   if(Math.hypot(dx,dy)>4){
    drag[5]=true;highlight(-1,false);lon=wrap(drag[2]-dx*80/r);lat=Math.max(-75,Math.min(75,drag[3]+dy*70/r))
   }
  }else{
   const i=hit(e)
   canvas.style.cursor=i<0?'grab':'pointer'
   if(i!==active||focus)highlight(i,false)
   hold=performance.now()+2500
  }
 }
 canvas.onpointerup=()=>{const d=drag;drag=null;if(d&&!d[5]&&d[4]>=0)open(d[4])}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerleave=()=>{if(!drag)highlight(-1,false)}
 return ()=>{lon=-14;lat=38;scale=1;highlight(-1,false);hold=0;size();draw();if(!run)run=requestAnimationFrame(tick)}
}

