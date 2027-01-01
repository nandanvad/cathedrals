import continental from './continental.js'
import {crest} from './clubs.js'
import results from './results.js'
import {englishRecords,englishResults,englishSources} from './england.js'
import {renderCup} from './silver.js'
export const competitions={
 conference:'UEFA Conference League',fullmembers:'Full Members’ Cup',playoff:'Third-tier play-off',southern:'Southern League',
 laliga:'La Liga',seriea:'Serie A',italian:'Italian Football Championship',ligueone:'Ligue 1',amateur:'French amateur championship',primeira:'Primeira Liga',serieb:'Serie B',division:'French Division 2',
 essuper:'Supercopa de España',frsuper:'Trophée des Champions',itsuper:'Supercoppa Italiana',ptsuper:'Supertaça Cândido de Oliveira',global:'FIFA Intercontinental Cup',latin:'Latin Cup',fairs:'Inter-Cities Fairs Cup',eva:'Copa Eva Duarte',campeonato:'Campeonato de Portugal',toto:'UEFA Intertoto Cup',mitropa:'Mitropa Cup',
 rey:'Copa del Rey',esp:'Copa de la Liga',liga:'DFB / DFL-Ligapokal',france:'Coupe de France',ligue:'Coupe de la Ligue',italia:'Coppa Italia',taca:'Taça de Portugal',tlg:'Taça da Liga',
 champions:'European Cup / Champions League', league:'English league titles', fa:'FA Cup',carabao:'League Cup', europa:'UEFA Cup / Europa League', super:'UEFA Super Cup', world:'FIFA Club World Cup', inter:'Intercontinental Cup', shield:'Charity / Community Shield',second:'Second Division', lancs:'Lancashire League',sheriff:'Sheriff of London Charity Shield', milk:'Football League Super Cup', winners:'European Cup Winners’ Cup',german:'German championships / Bundesliga',pokal:'DFB-Pokal',dfl:'German Supercup',west:'Oberliga West',westcup:'Westphalia Cup'
}
const records=[
 {champions:'1977 1978 1981 1984 2005 2019',league:'1901 1906 1922 1923 1947 1964 1966 1973 1976 1977 1979 1980 1982 1983 1984 1986 1988 1990 2020 2025',fa:'1965 1974 1986 1989 1992 2001 2006 2022',carabao:'1981 1982 1983 1984 1995 2001 2003 2012 2022 2024',europa:'1973 1976 2001',super:'1977 2001 2005 2019',world:'2019',shield:'1964* 1965* 1966 1974 1976 1977* 1979 1980 1982 1986* 1988 1989 1990* 2001 2006 2022',second:'1894 1896 1905 1962',milk:'1986',sheriff:'1906',lancs:'1893'},
 {champions:'1968 1999 2008',league:'1908 1911 1952 1956 1957 1965 1967 1993 1994 1996 1997 1999 2000 2001 2003 2007 2008 2009 2011 2013',fa:'1909 1948 1963 1977 1983 1985 1990 1994 1996 1999 2004 2016 2024',carabao:'1992 2006 2009 2010 2017 2023',europa:'2017',winners:'1991',super:'1991',world:'2008',inter:'1999',shield:'1908 1911 1952 1956 1957 1965* 1967* 1977* 1983 1990* 1993 1994 1996 1997 2003 2007 2008 2010 2011 2013 2016',second:'1936 1975'},
 {champions:'1997',german:'1956 1957 1963 1995 1996 2002 2011 2012',pokal:'1965 1989 2012 2017 2021',winners:'1966',inter:'1997',dfl:'1989 1995 1996 2013 2014 2019',west:'1948 1949 1950 1953 1956 1957',westcup:'1947'}
]
records.push(...continental.map(row=>({...row})),...englishRecords)
results.push(...englishResults)
for(const id of [8,9]){
 const record=records[id]
 record.seriea=record.italian+' '+record.seriea
 delete record.italian
}
const hall=document.querySelector('#hall'),viewer=document.querySelector('#viewer'),canvas=viewer.querySelector('canvas')
let scrollTop=0,wins=[],at=0,angle=0,pitch=.09,zoom=1,frame,observer,last
const photos=new Map()
function render(){
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{if(!viewer.hidden&&!canvas.hidden)renderCup(canvas,wins[at].type,angle,pitch,zoom,Math.min(1200,Math.round(canvas.clientWidth*(drag?1:2))))})
}
const detail=document.createElement('div')
detail.className='result';viewer.append(detail)
function showResult(win){
 if(!win.result){detail.innerHTML='<div class=resultType>Confirmed honour</div><div class=match><span>'+win.club+'</span><b>'+win.year.replace('*','')+'</b></div><div class=venue>Match details not yet archived.</div><a class=byline target=_blank rel=noopener href="'+englishSources[win.clubId-12]+'">Club honours record ↗</a>';return}
 const [other,score,venue,note]=win.result
 const league=score.endsWith('pts')||score==='1st'
 const label=score==='★'?'Automatic award':league?'League champions':note.startsWith('On aggregate')?'Two-leg final':win.key==='shield'?'Shield match':'Final'
 detail.innerHTML='<div class="resultType">'+label+'</div><div class="match"><span>'+win.club+'</span><b>'+score+'</b><span>'+(league?'<small>Runners-up</small>':'')+other+'</span></div><div class="venue">'+venue+'</div>'+(note?'<div class="decider">'+note+'</div>':'')
}
function inspect(i){
 at=(i+wins.length)%wins.length
 const win=wins[at]
 if(!hall.hidden)scrollTop=hall.scrollTop
 viewer.hidden=false;hall.hidden=true
 viewer.querySelector('em').textContent=win.year.replace('*',' · Shared')
 viewer.querySelector('h2').textContent=win.name
 angle=0;pitch=.09;zoom=1;showResult(win);render()
 viewer.querySelector('button').focus({preventScroll:true})
}
export function closeHall(){
 observer?.disconnect();hall.hidden=viewer.hidden=true;document.body.classList.remove('gallery')
}
export function displayHall(id,club){
 closeHall()
 document.body.classList.add('gallery')
 hall.hidden=false;wins=[]
 const shelves=Object.entries(records[id]).map(([type,list])=>{
 let years=list.split(' '),name=type==='seriea'?'Serie A / Italian championships':competitions[type]
 return '<div class=shelf><div class=heading><h2>'+name+'</h2><b>'+years.length+'×</b></div><div class=cups>'+years.map(year=>{
 let key=type==='conference'?'europa':type==='fullmembers'?'fa':type==='playoff'||type==='southern'?'second':type==='amateur'?'division':type==='league'&&+year>=1993?'prem':type
 const result=results[id][(type==='seriea'&&+year<1929?'italian':type)+parseInt(year)]
 wins.push({type:key,name:type==='seriea'?(+year<1929?competitions.italian:'Serie A'):name,year,club,clubId:id,key:type,result})
 return '<button class=cup data-win="'+(wins.length-1)+'" aria-label="Inspect '+name+' '+year+' in 3D"><img alt=""><span>'+year+'</span></button>'
 }).join('')+'</div>'+(list.includes('*')?'<p>* Shared title</p>':'')+'</div>'
 }).join('')
 hall.innerHTML='<div class=hallHead><img alt="" src="'+crest(id)+'"><div><em>'+club+'</em><h1>Honours</h1></div><span>Select a trophy to explore in 3D</span></div>'+shelves+'<p>'+(id>2?'Men’s first team · League titles use the season end year. Cups use the edition year.':'Men’s first team · Years shown are the years won. Includes shared shields and historic titles.')+'</p>'
 hall.scrollTop=0
 observer=new IntersectionObserver(entries=>{
 for(let {target,isIntersecting} of entries){
 if(!isIntersecting)continue
 const key=wins[target.dataset.win].type
 if(!photos.has(key)){
 let c=document.createElement('canvas');renderCup(c,key,.075,.085,1,384);photos.set(key,c.toDataURL())
 }
 target.firstChild.src=photos.get(key);observer.unobserve(target)
 }
 },{root:hall,rootMargin:'200px'})
 hall.querySelectorAll('.cup').forEach(btn=>{observer.observe(btn);btn.onclick=()=>{last=btn;inspect(+btn.dataset.win)}})
 hall.focus({preventScroll:true})
}
function leave(){viewer.hidden=true;hall.hidden=false;hall.scrollTop=scrollTop;last?.focus({preventScroll:true})}
const buttons=viewer.querySelectorAll('button')
buttons[0].onclick=leave
buttons[1].onclick=()=>inspect(at-1);buttons[2].onclick=()=>inspect(at+1)
function scale(k){zoom=Math.max(.6,Math.min(2.2,zoom*k));render()}
buttons[3].onclick=()=>scale(.84);buttons[4].onclick=()=>scale(1.19)
canvas.onwheel=p=>{p.preventDefault();scale(Math.exp(-p.deltaY*.0015))}
let drag
canvas.onpointerdown=p=>{drag=[p.clientX,p.clientY];canvas.setPointerCapture(p.pointerId)}
canvas.onpointermove=p=>{if(drag){angle+=(p.clientX-drag[0])*.013;pitch=Math.max(-1.48,Math.min(1.48,pitch+(p.clientY-drag[1])*.012));drag=[p.clientX,p.clientY];render()}}
canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;render()}
viewer.onkeydown=p=>{if(p.key==='ArrowLeft'||p.key==='ArrowRight'){angle+=p.key==='ArrowLeft'?-.2:.2;render()}}
addEventListener('resize',render)

