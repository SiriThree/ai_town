import {course,banks,ring,commute,lakeRide,outline} from './network.js'
import {crossing,shore,promenadeRoute,ox,oz} from './road.js'
import {world} from './core.js'
import {districts} from './faculty.js'
import {landmarks} from './atlas.js';const points=landmarks.map(p=>[p.id,p.name,p.east,p.south,p.source])
const $=id=>document.getElementById(id)
const trip=commute.getSpacedPoints(350)
const route=course.getSpacedPoints(640),loop=ring.getSpacedPoints(260)
import {buildings,review} from './registry.js'
export function maps(go){
 const box=$('auditBox'),pickBuilding=$('pickBuilding')
 buildings.forEach((b,i)=>pickBuilding.add(new Option(b.name,i)))
 pickBuilding.onchange=()=>{show();stamp=0}
 $('inspectSite').onclick=()=>go(buildings[+pickBuilding.value].id,true)
 let scale='life',pick=4,stamp=0
 const g=$('plan').getContext('2d')
 const circle=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 const label=(x,y,t,col='#faf2d9',font=22)=>{
  g.font='600 '+font+'px system-ui';g.lineWidth=6;g.strokeStyle='#172f35';g.strokeText(t,x,y)
  g.fillStyle=col;g.fillText(t,x,y)
 }
 const modes={life:'生活圈',west:'东西贯通',east:'东区',gate:'东门',campus:'全校',audit:'校核'}
 for(const [id,name] of Object.entries(modes)){
  let b=document.createElement('button');b.textContent=name;b.dataset.tab=id
  b.onclick=()=>{scale=id;show();stamp=0};$('scales').append(b)
 }
 const pointsList=$('places')
 points.forEach(([id,name],i)=>pointsList.add(new Option(id+'　'+name,i)))
 pointsList.onchange=()=>{pick=+pointsList.value;show();stamp=0}
 function show(){
  for(let b of $('scales').children)b.classList.toggle('selected',b.dataset.tab===scale)
  box.hidden=scale!=='audit'
  const campus=scale==='campus'
  pointsList.hidden=!campus;pointsList.value=pick
  $('locations').hidden=campus||!box.hidden
  if(!box.hidden){
   const b=buildings[+pickBuilding.value]
   $('mapInfo').textContent=b.name+' · '+b.grade+' 级 · 网格 '+b.sector+' · 约 '+b.w+' × '+b.d+' m · '+b.floors+' 层示意 · '+(b.anchor?b.anchor.source+'，参考点至模型中心约 '+b.delta+' m':'影像推演，待实测')+'。点位与建筑中心可能不同。'
   return
  }
  $('mapInfo').textContent=scale==='life'?'西一区宿舍与南体分列林荫路两边。青线经涵洞前往篮球场，黄点为当前位置。':scale==='west'?'金线从主图经二号通道通往包图，白线沿思源湖环行。上方朝北，路线仅供场景漫游。':campus?((buildings.some(b=>b.anchor?.id===points[pick][0])||pick<7||pick===30||pick===12||[7,8,34].includes(pick)?'已建区域 · ':'规划点位 · ')+points[pick][1]+'　'+points[pick][4]+'。图上方为北，位置仅供建模参考。'):scale==='east'?'紫线环湖，青线通往主图，橙线为环骑路线，金点为当前位置。上方朝校内，点下方名称切换机位。':'上方朝校内。离开东门后请切换至东区路线。'
 }
 show()
 return (p,detail,force=false)=>{
  if(!force&&performance.now()-stamp<100)return
  stamp=performance.now()
  if(scale==='audit')return review(g,p,+pickBuilding.value)
  if(scale==='gate'){detail();return}
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#1f3d40';g.fillRect(0,0,680,490)
  g.strokeStyle='#ffffff0c';g.lineWidth=1
  for(let i=0;i<680;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,490);g.moveTo(0,i);g.lineTo(680,i);g.stroke()}
  g.textAlign='center';g.lineJoin='round';g.lineCap='round'
  const poly=(pts,f,w,k,fill=false)=>{
   g.beginPath();for(let p of pts)g.lineTo(...f(p));g.lineWidth=w;g.strokeStyle=g.fillStyle=k;fill?g.fill():g.stroke()
  }
  if(scale==='life'){
   const f=({x,z})=>[30+(z+1840)*1.32,25+(-x-113)*1.1]
   g.fillStyle='#47575a';g.fillRect(386,0,81,490)
   label(424,27,'S4')
   for(let i=0;i<8;i++)for(let j of [0,1]){
    const [x,y]=f({x:-248-i*33,z:j?-1682:-1733-i*1.5})
    g.fillStyle='#b57151';g.fillRect(x-21,y-9,42,18);label(x,y+5,'X'+(24-i*2-j),'#fff3d6',13)
   }
   for(let pts of [[[-490,-1781],[-223,-1781],[-223,-1492],[-303,-1492],[-303,-1404]],[[-495,-1706],[-223,-1706]],[[-493,-1663],[-223,-1663],[-223,-1650],[-163,-1650]],[[-297,-1781],[-297,-1663]]])poly(pts.map(([x,z])=>({x,z})),f,4,'#86cbba')
   g.fillStyle='#a5563d';g.fillRect(266,254,103,170);g.fillStyle='#749641';g.fillRect(277,269,81,140)
   for(let [x,z,n] of [[-265,-1820,'下院'],[-341,-1820,'中院'],[-430,-1820,'上院'],[-405,-1620,'南体'],[-280,-1604,'体育馆'],[-183,-1720,'一餐'],[-165,-1628,'子衿街'],[-305,-1440,'篮球场'],[-330,-1764,'超市'],[-214,-1540,'涵洞'],[-490,-1705,'西8']])label(...f({x,z}),n,'#ffedc1',18)
   circle(...f(p),7,'#fee780')
   return
  }
  if(scale==='west'){
   const f=({x,z})=>[24+(z+2100)*.55,170-.53*x]
   const mark=(x,z,t,dx,dy)=>{let [a,b]=f({x,z});circle(a,b,4,'#fff');label(a+dx,b+dy,t,'#f8edcd',18)}
   g.fillStyle='#526668';g.fillRect(316,0,30,490)
   label(331,37,'S4','#efd8ad',17)
   poly(shore.getSpacedPoints(220),f,0,'#418ba0',true)
   poly(promenadeRoute.getSpacedPoints(220),f,2.7,'#c7e6df')
   poly(crossing.getSpacedPoints(400),f,5,'#ffb159')
   mark(149,-1540,'二号通道',0,33);mark(151,-1314,'思源北路',-1,-20)
   poly([{x:-88,z:-1107},{x:-344,z:-1107},{x:-344,z:-1224},{x:-88,z:-1224}],f,3,'#94e7b8')
   mark(-129,-1168,'东下院',39,5);mark(-224,-1168,'东中院',34,5);mark(-425,-1168,'东上院',34,5);mark(-263,-1290,'二餐',-28,6)
   mark(14,-1048,'主图',0,31);mark(-66,-1750,'西区小桥',58,5)
   mark(-193,-1910,'包玉刚图书馆',22,-20);mark(ox,oz,'思源湖',0,24)
   poly([[-193,-1781],[-341,-1781],[-380,-1785],[-430,-1808],[-495,-1834],[-495,-2012],[-540,-2061]].map(([x,z])=>({x,z})),f,3,'#acd1b2')
   poly([{x:-223,z:-1781},{x:-223,z:-1749},{x:-186,z:-1718}],f,3,'#acd1b2')
   mark(-429,-1966,'仰思坪',-21,-17)
   mark(-540,-2061,'菁菁堂',24,-12)
   mark(-186,-1718,'一餐',27,16)
   mark(-265,-1827,'下院',36,4);mark(-341,-1834,'中院',36,4);mark(-430,-1883,'上院',35,4)
   if(p.z>-1010)label(349,460,'当前位置请见东区路线','#ffd7aa',19)
   else{circle(...f(p),10,'#153744');circle(...f(p),6,'#fff18b')}
   return
  }
  if(scale==='campus'){
   const f=(x,z)=>[608+.224*x,205+.224*z]
   poly(crossing.getSpacedPoints(410),p=>{let a=world(p.x,p.z);return f(a.east,a.south)},3,'#ffc47f')
   poly(trip,p=>{let a=world(p.x,p.z);return f(a.east,a.south)},3,"#ffb664")
   poly(route,p=>{let a=world(p.x,p.z);return f(a.east,a.south)},4,'#ffb664')
   points.forEach(([,t,x,z],j)=>circle(...f(x,z),j<7||j===30||j===12||[7,8,34].includes(j)?5:4,j<7||j===30||j===12||[7,8,34].includes(j)?'#ffb664':'#92bcb6'))
   for(let j of [0,6,7,11,27,30])label(...f(points[j][2],points[j][3]-50),['东门','草坪','思源湖','西北场馆','北三门','主图'][[0,6,7,11,27,30].indexOf(j)],'#e5eee3',19)
   for(const [id,[x,z]] of Object.entries(districts)){
    const {east,south}=world(x,z),[u,v]=f(east,south)
    circle(u,v,4,'#ffb664')
    const info=({electric:['电院',13,25],machine:['机动',30,10],northside:['北校区',0,23],seven:['七餐',-23,-13],biology:['生科',-24,19],clocktower:['行政楼',31,6],farm:['温室',-22,-6]})[id]
    if(info)label(u+info[1],v+info[2],info[0],'#ffdfa9',15)
   }
   for(const b of buildings){
    const [u,v]=f(b.east,b.south)
    if(b.id==='efood')label(u,v+24,'二餐','#ffdfa9',16)
    if(b.id==='tdlib')label(u,v+23,'李图','#ffdfa9',16)
   }
   let w=world(p.x,p.z)
   circle(...f(w.east,w.south),7,'#fff390')
   g.beginPath();g.arc(...f(points[pick][2],points[pick][3]),11,0,7);g.lineWidth=3;g.strokeStyle='#fff';g.stroke()
   label(494,452,'橙色 已建  ·  青色 规划','#f7c884',19)
   return
  }
  const f=({x,z})=>[397+x*.64,449+z*.287]
  const river=[]
  for(let z=-112;z>-745;z-=2){let [l,r]=banks(z);river.push({x:l,z});river.unshift({x:r,z})}
  poly(loop,f,0,'#537447',true);poly(loop,f,8,'#a8b09c')
  poly(river,f,0,'#4294ae',true)
  poly([{x:0,z:0},{x:-5,z:-742}],f,8,'#c0c9be')
  g.fillStyle='#e2b480';g.fillRect(415,107,14,58)
  for(let j=0;j<3;j++)g.fillRect(437,107+j*21,31,16)
  poly([...outline.map(([z,x])=>({x,z:-z})),...outline.map(([z,_,x])=>({x,z:-z})).reverse()],f,0,'#4294ae',true)
  g.fillStyle='#e2b480';g.fillRect(389,25,97,12);g.fillRect(444,76,26,12)
  poly(lakeRide.getSpacedPoints(380),f,3,'#c9adff')
  poly(trip,f,5,'#66efdd')
  poly(route,f,4.5,'#ffb659')
  for(let [x,y,t] of [[499,453,'紫气东来门'],[268,429,'文博楼'],[513,182,'宣怀大道'],[310,304,'双桥'],[233,330,'大草坪'],[117,290,'南侧环路'],[299,369,'沿河街区'],[532,50,"学生中心"],[242,72,"涵泽湖"],[522,94,"逸夫楼"],[533,147,'主图书馆']])label(x,y,t)
  circle(...f(p),11,'#16343a');circle(...f(p),7,'#fff18b')
 }
}
