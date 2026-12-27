import {priorities} from './personality.js'
import {book,save,link} from './bonds.js'
import {generate,retrieve} from './cognition.js'
import {skyState} from './phenology.js'
export const leads=[72,0,104,12,24,42,58,78,89,106,122,147,160,177,188,201,213,226,239,247,284,316,345,371,388,412,437,456,477,482,491,502]
export const options=a=>a.northern?['mech','cafe7','board']:a.east?['lib','eastLow','eastMid']:['middle','upper','lower']
export function thought(a,day=book.day){
 return book.deliberation?.[day]?.[a.id]
}
export function outlook(a,day){
 const rows=(book.practice?.[a.id]||[]).filter(r=>r.day<day)
 const visits=rows.reduce((acc,r)=>{acc[r.to]=(acc[r.to]||0)+1;return acc},{})
 return {visits,summary:rows.length?'最近参加了'+rows.length+'次活动，上次和'+rows[0].peer+'一起'+rows[0].topic+'。':'本周刚开始，想认识新同学。'}
}
export function decide(a,names,day=book.day,choice=null){
 let list=options(a),prior=thought(a,day-1)
 const rain=[2,5].includes(skyState.weather)
 if(a.northern&&rain)list=list.slice(0,2)
 const interest=a.goal.includes('照片')?'摄影':a.hobby
 const memories=retrieve(a,interest)
 const past=outlook(a,day),needs=priorities(a,day)
 const rank=list.map((id,i)=>({id,score:(i===0?needs.pressure*.24:needs.social*.13)-3*(past.visits[id]||0)+(a.index*11+day*7+i*13)%17+(a.goal.includes('考试')&&!i?14:0)+(prior?.to===id?-9:0)+(a.energy<42&&i===1?10:0)+(memories.some(e=>e.text.includes(names[id]))?18:0)})).sort((u,v)=>v.score-u.score)
 const to=list.includes(choice)?choice:rank[0].id
 const reason=memories[0]?'想起我们聊过的「'+memories[0].text.slice(0,22)+'」':prior?'昨天去了'+names[prior.to]+'，今天想换个节奏':a.goal
 return {to,day,reason,reflection:past.summary+reason+'。'+(rain?'今天适合在室内活动。':'')+'下午去'+names[to]+'。',source:'日程规划'}
}
export function commit(a,result){
 const state=book.deliberation??={}
 const plans=state[result.day]??={}
 if(plans[a.id]?.party&&!result.party){
  if(plans[a.id].to!==result.to)return false
  result.party=plans[a.id].party
 }
 plans[a.id]=result;a.planKey=null
 for(const d in state)if(+d<book.day-14)delete state[d]
 return true
}
export function applyDecision(a,journey){
 const plan=thought(a)
 if(!plan)return
 const to=plan.to
 const dest=to==='board'&&[2,5].includes(skyState.weather)?'cafe7':to
 for(const i of [5,6]){
  const h=a.day[i],from=i===5?h.from:dest,target=i===5?dest:h.to
  const curve=from===target?null:journey(from,target)
  Object.assign(h,{from,to:target,curve,length:curve?.getLength()||0})
  if(i===5)h.label=plan.party?'小组交流':'自主安排'
 }
}
export async function reflect(a,names,day){
 const list=options(a),role=priorities(a,day).goal+'。'+outlook(a,day).summary+([2,5].includes(skyState.weather)?'有雨雪，优先室内。':'天气适宜。')+'我是'+a.name+'，'+a.trait+'，'+a.hobby+'。目标是'+a.goal+'。'+(thought(a,day-1)?.reflection||'')+' 最近的交流：'+retrieve(a,a.hobby).map(e=>e.text.slice(0,18)).join('、')
 const answer=await generate(role,'我打算下午去哪里？只选一处，先说出地名再解释原因。可选：'+list.map(id=>names[id]).join('、')+'。限三十字，不重复问题。')
 const picked=list.filter(id=>answer.includes(names[id])).sort((u,v)=>answer.indexOf(names[u])-answer.indexOf(names[v]))[0]
 const result=decide(a,names,day,picked)
 if(picked&&result.to===picked){result.reflection=answer;result.source='本机模型'}
 return result
}
export function thoughtPanel(students,names,state,now,update){
 const $=id=>document.getElementById(id)
 $('reflect').onclick=async()=>{
  const a=state.current
  if(!a?.day)return
  const day=book.day+(now()>=a.base[5].m?1:0),snapshot=book.friends
  $('reflect').disabled=true;$('line').textContent='梳理最近的经历…'
  let result
  try{result=await reflect(a,names,day)}catch{result=decide(a,names,day)}
  $('reflect').disabled=false
  if(snapshot!==book.friends)return
  const ok=commit(a,result);save()
  if(a===state.current){
   $('line').textContent=ok?'第 '+day+' 天 · '+result.source+'　'+result.reflection:'已有小组邀约，保留原安排'
   update(a)
  }
 }
}
