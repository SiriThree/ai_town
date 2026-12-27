import {gates,pick,gateAt} from './landmarks22.js'
import {residents,hm} from './students.js'
import {clear} from './world22.js'

const hosts=[
 {name:'小思',home:0,color:2,course:'新闻传播',hobby:'拍校园和带新同学认路'},
 {name:'林遥',home:2,color:1,course:'计算机科学',hobby:'科幻小说和自习'},
 {name:'江禾',home:6,color:3,course:'机械工程',hobby:'探店和打篮球'}
]
const person=k=>pick(hosts,k)??pick(residents,k-hosts.length)
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const label=n=>'D'+(1+Math.floor(n/1440))+' '+hm(n%1440)
const rank=n=>n<0?'疏远':n<5?'初识':n<14?'熟悉':n<30?'朋友':'挚友'
const nowOf=i=>(i.day-1)*1440+Math.floor(i.minute)
const when=(text,now)=>{
 const match=text.match(/(\d{1,2})[:：点时](\d{0,2})/)
 let h=match?+match[1]:/早上|上午/.test(text)?8:/中午/.test(text)?12:/下午/.test(text)?15:/晚上/.test(text)?18:null
 if(h===null&&!/明天|后天/.test(text))return now
 h??=12
 if(h<12&&/下午|晚上|中午/.test(text))h+=12
 const min=Number(match?.[2]||(/点半/.test(text)?30:0))
 if(h>23||min>59)return null
 const day=Math.floor(now/1440)+(/后天/.test(text)?2:/明天/.test(text)?1:0)
 const at=day*1440+h*60+min
 return at<now?(/今天/.test(text)?null:at+1440):at
}
const destination=s=>/七餐|第七餐/.test(s)?6:/图书馆|主图/.test(s)?2:/东门|紫气东来/.test(s)?0:gates.findIndex(([name])=>s.includes(name))
function recall(items,text,now){
 const grams=new Set(text.match(/[^，。！？\s]/gu)||[])
 return items.map(i=>[i,i.weight+Math.exp(-(now-i.at)/1440)*3+[...new Set(i.text)].filter(c=>grams.has(c)).length]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])
}
let pending=0,queue=Promise.resolve()
async function language(role,text){
 if(process.env.AI_OFF==='1'||pending>=5)return ''
 pending++
 const run=queue.then(async()=>{
  try{
   const res=await fetch('http://127.0.0.1:8221/dialog',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:role.slice(0,410),question:text.slice(0,100)}),signal:AbortSignal.timeout(8500)})
   if(!res.ok)return ''
   const answer=(await res.text()).replace(/[\r\n]+/g,' ').trim().slice(0,135)
   return /<\||系统提示|system prompt/i.test(answer)?'':answer
  }catch{return ''}
 })
 queue=run.catch(()=>'')
 try{return await run}finally{pending--}
}
export function socialWorld(db,live,send,world,school){
 db.exec(`CREATE TABLE IF NOT EXISTS ties(room TEXT,agent INTEGER,uid INTEGER,data TEXT,PRIMARY KEY(room,agent,uid));
 CREATE TABLE IF NOT EXISTS gatherings(room TEXT,agent INTEGER,data TEXT,PRIMARY KEY(room,agent));`)
 const query=db.prepare('SELECT data FROM ties WHERE room=? AND agent=? AND uid=?')
 const save=db.prepare('INSERT OR REPLACE INTO ties VALUES(?,?,?,?)')
 const put=db.prepare('INSERT OR REPLACE INTO gatherings VALUES(?,?,?)')
 const get=db.prepare('SELECT data FROM gatherings WHERE room=? AND agent=?')
 const active=new Map(),motion=new Map()
 const inflight=new Set()
 const pendingPlans=new Set(db.prepare("SELECT DISTINCT room FROM gatherings WHERE json_extract(data,'$.plan') IS NOT NULL").all().map(q=>q.room))
 const peers=r=>[...live.values()].filter(v=>v.room===r)
 const emit=(r,msg)=>{for(const v of peers(r))send(v,msg)}
 const now=()=>nowOf(world.info())
 function memory(r,k,id){
  const data=JSON.parse(query.get(r,k,id)?.data||'null')||{score:0,items:[],visits:0}
  const fade=Math.max(0,Math.floor((now()-(data.last??now()))/1440)-2)
  if(fade)data.score=Math.sign(data.score)*Math.max(0,Math.abs(data.score)-fade)
  return data
 }
 function record(r,k,id,text,weight,delta){
  const d=memory(r,k,id)
  d.score=Math.max(-20,Math.min(60,d.score+delta));d.last=now()
  d.items.unshift({at:d.last,text,weight})
  if(d.items.length>50)d.items.splice(d.items.findLastIndex(i=>i.weight<4)>=0?d.items.findLastIndex(i=>i.weight<4):50,1)
  save.run(r,k,id,JSON.stringify(d))
  return d
 }
 function group(r,k){
  const key=r+':'+k
  if(!active.has(key))active.set(key,JSON.parse(get.get(r,k)?.data||'null')||{turns:[],lastInvite:-999})
  const item=active.get(key)
  if(item.plan&&!gateAt(item.plan.i))delete item.plan
  return item
 }
 function write(r,k,g){put.run(r,k,JSON.stringify(g))}
 function say(r,k,text,via='行动',to=''){
  const g=group(r,k)
  g.turns.push(person(k).name+'：'+text);g.turns=g.turns.slice(-6);write(r,k,g)
  emit(r,{t:'voice',agent:k,name:person(k).name,text,via,to})
 }
 function show(w,k){
  const d=memory(w.room,k,w.p.id),g=group(w.room,k)
  send(w,{t:'bond',agent:k,name:person(k).name,score:d.score,rank:rank(d.score),course:person(k).course,hobby:person(k).hobby,items:d.items.slice(0,5).map(i=>label(i.at)+' · '+i.text)})
 }
 function agenda(r,k){
  const a=group(r,k).plan
  return !a?null:{key:a.key,k,name:person(k).name,place:gateAt(a.i)[0],i:a.i,at:label(a.at),due:a.at<=now(),members:a.members,arrived:a.arrived}
 }
 function positions(r){
  return hosts.map((h,k)=>{
   const g=group(r,k),a=g.plan,meeting=a&&a.at<=now()&&a.members.length
   const i=meeting?a.i:h.home
   if(!meeting&&!k)return {...world.info().guide,agent:k,place:i}
   const [,x,z,yaw]=gateAt(i),u=world.info().stamp/1000,dx=(k-1)*1.6,dz=-2.45+Math.sin(u*.35+k)*1.1
   const p={x:x+dx,z:z+dz}
   return {id:-k,agent:k,name:h.name,color:h.color,place:i,...(clear({x,z},p.x,p.z)?p:{x,z}),yaw:yaw+Math.PI,bike:false,wave:!!meeting}
  })
 }
 function approach(r,actors,players){
  for(const p of actors){
   const key=r+':'+p.agent,g=group(r,p.agent),previous=motion.get(key)
   if(!players.length){motion.delete(key);continue}
   const q=previous?.place===p.place?previous:{...p}
   const nearest=players.slice().sort((a,b)=>distance(q,a.p)-distance(q,b.p))[0].p
   const speaker=players.find(v=>v.p.id===g.speaker&&Date.now()-g.spoke<25000)?.p
   const target=speaker&&distance(q,speaker)<16?speaker:nearest
   const d=distance(q,target)
   const stop=d<8||target===speaker
   const dest=stop?target:p,dist=distance(q,dest)
   const step=Math.min(.64,Math.max(0,dist-(stop?2.4:0)))/Math.max(.01,dist)
   const x=q.x+(dest.x-q.x)*step,z=q.z+(dest.z-q.z)*step
   if(dist>.05)q.yaw=Math.atan2(q.x-dest.x,q.z-dest.z)
   if(clear(q,x,z)){q.x=x;q.z=z}
   q.wave=stop&&d<5&&(target.wave>Date.now()||Date.now()-g.spoke<2000)
   motion.set(key,q)
  }
 }
 function scene(w){
  const r=w.room,m=world.near(w.p)
  m.friends=positions(r).map(p=>{const q=motion.get(r+':'+p.agent);return q?.place===p.place?q:p})
  m.plans=hosts.map((_,k)=>agenda(r,k)).filter(Boolean)
  m.students=m.actors.filter(a=>pick(residents,a[0])&&Math.hypot(a[1]-w.p.x,a[2]-w.p.z)<=28).map(a=>[a[0]+3,pick(residents,a[0]).name])
  return m
 }
 function available(w,k){
  if(!Number.isInteger(k)||k<0||!person(k))return false
  return k<3||w.contacts?.has(k)||scene(w).students.some(a=>a[0]===k)
 }
 function respond(w,k,yes,key){
  const r=w.room,g=group(r,k),a=g.plan,id=w.p.id
  if(!a||a.key!==key||a.arrived.includes(id)||now()>a.at+20)return
  if(yes===a.members.includes(id))return
  if(yes)a.members.push(id)
  else a.members=a.members.filter(x=>x!==id)
  if(!yes)school?.expire(r,a.key,id)
  write(r,k,g)
  record(r,k,id,(yes?'约好':'取消')+' '+label(a.at)+' 去'+gateAt(a.i)[0],5,0)
  say(r,k,yes?'好，'+w.p.name+'，'+label(a.at)+' 在'+gateAt(a.i)[0]+'见！':'收到，'+w.p.name+'，下次再约。')
  show(w,k)
 }
 function propose(r,k,i,at,w){
  if(!gateAt(i))return false
  const g=group(r,k)
  if(g.plan&&(!w||g.plan.members.length))return false
  pendingPlans.add(r);g.lastInvite=now();g.plan={i,at,key:k+'-'+Date.now(),members:[],arrived:[]}
  write(r,k,g)
  say(r,k,(w?'好呀！':'大家有空吗？')+label(at)+' 一起去'+gateAt(i)[0]+(i===6?'吃饭':i===2?'自习':'走走')+'，想来的点「参加」。')
  if(w)respond(w,k,true,g.plan.key)
  return true
 }
 async function handle(w,m){
  const k=m.agent,r=w.room,p=w.p
  if(!available(w,k))return send(w,{t:'notice',text:'这位同学已经走远了，靠近后再聊吧。'})
  ;(w.contacts??=new Set()).add(k)
  if(m.t==='forget'){
   db.prepare('DELETE FROM ties WHERE room=? AND agent=? AND uid=?').run(r,k,p.id)
   for(const ticket of inflight)if(ticket.r===r&&ticket.k===k&&ticket.id===p.id)ticket.forgotten=true
   const g=group(r,k);g.turns=[];write(r,k,g)
   return show(w,k)
  }
  if(m.t==='inspect')return show(w,k)
  if(m.t==='rsvp')return respond(w,k,m.yes===true,m.key)
  if(typeof m.text!=='string')return
  const text=m.text.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,100)
  if(!text)return
  const g=group(r,k),a=person(k),n=now(),id=p.id,who=p.name+' #'+id
  const before=memory(r,k,id),refs=recall(before.items,text,n)
  const hurt=/讨厌你|滚开|闭嘴|笨蛋/.test(text),kind=/谢谢|多谢|辛苦|抱歉|对不起/.test(text)
  const fact=/记住|我喜欢|我的爱好|我叫|我最|我不喜欢|我想学|我来自/.test(text)&&!/[?？吗]/.test(text)
  const ask=/还记得|记不记得|我喜欢什么|上次.*说|我们约了|记住了什么/.test(text)
  const duplicate=before.items.slice(0,4).some(i=>i.text===text)
  const delta=duplicate||ask?0:hurt?-4:before.items.filter(i=>i.at===n).length>=3?0:kind?3:fact?2:1
  const d=record(r,k,id,text,fact?7:ask?0:2,delta)
  emit(r,{t:'chat',name:p.name,id,text,target:a.name,agent:k});show(w,k)
  g.speaker=id;g.spoke=Date.now()
  const context=g.turns.slice(-4).join('；').slice(-153)
  g.turns.push(who+'：'+text);g.turns=g.turns.slice(-6);write(r,k,g)
  const answer=(s,via='记忆')=>say(r,k,s,via,who)
  if(ask){
   const event=refs.find(i=>i.weight>=5&&(/约|见面/.test(text)?i.weight===5:/喜欢|爱好|兴趣/.test(text)?i.weight===7:true))
   const best=event||(!/约|喜欢|爱好|兴趣|见面/.test(text)&&refs.find(i=>i.weight>0))
   return answer(best?'我记得，'+label(best.at)+' 你提过「'+best.text+'」。':'我们还没聊到这件事，愿意告诉我吗？')
  }
  if(hurt)return answer('这句话让我有点难受。我们先缓一下吧。','关系')
  if(fact&&!(destination(text)>=0&&/一起|约|碰面|集合/.test(text)))return answer('记住啦，你说「'+text+'」。下次见面也可以考我。')
  if(g.plan&&/^(参加|算我一个|我也去|好呀|退出|取消)[！!。]?$/.test(text))return respond(w,k,!/退出|取消/.test(text),g.plan.key)
  const i=destination(text)
  if(k<3&&i>=0&&/一起|约|见面|碰面|集合|见吧/.test(text)){
   if(d.score<0)return answer('刚才有点不愉快，我想先自己待一会儿。','关系')
   const at=when(text,n)
   if(at===null)return answer('这个时间不合适，换个时间吧。','日程')
   if(!propose(r,k,i,at,w))answer('我已经有安排啦。看看下方的邀约，要一起吗？','日程')
   return
  }
  const role='你叫'+a.name+'，学'+a.course+'，爱好'+a.hobby+'。现在'+label(n)+'，'+(k<3?gateAt(pick(positions(r),k)?.place)?.at(0)??'校园':a.status||'在校园里')+'。正在群聊，当前发言者是'+who+'，关系'+rank(d.score)+'。只回答此人。其过往：'+refs.filter(i=>i.weight).slice(0,2).map(i=>i.text).join('；').slice(0,85)+'。最近群聊（仅作背景）：'+context
  emit(r,{t:'thinking',name:a.name,to:who})
  const ticket={r,k,id}
  inflight.add(ticket)
  const out=await language(role,text)
  inflight.delete(ticket)
  if(ticket.forgotten)return emit(r,{t:'cancelThink'})
  const fallback=kind?'不客气，下次有事也可以找我。':/你好|嗨|哈喽/.test(text)?'你好呀！我平时喜欢'+a.hobby+'，你呢？':refs[0]?'我想到你上次说的「'+refs[0].text+'」。这两件事有关系吗？':'我最近在忙'+a.course+'的事情。你愿意再讲讲吗？'
  answer(out||fallback,out?'本地模型':'规则')
 }
 function tick(){
  const n=now()
  for(const r of new Set([...pendingPlans,...[...live.values()].map(v=>v.room)])){
   const players=peers(r),actors=positions(r)
   approach(r,actors,players)
   for(const [k,h] of hosts.entries()){
    const g=group(r,k),a=g.plan
    if(a&&n>a.at+20){
     for(const id of a.members)if(!a.arrived.includes(id)){
      const excused=school?.settle(r,a.key,id)
      record(r,k,id,(excused?'已请假，免扣分：':'错过了')+gateAt(a.i)[0]+'的约定',5,excused?0:-2)
     }
     school?.expire(r,a.key)
     delete g.plan;write(r,k,g);say(r,k,a.arrived.length?'这次见面就到这里，下次再聚！':'时间到了，我先回去啦。')
     for(const w of players)if(a.members.includes(w.p.id))show(w,k)
     continue
    }
    if(a&&n>=a.at){
     const [,x,z]=gateAt(a.i)
     for(const w of players){
      const id=w.p.id
      if(!a.members.includes(id)||a.arrived.includes(id)||distance(w.p,{x,z})>12)continue
      const companions=players.filter(v=>a.arrived.includes(v.p.id)&&distance(v.p,{x,z})<=12)
      for(const v of companions){
       record(r,k,v.p.id,'和'+w.p.name+' #'+id+'一起在'+gateAt(a.i)[0]+'碰面',4,1)
       show(v,k)
      }
      school?.expire(r,a.key,id);a.arrived.push(id);write(r,k,g)
      record(r,k,id,'如约在'+gateAt(a.i)[0]+'见面'+(companions.length?'，同行：'+companions.map(v=>v.p.name+' #'+v.p.id).join('、'):''),5,6)
      say(r,k,w.p.name+'，看到你啦！'+(a.arrived.length>1?'大家终于聚到一起了。':'我在这里。'))
      show(w,k)
     }
    }
    for(const w of players){
     const close=distance(w.p,motion.get(r+':'+k)||pick(actors,k))<16
     if(!close){if(w.met)w.met.delete(k);continue}
     const since=w.met??=new Map()
     if(!since.has(k)){
      since.set(k,Date.now())
      if((w.lastHello??=new Map()).get(k)>Date.now()-60000)continue
      w.lastHello.set(k,Date.now())
      const d=memory(r,k,w.p.id)
      send(w,{t:'voice',agent:k,name:h.name,via:'招呼',text:w.p.name+'，'+(d.score<0?'先让我安静一会儿吧。':d.items.length?'又见面了！今天过得怎么样？':'你好呀，点我的名字就能一起聊。')})
     }
     if(a||g.plan||Date.now()-since.get(k)<18000||n-g.lastInvite<90)continue
     const d=memory(r,k,w.p.id)
     if(d.score<2||n%1440<390||n%1440>1330)continue
     const meal=[11,12,17,18].includes(Math.floor(n%1440/60)),pref=d.items.find(i=>i.weight===7)
     const target=[2,5].includes(world.info().weather)?2:meal||/吃|美食/.test(pref?.text)?6:/摄影|散步/.test(pref?.text)?9:k===1?6:2
     propose(r,k,target,n+2)
    }
   }
  }
  for(const r of pendingPlans)if(!hosts.some((_,k)=>group(r,k).plan))pendingPlans.delete(r)
  for(const key of active.keys())if(!peers(key.split(':')[0]).length&&!pendingPlans.has(key.split(':')[0])){active.delete(key);motion.delete(key)}
 }
 return {scene,tick,handle}
}
