import {publishStory} from './observe.js'
import {priorities} from './personality.js'
import {leads,decide,thought,commit,reflect} from './thinking.js'
import {book,save} from './bonds.js'
import {encounter} from './agents.js'
import {skyState} from './phenology.js'
export function circles(people,names,day=book.day){
 const log=book.circles??={}
 if(log[day])return log[day]
 const list=log[day]=[]
 const taken=new Set()
 for(const i of leads){
  const a=people[i]
  if(!a||taken.has(i))continue
  const result=thought(a,day)||decide(a,names,day)
  const candidates=people.filter(p=>(p.home===a.home||(p.east===a.east&&p.northern===a.northern&&a.hobby===p.hobby))&&!taken.has(p.index)&&p!==a&&!thought(p,day))
  function affinity(p){
   const edge=book.network[[a.id,p.id].sort().join('-')]
   return (edge?.score||0)+(edge?.trust||0)*.28+14*(a.course===p.course)+12*(a.hobby===p.hobby)+((p.index*7+day*3)%13)
  }
  candidates.sort((u,v)=>affinity(v)-affinity(u))
  const willing=p=>p.rest>55||p.trait==='外向'
  const declined=candidates.slice(0,4).find(p=>!willing(p))
  const party=[a,...candidates.filter(willing).slice(0,a.trait==='外向'?4:2)]
  if(party.length<2)continue
  const topic=priorities(a,day).topic
  const event={day,topic,to:result.to,members:party.map(p=>p.index),complete:false,at:Math.max(...party.map(p=>p.base[5].m))+24}
  event.messages=[a.name+'：下午去'+names[result.to]+'，一起'+topic+'吗？',party[1].name+'：可以，吃过午饭再出发吧。']
  event.roles=party.map((p,k)=>p.name+' · '+['召集','记录','场地','摄影','分享'][k])
  if(declined)event.messages.splice(1,0,declined.name+'：昨晚没休息好，今天先不去啦。')
  event.messages.push(event.roles.join('　'))
  list.push(event)
  for(const p of party){
   taken.add(p.index)
   commit(p,{...result,party:topic,reflection:p===a?result.reflection:'和'+a.name+'约好去'+names[result.to]+'参加'+topic})
  }
 }
 for(const key in log)if(+key<day-7)delete log[key]
 return list
}
export function resolveEvents(students,names,m,offline=false){
 let changed=0
 for(const e of circles(students,names)){
  if(e.complete||m<e.at)continue
  const group=e.members.map(i=>students[i])
  const to=e.to==='board'&&[2,5].includes(skyState.weather)?'cafe7':e.to
  if(!offline&&m<group[0].base[6].m&&group.some(a=>a.step!==5||a.inTransit||a.leg.to!==to))continue
  if(to!==e.to)e.messages.push(group[0].name+'：天气变了，转去'+names[to]+'集合。')
  const practice=book.practice??={}
  group.forEach((a,i)=>{
   const rows=practice[a.id]??=[]
   rows.unshift({day:book.day,to,topic:e.topic,peer:group[(i+1)%group.length].name})
   rows.length=Math.min(7,rows.length)
  })
  publishStory(e,group,to)
  e.complete=true;e.venue=to;changed++
  for(let i=0;i<group.length;i++)for(const peer of group.slice(i+1))encounter(group[i],peer,e.topic+e.at,'活动伙伴')
  e.messages.push(group.at(-1).name+'：在'+names[to]+'的'+e.topic+'结束了，下次再约。')
 }
 if(changed&&!offline)save()
 return changed
}
export function graph(people,focus,go){
 const area=document.getElementById('graph19')
 area.replaceChildren()
 const a=people[focus],links=Object.values(book.network).filter(e=>e.names.includes(a.name)).sort((x,y)=>y.score-x.score)
 const peers=links.map(e=>({p:people.find(v=>v.name===e.names.find(n=>n!==a.name)),score:e.score})).filter(e=>e.p).slice(0,7)
 if(!peers.length)peers.push({p:people[focus^1],score:'室友'})
 const canvas=document.createElement('canvas');canvas.width=760;canvas.height=420
 const ctx=canvas.getContext('2d');area.append(canvas)
 function node(p,x,y,t){
  const button=document.createElement('button');button.textContent=p.name+' '+t
  button.style.left=x+'%';button.style.top=y+'%';button.onclick=()=>go(p)
  area.append(button)
 }
 peers.forEach(({p,score},i)=>{
  const angle=6.283*i/peers.length,x=50+35*Math.sin(angle),y=50-38*Math.cos(angle)
  ctx.beginPath();ctx.moveTo(380,210);ctx.lineTo(x*7.6,y*4.2);ctx.lineWidth=2+Math.min(7,Number(score)/10||1);ctx.strokeStyle='#92dfbd83';ctx.stroke()
  node(p,x,y,score)
 })
 node(a,50,50,'↗')
}
export function society(people,names,visit){
 const $=id=>document.getElementById(id)
 const target=$('crowd19')
 function paint(){
  target.replaceChildren()
  for(const e of circles(people,names)){
   const b=document.createElement('button')
   b.textContent=(e.complete?'✓ ':'')+names[e.venue||e.to]+' · '+e.topic+'　'+e.members.length+' 人 ↗'
   b.onclick=()=>{$('diary').close();visit(people[e.members[0]])}
   const detail=document.createElement('p');detail.textContent=e.messages.join('\n')
   target.append(b,detail)
  }
  graph(people,72,p=>{$('diary').close();visit(p)})
 }
 $('journal').addEventListener('click',paint)
 let pending=false,last=-1
 return (t,m)=>{
  if(Math.floor(t)===last)return
  last=Math.floor(t)
  resolveEvents(people,names,m)
  if(pending||!$('autoThink').checked||m>=750||last%10)return
  const day=book.day
  const a=leads.map(i=>people[i]).find(p=>thought(p,day)?.party&&!thought(p,day)?.processed)
  if(!a)return
  const e=circles(people,names).find(e=>e.members[0]===a.index)
  if(!e||e.complete){thought(a,day).processed=true;return}
  pending=true
  reflect(a,names,day).then(result=>{
   if(day!==book.day||book.circles?.[day]?.includes(e)!==true||e.complete)return
   e.to=result.to;e.messages[0]=a.name+'：'+result.reflection
   for(const i of e.members)commit(people[i],{...result,party:e.topic,processed:true})
   save()
  }).catch(()=>{$('autoThink').checked=false;$('aiNotice').textContent='本机模型未连接，已保留日程规划'}).finally(()=>pending=false)
 }
}
