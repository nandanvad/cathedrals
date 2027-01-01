import * as T from './three.module.js'
export function ground(id,names){
const root=new T.Group(),stands=[],anchors=[]
let pos=[],colors=[],col=new T.Color(),group
function face(a,b,c,d,k,f=1){
 col.set(k).multiplyScalar(f)
 pos.push(...a,...b,...c,...a,...c,...d)
 for(let i=0;i<6;i++)colors.push(col.r,col.g,col.b)
}
function finish(){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3)); geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const obj=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}));group.add(obj);pos=[];colors=[];return obj
}
function box(x,y,z,w,h,d,k,light=1){
 let l=x-w/2,r=x+w/2,u=y+h/2,v=y-h/2,m=z-d/2,n=z+d/2
 face([l,u,m],[r,u,m],[r,u,n],[l,u,n],k,light)
 for(let t of [m,n])face([l,u,t],[r,u,t],[r,v,t],[l,v,t],k,light*(t==m?.62:.72))
 for(let t of [l,r])face([t,u,m],[t,u,n],[t,v,n],[t,v,m],k,light*.45)
}
function beam(x,y,X,Y,z,w,k){let a=Math.atan2(Y-y,X-x),p=Math.sin(a)*w/2,q=Math.cos(a)*w/2
 face([x-p,y+q,z],[X-p,Y+q,z],[X+p,Y-q,z],[x+p,y-q,z],k)}
