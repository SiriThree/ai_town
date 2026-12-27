import {priorities} from './personality.js'
import {book,record,save,link} from './bonds.js'
import {clock,perception,booking,accepted} from './agents.js'
import {profile} from './passport.js'
export function remember(a,m,text,answer){
 const important=/约|记住|喜欢|讨厌|考试|计划|生日|明天/.test(text)
 if(important){
  const store=book.keepsakes??={},rows=store[a.id]??=[]
  if(!rows.some(e=>e.text===text))rows.unshift({day:book.day,when:clock(m),text:text.slice(0,100),answer:answer.slice(0,100),weight:2})
  rows.length=Math.min(12,rows.length)
 }
 const archive=book.memory??={}
 const list=archive[a.id]??=[]
 list.unshift({day:book.day,when:clock(m),text:text.slice(0,100),answer:answer.slice(0,180)})
 list.length=Math.min(30,list.length)
 record(a,clock(m),'第 '+book.day+' 天聊到「'+text.slice(0,18)+'」',2)
 save()
}
export function retrieve(a,text){
 const chunks=Array.from(text).map((_,i)=>text.slice(i,i+2)).filter(k=>k.length===2)
 const relevant=e=>chunks.filter(k=>(e.text+e.answer).includes(k)).length*4+(e.weight||0)+3/(Math.max(0,book.day-e.day)+1)
 return [...new Map([...(book.memory?.[a.id]||[]),...(book.keepsakes?.[a.id]||[])].map(e=>[e.text,e])).values()].sort((a,b)=>relevant(b)-relevant(a)).slice(0,3)
}
export function role(a,m,places,text){
 const s=perception(a,m,places)
 const context=retrieve(a,text).map(e=>'第'+e.day+'天对方说'+e.text.slice(0,32)+'，我说'+e.answer.slice(0,24))
 return priorities(a,book.day).goal+'。情绪'+(a.mood||'平静')+'。姓名'+a.name+'，'+a.course+'，'+a.trait+'，喜欢'+a.hobby+'。现在'+s.current+'，'+s.location+'，目标'+s.goal+'。对方喜欢'+profile().interest+'。共同经历：'+s.memories.slice(0,2).join('，')+'。聊天记忆：'+context.join('。')
}
export function initiative(students,m){
 if(m<420||m>1060||book.offer?.day===book.day)return
 const options=students.filter(a=>!booking(a)&&link(a)?.score>=2&&a.energy>32)
 options.sort((a,b)=>link(b).score-link(a).score)
 const a=options[0]
 if(!a)return
 const to=a.east?'lib':'middle'
 book.offer={id:a.id,name:a.name,to,day:book.day,done:false,place:a.east?'主图':'中院'}
 book.log.unshift(a.name+' · 今晚八点一起去'+book.offer.place+'自习吗？')
 book.log.length=Math.min(40,book.log.length);save()
 return a.name+'发来邀约 · 打开手记查看'
}
export function invitations(students,life,now,journey,names){
 const $=id=>document.getElementById(id)
 $('journal').addEventListener('click',()=>{
  const p=book.offer,area=$('inbox')
  area.replaceChildren()
  if(!p||p.day!==book.day||p.done)return
  const a=students.find(a=>a.id===p.id)
  if(!a||booking(a))return
  area.textContent=p.name+'：晚上八点去'+p.place+'一起学习吗？ '
  for(let label of ['好呀','改天吧']){
   let b=document.createElement('button');b.textContent=label
   b.onclick=()=>{
    p.done=true;save()
    if(label==='改天吧'){area.textContent='已婉拒';return}
    const answer=accepted(a,now(),p.to,journey,names,1200)
    area.textContent=answer
    if(booking(a)){$('diary').close();life.visit(a);$('line').textContent=answer}
   }
   area.append(b)
  }
 })
}
export async function generate(role,question){
 const req=await fetch('http://127.0.0.1:8221/dialog',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role,question}),signal:AbortSignal.timeout(22000)})
 if(!req.ok)throw Error()
 const text=(await req.text()).trim()
 if(!text)throw Error()
 return text.slice(0,180)
}
