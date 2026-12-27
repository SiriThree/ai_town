import {book,save} from './bonds.js'
import {resolveEvents,circles} from './society.js'
export function term(day=book.day){
 const semester=Math.floor((day-1)/126)+1
 const dow=(day-1)%7,week=Math.floor((day-1)/7)%18+1
 const occasion=week>=17?'期末复习周':week===9?'期中周':dow===5?'摄影社外拍':dow===6?'周末运动日':dow===4?'社团交流日':week===1?'开学周':'教学周'
 return {semester,week,dow,occasion,title:'S'+semester+' · 第 '+week+' 周 · 周'+'一二三四五六日'[dow]+' · '+occasion}
}
export function advanceDay(people,names){
 resolveEvents(people,names,1440,true)
 const count=circles(people,names).filter(e=>e.complete).length
 const journal=book.chronicle??=[]
 const first=circles(people,names).find(e=>e.complete)
 const own=(book.player?.history||[]).filter(t=>t.startsWith('D'+book.day+' ')).slice(0,3)
 journal.unshift({day:book.day,title:term().title,count,story:first?people[first.members[0]].name+'与'+people[first.members[1]].name+'相约在'+names[first.venue||first.to]+first.topic:'安静的一天',own})
 journal.length=Math.min(journal.length,366)
 for(const [k,e] of Object.entries(book.network)){
  const age=book.day-(e.lastDay??=book.day)
  if(age>14&&age%7===0&&e.kind!=='室友'&&--e.score<=0)delete book.network[k]
 }
 book.day++;book.plans={};book.log.unshift('第 '+book.day+' 天 · '+term().occasion+'　昨日完成 '+count+' 场小组活动')
 book.log.length=Math.min(book.log.length,40)
 for(let p of people){p.planKey=null;p.encounters=[]}
 circles(people,names)
 return count
}
export function elapsedDays(people,names,minute,diff){
 const end=minute+Math.min(7*1440,Math.max(0,diff))
 let total=0,days=Math.floor(end/1440)
 for(let i=0;i<days;i++)total+=advanceDay(people,names)
 total+=resolveEvents(people,names,end%1440,true)
 return {days,total,m:end%1440}
}
export function continuity(people,names,api){
 const $=id=>document.getElementById(id)
 let last=0
 function remember(){
  book.lastWorld={ms:Date.now(),m:api.now(),season:api.sky.season,weather:api.sky.weather}
  save()
 }
 function paint(){
  $('termTitle').textContent=term().title
  $('clockMode').value=book.clockMode||'hold'
  $('offlineNews').textContent=book.news||'启用离线演化后，下次打开会按真实离开时长补算，最多 7 天。'
 }
 $('journal').addEventListener('click',paint)
 $('clockMode').onchange=()=>{book.clockMode=$('clockMode').value;api.stop();remember();paint()}
 function resume(){
  const v=book.lastWorld
  if(!v||book.clockMode!=='real')return
  const diff=Math.max(0,(Date.now()-v.ms)/60000),result=elapsedDays(people,names,v.m,diff)
  api.weather(v.season,v.weather);api.time(result.m)
  if(diff>=1){
   book.news='离开约 '+Math.floor(diff)+' 分钟，跨过 '+result.days+' 天，补算 '+result.total+' 场活动。'
   api.toast(book.news)
  }
  remember()
 }
 addEventListener('pagehide',remember)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)remember();else resume()})
 resume()
 return (t,dt,running)=>{
  if(running&&book.clockMode==='real')api.time(api.now()+dt/60)
  if(running&&t-last>15){last=t;if(book.clockMode==='real')remember()}
 }
}
