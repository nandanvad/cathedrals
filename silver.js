import * as T from './three.module.js'
import {makeRenderer} from './renderer.js'
const renderer=makeRenderer(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,50),maps=[]
camera.position.z=10
// Studio light strips and dark horizon reflected in polished surfaces.
function metal(k){
 if(maps[k])return maps[k]
 const c=document.createElement('canvas');c.width=c.height=384
 let ctx=c.getContext('2d'),im=ctx.createImageData(384,384),rgb=[[.85,.91,1],[1,.69,.22],[.14,.15,.19],[.2,.62,.36],[.87,.12,.08]][k]
 for(let i=0;i<384*384;i++){
 let x=i%384/192-1,y=1-Math.floor(i/384)/192,r=x*x+y*y
 const line=(n,w)=>Math.exp(-((n/w)**2))
 let v=.29+.28*(1+y)+.08*Math.sin(y*22)+.16*Math.sin(x*18)+.10*Math.cos(x*34)+.055*Math.sin(x*71+y*4)
 v+=1.16*line(x+.5-y*.15,.105)+.76*line(x-.27+y*.15,.055)+.77*line(x-.78,.09)+.8*line(x+.92,.038)
 v+=.61*line(y-.55,.11)+.6*line(y+.54,.055)+.58*line(r-.95,.04)
 v*=1-.7*line(y+.19,.13);v*=1-.67*line(x+.27,.075);v+=.31*line(x-.02,.018)+.21*line(y-.03,.012)
 for(let j=0;j<3;j++)im.data[i*4+j]=Math.max(12,215*rgb[j]*v+Math.max(0,v-1.35)*(k===2?55:160))
 im.data[i*4+3]=255
 }
 ctx.putImageData(im,0,0);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 return maps[k]=new T.MeshBasicMaterial({map:t,side:T.DoubleSide})
}
const marks=new Map()
function inscription(lines){
 const id=lines.join('/')
 if(marks.has(id))return marks.get(id)
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const ctx=c.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle'
 lines.forEach((line,i)=>{
  ctx.font='bold '+(lines.length>2?99:118)+'px Georgia,serif'
  let y=512*(i+.5)/lines.length
  ctx.fillStyle='#f4f5f6';ctx.fillText(line,512,y+6,1000)
  ctx.fillStyle='#323339';ctx.fillText(line,512,y,1000)
 })
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 let material=new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.3})
 marks.set(id,material);return material
}
function build(type){
 const group=new T.Group()
 function put(g,k=0,x=0,y=0,z=0){
 const mesh=new T.Mesh(g,metal(k));mesh.position.set(x,y,z);group.add(mesh);return mesh
 }
 function etch(lines,y,r1,r2,h,arc=1.38){
  let g=new T.CylinderGeometry(r2,r1,h,48,1,true,-arc/2,arc)
  let m=new T.Mesh(g,inscription(lines));m.userData.fixed=true;m.position.y=y;group.add(m)
 }
 function flute(n,profile,w=.008,k=0){
  for(let j=0;j<n;j++){let a=j*2*Math.PI/n;curve(profile.map(([r,y])=>[Math.sin(a)*r,y,Math.cos(a)*r]),w,k)}
 }
 function turn(arr,k=0,n=72){return put(new T.LatheGeometry(arr.map(([x,y])=>new T.Vector2(x,y)),n),k)}
 function disk(r,y,h,k=0,t=r){return put(new T.CylinderGeometry(t,r,h,72),k,0,y+h/2)}
 function ring(r,y,w=.017,k=0){put(new T.TorusGeometry(r,w,10,64),k,0,y).rotation.x=Math.PI/2}
 function orb(r,y,k=0,x=0,z=0){return put(new T.SphereGeometry(r,24,18),k,x,y,z)}
 function curve(points,w,k=0){put(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),40,w,10),k)}
 function handles(arr,w=.035,k=0){for(let s of [-1,1])curve(arr.map(([x,y])=>[s*x,y,0]),w,k)}
 function jewels(n,r,y,size,k=1){for(let j=0;j<n;j++)orb(size,y,k,r*Math.sin(j*6.283/n),r*Math.cos(j*6.283/n))}
 function foot(r=.38,k=2){disk(r,0,.08,k);disk(r,.08,.16,k,r*.86);ring(r,.08);ring(r*.86,.24);disk(r*.87,.24,.04)}
 if(['shield','sheriff','german'].includes(type)){
 const de=type==='german',k=de?0:2
 disk(.94,-.04,.085,k);disk(.78,.045,.04,0);disk(.48,.085,.035,k);disk(.33,.12,.04,0)
 for(let r of [.94,.9,.78,.74,.69,.51,.45,.34,.3,.24])ring(r,.14-r*.095,.015,de?0:1)
 jewels(de?12:16,.605,.094,.075,de?3:0);jewels(48,.84,.05,.021)
 for(let i=0;i<(de?12:16);i++){
  let a=i*Math.PI*2/(de?12:16)
  put(new T.TorusGeometry(.09,.014,8,32),de?0:1,.605*Math.sin(a),.12,.605*Math.cos(a)).rotation.x=Math.PI/2
 }
 jewels(18,.29,.143,.019,de?3:0)
 orb(.14,.13,1).scale.y=.34
 group.rotation.x=Math.PI/2;group.updateMatrixWorld()
 }else if(type==='seriea'||type==='serieb'){
  foot(.35);disk(.30,.27,.17,2,.275);ring(.29,.42,.019,1)
  turn([[.265,.43],[.175,.49],[.095,.65],[.086,.95],[.135,1.14],[.38,1.32],[.53,1.5],[.57,1.77],[.54,1.77],[.495,1.51],[.35,1.34],[0,1.16]],type==='seriea'?1:0)
  for(let i=0;i<3;i++)ring(.121,1.06+.03*i,.016,[3,0,4][i])
  flute(32,[[.18,1.18],[.39,1.33],[.53,1.5]],.012,1)
  ring(.57,1.764,.018,1);etch([type==='seriea'?'SERIE A':'SERIE B'],.345,.298,.283,.09)
 }else if(type==='ligueone'||type==='division'){
  disk(.9,-.085,.14);disk(.76,.055,.05,2);disk(.64,.105,.06)
  ring(.89,.05,.025);ring(.67,.12,.02);ring(.53,.18,.022)
  for(let i=0;i<6;i++){
   const a=Math.PI*i/3
   const blade=put(new T.TorusGeometry(.395,.072,12,50,Math.PI*1.19),0,.22*Math.sin(a),.205,.22*Math.cos(a))
   blade.rotation.set(Math.PI/2,0,a+.22)
  }
  orb(.205,.22,0).scale.y=.52;group.rotation.x=Math.PI/2
 }else if(type==='laliga'||type==='primeira'||type==='latin'||type==='mitropa'||type==='campeonato'){
  const sp=type==='laliga',pt=type==='primeira',r=pt?.42:sp?.55:.49
  foot(pt?.43:.365)
  disk(.318,.28,.13,2,.295);ring(.294,.415,.018)
  turn([[.286,.42],[.19,.46],[.114,.565],[.12,.71],[.24,.79],[r*.84,.918],[r,.995],[r,1.41],[r+.04,1.55],[r+.01,1.55],[r-.025,1.41],[r-.03,1],[0,.80]])
  for(let y of [1.015,1.405,1.55])ring(r+(y===1.55?.04:0),y,.018)
  flute(32,[[.235,.79],[r*.86,.919],[r,.99]],.012)
  handles([[r,.99],[r+.128,1.056],[r+.233,1.29],[r+.246,1.54],[r+.19,1.61],[r+.09,1.599],[r,1.415]],.034)
  if(sp||pt){
   turn([[r+.04,1.55],[r,1.605],[r*.78,1.65],[.2,1.67],[.119,1.73],[0,1.755]])
   ring(r,1.6,.014);orb(.085,1.79,pt?1:0)
   if(pt){disk(.04,1.87,.13,1);put(new T.BoxGeometry(.16,.034,.04),1,0,1.951)}
  }
  etch([sp?'LA LIGA':pt?'PRIMEIRA LIGA':type==='latin'?'COUPE LATINE':type==='mitropa'?'MITROPA CUP':'CAMPEONATO',pt?'PORTUGAL':sp?'ESPAÑA':''],1.21,r+.004,r+.004,.18)
 }else if(['essuper','frsuper','itsuper','ptsuper','eva','fairs','toto','global'].includes(type)){
  const gold=type==='global'||type==='itsuper',k=gold?1:0
  foot(.36);disk(.3,.27,.18,2,.255);ring(.255,.45,.013,k)
  if(type==='global'||type==='frsuper'){
   for(let i=0;i<6;i++){
    let a=i*Math.PI/3
    curve([[.23,.425],[.103,.75],[.24,1.12],[.445,1.4],[.418,1.57]].map(([r,y],j)=>[r*Math.sin(a+j*.31),y,r*Math.cos(a+j*.31)]),.061,k)
   }
   orb(.407,1.464,type==='global'?0:1)
  }else{
   let r=type==='itsuper'?.51:type==='ptsuper'?.39:.47
   turn([[.23,.45],[.125,.53],[.09,.765],[.17,.925],[r*.83,1.085],[r,1.53],[r+.025,1.61],[r,1.61],[r-.024,1.53],[r*.775,1.085],[0,.92]],k)
   ring(r+.02,1.609,.022,k);ring(.122,.844,.018,k);ring(.164,.923,.015,k)
   if(!gold)handles([[r*.85,1.09],[r+.096,1.153],[r+.24,1.55],[r+.12,1.665],[r,1.526]],.028)
   if(type==='ptsuper'||type==='eva'){turn([[r+.02,1.61],[.33,1.685],[.14,1.74],[0,1.78]]);orb(.08,1.82,1)}
   if(gold)flute(28,[[.168,.925],[r*.84,1.085],[r,1.53]],.014,k)
  }
  etch([{essuper:'SUPERCOPA',frsuper:'CHAMPIONS',itsuper:'SUPERCOPPA',ptsuper:'SUPERTAÇA',eva:'EVA DUARTE',fairs:'FAIRS CUP',toto:'INTERTOTO',global:'FIFA'}[type]],.36,.293,.27,.084)
 }else if(type==='champions'){
 disk(.32,0,.045);ring(.31,.042,.016);disk(.3,.048,.031)
 turn([[.301,.072],[.286,.088],[.242,.098],[.172,.119],[.118,.159],[.095,.205],[.096,.243],[.122,.284],[.18,.32],[.25,.36],[.316,.42],[.36,.49],[.39,.57],[.413,.69],[.421,.77],[.424,.87],[.423,1.03],[.42,1.17],[.428,1.29],[.445,1.355],[.47,1.41],[.497,1.441],[.49,1.455],[.468,1.436],[.432,1.38],[.401,1.235],[.399,1.08],[.403,.8],[.378,.6],[.30,.47],[.04,.35],[0,.35]])
 ring(.49,1.449,.011);ring(.106,.26,.012);ring(.124,.286,.009);ring(.28,.088,.009)
 handles([[.336,.47],[.46,.545],[.555,.68],[.619,.9],[.657,1.21],[.707,1.435],[.756,1.63],[.742,1.76],[.69,1.831],[.6,1.857],[.522,1.834],[.471,1.766],[.472,1.702],[.512,1.674],[.545,1.691],[.53,1.731]],.035)
 handles([[.436,1.332],[.525,1.304],[.61,1.307],[.68,1.372]],.028)
 for(let side of [-1,1]){
  orb(.047,1.718,0,side*.521);orb(.043,1.326,0,side*.434)
  curve([[.334*side,.47,.023],[.461*side,.556,.028],[.557*side,.69,.032],[.617*side,.9,.034],[.66*side,1.21,.034],[.7*side,1.43,.032]],.006)
 }
 put(new T.TorusGeometry(.071,.006,8,42),0,0,1.225,.424)
 for(let j=0;j<4;j++){let m=put(new T.TorusGeometry(.058,.003,6,28),0,0,1.225,.425);m.scale.x=.42;m.rotation.z=j*Math.PI/4}
 etch(['COUPE','DES CLUBS','CHAMPIONS','EUROPÉENS'],.983,.427,.425,.265,1.21)
 etch(['U E F A'],.745,.423,.429,.053,.6)
 }else if(type==='europa'){
 foot(.44);turn([[.33,.28],[.38,.44],[.22,.56],[.27,.74],[.51,1.94],[.48,1.94],[.23,.7]],0,8)
 for(let j=0;j<8;j++){let a=j*Math.PI/4;curve([[.36,.33],[.19,.58],[.27,.84],[.51,1.94]].map(([r,y])=>[r*Math.sin(a),y,r*Math.cos(a)]),.018)}
 jewels(12,.28,.42,.068)
 }else if(type==='inter'){
  put(new T.BoxGeometry(.82,.32,.82),2,0,.16,0)
  put(new T.BoxGeometry(.5,.16,.014),1,0,.16,.412)
  disk(.25,.32,.08)
  for(let j=0;j<4;j++){
   let a=j*Math.PI/2+.7854
   curve([.16,.33].map((r,i)=>[r*Math.cos(a),.4+i*.92,r*Math.sin(a)]),.046)
  }
  disk(.34,1.32,.08);orb(.37,1.7,1)
  ring(.37,1.7,.009,1)
 }else if(type==='world'){
 disk(.315,0,.05,1);disk(.309,.05,.1,0,.26);ring(.29,.088,.013,1)
 for(let i=0;i<6;i++){
  let a=i*Math.PI/3
  const ribbon=new T.BufferGeometry(),v=[],ind=[]
  for(let j=0;j<=40;j++){
   let t=j/40,r=.24-.16*Math.sin(t*Math.PI)+.12*t**5
   for(let side of [-1,1]){
    let p=a+t*1.75+side*(.33+.16*t);v.push(r*Math.cos(p),.15+1.33*t,r*Math.sin(p))
   }
   if(j)ind.push(j*2-2,j*2-1,j*2,j*2,j*2-1,j*2+1)
  }
  ribbon.setIndex(ind);ribbon.setAttribute('position',new T.Float32BufferAttribute(v,3));ribbon.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));ribbon.computeVertexNormals();put(ribbon)
 }
 orb(.316,1.544,1);ring(.31,1.54,.008,1)
 }else if(type==='dfl'){
 disk(.34,0,.06,0);disk(.31,.06,.12,2);ring(.31,.185,.014,1)
 for(let i=0;i<2;i++){
  let geometry=new T.BufferGeometry(),v=[],idx=[]
  for(let h=0;h<=48;h++){
   let t=h/48,a=t*3.45+i*Math.PI,r=.23-.16*Math.sin(t*Math.PI)+.18*t**3
   for(let j=0;j<=12;j++){
    let u=j/12-.5,theta=a+u*(2.5-t),y=.18+t*1.62-Math.abs(u+.35)*.57*t**7
    v.push(Math.sin(theta)*r,y,Math.cos(theta)*r)
    let k=13*h+j
    if(j&&h)idx.push(k-14,k-13,k,k-14,k,k-1)
   }
  }
  geometry.setIndex(idx);geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));geometry.computeVertexNormals();put(geometry,i)
 }
 orb(.301,1.565);ring(.299,1.566,.009,1)
 }else if(type==='super'){
 disk(.4,0,.09);turn([[.39,.07],[.25,.18],[.12,.42],[.1,.74],[.13,1],[.23,1.2],[.44,1.36],[.54,1.53],[.56,1.81],[.53,1.81],[.51,1.55],[.38,1.44],[0,1.36]])
 ring(.55,1.81);ring(.18,1.13)
 etch(['UEFA','SUPER CUP'],1.676,.557,.563,.159,1.08)
 }else if(type==='pokal'){
 disk(.43,0,.12,1);turn([[.42,.1],[.28,.26],[.27,.46],[.36,.67],[.45,.85],[.5,1.14],[.52,1.88],[.49,1.88],[.46,1.1],[0,.86]],1)
 for(let y of [.16,.44,.82,1.48,1.87])ring(y<.5?.31:y<1?.44:.52,y,.034,1)
 jewels(16,.52,1.68,.047,3);jewels(14,.5,1.16,.044,3)
 jewels(12,.3,.34,.033,3);jewels(18,.456,.88,.022,3)
 for(let y of [.1,.67,1.01,1.14,1.27,1.40,1.8])ring(y<.2?.43:y<.7?.37:y<1.14?.49:.515,y,.011,1)
 etch(['DFB','POKAL'],1.32,.518,.525,.19,.6)
 }else if(type==='prem'){
 disk(.43,0,.055,2);disk(.415,.055,.34,2,.4);ring(.412,.065,.013);ring(.405,.38,.018);disk(.386,.393,.064)
 etch(['PREMIER LEAGUE'],.235,.418,.414,.128,1.64)
 turn([[.32,.454],[.25,.5],[.165,.535],[.154,.587],[.233,.64],[.34,.66],[.418,.755],[.465,.92],[.473,1.19],[.481,1.42],[.5,1.53],[.515,1.58],[.485,1.6],[.46,1.44],[.439,.93],[.02,.72]])
 for(let y of [.466,.52,.625,.67,1.45,1.53,1.575])ring(y<.5?.335:y<.65?.202:y<.7?.35:.501,y,.015,1)
 handles([[.428,.85],[.59,.879],[.67,1.11],[.69,1.45],[.635,1.54],[.504,1.51]],.052)
 for(let side of [-1,1]){
  orb(.083,1.46,1,side*.664);orb(.061,1.47,1,side*.658,.063)
  for(let j of [-1,1])orb(.028,1.522,1,side*.665+j*.047)
  for(let j of [-1,1])curve([[side*.673,1.39,j*.026],[side*.705,1.255,j*.029],[side*.69,1.11,j*.035]],.016,1)
 }
 disk(.52,1.59,.089,1,.48);jewels(30,.491,1.659,.019,1)
 for(let j=0;j<10;j++){
  let a=j*Math.PI/5,x=.49*Math.cos(a),z=.49*Math.sin(a)
  put(new T.ConeGeometry(.132,.26,6),1,x,1.79,z);orb(.04,1.925,1,x,z)
 }
 etch(['Premier','League'],1.094,.474,.478,.245,1.25)
 }else if(type==='winners'){
 foot(.35)
 turn([[.29,.28],[.22,.34],[.112,.47],[.092,.65],[.129,.8],[.213,.9],[.37,.98],[.507,1.14],[.595,1.37],[.638,1.69],[.615,1.69],[.56,1.36],[.45,1.14],[.01,.94]])
 ring(.626,1.68,.021);ring(.584,1.35,.012);ring(.122,.466,.016)
 handles([[.38,1],[.612,1.12],[.87,1.42],[.85,1.53],[.688,1.54],[.605,1.454]],.03)
 etch(['COUPE DES','VAINQUEURS DE COUPE'],1.504,.608,.63,.176,1.2)
 }else if(type==='italia'){
  foot(.365)
  turn([[.304,.28],[.29,.37],[.17,.44],[.12,.58],[.14,.9],[.23,1.23],[.41,1.61],[.47,1.76],[.45,1.76],[.39,1.61],[.2,1.22],[0,.86]],1)
  for(let j=0;j<3;j++)ring(.29,.31+j*.037,.022,[3,0,4][j])
  ring(.465,1.75,.014,1);etch(['COPPA','ITALIA'],1.56,.337,.425,.18)
 }else if(['ligue','liga','tlg'].includes(type)){
  const k=type==='ligue'?1:0
  foot(.35)
  disk(.289,.28,.22,k,.196)
  if(type==='ligue'){
   for(let i=0;i<8;i++){
    const a=Math.PI*i/4
    curve([[.12,.44],[.27,.67],[.52,1.23],[.41,1.57]].map(([r,y],j)=>[r*Math.cos(a+.26*j),y,r*Math.sin(a+.26*j)]),.066,k)
   }
   orb(.431,1.31,k);ring(.243,.6,.046,k)
  }else{
   const r=type==='tlg'?.55:.41
   turn([[.19,.49],[.105,.67],[.16,1],[r,1.64],[r-.03,1.64],[.123,1],[0,.6]])
   flute(16,[[.114,.66],[.17,1],[r,1.64]],.019,type==='tlg'?0:1)
   ring(r,1.64,.024);ring(.19,.48,.025)
   if(type==='liga')orb(.265,1.65,1)
  }
  etch([type==='liga'?'LIGAPOKAL':type==='tlg'?'TAÇA DA LIGA':'COUPE DE LA LIGUE'],.38,.276,.24,.088)
 }else if(['rey','esp','france','taca'].includes(type)){
  const french=type==='france',portugal=type==='taca',spanish=type==='rey'
  const r=french?.41:portugal?.555:spanish?.505:.453
  foot(french?.418:.36)
  if(french){disk(.36,.28,.28,2,.32);ring(.323,.55,.025)}
  turn([[.3,.28],[.26,.4],[.13,.49],[.114,.622],[.165,.73],[r*.72,.85],[r*.91,1],[r,1.5],[r+.024,1.56],[r,1.57],[r-.02,1.49],[r*.875,1.03],[0,.765]])
  ring(r+.02,1.56,.021);ring(r-.008,1.45,.009);ring(.15,.725,.024)
  flute(32,[[.15,.73],[r*.72,.855],[r*.91,1]],.011)
  if(french){
   handles([[.38,1.02],[.56,1.13],[.625,1.57],[.584,1.73],[.46,1.68],[.415,1.48]],.032)
   jewels(32,.414,1.51,.018)
  }else{
   handles([[r*.89,.98],[r+.16,1.05],[r+.29,1.4],[r+.21,1.62],[r+.09,1.61],[r,1.5]],spanish?.041:.027)
   if(type==='esp'){turn([[r,1.56],[.37,1.62],[.12,1.67],[0,1.72]]);orb(.074,1.745,1);ring(.375,1.62,.013,1)}
   if(portugal)handles([[.545,1.15],[.68,1.27],[.72,1.45],[.648,1.51],[.62,1.41]],.014)
  }
  etch(french?['COUPE','DE FRANCE']:portugal?['TAÇA','DE PORTUGAL']:spanish?['COPA','DEL REY']:['COPA','DE LA LIGA'],1.25,r*.945+.006,r*.982+.005,.175)
 }else if(type==='fa'||type==='carabao'){
 let fa=type==='fa'
 foot(.39);disk(.34,.27,.045,0);ring(.32,.315,.019)
 turn([[.29,.31],[.23,.39],[.13,.43],[.115,.51],[.16,.565],[.255,.61],[.341,.7],[.399,.8],[.412,.94],[.38,1.06],[.35,1.16],[.365,1.27],[.42,1.337],[.45,1.36],[.44,1.39],[.366,1.336],[.319,1.19],[.348,.99],[0,.8]])
 ring(.448,1.376,.021);ring(.354,1.18,.012);ring(.251,.61,.016);ring(.143,.556,.014)
 flute(28,[[.161,.565],[.265,.63],[.339,.706],[.383,.776],[.393,.847]],.014)
 handles([[.355,.745],[.482,.827],[.589,1.05],[.729,1.264],[.75,1.391],[.675,1.467],[.553,1.45],[.49,1.397],[.419,1.35]],.035)
 handles([[.474,.855],[.521,1.03],[.658,1.23],[.687,1.33],[.64,1.37],[.61,1.321]],.018)
 jewels(36,.438,1.347,.019)
 etch(fa?['THE','FOOTBALL ASSOCIATION','CHALLENGE CUP']:['THE FOOTBALL','LEAGUE CUP'],.97,.417,.398,.171,1.35)
 if(fa){
  turn([[.446,1.389],[.419,1.436],[.323,1.477],[.21,1.5],[.13,1.556],[.03,1.57]])
  flute(28,[[.391,1.44],[.291,1.5],[.142,1.525]],.011)
  disk(.122,1.548,.055);orb(.059,1.86);disk(.084,1.60,.21,0,.052)
  handles([[.049,1.78],[.14,1.8],[.14,1.891],[.04,1.944]],.016)
  orb(.049,1.955);ring(.11,1.61)
 }
 }else{
 let plain=type==='milk'
 foot(.39)
 turn([[.31,.27],[.24,.34],[.13,.4],[.1,.53],[.16,.61],[.29,.65],[.39,.76],[.44,.96],[.446,1.23],[.48,1.4],[.455,1.4],[.4,1.03],[0,.81]])
 for(let y of [.34,.54,.59,1.31,1.4])ring(y<.4?.23:y<.61?.13:.47,y,.023,0)
 handles([[.37,.78],[.57,.87],[.76,1.23],[.73,1.38],[.56,1.39],[.45,1.29]],.048,0)
 if(!plain){
 turn([[.48,1.4],[.46,1.45],[.34,1.48],[.28,1.56],[.16,1.62],[0,1.64]])
 ring(.32,1.51,.018);disk(.068,1.62,.1)
 orb(.103,1.78,1)
 }
 jewels(24,.42,.93,.025,0)
 if(type==='league'||type==='second'){
  flute(28,[[.22,.623],[.3,.667],[.38,.754],[.422,.87]],.013)
  etch(['THE FOOTBALL LEAGUE',type==='league'?'FIRST DIVISION':'SECOND DIVISION'],1.105,.451,.45,.155,1.47)
 }


 }
 let box=new T.Box3().setFromObject(group),centre=box.getCenter(new T.Vector3()),dim=box.getSize(new T.Vector3())
 group.position.sub(centre);const pivot=new T.Group();pivot.add(group);pivot.scale.setScalar(1.77/Math.max(dim.x,dim.y));return pivot
}
let model,previous
const nm=new T.Matrix3(),normal=new T.Vector3()
export function renderCup(canvas,type,yaw,tilt,zoom,res){
 if(!res)return
 if(previous!==type){model?.traverse(o=>o.geometry?.dispose());model=build(type);previous=type}
 if(renderer.domElement.width!==res)renderer.setSize(res,res)
 model.rotation.set(tilt,yaw,0,'XYZ');model.updateMatrixWorld(true)
 model.traverse(o=>{
 if(!o.isMesh||o.userData.fixed)return
 nm.getNormalMatrix(o.matrixWorld)
 const {normal:n,uv}=o.geometry.attributes
 for(let i=0;i<n.count;i++){normal.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();uv.setXY(i,.5+.497*normal.x,.5+.497*normal.y)}
 uv.needsUpdate=true
 })
 camera.zoom=zoom;camera.updateProjectionMatrix()
 renderer.render(model,camera,true)
 if(canvas.width!==res)canvas.width=canvas.height=res
 let ctx=canvas.getContext('2d');ctx.clearRect(0,0,res,res);ctx.drawImage(renderer.domElement,0,0)
}
