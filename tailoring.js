import {drawKit,palette,insignia} from './classics.js'
import * as T from './three.module.js'
import {makeRenderer} from './renderer.js'
const {sin,cos,PI,sqrt,abs,max,min}=Math
const mix=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>min(b,max(a,x))
import {atlas,badges,colours} from './embroidery.js'
function garment(club,year,marks){
 const {neck:trim,v:vee}=(club<3?colours:palette)(club,year)
 const root=new T.Group()
 function patch(cols,rows,point,texture,tint=0xffffff){
  const xyz=[],uv=[],idx=[]
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const [x,y,z,u,v]=point(i/cols,j/rows)
   xyz.push(x,y,z);uv.push(u,1-v)
   const k=j*(cols+1)+i
   if(i&&j)idx.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
  }
  const g=new T.BufferGeometry()
  for(const [name,a,n] of [['position',xyz,3],['uv',uv,2],['color',new Float32Array(xyz.length),3]])g.setAttribute(name,new T.Float32BufferAttribute(a,n))
  g.setIndex(idx);g.computeVertexNormals()
  const obj=new T.Mesh(g,new T.MeshBasicMaterial({map:texture,color:tint,vertexColors:true,side:T.DoubleSide}))
  obj.userData.cloth=true;root.add(obj)
 }
 const old=year<2010
 for(const side of [1,-1]){
  const back=side<0
  const tex=(club<3?atlas:drawKit)(club,year,back,marks)
  function torso(t,v){
   const a=(t-.5)*PI,s=sin(a),c=cos(a),q=abs(s)
   const opening=clamp(q/Math.sin(10*PI/88)),neck=vee&&!back?1-opening:sqrt(1-opening**2)
   const crown=1.04-.155*q**1.6-(back?.06:vee?.30:.18)*neck
   const x=s*(.67+(old?.048:0)+.045*cos(v*PI*1.7)+.026*v)
   const y=mix(1.04,-1.025+.025*q+.008*sin(9*s),v)-(1.04-crown)*(1-v)**4
   const ripple=(.016*sin(17*s+3*v)+.011*sin(27*s-5*v)+.009*cos(38*s+8*v))*(.15+v*1.12)
   const depth=(.27+.052*sin(v*PI*2.2)+.025*cos(v*PI*4)+ripple)*(.62+.38*clamp(v*6))
   const fold=.019*sin(41*v+7*q)*q**3*Math.exp(-((v-.42)**2)/.044)
   const z=side*(v<.34375?.165*sin(v*PI/.34375)*q**4:0)+side*c*(depth+fold)*clamp(v*6+neck)
   return [x,y,z,(128+512*(.5+s*.5))/768,clamp((1.04-y)/2.09)]
  }
  patch(88,64,torso,tex);root.children.at(-1).userData.side=side
  for(const sign of [-1,1]){
   patch(20,22,(t,v)=>{
    const a=v*PI,edge=torso(sign<0?0:1,v*.34375)
    const x=mix(edge[0],sign*((old?1.16:1.095)+.143*cos(a)),t)
    const y=mix(edge[1],.325+.242*cos(a),t)+.035*sin(t*PI)
    const z=edge[2]*(1-t)+side*sin(a)*(.182+.015*cos(t*11))*t
    return [x,y,z,(sign<0?128-127*t:640+127*t)/768,v]
   },tex);root.children.at(-1).userData.side=side*sign
  }

  // The bound neckline follows the actual edge of the V or crew opening.
  const bind=(a,b,col)=>patch(20,5,(u,v)=>{
   const t=.5+(2*u-1)*10/88,k=mix(a,b,v),p=torso(t,0)
   return [p[0]*(1+.11*k),p[1]+.014-.047*k,p[2]+side*(.004+.014*k+.005*sin(k*PI))+(back?.013:0),u,v]
  },null,col)
  bind(0,back?.27:1,trim)
  if(!back&&[2000,2011,2013,2017,2020,2022,2024].includes(year))bind(.73,.88,club===2?0xfdda11:year===2020&&club===0?0x0b797c:0xa5091c)
 }
 return root
}

