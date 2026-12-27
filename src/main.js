import {projects,additions} from './newcampus.js'
import {sites,expand} from './quarter.js'
import {valid} from './navigation.js'
import {crossing,promenadeRoute,elevation,centerX} from './road.js'
import {animateLake} from './siyuan.js'
import {reflections} from './reading.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {optics} from './optics.js'
import {gardenMotion} from './breeze.js'
import {course as loopRoute,commute,lakeRide,region} from './network.js'
import {maps} from './maps.js'
import {breeze} from './surfaces.js'
import {climate} from './climate.js'
import {s,collision,stream,vehicles} from './core.js'
import {district,bounds} from './district.js'
import {promenade,riders,people,projections} from './cast.js'
const $=id=>document.getElementById(id),V=(...v)=>new T.Vector3(...v),clamp=T.MathUtils.clamp
const c=new T.PerspectiveCamera(45,1,.15,350),r=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:false,powerPreference:"high-performance"})
document.body.append(r.domElement)
r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('图形上下文已中断，正在恢复')})
r.domElement.addEventListener('webglcontextrestored',()=>location.reload())
const env=climate(r),render=optics(r,c),o=new OrbitControls(c,r.domElement)
o.maxPolarAngle=2.35;o.maxDistance=210;o.minDistance=1.3;o.enableDamping=true;o.enablePan=false
district()
import {habitat} from './habitat.js'
import {wetlands} from './ecology.js'
const reeds19=wetlands(),field21=field()
const ecology=habitat()
import {recolor} from './core.js'
import {setSky,skyState} from './phenology.js'
import {particles} from './weather.js'
import {lamplight} from './lanterns.js'
const lighting=lamplight(s),air=particles()
let eco=false
$('quality').onclick=()=>{eco=!eco;lastPage.set(5000,5000,5000);$('quality').textContent=eco?'流畅':'精细';resize();toast(eco?'流畅模式 · 缩短远处人群显示距离':'精细模式 · 完整细节')}
$('night').onclick=()=>{auto=false;$('auto').textContent='▷';setTime(minutes>1110||minutes<365?1010:1205)}
import {flow,shifts} from './flow.js'
import {indoor} from './interior.js'
import {diary} from './diary.js'
import {social} from './social.js'
import {archives} from './archives.js'
import {initiative,invitations} from './cognition.js'
import {state,places,residents,journey} from './students.js'
const simulate=flow(),areas=[...Object.keys(districts),'emid','eupper','elower','edorm','ehall','efood','dorm','track','gym','basket','shop','parcel','dayview','upper','middle','lower','dining','eagle','jing','campus']
let busy=true
$('pop').onclick=()=>{busy=!busy;if(!busy)life.close();$('pop').setAttribute('aria-pressed',busy);$('pop').blur()}
const periods=[...document.querySelectorAll('#period button')]
periods.forEach((el,i)=>el.onclick=()=>{el.blur();auto=false;$('auto').textContent='▷';busy=true;$('pop').setAttribute('aria-pressed',true);setTime(shifts[i])})
import {calendar} from './calendar.js'
import {landscape} from './soundscape.js'
import {wildlife} from './nearby.js'
const animals=wildlife()
const garden=gardenMotion(),crowd=promenade()
let mode='',motion=null,paused=false,auto=false,first=false,snapshot=false,minutes=517,elapsed=0,prev=0,offset=0,dt=0
let yaw=0,pitch=0,travel=0,stick=[0,0],drag=null,lastPage=V(999,0,0)
const hero=riders[2],walker=people[5],player=V(0,0,19),keys=new Set()
let course=loopRoute,length=course.getLength()
let meters=0,rate=1
const active=()=>['walk','bike','fly','loop'].includes(mode)
import {districts} from './faculty.js'
import {shuttle,stops} from './transit.js'
const bus=shuttle()
let busInfo
function northHeight(k){return ({sports16:72,ship:44,forge:49,garden:66,physics:73,agri:42,innovation:40,longbin:37,materials:44,tdinst:52,donghui:35,chen:38})[k]||(k==='arena21'?55:k==='biology'?74:k==='ship'?31:23)}
const poses={...Object.fromEntries(projects.map(([k,t,x,z,w,d])=>[k,[x-w*.41,northHeight(k),z+d/2+w*.85,x,7,z]])),...Object.fromEntries(sites.map(([k,t,x,z])=>[k,[x-11,5,z+55,x,4.6,z+14]])),bus:[415,4,-1200,428,1,-1210],
 electric:[-160,7.56,-690,-160,9,-725],machine:[-272,8.6,-137,-264,14,-209],northside:[817.98,2.1,-987,818,6,-1070],seven:[306,3.6,-578,316,4,-600],
 fair:[-245,2.21,-498,-246,1.61,-512],
 kitten:[-296.17,.58,-1698.33,-295,.41,-1700],
 emid:[-210.96,1.76,-1139.4,-210.27,2.61,-1153],
 eupper:[-384,8.6,-1078,-419,6,-1159],
 elower:[-117,6.82,-1094,-135,6,-1164],
 efood:[-251,4,-1223,-262,5,-1264],
 ehall:[-185,83,-1028,-224,1,-1191],
 edorm:[-168,3,-1238,-147,6,-1253],
 dorm:[-300.5,2.68,-1701,-289,5.1,-1680],
 track:[-471,2.36,-1660,-396,3,-1640],
 gym:[-282,2.8,-1659,-282,8,-1615],
 basket:[-293,2.1,-1471,-306,1.91,-1481],
 shop:[-329,2.42,-1791,-330,2.7,-1764],
 parcel:[-182,2.5,-1654,-162,2.55,-1631],
 dayview:[-505,142,-1834,-339,2,-1667],
 hanze:[10,3.45,-1366,72,5.7,-1285],
 dawn:[-335,3.1,-1978,-148,8,-1918],
 shade:[-304,2.04,-2024.15,-224,3.76,-1984],
 amber:[-326,4.25,-1996,-153,8.52,-1917],
 blue:[-316,2.14,-1977,-146,4,-1912],
 pao:[-203,3.39,-1931,-149,11.25,-1916],
 passage:[151.9,1.43,-1485,150.4,-.54,-1515],
 westair:[-419,158,-2019,-258,0,-1950],
 lower:[-271,2.47,-1791,-257,6.32,-1817],
 middle:[-344,2.12,-1796,-337,5.48,-1827],
 upper:[-433,2.52,-1836,-428,7.5,-1875],
 dining:[-226,2.88,-1752,-201,6,-1730],
 eagle:[-407,2.5,-1955,-430,3.4,-1966],
 jing:[-488,3.65,-1998,-536,9,-2058],
 campus:[-442,173,-1665,-345,2,-1846],
 nocturne:[54,1.15,-1306.5,57,1.25,-1423],
 center:[41,16,-1309,59,6,-1425],
 yifu:[12,3,-1319,71,6.3,-1280],
 xuesen:[-9,2.9,-1225,76,6,-1224],
 aerial:[-100,157,-1430,61,0,-1327],
 overlook:[-94,57,-1009,19,17,-1125],
 reading:[25.4,15.05,-1049.8,32.45,14.32,-1046.65],
 bankside:[-64.3,2.96,-1040,20,11,-1120],
 library:[-83,17.1,-1089,29,17.3,-1090],
 entry:[-6,2.35,-1059,31,6.12,-1048],
 tower:[-22,5,-1104,22,21,-1141],
 rear:[226,142,-1113,70,1,-1092],
 canal:[-68,5.8,-1002,28,11,-1096],
 twin:[-20,49,-390,-125,1,-486],
 reeds:[-41,2.32,-526,-96,2.18,-497],
 shore:[-79,5,-517,-149,2,-475],
 lawn:[-275,3.7,-536,-230,1.75,-510],
 grove:[-5,3.8,-290,-5,3,-384],
 quad:[-22,43,-232,-106,5,-186],
 
 gate:[0,2.46,29.5,0,4.54,0],
 bay:[62,73,-153,-38,1,-42],
 hall:[-12,7.5,-58,-66,8,-35],
 statue:[29,2.8,-37,45,2.6,-29],
 roof:[10,8.8,13,2,7,2],
 plaza:[1,4,-43,0,5,0],
 avenue:[0,4,-96,0,3,-149],
 pond:[-30.8,.54,-43.2,-66,4.85,-22],
 arch:[.1,1.64,4.25,0,5.7,-2.2],
 willow:[-44,5.1,-27,1,4.6,-1]
}
const meta={bus:['校园巴士','NORTH SHUTTLE'],...Object.fromEntries(Object.entries(districts).map(([k,v])=>[k,v.slice(2)])),fair:['草坪百团招新','STUDENT FAIR'],kitten:['西一区 · 夜访','CAMPUS CAT'],emid:['东中院','EAST MIDDLE COURT'],eupper:['东上院','EAST UPPER COURT'],elower:['东下院','EAST LOWER COURT'],efood:['第二餐饮大楼','DINING 02'],ehall:['东区教学生活圈','EAST CAMPUS'],edorm:['东区公寓','EAST RESIDENCES'],dorm:['西一区','RESIDENCE  /  X21'],track:['南区体育场','SOUTH TRACK'],gym:['南区体育馆','SOUTH GYM'],basket:['篮球场','BASKETBALL'],shop:['生活街角','CAMPUS STORE'],parcel:['子衿街','PARCEL CENTRE'],dayview:['西区生活圈','CAMPUS LIFE'],upper:['上院','UPPER COURT'],middle:['中院','MIDDLE COURT'],lower:['下院','LOWER COURT'],dining:['第一餐饮大楼','DINING HALL 01'],jing:['菁菁堂','JINGJING HALL'],campus:['西区教学区','ACADEMIC QUARTER'],dawn:['思源湖 · 晨雾','MORNING MIST'],shade:['午后树影','WILLOW WALK'],amber:['思源湖 · 金色时刻','SIYUAN LAKE'],blue:['蓝调包图','BLUE HOUR'],passage:['S4 二号通道','WESTBOUND'],pao:['包玉刚图书馆','PAO LIBRARY'],westair:['思源湖鸟瞰','WEST CAMPUS'],eagle:['仰思坪','YANGSI LAWN'],nocturne:['湖上灯影','LAKE AT DUSK'],hanze:['涵泽湖','HANZE LAKE'],center:['学生中心','STUDENT CENTER'],yifu:['逸夫科技楼','YIFU SCIENCE BUILDING'],xuesen:['学森路','XUESEN ROAD'],aerial:['湖区鸟瞰','LAKE DISTRICT'],library:['主图书馆','MAIN LIBRARY'],overlook:['沿河晨光','LIBRARY QUAY'],reading:['窗边阅览区','READING ROOM'],bankside:['岸边回望','RIVER WALK'],entry:['主图门厅','ENTRANCE'],tower:['弧形幕墙','ROTUNDA'],rear:['主图后翼','READING ROOMS'],canal:['隔河望主图','RIVERSIDE'], twin:['东区双桥','TWIN BRIDGES'],reeds:['柳岸听风','WILLOW BANK'],shore:['桥畔水光','REFLECTIONS'],lawn:['大草坪','GREAT LAWN'],grove:['林荫长廊','BOULEVARD'],quad:['沿河街区','RIVERSIDE'],loop:['东区环骑','CAMPUS RIDE'],tour:['校园巡游','CAMPUS FILM'],gate:['紫气东来门','EAST GATE'],bay:['东门水岸','EAST GATE'],hall:['文博楼','MUSEUM'],walk:['校园漫步','WALK'],bike:['自由骑行','RIDE'],fly:['自由飞行','FLY'],statue:['宣怀园景','GARDEN'],roof:['檐下彩绘','DETAIL'],plaza:['门内广场','PLAZA'],avenue:['宣怀大道','AVENUE'],pond:['荷塘映楼','WATERSIDE'],arch:['门洞藻井','TIMBERWORK'],willow:['隔水望门','EAST GATE']}
let timer
function toast(t){$('msg').hidden=false;$('msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('msg').hidden=true,2300)}
function panel(k){
 const show=k&&($('panel').hidden||$(k).hidden)
 $('panel').hidden=!show;$('help').hidden=k!=='help';$('map').hidden=k!=='map';keys.clear()
 if(show&&k==='map')drawMap(true)
}
function icon(id,label,path,fn){
 const b=document.createElement('button');b.id=id;b.title=label;b.ariaLabel=label;b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>'
 b.onclick=()=>{b.blur();fn()};$('tools').append(b)
}
function pause(){paused=!paused;$('hold').textContent=paused?'继续':'暂停';$('pause').innerHTML=paused?'▶':'Ⅱ';$('pause').ariaLabel=$('pause').title=paused?'继续':'暂停'}
const clean=()=>document.body.classList.toggle('clean')
function pov(){if(!active()||mode==='fly')select('walk');first=!first;toast(first?'第一人称':'第三人称')}
icon('pause','暂停','M8 5v14M16 5v14',pause)
icon('pov','切换人称','M3 12Q12 -1 21 12Q12 25 3 12 M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',pov)
icon('maps','区域地图','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3Z M9 3v15 M15 6v15',()=>panel('map'))
icon('photo','保存无界面照片','M3 7h5l2-3h4l2 3h5v13H3Z M16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0',()=>snapshot=true)
icon('hide','隐藏界面','M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',clean)
icon('guide','操作说明','M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3l-1 2 M12 17h.01',()=>panel('help'))
$('close').onclick=()=>panel()
function place(id){
 $('activityList').hidden=true
 $('rooms').hidden=true
 $('chapter').textContent=String(Object.keys(meta).indexOf(id)+1).padStart(2,'0')+'　/　'+meta[id][1];$('place').textContent=meta[id][0]
 $('sub').textContent=active()?(matchMedia('(pointer: coarse)').matches?'左侧移动　拖动转向':'WASD 移动　拖动转向　Shift 加速'):(id==='tour'?'实景漫游　 /　点击任意机位接管镜头':'拖动环视　滚轮缩放')
 $('ride').hidden=id!=='loop'
 document.body.classList.toggle('moving',active()&&id!=='loop')
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.id===id))
}
function setCamera(v){c.position.set(...v);o.target.set(...v.slice(3));c.lookAt(o.target)}
let savedTime,chosenTime
const preset={electric:970,machine:645,northside:1025,seven:725,fair:940,kitten:1180,emid:685,ehall:985,efood:710,eupper:510,elower:954,edorm:465,dorm:435,track:1030,gym:1030,basket:1031,shop:983,parcel:982,dayview:613,upper:468,middle:710,lower:985,dining:710,jing:983,eagle:1030,campus:810,dawn:421,shade:883,amber:1050,blue:1139,nocturne:1126}
function select(id,instant=false){
 if(mode==='tour'){if(paused)pause();setTime(beforeFilm)}
 if(id==='tour'){$('lens19').hidden=true;$('metrics').click();back=active()?'amber':mode;beforeFilm=minutes;auto=false;lastShot=-1;$('auto').textContent='▷'}
 document.body.classList.toggle('filming',id==='tour')
 document.body.classList.toggle('riding',id==='loop'||['crossing','lakeRide','commute','boardwalk'].includes(id))
 const handoff=state.following&&state.current&&['walk','bike'].includes(id)?[state.current.x,state.current.z,state.current.yaw]:null
 life.close()
 if(id in preset){savedTime??=minutes;auto=false;$('auto').textContent='▷';setTime(chosenTime=preset[id])}
 else if(savedTime!=null){if(minutes===chosenTime&&!['walk','bike','fly'].includes(id))setTime(savedTime);savedTime=null}
 const through=id==='crossing',around=id==='boardwalk'
 const toLib=id==='commute'
 const toLake=id==='lakeRide'
 if(toLib||toLake||through||around)id='loop'
 const old=mode,roaming=active();mode=id;motion=null;panel();place(id);keys.clear();stick=[0,0]
 o.maxDistance=['dayview','campus'].includes(id)?330:210
 o.enabled=!active()&&id!=='tour'
 if(paused&&(id==='tour'||id==='loop'))pause()
 if(id==='tour'){offset=elapsed;return}
 if(id==='loop'){
  course=through?crossing:around?promenadeRoute:toLake?lakeRide:toLib?commute:loopRoute;length=course.getLength();$('position').max=length
  if(through||around){$('chapter').textContent=through?'MAIN LIBRARY   /   S4   /   PAO LIBRARY':'SIYUAN LAKE   /   BOARDWALK';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.id===(through?'crossing':'boardwalk')))}
  if(toLake){$('chapter').textContent='MAIN LIBRARY   /   HANZE LAKE';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.id==='lakeRide'))}
  if(toLib){$('chapter').textContent='EAST GATE   /   MAIN LIBRARY';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.id==='commute'))}
  meters=0;first=false;pitch=-.045;travel=0;rate=1;$('rideSpeed').textContent='1×'
  $('sub').textContent=(length/1000).toFixed(2)+' km　·　拖动进度或随时接手'
  return
 }
 if(active()){
  if(id==='fly'){
   const dir=c.getWorldDirection(V());yaw=Math.atan2(-dir.x,-dir.z);pitch=Math.asin(dir.y);c.position.y=Math.max(12,c.position.y)
  }else if(!roaming||old==='fly'){
   player.set(0,0,19);yaw=0;pitch=-.04;travel=0
   if(old==='fly'&&valid(c.position.x,c.position.z)){player.set(c.position.x,0,c.position.z);let d=c.getWorldDirection(V());yaw=Math.atan2(-d.x,-d.z)}
   if(old==='bus'&&busInfo){player.set(435,0,busInfo.z);yaw=1.57}
   if(old==='bay'&&id==='walk'){player.set(-5,0,-41);yaw=2.72}
   if(old==='pond'||old==='willow'){player.set(-27,0,-37);yaw=old==='pond'?1.95:-2.5}
   if(old==='arch'){player.set(0,0,3.7);yaw=0}
   if(old==='twin'||old==='shore'||old==='reeds'){player.set(-51,0,-475);yaw=Math.PI/2}
   if(districts[old])player.set(districts[old][0],0,districts[old][1]+31)
   if(old==='fair')player.set(-247,0,-497)
   if(old==='kitten')player.set(-296,0,-1698)
   if(old==='lawn'){player.set(-286,0,-533);yaw=-2.12}
   if(['library','entry','canal','reading','bankside','overlook'].includes(old)){player.set(-12,0,-1048);yaw=-Math.PI/2;pitch=.056}
   if(old==='hanze'||old==='aerial'){player.set(5,0,-1374);yaw=-2.44;pitch=.015}
   if(old==='center'||old==='nocturne'){player.set(48,0,-1397);yaw=0;pitch=.04}
   if(old==='xuesen'){player.set(-10,0,-1224);yaw=-Math.PI/2;pitch=.015}
   if(old==='yifu'){player.set(62,0,-1268);yaw=-1.34;pitch=.12}
   if(['dawn','amber','blue','shade','pao','eagle','westair'].includes(old)){
     let p=promenadeRoute.getPointAt(old==='shade'?.775:old==='blue'?.33:.89)
     player.copy(p);yaw=-Math.atan2(-270-p.x,1960+p.z);pitch=.012
     if(old==='pao'){player.set(-199,0,-1910);yaw=-Math.PI/2;pitch=.165}
     if(old==='eagle'){player.set(-447,0,-1945);yaw=-Math.PI/2}
   }
   if(areas.includes(old)&&!districts[old]&&!['emid','eupper','elower','edorm','ehall','efood'].includes(old)){
     const [x,z,heading]=({dorm:[-297,-1702,Math.PI],track:[-450,-1656,-1.66],gym:[-282,-1649,Math.PI],basket:[-283,-1479,1.57],parcel:[-166,-1649,Math.PI],shop:[-330,-1779,Math.PI],dayview:[-297,-1706,Math.PI],lower:[-265,-1792,0],middle:[-341,-1792,0],upper:[-430,-1830,0],eagle:[-407,-1955,1.11],jing:[-493,-2018,.79],dining:[-222,-1747,-2.27],campus:[-265,-1781,0]})[old]
     player.set(x,0,z);yaw=heading;pitch=.07
   }
   if(handoff&&valid(handoff[0],handoff[1])){player.set(handoff[0],0,handoff[1]);yaw=handoff[2];pitch=.025}
   if(['emid','eupper','elower','efood','edorm','ehall'].includes(old)){
     const [x,z]=({emid:[-210,-1128],eupper:[-427,-1107],elower:[-132,-1107],efood:[-262,-1244],edorm:[-148,-1244],ehall:[-210,-1107]})[old]
     player.set(x,0,z);yaw=0
   }
   if(old==='passage'){player.set(152.4,0,-1477);yaw=0}
   if(old==='tower'){player.set(-9,0,-1145);yaw=-Math.PI/2;pitch=.32}
   if(old==='rear'){player.set(132,0,-1094);yaw=Math.PI/2;pitch=.084}
   if(old==='grove'){player.set(-5,0,-286);yaw=0}
   if(old==='quad'){player.set(-22,0,-269);yaw=1.2}
   if(old==='statue'){player.set(38,0,-29);yaw=-1.57}
   if(old==='hall') {player.set(-59,0,-26);yaw=1.57}
   if(old==='plaza'){player.set(0,0,-30);yaw=Math.PI}
   if(old==='avenue')player.set(0,0,-99)
  }
  return
 }
 
 const v=poses[id]
 if(areas.includes(id)||areas.includes(old)||old==='shade'||id==='shade')instant=true
 if((id==='rear'||old==='rear')&&c.position.distanceTo(V(...v))>130)instant=true
 if(instant||c.position.distanceTo(V(...v))>195)setCamera(v)
 else motion={time:0,start:c.position.clone(),end:V(...v),a:o.target.clone(),b:V(...v.slice(3)),len:id==='roof'?1.45:2.2}
}
document.querySelectorAll('nav button').forEach(n=>n.onclick=()=>{n.blur();select(n.dataset.id)})
for(let k in poses){
 const b=document.createElement('button');b.textContent=meta[k][0];b.onclick=()=>select(k);$('locations').append(b)
}
const paint=maps(select)
function drawMap(force=false){paint(active()&&mode!=='fly'?player:c.position,detailMap,force)}
function detailMap(){
 let g=$('plan').getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle='#537966';g.fillRect(0,0,680,490)
 g.setTransform(2.25,0,0,2.22,403,339)
 const rect=(x,z,w,d,color)=>{g.fillStyle=color;g.fillRect(x,z,w,d)}
 rect(-160,31,280,22,'#34454e');rect(-160,-112,280,12,'#34454e')
 rect(-50,0,100,31,'#ecd4ac');rect(-30,-45,60,45,'#ecd4ac');rect(-9,-100,18,55,'#ecd4ac')
 for(let z=-100;z<0;z++){let [x,y]=bounds(z);rect(x,z,y-x,1.3,'#478fb3')}
 rect(-39,-146,24,34,"#478fb3");rect(-19,-3,38,6,'#bc4b31');rect(-143,-84,77,89,'#ba6542');rect(30,-40,34,23,'#ab9a7c')
 g.fillStyle='white';g.font='7.4px system-ui';g.textAlign='center'
 for(let [x,z,t] of [[-103,-38,'文博楼'],[2,14,'东大门'],[48,-26,'雕像'],[0,-104,'宣怀大道'],[0,44,'莲花南路']])g.fillText(t,x,z)
 const p=active()&&mode!=='fly'?player:c.position
 g.beginPath();g.arc(p.x,p.z,3.8,0,7);g.fillStyle='#ffd052';g.fill();g.strokeStyle='white';g.stroke()
}
let paintedMinute=-1
import {advanceDay,continuity} from './term.js'
import {book as diaryData,save as saveData} from './bonds.js'
function setTime(m){
 if(m>=1440){advanceDay(residents,places);saveData()}
 minutes=(m+1440)%1440
 if(paintedMinute===Math.floor(minutes))return
 paintedMinute=Math.floor(minutes)
 $('hour').value=minutes;$('clock').textContent=[Math.floor(minutes/60),Math.floor(minutes%60)].map(v=>String(v).padStart(2,'0')).join(':')
 $('day').textContent=minutes<360||minutes>1110?'☾':'☀'
 periods.forEach((el,i)=>el.classList.toggle('on',Math.abs(minutes-shifts[i])<.99))
 env.setHour(Math.floor(minutes)/60)
}
$('hour').oninput=e=>{auto=false;$('auto').textContent='▷';setTime(+e.target.value)}
$('auto').onclick=()=>{auto=!auto;$('auto').textContent=auto?'Ⅱ':'▷'}
$('day').onclick=()=>setTime([330,452,740,1055,1140,1300].find(t=>t>minutes+2)??330)
const down=key=>Number(keys.has(key))
addEventListener('keydown',e=>{
 if(!document.getElementById('welcome').hidden){if(e.key==='Enter')$('begin').click();return}
 if($('phone19').open||$('studio').open||$('diary').open)return
 let k=e.key.toLowerCase()
 if(e.metaKey||e.ctrlKey||e.altKey||e.target.id==='ask')return
 if(k==='enter'&&document.activeElement?.tagName==='BUTTON'&&interior.nearby<0)return
 if(k==='enter'&&interior.nearby>=0){interior.open(interior.nearby);return}
 if(mode==='tour'&&k==='q')return
 if(mode==='tour'&&k==='escape'){leaveFilm();return}
 if(interior.active){
  if(k==='escape')interior.exit()
  else if(k==='p')snapshot=true
  else if(k==='h')clean()
  else keys.add(k)
  return
 }
 if(k==='g'&&mode!=='tour'){workToggle();return}
 if(k==='q'&&mode!=='fly'){if(!e.repeat)life.choose();return}
 if(['w','a','s','d','q','e','shift'].includes(k)){
  if(mode==='loop'&&k!=='shift')select(course===promenadeRoute?'walk':'bike')
  if(!active()&&k!=='shift')select('walk')
  keys.add(k);e.preventDefault();return
 }
 if(e.repeat)return
 if(k==='escape'&&state.current){life.close();return}

 let f={j:()=>phone(), '!':()=>select('dawn'),'@':()=>select('shade'),'#':()=>select('amber'),'$':()=>select('blue'),t:()=>select('crossing'),k:()=>select('passage'),o:()=>select('pao'),'-':()=>select('westair'),z:()=>select('hanze'),x:()=>select('xuesen'),c:()=>select('center'),y:()=>select('yifu'),u:()=>select('nocturne'),i:()=>select('aerial'),n:()=>select('lakeRide'),g:()=>select('overlook'),l:()=>select('commute'),'8':()=>select('library'),'9':()=>select('entry'),'0':()=>select('rear'),r:()=>select('loop'),'7':()=>select('reeds'),'4':()=>select('twin'),'5':()=>select('lawn'),'6':()=>select('grove'),'1':()=>select('willow'),'2':()=>select('pond'),'3':()=>select('arch'),' ':pause,h:clean,m:()=>panel('map'),b:()=>select(mode==='bike'?'walk':'bike'),f:()=>select(mode==='fly'?'walk':'fly'),v:pov,p:()=>snapshot=true,escape:()=>{document.body.classList.remove('clean');select('bay')}}[k]
 if(f){e.preventDefault();f()}
})
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()))
addEventListener('blur',()=>{keys.clear();drag=null;stick=[0,0]})
let cv=r.domElement
cv.onpointerdown=e=>{
 if(interior.active)return
 if(mode==='loop')select(course===promenadeRoute?'walk':'bike')
 if(mode==='tour'){leaveFilm();return}
 motion=null
 if(active()){drag=e.pointerId;cv.setPointerCapture(drag)}
}
cv.onpointermove=e=>{if(drag===e.pointerId){yaw-=e.movementX*.005;pitch=clamp(pitch-e.movementY*.005,-1.18,1.15)}}
cv.onlostpointercapture=cv.onpointerup=()=>drag=null
cv.onclick=()=>document.body.classList.remove('clean')
o.addEventListener('start',()=>motion=null)
const pad=$('stick')
function movePad(e){let a=pad.getBoundingClientRect(),x=e.clientX-a.left-47,y=e.clientY-a.top-47,d=Math.max(30,Math.hypot(x,y));stick=[x/d,-y/d];pad.firstChild.style.transform='translate('+30*stick[0]+'px,'+(-30*stick[1])+'px)'}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);movePad(e)}
pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))movePad(e)}
pad.onlostpointercapture=()=>{stick=[0,0];pad.firstChild.style.transform='none'}
$('manual').onclick=()=>select(course===promenadeRoute?'walk':'bike')
$('position').max=length
$('position').oninput=e=>meters=+e.target.value
$('rideSpeed').onclick=e=>{rate=rate===1?2:rate===2?4:1;e.target.textContent=rate+'×';e.target.blur()}
function autopilot(){
 const delta=paused?0:dt*rate*(course===promenadeRoute?2.35:7.7)
 meters=Math.min(length,meters+delta)
 player.copy(course.getPointAt(meters/length))
 const d=course.getTangentAt(meters/length)
 yaw=Math.atan2(-d.x,-d.z)
 travel+=delta
 $('position').value=meters
 $('distance').textContent=(meters/1000).toFixed(2)+' km'
 const zone=region(player.x,player.z)
 if($('place').textContent!==zone)$('place').textContent=zone
 if(meters>=length-.01){select(course===promenadeRoute?'walk':'bike');toast(course===crossing?'穿越二号通道 · 到达包图':course===promenadeRoute?'思源湖环游完成':course===lakeRide?'环湖完成 · 回到主图':course===commute?'到达主图书馆':'环骑完成　·　2.31 km')}
}
function move(){
 if(mode==='loop')autopilot()
 let fly=mode==='fly',bike=mode==='bike'||(mode==='loop'&&course!==promenadeRoute),subject=bike?hero:walker
 let forward=down('w')-down('s')+stick[1],right=down('d')-down('a')+stick[0]
 let step=dt*(fly?15:bike?5.5:2.85)*(down('shift')?2:1)/Math.max(1,Math.hypot(forward,right))
 if(!fly){yaw-=right*dt*1.94;right=0}
 let dir=V(-Math.sin(yaw),0,-Math.cos(yaw))
 let look=dir.clone().multiplyScalar(Math.cos(pitch));look.y=Math.sin(pitch)
 let delta=(fly?look:dir).clone().multiplyScalar(forward*step).addScaledVector(V(-dir.z,0,dir.x),right*step)
 if(fly){
 c.position.add(delta);c.position.y=clamp(c.position.y+step*(down('e')-down('q')),2,126)
 c.position.x=clamp(c.position.x,-665,992);c.position.z=clamp(c.position.z,-2345,66)
 o.target.copy(c.position).addScaledVector(look,10);c.lookAt(o.target);return
 }
 const before=player.clone()
 for(let j=0;j<6;j++){
 if(valid(player.x+delta.x/6,player.z))player.x+=delta.x/6
 if(valid(player.x,player.z+delta.z/6))player.z+=delta.z/6
 }
 travel+=before.distanceTo(player)*Math.sign(forward)
 player.y=elevation(player.x,player.z);subject.visible=!first;subject.position.copy(player);subject.position.y=player.y+.064;subject.rotation.y=yaw;subject.userData.motion(travel*(bike?1:4.65))
 if(!bike)adaptFeet()
 const eye=player.clone();eye.y=player.y+(first?1.63:1.43)
 if(first){c.position.copy(eye);o.target.copy(eye).add(look)}
 else{
 const tunnel=Math.abs(player.z+1540)<68&&player.x>130;const boom=look.clone().multiplyScalar(tunnel?-3.38:-4.9);boom.y+=tunnel?.63:1.23
 let q=eye.clone()
 for(let j=1;j<=34;j++){let test=eye.clone().addScaledVector(boom,j/34);if(test.y<elevation(test.x,test.z)+.32||collision(test.x,test.z,.18,test.y))break;q=test}
 if(q.distanceTo(eye)<.87){subject.visible=false;q=eye.clone()}
 c.position.copy(q);o.target.copy(eye).addScaledVector(look,3.2)
 }
 c.lookAt(o.target)
}
const project=new T.Matrix4()
function street(t){
 busInfo=bus(t,c,mode==='bus'&&!state.following)
 if(mode==='bus'&&!state.following){$('sub').textContent=busInfo.label+' · 选择步行下车';o.target.set(busInfo.x,1.4,busInfo.z)}
 const walkers=crowd(t,c.position,busy)
 vehicles.forEach((v,i)=>{
 let d=i%4<2?1:-1
 if(c.position.z< -760&&i>0){
   const z=-1092+d*((t*(5.9+(i%2)*.42)+i*88)%468-234)
   if(z<-939&&!(active()&&Math.abs(player.z-z)<10&&Math.abs(player.x+30)<15)){
    v.position.set(-30+d*3.16,.054,z);v.rotation.y=-d*Math.PI/2
    return
   }
 }
 v.position.set(d*((t*(i%2?10:7)+i*66+130)%310-155),.038,[35,39,45,50][i%4]);v.rotation.y=d>0?0:Math.PI
 })
 ;[...people.slice(0,5),...riders.slice(0,2)].forEach((p,i)=>{
 let ride=i>4,d=[1,-1,1,-1,1,1,-1][i],speed=ride?4.2:1.34
 let z=24-(t*speed+[9,104,43,154,90,4,56][i])%158
 if(d<0)z=-110-z
 let x=[-.45,.57,-.69,.39,-.22,-1.23,1.26][i]
 p.position.set(x*(1+Math.min(3,Math.max(0,Math.abs(z)-3)*.095)),.045,z)
 p.rotation.y=d>0?0:Math.PI
 p.visible=true
 if(c.position.z< -1440&&c.position.x>80&&i>=3){
   const side=i%2===0?1:-1,off=ride?2.63:4.82
   let z=-1540+side*(105-(t*speed+i*63)%210)
   let x=centerX(z)+side*off
   p.position.set(x,elevation(x,z)+.073,z)
   p.rotation.y=side===1?.036:Math.PI+.036
   p.visible=minutes>350&&minutes<1380
 }else if(c.position.z<-1840&&i<5){
   const stop=i===1&&t%36>25
   let phase=i===1?25*Math.floor(t/36)+Math.min(t%36,25):t
   const q=(phase*speed/promenadeRoute.getLength()+.054+i*.187)%1
   let pt=promenadeRoute.getPointAt(q),v=promenadeRoute.getTangentAt(q)
   p.position.copy(pt);p.position.y=.06;p.rotation.y=Math.atan2(-v.x,-v.z)+(stop?-1.5:0)
   p.visible=minutes>360&&minutes<1350&&(i<3||minutes>955)
   p.userData.motion(stop?0:phase*speed*4.65);return
 }else if(ride&&c.position.z< -840){
   const travel=(t*speed+(i===5?93:260))%640
   p.position.set(travel<320?-32:-28,.05,travel<320?-936-travel:-1256+(travel-320))
   p.rotation.y=travel<320?0:Math.PI
 }else if(ride&&c.position.z< -232){
   const dist=(t*speed+(i===5?50:410))%810
   if(dist<405)p.position.set(-7.1,.05,-188-dist)
   else p.position.set(-2.8,.05,-593+(dist-405))
   p.rotation.y=dist<405?0:Math.PI
 }
 p.userData.motion(t*speed*(ride?1:4.65))
 })
 const {x,y,z}=env.dir,h=Math.max(.24,y)
 project.set(1,-x/h,0,.04*x/h,0,.0005,0,.045,0,-z/h,1,.04*z/h,0,0,0,1)
 const total=simulate(c.position,t,minutes,project,env.light,busy,c.getWorldDirection(V()),eco)
 $('traffic').hidden=!(areas.includes(mode)||active()&&mode!=='loop'&&c.position.x< -143&&c.position.z< -1340)
 const text=busy?'模拟 '+(total+walkers)+' 人':'人流已关'
 if($('pop').textContent!==text)$('pop').textContent=text
 for(const [obj,shadow] of projections){
 let visible=env.light>.02
 for(let p=obj;p;p=p.parent)visible=visible&&p.visible
 shadow.visible=visible
 if(!visible)continue
 shadow.material.opacity=.47*env.light;obj.updateWorldMatrix(true,false)
 const py=elevation(obj.matrixWorld.elements[12],obj.matrixWorld.elements[14])
 project.elements[13]=py+.061
 shadow.matrix.multiplyMatrices(project,obj.matrixWorld);shadow.matrixWorldNeedsUpdate=true
 }
}
const defaultShots=[
 ['在交大的一天 · 晨曦',350,[-336,14,-2001,-160,6,-1917],[-327,7,-1997,-153,5,-1917]],
 ['清晨 · 跑道',379,[-471,5,-1665,-396,3,-1640],[-464,2,-1660,-396,3,-1640]],
 ['紫气东来',387,[-3,3.15,36,0,5.7,0],[1,2.4,24,0,4.6,0]],
 ['双桥',448,[-158,85,-612,-109,1,-480],[-116,49,-576,-109,1,-480]],
 ['主图书馆',516,[-127,91,-974,43,10,-1109],[-63,57,-1016,42,14,-1116]],
 ['机动 · 晨光',568,[-289,12,-150,-264,10,-206],poses.machine],
 ['学森路',598,[-9,2.9,-1225,76,6,-1224],[9,2,-1225,76,5,-1224]],
 ['元培路 · 东区',638,[-177,75,-1018,-221,1,-1181],[-198,58,-1035,-225,2,-1183]],
 ['东中院',685,[-212,2.04,-1136,-210,2.8,-1153],poses.emid],
 ['二餐 · 下课后',705,[-268,4.7,-1233,-262,5,-1267],poses.efood],
 ['四餐 · 午市',711,[289,5.5,-1952,271,3,-2001],poses.canteen4],
 ['五餐 · 午间',714,[-359,9,-722,-341,4,-768],poses.canteen5],
 ['七餐 · 玻璃房',718,[300,6,-574,316,5,-599],[321,3.6,-580,316,4,-600]],
 ['中院',725,[-346,2.4,-1792,-337,5.48,-1827],[-341,2.12,-1798,-337,5.48,-1827]],
 ['思源湖畔',904,[-304,2.04,-2024.15,-224,3.76,-1984],[-298,2.46,-2020,-224,4,-1984]],
 ['百团招新',940,[-245,2.65,-495,-246,1.55,-512],poses.fair],
 ['电院 · 午后',970,[-133,52,-595,-157,3,-756],poses.electric],
 ['北校区 · 水岸',998,[847,65,-894,819,3,-1033],[845,39,-950,815,6,-1048]],
 ['北校区栈桥',1010,[820,11,-966,820,5,-1070],poses.northside],
 ['南区体育场',1018,[-474,2.36,-1660,-396,3,-1640],[-463,3,-1660,-396,3,-1640]],
 ['湖上晚霞',1064,[-326,4.25,-1996,-153,8.52,-1917],[-318,7,-1991,-153,9,-1917]],
 ['西一区',1106,[-300.5,2.68,-1701,-289,5.1,-1680],[-297,2.3,-1697,-289,5,-1680]],
 ['西一区的小客人',1180,[-296.77,.77,-1697.65,-295,.4,-1700],poses.kitten],
 ['夜读 · 电院',1190,[-157,3.12,-677,-160,8,-726],poses.electric],
 ['华灯初上',1200,[-471,101,-1800,-339,2,-1667],[-505,142,-1834,-339,2,-1667]],
 ['晚自习 · 主图',1260,[-70,48,-974,36,16,-1109],[-43,29,-1025,33,16,-1114]],
 ['夜归 · 北区',1320,[820,7,-973,820,7,-1066],poses.northside],
 ['在交大的一天 · 晚安',1410,[847,45,-927,819,3,-1033],[869,89,-881,815,6,-1048]]
]
let shots=defaultShots
function playCustom(list){
 shots=list;$('scrub').max=shots.length*9;lastShot=-1;select('tour')
}
const special21=()=>playCustom([
 ['电院 · 组团',977,[-126,94,-616,-162,2,-761],[-145,63,-641,-160,3,-749]],
 ['电院 · 弧廊',1001,[-160,14,-673,-160,9,-722],poses.electric],
 ['机动 · 中庭',550,[-239,18,-120,-264,14,-205],poses.machine],
 ['二餐 · 课间',710,[-271,6,-1234,-262,6,-1264],poses.efood],
 ['七餐 · 花房',1014,[356,13,-556,316,4,-603],poses.seven]
])
$('scrub').max=shots.length*9
let lastShot=-1,back='amber',beforeFilm=0
function film(t){
 t=Math.max(0,t)
 if(t>=shots.length*9){leaveFilm();return}
 const i=Math.floor(t/9),[name,h,a,b]=shots[i],q=t/9-i
 if(lastShot!==i){setTime(h);lastShot=i;$('shot').textContent=String(Math.floor(h/60)).padStart(2,'0')+'∶'+String(h%60).padStart(2,'0')+'　'+name;env.refresh()}
 $('scrub').value=t
 $('counter').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 setCamera(a.map((v,j)=>v+(b[j]-v)*(.7*q+.3*q*q*(3-2*q))))
}
$('movie').onclick=()=>select('tour')
function leaveFilm(){shots=defaultShots;lastShot=-1;$('scrub').max=shots.length*9;select(back,true);setTime(beforeFilm)}
$('endfilm').onclick=leaveFilm
$('hold').onclick=()=>{pause();$('hold').blur()}
for(const [id,step] of [['before17',-1],['after17',1]])$(id).onclick=()=>{
 const t=((lastShot+step+shots.length)%shots.length)*9
 offset=elapsed-t;film(t);$(id).blur()
}
$('scrub').oninput=e=>{offset=elapsed-Number(e.target.value);film(elapsed-offset)}
function forecast(s,w){
 setSky(s,w);recolor();env.setHour(Math.floor(minutes)/60);env.refresh()
 $('weather').selectedIndex=w
 document.querySelectorAll('#sky button[data-s]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===s))
}
$('weather').onchange=e=>{let w=e.target.selectedIndex;forecast(w===5?3:skyState.season,w);e.target.blur()}
document.querySelectorAll('#sky button[data-s]').forEach(b=>b.onclick=()=>{
 forecast(+b.dataset.s,skyState.weather===5&&b.dataset.s!=='3'?0:skyState.weather);b.blur()
})
function resize(){
 c.aspect=innerWidth/innerHeight;c.fov=clamp(45/Math.sqrt(Math.min(1,c.aspect/1.36)),44,82);c.updateProjectionMatrix()
 r.setPixelRatio(Math.min(devicePixelRatio,eco?1:1.8,(eco?1200:2160)/innerWidth));r.setSize(innerWidth,innerHeight)
}
const life=social(c,o,cv,{orbit:()=>!active()&&mode!=='tour',leave:()=>select('dorm',true),info:()=>({t:elapsed,minutes,dt}),enable:()=>{busy=true;$('pop').setAttribute('aria-pressed',true)},clock:m=>{auto=false;$('auto').textContent='▷';setTime(m)}})
const repaint=diary(life,walker)
invitations(residents,life,()=>minutes,journey,places)
import {society} from './society.js'
const interact=society(residents,places,a=>life.visit(a))
let socialTick=-1
const listen=landscape($('listen'))
const events=calendar({go:select,time:setTime,toast,photo:()=>snapshot=true,greet:()=>animals.greet(elapsed)})
const interior=indoor(c,cv,{
 enter(){$('metrics').click();life.close();motion=null;o.enabled=false;keys.clear();auto=false;$('auto').textContent='▷';if(paused)pause()},
 minutes:()=>minutes,advance:m=>setTime(minutes+m),dirty:()=>env.refresh(),
 onFoot:()=>mode==="walk"&&!state.following,forward:()=>keys.has("w")||stick[1]>.1,
 exit(id,guest,door){const m=minutes;select(id,true);setTime(m);if(door){
 select('walk',true);let [x,z,,,angle]=door
 const X=x+Math.sin(angle)*3,Z=z+Math.cos(angle)*3
 if(valid(X,Z))player.set(X,0,Z)
 yaw=angle+Math.PI;pitch=-.045
 };if(guest)life.visit(guest);env.refresh()}
})

import {passport} from './passport.js'
passport((k,m)=>{setTime(m);interior.open(k)})
archives(()=>({mode:mode==='loop'?'bike':mode,minutes,eco,season:skyState.season,weather:skyState.weather,
 camera:[...c.position.toArray(),...o.target.toArray()],pos:player.toArray(),yaw,pitch,first,
 follow:state.following?residents.indexOf(state.current):-1,together:state.together}),v=>{
 life.close();auto=false;$('auto').textContent='▷';$('activityList').hidden=true
 for(const a of residents)a.planKey=null
 state.last=-1;repaint()
 if(v.eco!==eco)$('quality').click()
 forecast(v.season,v.weather);socialTick=-1;state.meetTick=-1;for(const a of residents)a.encounters=[]
 select(Object.hasOwn(poses,v.mode)||['walk','bike','fly'].includes(v.mode)?v.mode:'emid',true)
 savedTime=null;setTime(v.minutes)
 if(v.camera){setCamera(v.camera);player.fromArray(v.pos);yaw=v.yaw;pitch=v.pitch;first=v.first}
 if(residents[v.follow]){life.visit(residents[v.follow]);state.together=v.together}
 env.refresh();toast(v.book?'已恢复第 '+v.book.day+' 天的进度':'早安，交大')
})
addEventListener('resize',resize);resize();setTime(minutes);select('electric',true)
import {mobile,collect} from './mobile.js'
const phone=mobile({now:()=>minutes,go:select,room:(k,m)=>{setTime(m);interior.open(k)},map:()=>panel('map'),bus:()=>busInfo||{label:'待发车'},visit:a=>life.visit(a)})
let coverTime=null
const isOnline22=new URLSearchParams(location.search).has("online")
const liveTime=isOnline22?()=>{}:continuity(residents,places,{now:()=>coverTime?.minutes??(mode==='tour'?beforeFilm:minutes),sky:skyState,time:m=>{if(coverTime)coverTime.minutes=m;else setTime(m)},weather:forecast,toast,stop:()=>{auto=false;$('auto').textContent='▷'}})
import {launch} from './launch.js'
import {lightWalk} from './sunwalk19.js'
$('light19').onclick=()=>{$('begin').click();playCustom(lightWalk)}
import {streetsFilm} from './streetsFilm18.js'
$('street18').onclick=()=>{$('begin').click();playCustom(streetsFilm)}
import {reel16} from './fly16.js'
$('film16').onclick=()=>{$('begin').click();playCustom(reel16())}
$('featured21').onclick=()=>{$('begin').click();special21()}
const welcome=launch({go:select,time:setTime,camera:setCamera,phone,
 view:()=>coverTime=({mode,minutes,pos:c.position.toArray(),target:o.target.toArray(),walk:player.toArray(),yaw,pitch}),
 restore:v=>{
  coverTime=null;select(v.mode==='loop'?'bike':v.mode,true);setTime(v.minutes)
  setCamera([...v.pos,...v.target]);player.fromArray(v.walk);yaw=v.yaw;pitch=v.pitch
 }
})
let imageURL=''
$('dismiss').onclick=()=>$('studio').close()
$('studio').onclose=()=>{URL.revokeObjectURL(imageURL);$('still').removeAttribute('src');$('save').removeAttribute('href');prev=0}
function capture(){
 snapshot=false;keys.clear();stick=[0,0]
 const clock=$('clock').textContent
 $('caption').textContent=$('place').textContent+' · '+clock
 $('save').download='SJTU-'+clock.replace(':','')+'.png'
 collect(cv,$('caption').textContent)
 cv.toBlob(blob=>{
 if(!blob){toast('拍照失败，请重试');return}
 if(!interior.active)events.captured();imageURL=URL.createObjectURL(blob)
 $('still').src=$('save').href=imageURL
 $('studio').showModal()
 },'image/png')
}
import {worldClock,diagnostics} from './runtime.js'
import {residentPages} from './core.js'
const report=diagnostics(r,select,residentPages),worldStep=worldClock()
let lastMirror=-1
function frame(ms){
 const delta=worldStep(ms,document.hidden||$('phone19').open||$('studio').open||$('diary').open)
 report(ms)
 if(document.hidden||$('phone19').open||$('studio').open||$('diary').open){frame.last=prev=ms;requestAnimationFrame(frame);return}
 dt=prev?Math.min(.1,(ms-prev)/1000):0;prev=ms
 liveTime(elapsed,delta,!welcome.active&&!paused&&!interior.active&&mode!=='tour'&&!auto&&!state.following)
 if(!paused&&!interior.active){elapsed+=delta;if(auto&&!welcome.active)setTime(minutes+delta*18);else if(state.following&&state.current?.day)setTime(minutes+delta*state.rate/60)}
 frame.last=ms
 if(interior.active){
   const scene=interior.frame(dt,keys)
   listen(c,minutes,interior.id,keys.size>0,false)
   const display=()=>render(scene,0,true)
   if(snapshot){const pixel=r.getPixelRatio();r.setPixelRatio(Math.min(2.5,2560/Math.max(innerWidth,innerHeight)));display();capture();r.setPixelRatio(pixel)}
   display();requestAnimationFrame(frame);return
 }
 animateLake(elapsed,minutes,c.position);garden(elapsed);breeze.value=elapsed
 hero.visible=walker.visible=false
 if(welcome.active)welcome.frame(ms)
 else if(state.following){if(state.last!==minutes){state.offset=elapsed;state.last=minutes}life.updateFollow()}
 else if(active())move()
 else if(mode==='tour')film(elapsed-offset)
 else if(motion){
 let m=motion,q=Math.min(1,(m.time+=dt)/m.len),f=q*q*(3-2*q)
 c.position.lerpVectors(m.start,m.end,f);c.position.y+=Math.sin(Math.PI*f)*Math.min(32,.38*m.start.distanceTo(m.end))
 o.target.lerpVectors(m.a,m.b,f);c.lookAt(o.target);if(q===1)motion=null
 }else{o.update();if(c.position.y<.45){c.position.y=.45;c.lookAt(o.target)}}
 const zoom=T.MathUtils.smoothstep(c.position.distanceTo(o.target),80,164)
 const waterside=mode==='pond'?(motion?Math.min(1,motion.time/motion.len):1):0
 const angle=mode==="library"?clamp(2*Math.atan(1.044/c.aspect)*57.296,43,125):clamp((45+15*waterside-zoom*(mode==="twin"?3:9))/Math.sqrt(Math.min(1,c.aspect/1.36)),35,82)
 const framing={dawn:.62,blue:.66,shade:.72,amber:.695,pao:.81,westair:.84}
 const targetFov=framing[mode]?clamp(2*Math.atan(framing[mode]/c.aspect)*57.296,34,110):['center','nocturne','hanze','aerial','yifu'].includes(mode)?clamp(2*Math.atan((mode==='aerial'?.91:mode==='hanze'?.78:mode==='yifu'?.68:.762)/c.aspect)*57.296,40,112):mode==='overlook'?clamp(47/Math.sqrt(Math.min(1,c.aspect/1.42)),47,88):angle
 const adjusted=welcome.fov(mode==='tour'&&(shots.length>=28||shots===streetsFilm||shots===lightWalk)&&shots!==defaultShots?clamp(2*Math.atan(.94/c.aspect)*57.296,52,104):targetFov)
 if(c.fov!==adjusted){c.fov=adjusted;c.updateProjectionMatrix()}
 if(net22){net22(dt);hero.visible=walker.visible=false}
 street(mode==='tour'?elapsed-offset+20.5:elapsed)
 if(!net22)interior.approach(state.following?state.current:mode==='walk'||mode==='bike'?player:null)
 if(!net22){life.companion(state.current?.R.ride?hero:walker);life.render()}
 if(state.following){
  const a=state.current
  const caption=a.day?(a.inTransit?'前往'+places[a.leg.to]:a.leg.label):a.R.label
  if($('place').textContent!==caption){$('chapter').textContent='FOLLOWING　/　'+$('who').textContent;$('place').textContent=caption;$('sub').textContent='点选日程跳转　Esc 退出'}
 }else if($('chapter').textContent.startsWith('FOLLOWING'))place(mode)
 if(c.position.distanceTo(lastPage)>12){stream(c.position,eco,c.position.clone().addScaledVector(c.position.clone().sub(lastPage).normalize(),24));lastPage.copy(c.position);env.refresh()}
 if(!$('map').hidden&&!$('panel').hidden)drawMap()
 if(!net22&&!welcome.active&&mode!=='tour'&&!paused)interact(elapsed,minutes)
 if(!net22&&!welcome.active&&mode!=='tour'&&socialTick!==Math.floor(elapsed/3)){
  socialTick=Math.floor(elapsed/3)
  const msg=initiative(residents,minutes)
  if(msg)toast(msg)
 }
 if(!net22)events.tick(c,elapsed,minutes,mode)
 listen(c,minutes,-1,active()&&(mode==='loop'||keys.size>0||stick[1]!==0),mode==='bike'||mode==='loop',paused)
 guide(player,mode,toast);field21(c.position,elapsed,eco);reeds19(c.position,elapsed,minutes,eco);ecology(c,elapsed,minutes,eco);animals(c,elapsed);lighting(c.position,env.light);air(c.position,elapsed,env.light,eco);env.update(c,elapsed)
 if(!eco||snapshot||ms-lastMirror>66){reflections(r,c,minutes);lastMirror=ms}
 const focus=eco||active()||state.following||waterside>.1?0:mode==='shade'?110:c.position.distanceTo(o.target)
 // Render the same instant at print resolution without changing the viewing angle.
 if(snapshot){
  const normal=r.getPixelRatio(),scale=Math.max(normal,Math.min(2.5,2560/Math.max(innerWidth,innerHeight),Math.sqrt(3888000/(innerWidth*innerHeight))))
  r.setPixelRatio(scale)
  render(s,focus);capture();r.setPixelRatio(normal)
 }
 render(s,focus)
 $('load')?.remove()

 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

import {workspace} from './workbench.js'
const workToggle=workspace({movie:playCustom,special:special21,shuttle:()=>busInfo,begin:(ride,p,q)=>{select(ride?'bike':'walk',true);player.copy(p);yaw=Math.atan2(p.x-q.x,p.z-q.z);first=false},walk:()=>{select('walk',true);first=false},go:id=>select(id,true),mode:()=>mode,toast,walker,c,o,hero,minutes:()=>minutes,time:setTime,player,forecast,watch:a=>life.visit(a),room:k=>interior.open(k)})
import {field} from './field21.js'
import {legs} from './avatar21.js';const adaptFeet=legs(walker,elevation)
import {guide} from './route21.js'
import {online} from './online22.js'
const net22=online({
 clear:()=>keys.clear(),key:k=>keys.add(k),view:()=>first=!first,
 bike:()=>select(mode==='bike'?'walk':'bike',true),
 pose:()=>({x:player.x,z:player.z,yaw,bike:mode==='bike',first}),
 reset(p){select(p.bike?'bike':'walk',true);player.set(p.x,0,p.z);yaw=p.yaw;pitch=-.04;first=false;keys.clear();auto=false},
 time:setTime,sky:forecast,height:elevation
})
