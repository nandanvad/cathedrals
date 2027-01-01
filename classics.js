import {crest,crestFallback} from './clubs.js'
import {englishKits} from './england.js'
import * as T from './three.module.js'
const white='#faf9f5',ink='#11151c',gold='#e5bb54',red='#d10d28',blue='#1849ac',navy='#0c1939',sky='#22afe3'
const catalogue=[
 ['real-madrid',white,[[2023,ink,'Emirates','adidas'],[2016,'#46216a','Fly Emirates','adidas'],[2001,ink,'','adidas']]],
 ['fc-barcelona','#153d91',[[2020,gold,'Rakuten','nike'],[2014,gold,'QATAR','nike'],[2008,gold,'unicef','nike']]],
 ['bayern-munchen',red,[[2020,white,'T','adidas'],[2014,white,'T','adidas'],[2012,white,'T','adidas']]],
 ['paris-saint-germain',navy,[[2023,white,'QATAR','nike'],[2020,white,'ALL','nike'],[2014,white,'Fly Emirates','nike']]],
 ['olympique-marseille',white,[[2023,sky,'CMA CGM','puma'],[2020,sky,'Uber Eats','puma'],[2013,sky,'INTERSPORT','adidas']]],
 ['ac-milan','#b31222',[[2021,white,'Emirates','puma'],[2010,white,'Fly Emirates','adidas'],[2006,white,'bwin','adidas']]],
 ['inter-milan','#1244a7',[[2019,white,'PIRELLI','nike'],[2010,white,'PIRELLI','nike'],[2009,white,'PIRELLI','nike']]],
 ['sl-benfica',red,[[2022,white,'Emirates','adidas'],[2016,white,'Fly Emirates','adidas'],[2013,white,'MEO','adidas']]],
 ['fc-porto',white,[[2021,blue,'BETANO','NB'],[2010,blue,'meo','nike'],[2003,blue,'PT','nike']]]
]
catalogue.push(...englishKits)
export const seasons=catalogue.map(([slug,,rows])=>rows.map(([yr])=>[yr+'-'+String(yr+1).slice(-2),'','https://www.footballkitarchive.com/'+slug+'-kits/']))
export function palette(i,y){
 const [,base,rows]=catalogue[i-3], [,neck]=rows.find(r=>r[0]===y)
 return {base,neck,v:[2001,2008,2009,2012,2014,2016,2020].includes(y)}
}
const images={}
export function insignia(i){
 if(!images[i])images[i]=Promise.all([crest(i),'marks/puma-logo.svg','marks/new-balance-2.svg'].map((src,j)=>{
 const im=new Image();if(i>=12&&j===0)im.crossOrigin='anonymous';im.src=src
 return im.decode().then(()=>im).catch(async()=>{if(i<12||j!==0)throw Error('Kit mark unavailable');const fallback=new Image();fallback.src=crestFallback(i);await fallback.decode();return fallback})
 }))
 return images[i]
}
export function drawKit(i,y,back,marks){
 const [,base,rows]=catalogue[i-3],[,accent,label,brand]=rows.find(r=>r[0]===y)
 const c=document.createElement('canvas');c.width=2304;c.height=2400
 const g=c.getContext('2d');g.scale(3,3)
 const rect=(color,x=0,z=0,w=768,h=800)=>{g.fillStyle=color;g.fillRect(x,z,w,h)}
 const line=(color,w,x,z,u,v)=>{g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.strokeStyle=color;g.lineWidth=w;g.stroke()}
 const type=(str,x,z,sz,w,color,font='Arial')=>{g.textAlign='center';g.fillStyle=color;g.font='bold '+sz+'px '+font;g.fillText(str,x,z,w)}
 rect(i===12&&y===2005?'#661e32':base)
 if(i===4&&y===2008)rect('#971338',384,0,384)
 else if(i===4||i===8||i===9||i===11||i===5&&y===2014){
  const w=i===11?103:i===4?74:y===2010?88:y===2021?38:57
  const color=i===11?blue:i===4?'#971637':i===5?'#123273':ink
  g.save();g.beginPath();g.rect(128,0,512,800);g.clip()
  for(let x=384-w/2-6*w;x<640;x+=2*w){
   rect(color,x,0,w)
   if(i===4&&y===2020){rect(gold,x,0,2);rect(gold,x+w,0,2)}
   if(i===9&&y===2010)for(let n=0;n<800;n+=12)rect(color,x-10*Math.cos(n),n,w+6,9)
  }
  if(i===9&&y===2019&&!back){rect(base,128,217,512,160);for(let x=-40;x<650;x+=91)line(ink,42,x,218,x+150,377)}
  g.restore()
 }else if(i===6){
  const x=y===2023?504:384,w=y===2020?146:y===2023?103:22
  rect(white,x-w/2-8,0,w+16);rect(red,x-w/2,0,w)
  if(y===2023)for(let j=0;j<100;j++)rect(navy,x-w/2-9,730-5*j,w+18,5-j*.05)
 }else if(i===7){
  for(let j=0;j<25;j++)line('#00a6d526',1,130+j*22,0,130+j*22,800)
  if(y===2020)for(let z=65;z<800;z+=42)line('#a0adb322',12,128,z,640,z-100)
 }
 if(i===3&&y===2023)for(let x of [128,624])rect(gold,x,0,16)
 if(i===5&&y===2020)for(let x=135;x<640;x+=8)rect('#ffaf9b20',x,0,1.3)
 for(const rev of [false,true]){
  g.save();if(rev){g.translate(768,0);g.scale(-1,1)}
  if(i===12&&y!==2005)rect(white,0,0,128)
  if(i===14&&y===2016)rect(navy,0,0,128)
  if([8,9].includes(i))rect(ink,0,0,128)
  if(i===11&&y!==2003)rect(blue,0,0,128)
  if(i===4&&y===2008)rect(rev?base:'#971338',0,0,128)
  if(brand==='adidas')for(let k=0;k<3;k++){
   const color=i===3&&y===2016?'#564593':accent
   if(y===2016)rect(color,130+k*10,220,6)
   else{line(color,8,128,71+k*13,311,12+k*13);rect(color,12,k*44,116,24)}
  }
  rect(accent,0,0,10);rect(i===3&&y===2023?gold:base,5,0,2)
  rect('#0003',127,0,2)
  for(let z=0;z<800;z+=6)rect('#fff6',131,z,1,3)
  g.restore()
 }
 for(let x=0;x<768;x+=3)rect('#00000008',x,0,.65)
 for(let x=128;x<640;x+=6)rect('#0004',x,785,4,1)
 if(!back){
  const color=i===12&&y!==2005?white:i===11||i===7?navy:i===4&&y!==2008?white:accent
  g.shadowColor='#0004';g.shadowBlur=3
  const a=marks[0],w=78*Math.min(1,a.width/a.height),h=78*Math.min(1,a.height/a.width)
  g.drawImage(a,507-w/2,162-h/2,w,h)
  if(i===8||i===9||i===5||i===10)type(i===5?'★★★★':i===10?'★★★':'★',507,121,15,75,gold)
  if(brand==='adidas'){
   for(let k=0;k<3;k++)line(accent,14,243+23*k,180,233+15*k,163-13*k)
   if(y<2023)type('adidas',264,200,20,67,accent)
  }else if(brand==='nike'){
   g.fillStyle=accent;g.fill(new Path2D('M235 152C221 177 245 168 254 167L310 152L239 180C219 186 217 169 235 152Z'))
  }else if(brand==='puma'){
   g.save();g.filter=i===8?'brightness(0) invert(1)':'none';g.drawImage(marks[1],168,137,128,66);g.restore()
  }else type(brand==='NB'?'NB':brand==='umbro'?'◇':brand==='under-armour'?'UA':'',264,184,45,78,accent)
  if(label==='T')type('· T · ·',384,327,105,253,white,'Georgia')
  else if(label==='QATAR'||label==='Emirates'){
   type(label,384,304,65,295,color,'Georgia');type(label==='QATAR'?'A I R W A Y S':'F L Y   B E T T E R',384,337,24,210,color)
  }else if(label==='PIRELLI'){
   type(label,384,320,58,303,white);rect(white,252,257,261,9)
  }else if(label==='ALL'){
   type(label,384,312,90,205,color);type('ACCOR LIVE LIMITLESS',384,339,18,227,color)
  }else type(label,384,320,label==='Fly Emirates'?53:69,328,color,label==='Fly Emirates'?'Georgia':'Arial')
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}