function plane(w,d,paint,y,x=0,z=0,vertical=false){
 let c=document.createElement('canvas');c.width=1536;c.height=Math.round(1536*d/w);let ctx=c.getContext('2d');ctx.scale(c.width/w,c.height/d);paint(ctx)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let a=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));if(!vertical)a.rotation.x=-Math.PI/2;a.position.set(x,y,z);group.add(a)
}
group=root
plane(268,233,c=>{c.shadowColor='#000';c.shadowBlur=95;c.fillRect(43,43,182,147);c.shadowBlur=40;c.fillRect(46,46,180,144)},-3)
if(id!==3)box(0,-1.6,0,183,2.5,147,0x37383d);if(id!==3)box(0,-.4,0,181,.5,145,0x737477)
plane(116,80,c=>{
 c.fillStyle='#387449';c.fillRect(0,0,116,80)
 c.translate(58,40)
 for(let i=0;i<18;i++){c.fillStyle=i%2?'#53934d':'#62a353';c.fillRect(-52.5+i*105/18,-34,105/18,68)}
 for(let i=0;i<50000;i++){c.fillStyle=i%2?'#0001':'#fff1';c.fillRect(Math.random()*116-58,Math.random()*80-40,.15,.15)}
 c.strokeStyle='#fafdf3';c.lineWidth=.39;c.strokeRect(-52.5,-34,105,68);c.strokeRect(0,-34,0,68)
 function arc(x,y,r,t=0,e=2*Math.PI){c.beginPath();c.arc(x,y,r,t,e);c.stroke()}
 arc(0,0,9.15);arc(0,0,.22)
 for(let s of [-1,1]){c.scale(-1,1);c.strokeRect(36,-20.16,16.5,40.32);c.strokeRect(47,-9.16,5.5,18.32);arc(41.5,0,.2);arc(41.5,0,9.15,2.22,4.06);arc(52.5,34,1,Math.PI,4.71);arc(52.5,-34,1,1.57,3.14)}
},.03)
const white=0xf5f6f6,steel=0xbfc3c6,dark=0x202126,red=id>=4?[0x263b92,0x9a1838,0xdc172c,0x0b347c,0x52abd5,0xbf1012,0x1159b2,0xd51425,0x1654ab,0xcf142c,0x1847b1,0x6cabdd,0xe8edf1][id-4]:id===3?0xffcb48:id===2?0xffcd09:0xe1122d
for(let s of [-1,1]){
 for(let z of [-3.66,3.66])box(s*52.5,1.25,z,.22,2.5,.22,white)
 box(s*52.5,2.5,0,.22,.22,7.55,white)
 for(let j=-10;j<=10;j++)box(s*54.4,1.2,j*.36,.05,2.4,.045,white)
 for(let j=0;j<=6;j++)box(s*54.4,j*.4,0,.05,.05,7.4,white)
 for(let j=0;j<23;j++)box(j*5-55,.55,37*s,4.96,1.1,.24,[white,red,dark,red][j%4])
}
finish()
if(id>=4){
 const k=id-4,milan=k===5||k===6
 const [seat,skin,power,rows,cover]=[
 [0x254ca5,0xb7c1cb,.58,43,21],[0x203996,0x9c9996,.78,41,0],[0xcf1229,0xf14155,.66,38,22],
 [0x12357c,0xb2afae,.75,33,14],[0x4798c3,0xf1f2f4,.76,36,19],[0xb21b21,0x9d9997,.31,42,23],
 [0x1159b2,0x9d9997,.31,42,23],[0xd51425,0xdbdfe6,.72,36,21],[0x1654ab,0xc5d0d5,.7,32,19],
 [0xcd1530,0xd9dbde,.68,38,21],[0x1646ad,0xbec0c7,.36,30,17],[0x6cabdd,0xced3d9,.74,37,22],[0xe8edf1,0xa5bacd,.73,39,23]
 ][k]
 const P=(a,r,y)=>{
  let c=Math.cos(a),s=Math.sin(a)
  return [(66+r)*Math.sign(c)*Math.abs(c)**power,y,(44+r)*Math.sign(s)*Math.abs(s)**power]
 }
 for(let side=0;side<4;side++){
  group=root
  const end=side%2,sector=(3-side)*Math.PI/2
  for(let t=0;t<64;t++){
   const a=sector+(t-32)*Math.PI/128,b=a+Math.PI/128
   const light=.72+.28*Math.sin(a+1.4)
   function strip(r,h,R,H,c,f=1,dy=0){face(P(a,r,h),P(b,r,h+dy),P(b,R,H+dy),P(a,R,H),c,f)}
   const count=milan&&side===2?27:k===8&&end?18:k===10?[27,32,38,21][side]:k===11&&side===3?46:k===12&&side===1?47:rows
   const colour=milan?[0xb32b27,0x2953ab,0xeb8c3d,0x308651][side]:seat
   for(let j=0;j<count;j++){
    const r=-3+j*.72,h=1+j*.57+(k===12&&side===1?0:(j>=14?2:0)+(j>=27?2:0))
    const c=t%8===0?0xb8babe:k===1&&Math.floor(t/7)%2?0x931136:k===3&&j===14?0xef233a:colour
    strip(r,h,r+.72,h,c,j%2?.94:.74);strip(r+.72,h,r+.72,h+.58,c,.5)
    if((j===13||j===26)&&!(k===12&&side===1)){strip(r+.72,h+.58,r+.72,h+2.58,dark,.9);strip(r+.7,h+1.9,r+.7,h+2.21,white)}
   }
   const height=1+count*.57+(count>14?2:0)+(count>27?2:0),radius=-3+count*.72
   const wave=z=>k===9?2*Math.cos(2*z):k===11?3*Math.cos(2*z):k===12?2*Math.sin(z):k===4?6*Math.cos(4*z)+3*Math.cos(2*z):k===7?4*Math.cos(4*z):k===8?2*Math.sin(2*z):0
   const H=height+4+wave(a),diff=wave(b)-wave(a)
   strip(radius,0,radius,height,0x353943,light)
   if(k===2){
    for(let j=0;j<9;j++){
     let r=z=>radius+4*Math.sin(z*Math.PI/9),y=j*H/9
     strip(r(j),y,r(j+.5)+.7,y+H/18,skin,light*.9);strip(r(j+.5)+.7,y+H/18,r(j+1),y+H/9,skin,light*.65)
    }
   }else if(k===0){
    for(let j=0;j<19;j++)strip(radius+j*.19,3+j*1.6,radius+1+j*.19,4.35+j*1.6,skin,light*(.68+j*.015))
   }else{
    for(let j=0;j<4;j++){
     let y=j*height/4
     strip(radius+.2,y,radius+.2,y+height*.18,skin,light*.76)
     strip(radius+.3,y+height*.18,radius+.3,y+height*.245,dark)
    }
    if(t%3===0)strip(radius+1.8,0,radius+1,H,skin,light,.1)
   }
   if(cover&&!(k===8&&end)){
    strip(radius+1,height,radius+3,H,skin,light,diff)
    strip(radius+3,H,radius-cover,H+1.6,t%7===0?white:k===2?0xebc1c5:0xd1d6db,t%2?.88:1,diff)
    strip(radius-cover,H+1.6,radius-cover,H+.25,white,.76,diff)
    if(k===7)strip(radius+1,H+1,radius-1,H+3.1,0xe11a2c,1,diff)
   }
   if(k===1&&side===0)strip(radius+1,H,radius-11,H+1,0x909695)
   if(milan&&(t===0||t===32||t===16&&side!==2)){
    const [x,,z]=P(a,27,0)
    for(let q=0;q<32;q++){
     const pin=(u,y,r)=>[x+r*Math.cos(u*Math.PI/16),y,z+r*Math.sin(u*Math.PI/16)]
     face(pin(q,0,4),pin(q+1,0,4),pin(q+1,31,4),pin(q,31,4),0x898c91,.75+.23*Math.sin(q*.196))
     for(let l=0;l<7;l++){
      const h=4.2*l+q*.13125
      face(pin(q,h,4.3),pin(q+1,h+.13125,4.3),pin(q+1,h+1.8,4.3),pin(q,h+1.67,4.3),0xd1d2ce,.8+.18*Math.sin(q*.196))
     }
    }
   }
  }
  if(milan){
   if(end)box(side===1?-86:86,32,0,2,3,139,0xe11925)
   else box(0,32,side===0?-64:64,185,3,2,0xe11925)
  }
  const obj=finish();obj.userData.index=side;stands.push(obj)
  anchors.push(new T.Vector3(...P(sector,9,18)))
 }
 return {root,stands,anchors}
}
if(id===3){
 const pts=(i,r,y)=>{
 let a=i*Math.PI/144,c=Math.cos(a),s=Math.sin(a)
 return [(73+r)*Math.sign(c)*Math.abs(c)**.66,y,(50+r)*Math.sign(s)*Math.abs(s)**.66]
 }
 for(let i=0;i<288;i++){
 const strip=(r,y,R,Y,k,f=1)=>face(pts(i,r,y),pts(i+1,r,y),pts(i+1,R,Y),pts(i,R,Y),k,f)
 let f=.68+.32*Math.cos(i*Math.PI/144-.8)
 strip(21,0,24,23,0x343947,f)
 for(let j=0;j<34;j++){
 let h=.7+j*.55+(j>16?2:0),r=-6+j*.78
 strip(r,h,r+.78,h,i%9?0x48586b:0xc8cbd3,f*(j%2?.82:1))
 strip(r+.78,h,r+.78,h+.57,i%9?0x192434:0xb5bcc2,f)
 }
 strip(7.2,10,7.2,12.2,0x131923);strip(7.25,11.8,7.25,12.25,0xffdc7d)
 for(let h of [3,8,13,18]){
 let r=21+h*3/23
 strip(r+.1,h,r+.55,h+3,i%3?0xe2b45a:0xf4eee2,f*.77)
 strip(r+.6,h+3,r+.63,h+3.5,0x737b86,f)
 }
 strip(20,21,24,23,0x222631,f)
 strip(24,23,6,24,i%4?0xa1abbd:0xe7edf7,f)
 strip(6,24,5.8,22.9,0xfdfcff)
 if(!(i%2))face(pts(i,21.2,0),pts(i+.5,21.2,0),pts(i+.5,24.5,23),pts(i,24.5,23),0xb8c0c9,f)
 }
 finish();return {root,stands,anchors}
}
const letters={L:'100100100100111',F:'111100110100100',C:'111100100100111',M:'101111111101101',U:'101101101101111',B:'110101110101110',V:'101101101101010'}
for(let i=0;i<4;i++){
 group=new T.Group();root.add(group);group.rotation.y=i*Math.PI/2
 const end=i%2,L=end?37:55,Z=end?56:38,N=[[36,27,29,32],[31,34,36,34],[33,33,33,33]][id][i],single=i===1&&id!==1
 let h=1.2,z=Z,w=L,steps=single?[]:N>=34?[14,23]:[15]
 for(let j=0;j<N;j++){
  if(steps.includes(j)){
    box(0,h+1,-z,w*2,2.2,1.4,dark);box(0,h+1.9,-z+.77,w*2,.42,.25,white)
    for(let x=-w+1;x<w;x+=3)box(x,h+.8,-z+.76,2.5,.85,.14,0x636977)
    h+=2.4;z+=1.1
  }
  h+=.52+j*.009;z+=.78;w=L+(z-Z)*.99
  let l=w-.7
  box(0,h-.41,-z,l*2,.76,.86,0x6f7076)
  let blocks=end?8:11,bw=2*l/blocks
  for(let b=0;b<blocks;b++){
    let x=-l+(b+.5)*bw,k=id===2&&i!==1&&j>12&&j<21&&b%3===0?dark:red
    if(i===1&&j>=8&&j<18){
     const word=['LFC','MUFC','BVB'][id]
     for(let r=0;r<word.length;r++)for(let q=0;q<3;q++){
       let u=(r*4+q-(word.length*4-2)/2)*2.1
       if(Math.abs(u-x)<bw/2&&letters[word[r]][Math.floor((17-j)/2)*3+q]==='1')box(u,h+.59,-z,2.12,.31,.78,id===2?dark:white)
     }
    }
    if((j===5||j===6||j===19||j===20)&&b%2===0){box(x,h+.21,-z,3,.48,.78,dark);for(let s of [-1,1])box(x+s*(bw+2)/4,h+.2,-z,(bw-4)/2,.44,.72,k);continue}
    box(x,h+.2,-z,bw-1,.48,.69,k,.76+.23*((j*7+b)%5)/5)
    for(let a=-bw/2+1;a<bw/2-.55;a+=.91)face([x+a,h+.45,-z-.28],[x+a+.73,h+.45,-z-.28],[x+a+.73,h+.63,-z-.28],[x+a,h+.63,-z-.28],k,1.4)
  }
 }
 let H=h+3,A=w+1
 box(0,h/2,-z-1,2*A,h,1.8,0x47464a)
 for(let x=-A+3;x<A;x+=6){
  box(x,h*.37,-z-2,5.85,h*.74,1.6,id===0?0x994e3d:0x909399)
  box(x,h*.85,-z-2,5.9,h*.22,1.5,0x373f4a)
  for(let y=2;y<h*.73;y+=4)box(x,y,-z-2.84,4.1,2,.2,0x25282b)
  box(x-2.94,h*.49,-z-3,.35,h,1,steel)
  box(x,H-1.7,-z,.37,4,.4,steel)
 }
 for(let y of [h*.74,h*.96])box(0,y,-z-2.7,2*A,.4,1.3,steel)
 for(let r=0;r<5;r++)box(0,H-r*.09,-z-3+r*1.7,2*A-r*2.1,.53,1.73,r%2?0xbfc4c9:0xd5d7da)
 for(let x=-A+5;x<A-5;x+=2.4)box(x,H,-z,.095,.2,8,white)
 let B=A-4
 for(let k of [-1,1]){
  let t=-z+k*1.45
  box(0,H+.42,t,B*2,.47,.48,steel)
  for(let j=0;j<32;j++){
   let x=j*2*B/32-B,X=x+B/16,top=a=>H+1.2+(id===0?5.3:3)*(1-(a/B)**2)
   beam(x,top(x),X,top(X),t,.54,white);beam(x,j%2?top(x):H+.45,X,j%2?H+.45:top(X),t,.33,steel)
   if(j%2===0)box(x,top(x),-z,.34,.33,3.3,white)
  }
 }
 box(0,H-.64,-z+4,2*B,1,1,dark)
 for(let x=-B+1;x<B;x+=1.25)box(x,H-.58,-z+4.56,.89,.57,.19,white)
 if(id===2)for(let s of [-1,1])box(s*(A-8),H-3,-z-3,1.7,30,1.7,red)
 if(!end){
 plane(60,5,c=>{c.fillStyle=id===2?'#ffcd00':'#a30c1c';c.fillRect(0,0,60,5);c.fillStyle=id===2?'black':'white';c.font='bold 3.55px sans-serif';c.textAlign='center';c.fillText(['LIVERPOOL FOOTBALL CLUB','MANCHESTER UNITED','BORUSSIA DORTMUND'][id],30,3.77,56)},h*.63,0,-z-3.62,true)
 group.children.at(-1).rotation.y=Math.PI
 }
 const mesh=finish();mesh.userData.index=i;stands.push(mesh)
 anchors.push(new T.Vector3(0,H+.5,-z).applyAxisAngle(new T.Vector3(0,1,0),group.rotation.y))
}
return {root,stands,anchors}
}

