import {book,link,record,save,reply} from './bonds.js'
book.plans??={};book.network??={};book.day??=1
export const clock=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(Math.floor(m%60)).padStart(2,'0')
export const booking=a=>book.plans[a.id]
const pairKey=(a,b)=>[a.id,b.id].sort().join('-')
export function perception(a,m,names){
 return {name:a.name,goal:a.goal,location:a.status,energy:a.energy,hunger:a.hunger,
 current:clock(m),next:names[a.day[a.step+1]?.to]||'休息',memories:(link(a)?.events||[]).slice(0,4),appointment:booking(a)||null}
}
export function encounter(a,b,tag,kind){
 const k=pairKey(a,b)
 const edge=book.network[k]??={names:[a.name,b.name],score:a.group===b.group?32:0,seen:[],kind}
 const key=book.day+'-'+tag
 if(edge.seen.includes(key))return
 edge.coop=(edge.coop||0)+Number(kind==='活动伙伴')
 edge.trust=Math.min(100,(edge.trust||0)+(kind==='活动伙伴'?5:1))
 edge.lastDay=book.day;edge.seen=[key,...edge.seen].slice(0,16);edge.score=Math.min(100,edge.score+2)
 return true
}
export function meetings(actors,m){
 let dirty=false
 const settled=new Map()
 for(const a of actors){
  if(a.paired&&a.index%2===0)dirty=encounter(a,actors[a.index+1],a.step,'室友')||dirty
  if(a.inTransit||a.step<1||a.leg.to.startsWith('x')||a.leg.to==='eastern')continue
  const k=a.leg.to+'-'+a.step
  const peer=settled.get(k)
  if(peer&&peer.group!==a.group&&Math.hypot(peer.x-a.x,peer.z-a.z)<3.6){
   dirty=encounter(a,peer,k,'同学')||dirty
  }
  settled.set(k,a)
 }
 if(dirty)save()
}
export function relations(a){
 return Object.values(book.network).filter(e=>e.names.includes(a.name)).sort((x,y)=>y.score-x.score).slice(0,3).map(e=>(e.names.find(n=>n!==a.name)||'同学')+' '+e.score).join(' · ')
}
export function accepted(a,now,to,journey,names,minute=1190){
 const start=a.base[9]
 if(booking(a))return '今晚已有约定，可以先取消。'
 if(!['lib','middle'].includes(to))return '可以约我去主图或者中院。'
 if(minute<1170||minute>1260)return '白天有课和活动，晚上 19:30 到 21:00 之间可以吗？'
 if(a.trait==='慢热'&&!link(a)?.score)return '我们还不太熟，先打个招呼吧。'
 const distance=journey(a.home,to).getLength(),duration=Math.ceil(distance/1.28/60)+1
 const depart=minute-duration
 if(depart<Math.max(now+1,start.m+Math.ceil(start.length/1.24/60)+1))return '赶不上了，试试约晚一点，或选近一些的地方。'
 if(a.energy<27&&distance>900)return '今天走累了，能换个近些的地方吗？'
 book.plans[a.id]={to,minute,depart,day:book.day}
 a.planKey=null
 record(a,clock(now),'约好 '+clock(minute)+' 在'+names[to]+'见',3)
 return '好呀！我会在 '+clock(depart)+' 从'+names[a.home]+'出发，'+clock(minute)+' 见。'
}
export function agenda(a,journey){
 const event=booking(a)
 if(!event)return
 const {to,minute,depart}=event
 for(const [u,v,m,label] of [[a.home,to,depart,'赴约'],[to,a.home,minute+30,'回寝']]){
  const curve=journey(u,v)
  a.day.push({m,from:u,to:v,label,curve,length:curve.getLength(),ride:false,speed:1.28})
 }
}
export function cancel(a,m){
 delete book.plans[a.id];a.planKey=null
 record(a,clock(m),'取消晚间约定',0)
}
export function intention(text){
 const time=text.match(/(\d{1,2})\s*[:：点时]\s*(\d{1,2})?/)
 const h=time?+time[1]:19,mm=time?+(time[2]||0):50
 const minute=(h<12&&/晚|下午/.test(text)?h+12:h)*60+mm
 if(/取消/.test(text))return {action:'cancel'}
 if(/约|一起|见面|点见|碰面/.test(text)&&/主图|图书馆|中院/.test(text))return {action:'meet',to:/中院/.test(text)?'middle':'lib',minute:mm<60?minute:-1}
 if(/记得|上次|记忆/.test(text))return {action:'recall'}
 if(/室友|朋友|同伴/.test(text))return {action:'chat',topic:3}
 if(/心情|累|饿/.test(text))return {action:'chat',topic:2}
 if(/去哪|在干|安排|计划|上课|干嘛/.test(text))return {action:'chat',topic:1}
 if(/你好|嗨|哈喽|早安|hello/i.test(text))return {action:'chat',topic:0}
 return {action:'help'}
}
// A language provider may return an intent. Only the local planner changes a schedule.
export function agent(a,text,m,journey,names,parse=intention){
 const sense=perception(a,m,names)
 const q=parse(text,sense)
 if(q.action==='meet')return accepted(a,m,q.to,journey,names,q.minute)
 if(q.action==='cancel'&&booking(a)){cancel(a,m);return '好，我们下次再约。'}
 if(q.action==='recall')return sense.memories.length?'记得呀。'+sense.memories.join('，'):'我们刚认识，先打个招呼吧。'
 if(q.action==='chat'&&[0,1,2,3].includes(q.topic))return reply(a,q.topic,clock(m),names)
 return '可以问我去哪儿、心情、室友或上次的事，也可以说「晚上 20:00 一起去主图」。'
}
