import {recruit} from './project21.js'
import {thoughtPanel,thought} from './thinking.js'
import {remember,retrieve,role,generate} from './cognition.js'
import {intention,agent,booking,relations,cancel,accepted} from './agents.js'
import {journey} from './students.js'
import {elevation} from './road.js'
import {link,reply,record,book} from './bonds.js'
import {valid} from './navigation.js'
import * as T from 'three'
import {state,residents,visible,hm,places,identity,locate} from './students.js'
import {collision,s} from './core.js'
const $=id=>document.getElementById(id)
const ring=new T.Mesh(new T.RingGeometry(.55,.62,40),new T.MeshBasicMaterial({color:0xffdd81,side:T.DoubleSide}))
ring.rotation.x=-Math.PI/2;ring.visible=false;s.add(ring)
const events=['早餐','早课','午餐','午休','自习','办事','运动','晚餐','回寝']
export function social(cam,controls,canvas,api){
 state.rate=1
 $('speed').onclick=()=>{state.rate=state.rate===1?8:state.rate===8?30:1;$('speed').textContent='跟随速度 '+state.rate+'×'}
 let pointer=null,teleport=false,shown='',target=new T.Vector3(),lastYaw=0
 const V=(...v)=>new T.Vector3(...v)
 function close(){
  generation++
  state.together=false
  state.current=null;state.following=false;ring.visible=false;$('student').hidden=true
  controls.enabled=api.orbit()
  shown=''
 }
 function focus(a,follow=false){
  if(!a)return
  if(follow&&!api.orbit())api.leave()
  if(a!==state.current||!follow)state.together=false
  if(a!==state.current){$('line').textContent='';$('student').scrollTop=0}
  state.current=a;state.following=follow;controls.enabled=!follow&&api.orbit()
  $('student').hidden=false
  teleport=true;shown=''
  render()
 }
 function updateFollow(){
  let a=state.current
  if(!a)return
  const info=api.info()
  if(a.day)locate(a,info.minutes,info.t-state.offset)
  if(!state.following)return
  const next=V(a.x,1.19+elevation(a.x,a.z),a.z)
  const jump=teleport||target.distanceTo(next)>12
  if(jump){target.copy(next);lastYaw=a.yaw}
  else{
   target.lerp(next,1-Math.exp(-10*info.dt))
   lastYaw+=Math.atan2(Math.sin(a.yaw-lastYaw),Math.cos(a.yaw-lastYaw))*(1-Math.exp(-4*info.dt))
  }
  let d=6.3
  for(let u=.8;u<6.4;u+=.28){
   if(collision(target.x+Math.sin(lastYaw)*u,target.z+Math.cos(lastYaw)*u,.27,1.8)){d=Math.max(1.18,u-.5);break}
  }
  const eye=V(target.x+Math.sin(lastYaw)*d,elevation(a.x,a.z)+Math.min(3.16,1.6+d*.24),target.z+Math.cos(lastYaw)*d)
  if(jump)cam.position.copy(eye)
  else cam.position.lerp(eye,1-Math.exp(-9*info.dt))
  controls.target.copy(target);cam.lookAt(target);teleport=false
 }
 function render(){
  const a=state.current
  if(!a)return
  const isLocal=!!a.day
  if(!isLocal&&!visible.includes(a)&&!state.following){ring.visible=false}
  else{ring.visible=true;ring.position.set(a.x,.164+elevation(a.x,a.z),a.z)}
  const key=a.id+'-'+a.step+'-'+a.status+'-'+a.day?.[5]?.label+'-'+a.day?.[5]?.to+'-'+state.following+'-'+a.reason+a.energy+a.hunger+a.paired+a.day?.length+state.together+(link(a)?.score||0)
  if(key===shown)return
  shown=key
  const p=isLocal?a:identity(a.id+101)
  $('who').textContent=p.name
  $('bio').textContent=p.course+' · '+p.year+' · '+p.hobby
  $('where').textContent=isLocal?a.status:(a.R.ride?'骑行':'步行')+' · '+(a.R.label||'校园漫步')
  $('friend').textContent=isLocal?places[a.home]+'　同伴 '+a.peerName:(a.peer?'同行 · '+identity(a.peer.id+101).name:'过路同学 · 日程未展开')
  $('talk').hidden=!isLocal
  if(isLocal){
   $('insight').textContent=thought(a)?.reflection||a.goal
   const f=link(a)
   const plan=booking(a)
   $('relations').textContent=(relations(a)?'常遇见 · '+relations(a):'')+(plan?'　约定 '+hm(plan.minute)+' '+places[plan.to]:'')
   $('bookMeet').textContent=plan?'取消约定':'约晚自习'
   $('goMeet').hidden=!plan
   $('rapport').textContent=(a.paired?'正与'+a.peerName+'同行　':a.encounters?.length?'和室友同行过 '+a.encounters.length+' 段　':'')+(f?'熟悉度 '+f.score+' · '+f.events[0]:'初次见面')
   $('invite').textContent=state.together?'结束同行':a.inTransit?'一起去'+places[a.leg.to]:'约下一程同行'
  }
  $('thought').hidden=!isLocal
  if(isLocal){
   $('traits').textContent=a.trait+' · '+a.goal
   $('needs').textContent='精力 '+a.energy+'　饥饿 '+a.hunger+'　'+a.mood
   $('why').textContent=a.reason
   $('power').style.width=a.energy+'%'
   $('mealneed').style.width=a.hunger+'%'
   $('who').style.borderLeft='5px solid #'+a.fabric.getHexString()
   $('who').style.paddingLeft='9px'
  }
  $('follow').textContent=state.following?'停止跟随':'跟随'
  $('arrive').hidden=!isLocal||a.step===0
  if(isLocal&&a.step)$('arrive').textContent=a.inTransit?'看抵达':'看出发'
  $('agenda').replaceChildren()
  if(isLocal){
   for(let i=1;i<a.day.length;i++){
    let leg=a.day[i],el=document.createElement('button')
    el.className=i===a.step?'selected':''
    el.title=leg.label+' · '+places[leg.to]
    el.textContent=hm(leg.m)+' '+(i>=5||i===2?leg.label:events[i-1])
    el.onclick=()=>{api.clock(leg.m);state.offset=api.info().t;state.last=leg.m;focus(a,true);el.blur()}
    $('agenda').append(el)
   }
  }
 }
 function choose(){
  const info=api.info(),dir=cam.getWorldDirection(V())
  let best=Infinity,student
  for(const a of residents){
   if(!a.outside)continue
   let w=V(a.x,.91,a.z).sub(cam.position),d=w.length(),score=d+22*(1-w.normalize().dot(dir))
   if(score<best){student=a;best=score}
  }
  if(!student||best>125){student=residents[0];api.clock(435)}
  api.enable();focus(student,true)
 }
 $('arrive').onclick=()=>{
  const a=state.current,h=a?.leg
  if(!h||!h.length)return
  const m=h.m+(a.inTransit?Math.ceil((h.length/h.speed+1)/60):0)
  api.clock(m);state.offset=api.info().t;state.last=m;focus(a,true)
 }
 $('meet').onclick=choose
 $('nextStudent').onclick=()=>{
  let a=state.current
  if(!a)return
  const list=residents.filter(q=>q.outside)
  const next=list[(list.indexOf(a)+1)%list.length]||residents[0]
  focus(next,true)
 }
 $('follow').onclick=()=>{
  const a=state.current
  if(!a)return
  if(!a.day&&!visible.includes(a)){choose();return}
  focus(a,!state.following)
 }
 $('closeStudent').onclick=close
 canvas.addEventListener('pointerdown',e=>pointer=[e.clientX,e.clientY])
 canvas.addEventListener('pointerup',e=>{
  if(document.body.classList.contains("indoors")||!pointer||Math.hypot(pointer[0]-e.clientX,pointer[1]-e.clientY)>6)return
  pointer=null
  const box=canvas.getBoundingClientRect(),v=V()
  let best=Infinity,pick
  for(let a of visible){
   v.set(a.x,.97,a.z)
   const d=v.distanceTo(cam.position)
   v.project(cam)
   if(v.z>1||v.z<0||d>120)continue
   const x=(v.x+1)*box.width*.5+box.left,y=(1-v.y)*box.height*.5+box.top
   const size=box.height/Math.tan(cam.fov*Math.PI/360)/d*.5
   const hit=Math.hypot((x-e.clientX)/Math.max(9,size*.48),(y-e.clientY)/Math.max(12,size))
   if(hit<1.18&&hit<best){pick=a;best=hit}
  }
  if(pick)focus(pick,state.following)
 })
 thoughtPanel(residents,places,state,()=>api.info().minutes,a=>{locate(a,api.info().minutes,0);shown='';render()})
 const clock=()=>hm(api.info().minutes)
 document.querySelectorAll('#topics button').forEach((b,j)=>b.onclick=()=>{
   const a=state.current
   generation++;$('line').textContent=reply(a,j,clock(),places)
   a.greetUntil=api.info().t+2;shown='';render()
 })
 let generateOn=false,generation=0
 $('aiMode').onclick=()=>{
  generateOn=!generateOn;generation++
  $('aiMode').setAttribute('aria-pressed',generateOn)
  $('aiMode').textContent='本机生成对话 · '+(generateOn?'开':'关')
  $('line').textContent=generateOn?'只在本机运行。输入自由话题，已知指令仍由日程系统处理。':'已切换到离线规则对话。'
 }
 async function speak(text){
   if(!text)return
   const ticket=++generation
   const a=state.current
   const now=api.info().minutes
   const action=intention(text).action
   const past=retrieve(a,text)[0]
   if(/一起做科研|科研搭档/.test(text)){
    const reply=recruit(a);remember(a,now,text,reply);$('line').textContent=reply
   }else if(action==='recall'&&past){
    $('line').textContent='第 '+past.day+' 天 '+past.when+'，你说「'+past.text+'」，我说「'+past.answer+'」。'
   }else if(generateOn&&action==='help'){
    $('line').textContent='正在本机思考…'
    try{
     const answer=await generate(role(a,now,places,text),text)
     if(ticket!==generation||a!==state.current)return
     $('line').textContent=answer
     remember(a,now,text,answer)
    }catch{
     if(ticket!==generation||a!==state.current)return
     $('line').textContent='本机模型未响应。可在源码目录运行 bash start-local.sh。'+agent(a,text,now,journey,places)
    }
   }else {
    const answer=agent(a,text,now,journey,places)
    $('line').textContent=answer
    if(action==='chat')remember(a,now,text,answer)
   }
   locate(a,now,api.info().t-state.offset);shown='';render()
   $('line').scrollIntoView({block:'nearest'})
 }
 $('words').onsubmit=e=>{e.preventDefault();speak($('ask').value.trim());$('ask').value='';$('ask').blur()}
 $('bookMeet').onclick=()=>speak(booking(state.current)?'取消':'晚上20:00 一起去'+(state.current.east?'主图':'中院'))
 $('goMeet').onclick=()=>{
  const a=state.current,plan=booking(a)
  if(!plan)return
  api.clock(plan.depart);state.last=plan.depart;state.offset=api.info().t
  locate(a,plan.depart,0);focus(a,true);$('student').scrollTop=0
 }
 $('invite').onclick=()=>{
   let a=state.current
   if(state.together){state.together=false;$('line').textContent='回头见，'+book.name+'！';return}
   if(!a.inTransit){
    const n=a.day[a.step+1]
    if(!n){$('line').textContent='今晚先休息吧，点早餐就能约明早了。';return}
    api.clock(n.m);state.last=n.m;state.offset=api.info().t;locate(a,n.m,0)
   }
   focus(a,true);state.together=a.step
   record(a,clock(),'一起去'+places[a.leg.to],4)
   $('line').textContent='走吧，'+book.name+'！咱们去'+places[a.leg.to]+'。'
   render()
 }
 function companion(actor){
   if(!state.together)return
   const a=state.current
   if(!a||!a.inTransit||a.step!==state.together){
    if(a&&a.step===state.together){record(a,clock(),'一起抵达'+places[a.leg.to],3);$('line').textContent='到啦，谢谢你陪我走这一段。'}
    state.together=false;return
   }
   const side=a.index%2?-1:1
   const dx=Math.cos(a.yaw)*side,dz=-Math.sin(a.yaw)*side
   let x=a.x+dx,z=a.z+dz
   if(!valid(x,z)||!valid(a.x+dx*.5,a.z+dz*.5)){x=a.x+Math.sin(a.yaw);z=a.z+Math.cos(a.yaw)}
   actor.position.set(x,.105+elevation(x,z),z);actor.visible=true;actor.rotation.y=a.yaw
   actor.userData.motion(a.phase)
 }
 return {companion,visit:a=>{api.enable();focus(a,true)},close,render,updateFollow,choose}
}
