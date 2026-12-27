import {gates} from './landmarks22.js'
export function circle($,send,line,chat){
 const menu=$('target'),plans=$('plans'),bond=$('bond'),log=$('log')
 let self,selected=-1,signature='',lastPlans='',friends=[],thinking=0
 const known=new Map()
 const button=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b}
 function choose(k){
  if(k>=3&&!Array.from(menu.options).some(o=>+o.value===k)){line('请在附近学生列表里选择对话对象。');return}
  selected=k;menu.value=String(k)
  chat.placeholder=k===-1?'房间聊天 · Enter':'和'+known.get(k)+'群聊 · Enter'
  $('hint').textContent=k===-1?'仅真人 · 房间内可见':'全房可见 · AI 会保存发言'
  $('detail').hidden=k===-1;bond.hidden=true
  if(k!==-1)send({t:'inspect',agent:k})
  chat.focus()
 }
 menu.onchange=()=>choose(+menu.value)
 $('detail').onclick=()=>{bond.hidden=!bond.hidden;if(!bond.hidden)send({t:'inspect',agent:selected})}
 $('clear').onclick=()=>{if(selected>=0&&confirm("清除你与这位 AI 的个人记忆和关系？已发出的群聊和当前邀约仍保留。"))send({t:'forget',agent:selected});bond.hidden=true}
 function refresh(m){
  friends=m.friends
  const list=[...friends.map(a=>[a.agent,a.name+' · '+gates[a.place][0]]),...m.students.map(([k,n])=>[k,n+' · 附近'])]
  for(const [k,n] of list)known.set(k,n.split(' · ')[0])
  if(selected>=0&&!list.some(a=>a[0]===selected))list.push([selected,known.get(selected)+' · 已联系'])
  const key=JSON.stringify(list)
  if(signature!==key){
   signature=key
   menu.replaceChildren(new Option('真人房间',-1),...list.map(([k,n])=>new Option(n,k)))
   menu.value=String(selected)
  }
  const ps=JSON.stringify(m.plans)
  if(ps===lastPlans)return
  lastPlans=ps;plans.replaceChildren()
  for(const a of m.plans){
   const item=document.createElement('div'),desc=document.createElement('div')
   const yes=a.members.includes(self.id),here=a.arrived.includes(self.id)
   desc.textContent=a.name+' 邀约 · '+a.place+'　'+a.at+' · '+a.members.length+' 人参加'
   item.append(desc)
   if(!here)item.append(button(yes?'取消参加':'参加',()=>send({t:'rsvp',agent:a.k,yes:!yes,key:a.key})))
   item.append(button(here?'已赴约 ✓':'去'+a.place,()=>{if(!here){$('gate').value=a.i;send({t:'jump',i:a.i})}}))
   if(yes&&!here)item.append(a.due?'　正在等你':'　已预约')
   plans.append(item)
  }
 }
 function receive(m){
  if(m.t==='ready'){thinking=0;$('typing').textContent='';self=m.p;if(selected>=3)choose(-1);if(selected>=0&&selected<3)send({t:'inspect',agent:selected})}
  if(m.t==='world')refresh(m)
  if(m.t==='notice')line(m.text)
  if(m.t==='cancelThink'){thinking=0;$('typing').textContent=''}
  if(m.t==='thinking'){thinking++;$('typing').textContent=m.name+' 正在回复 '+m.to+'…'}
  if(m.t==='voice'){
   if(['本地模型','规则'].includes(m.via)&&--thinking<=0){thinking=0;$('typing').textContent=''}
   const node=document.createElement('div')
   node.append(button(m.name,()=>choose(m.agent)),document.createTextNode(' '+m.via+(m.to?' → '+m.to:'')+'　'+m.text))
   node.className='voice228';log.append(node);trim()
  }
  if(m.t==='bond'&&selected===m.agent){
   $('detail').textContent=m.rank+' · '+m.score+' ↗'
   $('bio').textContent=m.name+' / '+m.course+' · '+m.hobby
   $('mem').replaceChildren(...(m.items.length?m.items:['还没有共同记忆']).map(s=>{const div=document.createElement('div');div.textContent=s;return div}))
  }
 }
 function trim(){while(log.childElementCount>60)log.firstChild.remove();log.scrollTop=log.scrollHeight}
 function say(){
  const text=chat.value.trim()
  if(text)send(selected===-1?{t:'chat',text}:{t:'speak',agent:selected,text})
  chat.value='';chat.blur()
 }
 return {receive,trim,say}
}