let renderer
export function studio(host,club){
 renderer??=makeRenderer()
 const canvas=renderer.domElement,scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,40)
 cam.position.z=8;host.prepend(canvas)
 canvas.tabIndex=0;canvas.setAttribute('aria-label','Rotate with arrow keys, zoom with plus or minus')
 let mesh,token=0,yaw=-.18,pitch=.03,zoom=1,frame,timer
 const points=new Map(),light=new T.Vector3(-.4,.6,.9).normalize(),n=new T.Vector3()
 function render(moving=false){
  if(!mesh)return
  mesh.rotation.set(pitch,yaw,0,'YXZ')
  const scale=max(1.24/host.clientHeight,1.46/host.clientWidth)/zoom
  cam.right=scale*host.clientWidth;cam.left=-cam.right;cam.top=scale*host.clientHeight;cam.bottom=-cam.top;cam.updateProjectionMatrix()
  for(const child of mesh.children){
   const {normal,color}=child.geometry.attributes,paint=child.material.color
   for(let i=0;i<normal.count;i++){
    n.fromBufferAttribute(normal,i).applyQuaternion(mesh.quaternion)
    const interior=child.userData.side*n.z>0
    if(n.z<0)n.negate()
    const factor=interior?.14:.26+.85*max(0,n.dot(light))+.16*n.z+.27*(1-n.z)**5
    if(renderer.isWebGLRenderer)color.setXYZ(i,factor,factor,factor);else color.setXYZ(i,factor*paint.r,factor*paint.g,factor*paint.b)
   }
   color.needsUpdate=true
  }
  renderer.render(scene,cam,moving)
 }
 function update(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;render(true)})
  clearTimeout(timer);timer=setTimeout(()=>render(),100)
 }
 function cleanup(){
  if(!mesh)return
  scene.remove(mesh);mesh.children.forEach(m=>{m.geometry.dispose();m.material.map?.dispose();m.material.dispose()});mesh=null
 }
 function reset(){pitch=.03;yaw=-.18;zoom=1;update()}
 function adjust(f){zoom=clamp(zoom*f,.68,3.4);update()}
 const distance=()=>{let [a,b]=points.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
 canvas.onpointermove=e=>{
  const before=points.get(e.pointerId);if(!before)return
  const d=points.size===2?distance():0;points.set(e.pointerId,e)
  if(d)adjust(distance()/d)
  else{yaw+=(e.clientX-before.clientX)*.011;pitch=clamp(pitch+(e.clientY-before.clientY)*.009,-1.45,1.45);update()}
 }
 canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>points.delete(e.pointerId)
 canvas.onwheel=e=>{e.preventDefault();adjust(Math.exp(-e.deltaY*.0014))}
 canvas.onkeydown=e=>{
  if(e.key==='ArrowLeft')yaw-=.2
  else if(e.key==='ArrowRight')yaw+=.2
  else if(e.key==='ArrowUp')pitch=max(-1.45,pitch-.2)
  else if(e.key==='ArrowDown')pitch=min(1.45,pitch+.2)
  else if(['+','='].includes(e.key))adjust(1.2)
  else if(e.key==='-')adjust(1/1.2)
  else return
  e.preventDefault();update()
 }
 const obs=new ResizeObserver(()=>{
  if(!host.clientWidth)return
  renderer.setPixelRatio(min(2,devicePixelRatio));renderer.setSize(host.clientWidth,host.clientHeight);render()
 })
 obs.observe(host)
 return {adjust,reset,async load([date,key]){
  const id=++token,marks=await (club<3?badges:insignia)(club)
  if(id!==token)return
  cleanup();mesh=garment(club,parseInt(date),marks)
  scene.add(mesh);reset();render()
 },dispose(){token++;cleanup();cancelAnimationFrame(frame);clearTimeout(timer);obs.disconnect();canvas.remove()}}
}
