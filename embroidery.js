// Draw each panel at three pixels per design unit. All marks come from vector artwork.
import * as T from './three.module.js'
const white='#fffdf7',black='#111217',gold='#edbd62',wine='#820b20',yellow='#ffdd13'
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const cache=new Map()
export function badges(club){
 const marks=[['carlsberg-2','standard-chartered-1','new-balance-2','reebok-1'],['vodafone-1','teamviewer-2','aon'],['evonik','kappa-1','puma-logo','vodafone-1']][club]
 return Promise.all(['lfc mufc bvb'.split(' ')[club],...marks].map((name,i)=>{
  if(!cache.has(name)){
   const img=new Image();img.src=(i?'marks/':'')+name+'.svg'
   cache.set(name,img.decode().then(()=>img))
  }
  return cache.get(name)
 }))
}
export function colours(club,y){
 const red=club===1?(['#da1722','#be1222','#e01e2c','#cb1429'][y%4]):y===2017||y===2018?'#a60b29':y===2025?'#b30928':y===2026?'#aa0020':y===2020?'#dc1b30':['#ca1025','#d71e2c','#bd1025'][y%3]
 const base=club===2?(y===2013?'#fbef3a':y===2020?'#ffe400':yellow):red
 const neck=club===2?([2002,2006,2012,2016,2019].includes(y)?base:black):club===1?([2000,2009,2012,2018,2023,2025].includes(y)?black:[2006,2010,2011,2014,2015,2017,2022,2024,2026].includes(y)?white:wine):[2000,2008,2010,2013,2017,2019,2020,2023,2024].includes(y)?white:y===2004?gold:wine
 const v=club===0?[2000,2004,2008,2013,2017,2020,2024].includes(y):club===1?[2000,2006,2009,2013,2014,2015,2018,2022,2025].includes(y):[2000,2004,2005,2008,2011,2014,2016,2017,2023].includes(y)
 return {base,neck,v}
}
export function atlas(club,y,back,marks){
 const map=canvas(2304,2400),g=map.getContext('2d')
 g.scale(3,3)
 const {base,neck}=colours(club,y),lfc=club===0,utd=club===1,bvb=club===2
 let seed=y*21+club
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const rect=(c,x=0,z=0,w=768,h=800)=>{g.fillStyle=c;g.fillRect(x,z,w,h)}
 const path=(c,d,width=0)=>{let p=new Path2D(d);if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke(p)}else{g.fillStyle=c;g.fill(p)}}
 const text=(s,x,z,size,color=white,font='bold Arial',w=500)=>{
  g.textAlign='center';g.fillStyle=color;g.font=font.replace(' ',' '+size+'px ');g.fillText(s,x,z,w)
 }
 function clip(x,z,w,h,draw){g.save();g.beginPath();g.rect(x,z,w,h);g.clip();draw();g.restore()}
 function mirror(fn){fn();g.save();g.translate(768,0);g.scale(-1,1);fn();g.restore()}
 function emblem(img,x,z,w,h,color,area=[0,0,1,1],bird=false){
  const [a,b,c,d]=area,stamp=canvas(Math.ceil(w*3),Math.ceil(h*3)),ctx=stamp.getContext('2d')
  if(bird){
   ctx.scale(stamp.width/244,stamp.height/333)
   ctx.clip(new Path2D('M92 178H175L156 245L146 283H93L88 255L76 215Z'))
   ctx.drawImage(img,0,0,244,333)
  }else ctx.drawImage(img,-a*stamp.width/c,-b*stamp.height/d,stamp.width/c,stamp.height/d)
  if(color){
   const data=ctx.getImageData(0,0,stamp.width,stamp.height),p=data.data
   for(let i=0;i<p.length;i+=4)p[i+3]*=Math.min(1,(255-Math.min(p[i],p[i+1],p[i+2]))/110)
   ctx.putImageData(data,0,0);ctx.globalCompositeOperation='source-in';ctx.fillStyle=color;ctx.fillRect(0,0,stamp.width,stamp.height)
  }
  g.drawImage(stamp,x-w/2,z-h/2,w,h)
 }
 rect(base)
 function pin(col,step,width=1,angle=0){
  g.save();g.translate(384,400);g.rotate(angle)
  for(let i=-40;i<=40;i++)rect(col,step*i,-600,width,1200)
  g.restore()
 }
 function sides(col,width){mirror(()=>rect(col,128,0,width,800))}
 function cuffs(col,width,accent){
  mirror(()=>{rect(col,0,0,width);if(accent)rect(accent,width-4,0,2)})
 }
 function stripe(col){
  mirror(()=>{for(let k=0;k<3;k++){
   const s=k*14
   path(col,'M127 '+(72+s)+' L320 '+(5+s),8)
   rect(col,19,k*48,110,27)
  }})
 }
 function chevron(col,z,width){
  path(col,'M110 '+z+' L384 '+(z+120)+' L658 '+z,width)
 }
 clip(128,0,512,800,()=>{
  if(lfc){
   if([2000,2002,2004,2006,2010,2015,2023,2025].includes(y))pin('#fff1',y===2015?8:16,1.5)
   if([2000,2006,2008,2010,2014].includes(y))mirror(()=>path(white,'M301 17 Q239 110 171 137 Q122 160 152 344 T144 780',y===2000?7:3))
   if(y===2004||y===2017)mirror(()=>path(y===2004?gold:white,'M300 0L289 54L160 94Z'))
   if(y===2008)mirror(()=>path(wine,'M126 210L158 275L169 730L128 782Z'))
   if(y===2012)pin('#00000009',8,4,Math.PI/4)
   if(y===2013)for(let x=140;x<640;x+=13)for(let z=300;z<800;z+=14)path('#fff1','M'+x+' '+z+'l5 6-5 6-5-6Z',1)
   if(y===2016)rect(gold,128,785,512,3)
   if(y===2017)pin('#ff95962e',9,1)
   if(y===2018){pin('#ff89832b',13,2,.48);pin('#ff89831f',13,2,-.48)}
   if(y===2019||y===2024){g.save();if(y===2019)g.translate(32,0);pin('#ffe6caad',y===2019?64:44,2);g.restore();if(y===2024)for(let i=0;i<12;i++)for(let j=0;j<8;j++)path('#ffce82','M'+(164+i*44)+' '+(50+j*96)+'l-4 6 4 7',1.5)}
   if(y===2019&&!back){rect(base,229,231,310,127);rect(base,218,126,94,78);rect(base,462,118,79,94)}
   if(y===2020){sides('#138a84',10);pin('#fff1',9,1)}
   if(y===2021)pin('#ff7752ad',67,2,-.77)
   if(y===2022){pin('#00000009',6,1);pin('#00000006',8,2,1.57)}
   if(y===2025)mirror(()=>path(white,'M144 780Q192 620 136 292',6))
  }else if(utd){
   if(y===2000)mirror(()=>path(white,'M132 246Q194 153 301 34',4))
   if(y===2002)mirror(()=>path(black,'M125 133L180 153L178 514L125 493Z'))
   if(y===2004||y===2006)mirror(()=>path(y===2006?gold:white,'M284 22Q252 195 132 200L164 795',4))
   if(y===2007)pin('#0001',12,1)
   if(y===2009)chevron(black,24,46)
   if(y===2010)mirror(()=>path(white,'M134 8L229 12L319 54L262 88Z'))
   if(y===2011||y===2013)pin('#ffffff0d',12,1.6)
   if(y===2012){pin('#41071528',46,23);pin('#41071528',46,23,Math.PI/2)}
   if(y===2014)sides(white,7)
   if(y===2016){rect('#85041945',384,0,256);for(let i=0;i<800;i+=28)path('#94102b','M384 '+i+'l-9 14 9 14Z')}
   if(y===2016||y===2024)mirror(()=>{for(let i=0;i<3;i++)rect(y===2016?white:wine,130+10*i,205,6)})
   if(y===2018)for(let i=0;i<44;i++)rect(black,128,404+9*i,512,.3+i*.22)
   if(y===2019){pin('#e255591b',8,3,.8);pin('#5b111425',8,3,-.8)}
   if(y===2020)for(let i=0;i<1700;i++)rect(i%2?'#ffc15a45':'#37011645',128+random()*512,random()*800,random()*14,1.7)
   if(y===2021)pin('#f5756121',8,3)
   if(y===2022)pin('#00000010',8,2,.15)
   if(y===2023||y===2025)for(let j=-1;j<19;j++)for(let i=0;i<10;i++){
    const x=128+i*54+(j%2)*27,z=j*47
    path('#57031a30','M'+x+' '+z+'l27 16v30l-27 16-27-16v-30Z',2)
    if(y===2025)path('#fff1','M'+x+' '+z+'l18 29-34 6Z',2)
   }
   if(y===2024){let fade=g.createLinearGradient(0,300,0,800);fade.addColorStop(0,'#68002000');fade.addColorStop(1,'#75001ea6');rect(fade)}
   if(y===2026){pin('#5a021733',34,14);pin('#fff1',34,1)}
  }else{
   if(y===2000||y===2022){for(let x=151;x<640;x+=132)rect(black,x,0,68);if(y===2000)rect(base,128,224,512,104)}
   if(y===2002||y===2007)rect(black,128,210,512,y===2007?177:120)
   if(y===2004)mirror(()=>path(black,'M288 8Q246 104 116 128L120 49Z'))
   if(y===2005)rect(black,306,0,156)
   if(y===2006)for(let x=143;x<640;x+=112)rect(white,x,0,43)
   if(y===2008)pin('#46310bac',65,2)
   if(y===2009)mirror(()=>path(black,'M136 787Q250 120 143 124L125 120L125 474Z'))
   if(y===2010||y===2015)pin('#47350070',y===2010?18:64,1.5,Math.PI/2)
   if(y===2011)for(let j=0;j<39;j++)for(let i=0;i<30;i++){
    let r=Math.max(0,4.9-Math.abs(j-25)*.5)
    rect('#141414cc',129+i*18,20*j,r*1.6,r*1.6)
   }
   if(y===2013)mirror(()=>path(black,'M160 800Q130 245 208 126L131 180Z'))
   if(y===2014)for(let i=0;i<6;i++)path(black,'M114 '+(41+105*i)+'l246 141',49)
   if(y===2016){for(let x of [152,244,324,420,495,580])rect(black,x,0,x===324||x===420?26:17);rect(base,130,213,507,140)}
   if(y===2017)for(let z=105;z<800;z+=163){let shade=g.createLinearGradient(128,0,640,0);shade.addColorStop(0,black);shade.addColorStop(.52,'#17120a11');shade.addColorStop(1,black);rect(shade,128,z,512,74)}
   if(y===2018)mirror(()=>path(black,'M116 9L277 14L190 199L122 241Z'))
   if(y===2019)mirror(()=>path(black,'M126 0L339 0L270 63L128 142Z'))
   if(y===2020)for(let i=0;i<50;i++){
    const x=120+random()*630,z=random()*950
    path(black,'M'+x+' '+z+'l-119 135 47-34-38 66 118-131-44 34Z')
   }
   if(y===2023)path(black,'M128 440L235 434L273 538L644 404V800H128V596L556 459L128 562Z')
   if(y===2024){pin('#1c171a',118,10);for(let i=0;i<4;i++)rect(black,162+i*116,412,61)}
   if(y===2026)mirror(()=>path(black,'M128 640L169 148L128 65Z'))
  }
 })
 if(lfc&&y===2026)for(let j=0;j<13;j++)for(let i=0;i<10;i++){
  const x=4+i*86+(j%2)*41,z=5+j*65
  g.save();g.translate(x,z);g.rotate((j+i)%3*.82)
  path('#fa959998','M-22 -12L20 14L6 0L26 11L-7 -10L-1 -2Z')
  path('#57042199','M-14 1L30 19L16 6Z');g.restore()
 }
 mirror(()=>{
  clip(0,0,128,800,()=>{
   if(bvb&&[2001,2007,2018,2025].includes(y)||utd&&y===2018)rect(black)
   if(bvb&&y===2021)pin(black,66,29,.28)
   if(bvb&&(y===2019||y===2025))for(let i=0;i<64;i++)path(y===2025?yellow:black,'M'+random()*128+' '+random()*800+'l-32 51 14-37 3-61Z')
   if(bvb&&y===2000)for(let i=0;i<3;i++)rect(black,0,80+i*246,128,128)
   if(bvb&&y===2006)rect(white,0,270,128,164)
   if(utd&&y===2002)rect(black,0,388,128,290)
  })
 })
 if(!back&&bvb&&[2000,2014,2016,2017,2020,2024].includes(y)){rect(base,224,136,82,60)}
 if(lfc){
  if([2006,2008,2010,2025,2026].includes(y))stripe(white)
  if([2000,2002,2013,2017,2023,2026].includes(y))cuffs(white,10)
  if([2004,2012,2016].includes(y))cuffs(gold,6)
  if(y===2020)cuffs('#168889',14,white)
  if(y===2021)cuffs('#ff7343',11)
 }else if(utd){
  if(y>=2015&&![2016,2021].includes(y))stripe([2018,2019,2023,2025].includes(y)?black:white)
  if([2000,2006,2011,2014,2015,2017,2021,2022].includes(y))cuffs(white,12,black)
  if([2009,2013,2018,2023].includes(y))cuffs(black,10)
 }else if(![2001,2002,2006,2008,2014,2019,2021,2025].includes(y))cuffs(black,12)
 // Woven seams are part of the fabric. Printed artwork sits above them.
 mirror(()=>{
  rect('#0002',126,0,3);rect('#ffffff33',130,0,1)
  for(let j=0;j<800;j+=6){rect('#fff5',132,j,1,3);rect('#fff4',9,j,1,3)}
  rect('#0003',5,0,1)
 })
 for(let k=0;k<2;k++)for(let x=128;x<639;x+=5)rect('#fff3',x,781+k*4,3,1)
 const knit=canvas(12,12),k=knit.getContext('2d')
 k.fillStyle='#00000013';k.fillRect(0,0,2,7);k.fillRect(6,6,2,6)
 k.fillStyle='#ffffff16';k.fillRect(2,1,1,6);k.fillRect(8,6,1,6)
 g.save();g.scale(1/3,1/3);rect(g.createPattern(knit,'repeat'),0,0,2304,2400);g.restore()
 if(back){
  g.save();g.translate(768,0);g.scale(-1,1)
  if(bvb)text('DORTMUND',384,y>=2012?161:701,44,black,'normal a',286)
  if(lfc&&y>=2012){text(y>=2022?'97':'96',384,106,16,y>=2019?white:gold,'bold Arial');mirror(()=>path(white,'M363 80q-11 20 0 24q6-7 0-24Z'))}
  if(utd&&y===2007)rect(white,369,25,30,774)
  g.restore()
 }else{
  const ink=bvb?black:lfc&&[2012,2013,2014,2015,2016,2017,2018,2019,2024,2026].includes(y)?gold:white
  const center=lfc&&[2000].includes(y)||utd&&y===2004||bvb&&y===2004
  const x=center?384:501,z=center?188:166
  g.shadowColor='#0005';g.shadowBlur=3;g.shadowOffsetY=2
  if(lfc&&y>=2012){
   emblem(marks[0],x-7,z-47,139,189,ink,undefined,true)
   text('L.F.C.',x,z+40,17,ink,'bold Georgia')
   if(y===2017){text('125 YEARS',x,z+53,9,ink,'bold Georgia');text('1892',x-30,z+10,8,ink);text('2017',x+30,z+10,8,ink)}
  }else{
   if(utd&&y===2019)rect('#191813',x-44,z-43,88,86)
   if(bvb&&y>=2012)text('★ ★',x,z-40,16,black)
   emblem(marks[0],x,z,lfc?65:77,lfc?89:77)
  }
  const bx=center?384:265,bz=center?129:164
  if(lfc&&[2006,2008,2010,2025,2026].includes(y)||utd&&y>=2015){
   g.save();g.translate(bx,bz)
   for(let i=0;i<3;i++)path(y===2026&&lfc?white:ink,'M'+(-38+i*20)+' '+(11-i*12)+'l14-8 '+(8+i*7)+' '+(15+i*12)+'h-18Z')
   if(y<=2022)text('adidas',0,35,22,ink,'bold Arial',70)
   g.restore()
  }else if(lfc&&y>=2015&&y<=2019)emblem(marks[3],bx,bz,86,44,ink,[.25,.24,.61,.355])
  else if(lfc&&y<2006)emblem(marks[4],bx,bz,78,20,white,[.035,.403,.655,.193])
  else if(lfc&&y<2015){
   g.save();g.translate(bx,bz);path(ink,'M-37 -15L-23 -16L-13 4L-5 -7L3 3L13 -16L35 -16L3 20L-6 11L-15 20Z');g.restore()
  }else if(bvb&&y>=2012)emblem(marks[3],y===2022?251:bx,bz,60,46,black,[.482,0,.518,.78])
  else if(bvb&&y>=2009)emblem(marks[2],bx,bz,64,32,black,[0,.07,1,.46])
  else if(bvb&&y<2004)text('goool.de',bx,bz,18,black)
  else{
   g.save();g.translate(bx,bz);path(ink,'M-26 -12C-36 7 -24 8 -12 5L44 -10L-18 16C-39 24 -49 13 -26 -12Z');g.restore()
  }
  if(lfc){
   if(y<2010)emblem(marks[1],384,300,301,117,white,[.03,.318,.94,.365])
   else{
    emblem(marks[2],421,294,214,94,white,[0,0,.704,1])
    emblem(marks[2],272,294,60,91,white,[.74,0,.26,1])
   }
  }else if(utd){
   if(y<2006)emblem(marks[1],384,300,326,68,white,[.008,.399,.984,.202])
   else if(y<2010){g.lineWidth=3;g.strokeStyle=white;g.strokeRect(275,253,218,93);text('A I G',384,328,81,white,'normal Georgia',202)}
   else if(y<2014)emblem(marks[3],384,293,198,85,white,[.272,0,.46,.486])
   else if(y<2021){
    const d='M328 256H443V270H510L487 313H443V327H328V313H261L284 270H328Z'
    const chrome=g.createLinearGradient(0,256,0,327)
    ;['#a57a26','#fedf87','#b48427','#e7b24b'].forEach((c,i)=>chrome.addColorStop(i/3,c))
    path('#655642',d,13);path('#eee',d,9);path(chrome,d)
    text('C H E V R O L E T',384,368,28,white,'bold Arial',273)
   }else if(y<2024)emblem(marks[2],384,298,351,73,white)
   else{
    g.save();g.translate(250,298);path(white,'M10 -36C-40 -42 -57 21 -9 35C-23 12 14 9 8 -14C29 0 13 26 0 36C44 33 52 -24 10 -36Z');g.restore()
    text('Snapdragon',416,314,47,white,'normal i',249)
   }
  }else if(y<2006){
   if(y===2005)rect(yellow,245,240,278,91)
   text('e·on',384,320,104,'#ee3227','italic Arial',256)
  }else if(y===2006){path(black,'M366 228H402L391 319H377Z');rect(black,374,329,20,20)}
  else if(y>=2025)emblem(marks[4],384,300,322,68,black,[.008,.399,.984,.202])
  else if(y<2020)emblem(marks[1],384,293,320,69,y===2007?white:'#a51a70',[0,0,1,.79])
  else{
   rect(white,308,223,152,134);rect(black,312,227,144,126)
   text('1&1',384,316,64,white,'bold Arial',126)
  }
 }
 const tex=new T.CanvasTexture(map);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return tex
}
