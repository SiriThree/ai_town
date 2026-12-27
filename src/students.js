import {westPoints} from './road.js'
import {meetings} from './agents.js'
import {pairUp} from './bonds.js'
import {profile,plan,assess} from './mind.js'
import {skyState} from './phenology.js'
import * as T from 'three'
import {path} from './network.js'
import {track} from './track22.js'
import {approach} from './food.js'

const family='陈林许王周顾苏谢郑程蒋唐宋徐叶陆温任柳方罗秦'
const given='知远 予安 云舟 星禾 亦辰 语桐 望舒 一凡 嘉宁 沐阳 书然 清越 景行 若水 千帆 乐言 明川 知夏 青和 昕悦 立新 雨青 之宁 文轩 海棠 宁溪 远航'.split(' ')
export function identity(i){
 return {name:i===0?'陈知远':family[i%family.length]+given[(i*7+Math.floor(i/family.length))%given.length],
 course:['电子信息','工业设计','机械工程','数学','计算机科学','生物医学工程','建筑学','材料科学'][i%8],
 year:['大二','大一','大三','研一'][Math.floor(i/2)%4],
 hobby:['喜欢篮球','爱逛书店','长跑爱好者','校园摄影','喜欢骑行','热爱音乐'][i%6]}
}
export const hm=m=>[Math.floor(m/60),Math.floor(m%60)].map(k=>String(k).padStart(2,'0')).join(':')
// Shared intersections. Hermite corners are confined to the last metres at a junction.
import {nodes} from './atlas.js'
export {nodes}
const edges={}
function edge(a,b,...via){
 const pts=[nodes[a],...via,nodes[b]]
 const dist=pts.slice(1).reduce((l,p,i)=>l+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0)
 for(let [v,w,p] of [[a,b,pts],[b,a,pts.slice().reverse()]])(edges[v]??=[]).push({w,p,dist})
}
for(const [i,k] of [[21,'a'],[23,'b'],[19,'c']]){edge('x'+i,'d'+i);edge('d'+i,k)}
edge('a','b');edge('b','north');edge('a','c');edge('a','cross')
edge('b','lo');edge('north','meal',[-227,-1715],[-227,-1736]);edge('meal','food',approach(5.6,12))
edge('meal','corner');edge('corner','lo');edge('lo','cross');edge('cross','mid')
edge('mid','up',[-380,-1785]);edge('lo','lower');edge('mid','middle');edge('up','upper')
edge('mid','market',[-322,-1781]);edge('north','east');edge('east','eastgate');edge('eastgate','parcel',[-163,-1650])
edge('eastgate','under');edge('under','basket',[-281,-1492],[-281,-1480])
edge('d21','south');edge('d19','south',[-330,-1663]);edge('south','east')
edge('south','gym',[-282,-1663]);edge('south','field',[-365,-1663],[-365,-1655.5])
edge('eastern','ex');edge('ex','tea');edge('tea','food2');edge('tea','es');edge('es','ew')
edge('ew','eu');edge('ew','em');edge('em','el');edge('el','en');edge('en','ea');edge('ea','ex')
edge('em','eastMid');edge('el','eastLow');edge('eu','eastUp')
edge('en','bend');edge('ea','junction');edge('junction','bend')
edge('bend','lib',[-30,-1050],[-23,-1048])
edge('junction','corner',...westPoints.slice(8,39).map(([x,z])=>[x+(z<=-1450&&z>=-1616?1.12:0),z]),[-213,-1793])
edge('phd','board');edge('electric','bend',[-160,-687],[-59,-687],[-59,-671],[-6,-671],[-12,-823],[-30,-950])
edge('phd','transfer',[740,-1010],[740,-875])
edge('transfer','dine7');edge('dine7','cafe7')
edge('dine7','science');edge('bend','mech',[-30,-978],[-30,-943],[0,-939],[0,-827],[0,-660],[0,-407],[0,-220],[0,-130],[-8,-110],[-47,-108],[-151,-108],[-243,-108],[-263,-116],[-264,-137])
edge('transfer','junction',[428,-1224],[151,-1224])
const cache=new Map()
export function journey(a,b){
 const key=a+' '+b
 if(cache.has(key))return cache.get(key)
 const todo=[[0,a,[nodes[a]]]],used=new Set()
 while(todo.length){
  todo.sort((u,v)=>v[0]-u[0])
  const [cost,k,pts]=todo.pop()
  if(used.has(k))continue
  used.add(k)
  if(k===b){
   const v=pts.map(([x,z])=>new T.Vector3(x,0,z)),out=[v[0]]
   for(let j=1;j<v.length-1;j++){
    const p=v[j],u=p.clone().lerp(v[j-1],Math.min(.4,3/p.distanceTo(v[j-1]))),w=p.clone().lerp(v[j+1],Math.min(.4,3/p.distanceTo(v[j+1])))
    out.push(u,...new T.QuadraticBezierCurve3(u,p,w).getPoints(7).slice(1))
   }
   out.push(v.at(-1))
   const curve=new T.CurvePath()
   for(let j=1;j<out.length;j++)curve.add(new T.LineCurve3(out[j-1],out[j]))
   cache.set(key,curve);return curve
  }
  for(const {w,p,dist} of edges[k])if(!used.has(w))todo.push([cost+dist,w,pts.concat(p.slice(1))])
 }
 throw Error(key)
}
export const places={electric:'电院',transfer:'北区路口',phd:'北区公寓',board:'湖心栈桥',cafe7:'七餐',mech:'机械楼',eastern:'东区公寓',food2:'二餐',lib:'主图书馆',eastMid:'东中院',eastUp:'东上院',eastLow:'东下院',x21:'西21舍',x23:'西23舍',x19:'西19舍',upper:'上院',middle:'中院',lower:'下院',market:'教育超市',food:'一餐',gym:'南区体育馆',field:'南体跑道',basket:'篮球场',parcel:'快递中心'}
const circles=[35.5,36.8,38.1,39.4].map(r=>path(Array.from({length:144},(_,i)=>track(i/144,r)),true))
const colors=[0x287982,0x964433,0x385984,0xf6d792,0xeee9dd,0x706b93,0xe58c43,0x29483b,0xf0a7a8]
export const residents=Array.from({length:72},(_,id)=>{
 const group=id>>1,home=['x21','x23','x19'][group%3],school=['middle','upper','lower'][Math.floor(group/3)%3],sport=['basket','field','gym','field'][group%4]
 const shift=group===0?0:(group*7)%13-6
 const stops=[[0,home,'休息'],[435,'food','吃早餐'],[466,school,'早课'],[706,'food','午餐'],[737,home,'午休'],[821,school==='middle'?'upper':'middle','下午自习'],[975,group%2?'parcel':'market',group%2?'取快递':'买水果'],[1019,sport,sport==='basket'?'打篮球':sport==='gym'?'体育课':'跑步'],[1083,'food','晚餐'],[1148,home,'回宿舍']]
 const bike=group%5===2
 const day=stops.map(([m,to,label],i)=>{
  const from=i?stops[i-1][1]:home,curve=i?journey(from,to):null
  const ride=bike&&i>0&&to!=='gym'&&to!=='basket'
  return {m:m?m+shift:0,to,from,label,curve,ride,length:curve?.getLength()||0,speed:ride?4.16:1.24+.056*(group%5)}
 })
 return {base:day,...profile(id),id:1000+id,index:id,...identity(id),home,school,sport,day,group,scale:.93+id%7*.021,skin:id%5,tint:new T.Color(0xffffff),fabric:new T.Color(colors[id%colors.length]),lean:0,velocity:1,R:{ride:false},peerName:identity(id^1).name}
})
for(let g=0;g<16;g++){
 const home='eastern',school=['eastMid','eastUp','eastLow','eastMid'][g%4],shift=g===0?0:(g*7)%11-5
 const stops=[[0,home,'休息'],[430,'food2','吃早餐'],[461,school,'早课'],[703,'food2','午餐'],[748,home,'午休'],[797,g%4===3?'middle':'lib',g%4===3?'跨区上课':'下午自习'],[963,'eastMid','小组讨论'],[1036,'eastLow','社团活动'],[1089,'food2','晚餐'],[1155,home,'回宿舍']]
 const day=stops.map(([m,to,label],i)=>{
  const from=i?stops[i-1][1]:home,curve=i?journey(from,to):null
  return {m:m?m+shift:0,from,to,label,curve,length:curve?.getLength()||0,ride:!!curve&&curve.getLength()>550,speed:1.37}
 })
 for(let j=0;j<2;j++){
  const id=72+g*2+j
  residents.push({id:1000+id,index:id,east:true,...identity(id),...profile(id),home,school,day,base:day,group:g+36,scale:.96+.02*(id%5),tint:new T.Color(0xffffff),fabric:new T.Color(colors[id%9]),lean:0,R:{},peerName:identity(id^1).name})
 }
}
for(let g=0;g<52;g++){
 const route=['phd','cafe7','mech','cafe7','phd',g%2?'mech':'board',g%2?'transfer':'mech','board','cafe7','phd']
 const base=route.map((to,i)=>({to,from:route[Math.max(i-1,0)],ride:i!==0,m:[0,408,461,682,727,798,899,963,1037,1100][i]+(i?(g*7)%23:0),label:['休息','早餐','实验课','午餐','回寝','课题组活动','研讨','散步','晚饭','回寝'][i]}))
 for(let j=0;j<2;j++){
  const id=104+g*2+j
  residents.push({...residents[72],...identity(id),...profile(id),id:1000+id,index:id,base,day:base,home:'phd',school:'mech',group:g+52,northern:true,peerName:identity(id^1).name,R:{},skin:id%5,tint:new T.Color(0xffffff),fabric:new T.Color(colors[id%9])})
 }
}
for(let i=208;i<504;i++){
 const src=residents[(i-208)%208],shift=src.east?(Math.floor(i/2)*17)%31-15:(Math.floor(i/2)*17)%11-5
 const base=src.base.map((l,j)=>({...l,m:j?l.m+shift:0}))
 residents.push({...src,...identity(i),...profile(i),group:i>>1,id:i+1000,index:i,peerName:identity(i^1).name,day:base,base,R:{},skin:i%5,tint:new T.Color(0xffffff),fabric:new T.Color(colors[i%9])})
}
for(const a of residents)plan(a,journey)
export function locate(a,m,t){
 plan(a,journey)
 const id=a.index,day=a.day
 let i=day.findLastIndex(h=>h.m<=m)
 const leg=day[i]
 // Real-time movement between clock edits. Scrubbing reconstructs position from the itinerary.
 let sec=Math.max(0,(m-leg.m)*60+t-id%2*.32)
 // Offset simultaneous departures along the same lane, vanishing at arrival.
 const stagger=1.5*Math.floor((a.group%36)/13)
 let d=sec*leg.speed
 if(d<leg.length)d+=stagger*Math.min(1,(leg.length-d)/8)
 let p,v
 a.step=i;a.leg=leg;a.R.ride=false;a.playing=false;a.running=false;a.velocity=0
 a.inTransit=!!leg.curve&&d<leg.length
 if(a.inTransit){
  const q=d/leg.length
  p=leg.curve.getPoint(q);v=leg.curve.getTangent(q)
  const side=(id%2?1.23:.28)+.12*Math.sin(t*.79+id)+(leg.ride?.32:0)*Math.sin(Math.PI*q)
  p.x+=v.z*side;p.z-=v.x*side
  a.velocity=leg.speed;a.R.ride=leg.ride
  a.status=([2,5].includes(skyState.weather)&&leg.to==='gym'&&i===7?'避雨雪 · 途中 · ':'')+(leg.ride?'骑往':'走向')+places[leg.to]
 }else{
  a.status=leg.label+' · '+places[leg.to]
  const [x,z]=nodes[leg.to]
  const theta=id*2.39996
  const offset=1.5+id%4
  p=new T.Vector3(x+Math.sin(theta)*offset,0,z+Math.cos(theta)*offset)
  v=new T.Vector3(Math.sin(theta),0,Math.cos(theta))
  if([2,5].includes(skyState.weather)&&leg.to==='gym'&&i===7){
   a.status='避雨雪 · 南区体育馆';p.set(-289+id%13*1.04,0,-1620.64-Math.floor((id%72)/13)*.688);v.set(.25*Math.sin(id),0,-1)
  }else if(leg.to==='field'){
   const curve=circles[id%4],q=(.137*id+(sec-leg.length/leg.speed)*(2.5+.1*(id%5))/curve.getLength())%1
   p=curve.getPointAt(q);v=curve.getTangentAt(q);a.velocity=2.8;a.running=true;d=sec*2.8
  }else if(leg.to==='basket'){
   a.playing=true;const k=(a.group>>2)%5,dir=id%2?1:-1
   p.set(-303+dir*(4.6+(a.group>=20?3.6:0)+1.45*Math.cos(sec*.76+k)),0,-1480+19*k+3.5*Math.sin(sec*.57+id))
   v.set(dir,0,.47*Math.cos(sec*.57+id));a.dx=dir;a.velocity=1.36;d=sec*1.36
  }else{
   const stage=(id*17%72)
   if(a.east&&leg.to!=='middle'||leg.to==='lib'){
    p.set(x+(id%6-2.5)*1.05,0,z+Math.floor(((id-72)%32)/6)*.89)
    if(a.northern){
     p.set(x+(id%10-5)*1.07,0,z+Math.floor(((id-104)%104)/10)*1.05)
     if(leg.to==='board'){
     p.set(x+Math.sin(a.group*47)*49+(id%2)*.78,0,z+Math.cos(a.group*23)*1.86)
     v.set(id%2?-.95:.95,0,.21)
    }
    }
    if(leg.to==='lib'){p.set(x-id%4,0,z+(Math.floor((id%32)/4)-4)*.92);v.set(1,0,0)}
    else v.set(0,0,-1)
   }
   if(leg.to.startsWith('x'))p.set(x-2-stage%4,0,z+(Math.floor(stage/4)-8)*.94)
   if(['upper','middle','lower'].includes(leg.to)){p.set(x-2+stage%5,0,z+15+Math.floor(stage/5)*1.24);v.set(.06,0,-1)}
   if(leg.to.startsWith('x'))v.set(1,0,.05)
   if(leg.to==='food')v.set(.8,0,.6)
   if(leg.to==='food')[p.x,p.z]=approach(-6+(stage%10)*1.25,6+Math.floor(stage/10)*1.34)
   if(leg.to==='market')p.set(x-6+(stage%12)*1.09,0,z+.61-Math.floor(stage/12)*.89)
   if(leg.to==='market'||leg.to==='parcel'||leg.to==='gym')v.set(.11*Math.cos(id+t),0,1)
   if(leg.to==='gym'||leg.to==='parcel')p.set(x-7+stage%14,0,z-Math.floor(stage/14)*1.1)
  }
 }
 assess(a,m)
 a.x=p.x;a.z=p.z;a.phase=d*(a.R.ride?1.9:4.6);a.yaw=Math.atan2(-v.x,-v.z);a.skin=a.R.ride?5+id%2:id%5
 a.room=a.inTransit?-1:({lib:0,food:1,middle:2,eastMid:3,food2:4,eastern:5,mech:6,cafe7:7}[leg.to]??-1)
 a.outside=a.northern?(a.inTransit||i!==0&&i!==9&&i!==4&&a.group%6===0):a.east?(a.velocity>0||i>0&&a.room===-1&&i!==9):a.status.startsWith("避雨雪")||a.velocity>0||(leg.to==='gym'||leg.to==='market'||leg.to==='parcel')&&id%3!==0||(m>=415&&m<1330&&id%7===0)
 return a
}
export const visible=[]
export const state={current:null,following:false,offset:0,last:NaN}
export function dayActors(m,t,enabled){
 if(state.last!==m){state.offset=t;state.last=m}
 const list=[]
 for(const a of residents){
  const local=enabled&&(a===state.current||a.near19!==false)
  if(local||a===state.current||a.atTick!==Math.floor(t+(a.index%16)/16)||a.atMinute!==Math.floor(m)||!a.planKey){
   locate(a,m,t-state.offset);a.atTick=Math.floor(t+(a.index%16)/16);a.atMinute=Math.floor(m)
  }
  if(enabled&&(a.outside||a===state.current))list.push(a)
 }
 pairUp(residents,t)
 if(Math.floor(t)!==state.meetTick){state.meetTick=Math.floor(t);meetings(residents,m)}
 return list
}
