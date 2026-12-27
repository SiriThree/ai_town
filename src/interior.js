import {buildHall,halls,meals} from './halls.js'
import {earn,profile} from './passport.js'
import {doors} from './atlas.js'
import {state,hm} from './students.js'
import {book,save,record} from './bonds.js'
import * as T from 'three'
const $=id=>document.getElementById(id)
export function indoor(c,canvas,api){
 let floor=0,walked=false
 let observer=null,seatedGuest=false
 let nearby=-1,room,id=0,yaw=0,pitch=0,drag=null,seated=false,step=0,chosen=0,time=0,wait=0,job=''
 const buttons=$('actions')
 const say=t=>$('task').textContent=t
 function menu(...rows){
  buttons.replaceChildren()
  for(const [label,fn] of rows){
   const el=document.createElement('button');el.textContent=label;el.onclick=fn;buttons.append(el)
  }
 }
 function note(text){
  book.log.unshift('我　'+$('clock').textContent+' · '+text);book.log.length=Math.min(40,book.log.length);save()
 }
 function view(x,y,z,a=0,p=-.062){
  c.position.set(x,y,z);yaw=a;pitch=p
 }
 function reset(){
  floor=0;job='';seated=false;room.dish.visible=false;view(0,1.69,id===0?7.5:7.24)
  if(id===6){
   say('数字设计实验室 · 选择工位，完成齿轮传动练习')
   menu(['登录工作站',()=>{
    seated=true;const [x,z]=room.seats[chosen%room.seats.length];view(x+.05,1.57,z+.46,0,-.25)
    say('主动轮 20 齿，从动轮 60 齿，传动比是多少？')
    menu(...['1/3','2','3'].map((v,i)=>[v,()=>{
     if(i!==2){say('再试一次 · 从动轮齿数除以主动轮齿数');return}
     earn('lab');api.advance(35);note('完成了机械设计实验');reset();say('实验完成 · 传动比 3，已记入成长档案')
    }]),['离开工位',reset])
   }],['走近投影',()=>{view(0,1.65,-5.9,0,.18);menu(['回到后排',reset])}])
  }else if(id===5){
   say('四人间 · 桌前学习或稍作休息')
   menu(['坐到书桌前',()=>{seated=true;view(-2.68,1.36,-4.83,Math.PI/2,-.18);say('整理课程笔记');menu(['复习 20 分钟',()=>{earn('revise');api.advance(20);note('在寝室复习了 20 分钟');reset();say('复习完成')}],['起身',reset])}],['午休 30 分钟',()=>{earn('rest');api.advance(30);note('在宿舍休息了 30 分钟');say('休息好了，准备出门吧')}])
  }else if(id===0){
   say('可选 '+room.seats.length+' 个朝前座位 · 选一处自习')
   menu(['去楼梯',()=>{view(9,1.69,7.92);say('按 W 沿楼梯上二层，原路下楼')}],['选座自习',()=>seat()],['看看书架',()=>{view(5.61,1.59,2,-1.25);menu(['回到过道',reset]);say('综合阅览区 · 书架') }])
  }else if((id===1||id===4||id===7)){
   say('套餐 12 元 · 模拟卡余额 '+profile().balance+' 元')
   menu(...meals.map((name,j)=>[name,()=>queue(j)]))
  }else{
   say('概率论 · 条件概率')
   menu(['入座听课',()=>seat()],['走近黑板',()=>{view(0,1.6,-4.12,0,.1);menu(['回到后排',reset])}])
  }
 }
 function seat(){
  const [x,z]=room.seats[chosen%room.seats.length]
  seated=true
  view(x,1.35,z,id===0?.86:(id===1||id===4||id===7)?0:Math.atan2(x,z+9.5),id===0?-.31:(id===1||id===4||id===7)?-.59:.13)
  if((id===1||id===4||id===7)){
   room.dish.position.set(x,0,z-.6);room.dish.visible=true
   say('已取餐 · '+meals[step]);menu(['刷卡用餐 · 12 元',()=>{if(!earn('meal',12)){reset();say('余额不足 · 下一天发放补助');return}note('在'+(id===1?'一餐':id===7?'七餐':'二餐')+'吃了'+meals[step]);reset();say('已归还餐盘 · 剩余 '+profile().balance+' 元')}],['换座',()=>{chosen++;seat()}])
  }else if(id===0){
   say('阅览席 '+String(chosen%room.seats.length+1).padStart(2,'0'))
   menu(['专注 25 分钟',()=>{earn('study');api.advance(25);note('在主图自习了 25 分钟');say('自习完成 · 校园时间已推进 25 分钟');menu(['离座',reset])}],['换座',()=>{chosen++;seat()}],['离座',reset])
  }else{
   say('随堂题 · P(B) = 0.5，P(A ∩ B) = 0.2，求 P(A | B)')
   menu(...['0.1','0.4','0.7'].map((v,i)=>[v,()=>{
    if(i===1){earn('lecture');say('答对了！0.2 ÷ 0.5 = 0.4');note('在'+(id===2?'中院':'东中院')+'完成条件概率练习');menu(['下课',reset])}
    else say('再试试 · 用交集概率 0.2 除以 P(B) = 0.5')
   }]),['离座',reset])
  }
 }
 function queue(j){
  step=j;wait=time;job='queue';seated=true
  menu(['取消排队',()=>{for(const [i,p] of room.actors.entries()){p.visible=true;p.position.set(-1.8+i*.17,0,-7.24+.74*i)}reset()}])
 }
 function open(k,walkIn=false){
  walked=walkIn||(!room&&api.onFoot()&&nearby===k)
  document.body.animate([{opacity:.48},{opacity:1}],{duration:310})
  if(!room)observer=state.following&&state.current?.day&&state.current.room===k?state.current:null
  const guest=k!==5&&observer?.room===k?observer:null
  seatedGuest=false
  $('guestInfo').hidden=!guest
  if(guest){
   record(guest,hm(api.minutes()),'一起进入'+halls[k],2)
   $('guestInfo').textContent=guest.name+' · 正在找座'
  }
  approach(null)
  if(room)room.dispose()
  else api.enter()
  id=k;chosen=0;time=0;drag=null
  room=buildHall(k,api.minutes(),guest)
  $('insideName').textContent=halls[k];$('place').textContent=halls[k]
  document.body.classList.add('indoors');$('rooms').hidden=true
  Array.from($('switches').children).forEach((b,j)=>b.classList.toggle('on',j===id))
  reset();api.dirty()
 }
 function exit(){
  room?.dispose();room=null;drag=null;document.body.classList.remove('indoors','clean')
  api.exit(doors[id][3],observer?.room===id?observer:null,walked?doors[id]:null);observer=null
 }
 function frame(dt,keys){
  time+=dt
  if(room.student&&room.student.move(time)&&!seatedGuest){
   seatedGuest=true
   $('guestInfo').textContent=observer.name+' · '+['正在自习','正在吃饭','正在听课','正在研讨','正在用餐','已回寝','正在实验','正在用餐'][id]+'　/　你的座位在旁边'
  }
  if(room.teacher){room.teacher.position.x=1.5+Math.sin(time*.8)*1.06;room.teacher.rotation.y=Math.PI+.44*Math.sin(time)}
  if(job==='queue'){
   const x=(step-1.5)*3.6,n=Math.min(3,(time-wait)/1.02)
   for(const [i,p] of room.actors.entries()){
    p.visible=i>=Math.floor(n)
    p.position.set(x,0,-7.12+.59*(i-n))
   }
   view(x+.48,1.73,-4.96-.51*n,.19,.1)
   say(meals[step]+' · 前面还有 '+(3-Math.floor(n))+' 人')
   if(n===3){job='ready';say('餐点已备好 · '+meals[step]);menu(['取餐找座',()=>{job='';seat()}])}
  }
  if(!seated){
   const f=(+keys.has('w')-keys.has('s'))*dt*2.86,r=(+keys.has('d')-keys.has('a'))*dt*2.86
   const clear=(x,z)=>Math.abs(x)<7.37&&Math.abs(z)<9.48&&!room.walls.some(([X,Z,w,d])=>Math.abs(x-X)<w&&Math.abs(z-Z)<d)
   const p=c.position,x=p.x-Math.sin(yaw)*f+Math.cos(yaw)*r,z=p.z-Math.cos(yaw)*f-Math.sin(yaw)*r
   if(!floor&&z>9.12&&Math.abs(x)<1.28&&z>p.z){
    const oldScene=room.scene
    queueMicrotask(()=>{if(room?.scene===oldScene)exit()})
   }
   if(id===0){
    const pass=(u,v)=>{
     if(Math.abs(v)>9.44||u>9.75||u< -7.4)return false
     if(u>=8.25)return true
     if(u>7.29)return p.x>=8.25?v>6.25||v< -7.28:floor?v< -7.28:v>6.25
     return floor?Math.abs(u)<1||Math.abs(u)>6.24||Math.abs(v)>7.3||Math.abs(v-Math.round(v/3)*3)>.94:clear(u,v)
    }
    if(pass(x,p.z))p.x=x
    if(pass(p.x,z))p.z=z
    const height=p.x>=8.25?T.MathUtils.clamp((6-p.z)*6.4/13,0,6.4):floor*6.4
    if(height>=6.4&&!floor){
     floor=1;say('二层 · 安静自习区')
     menu(['专注 40 分钟',()=>{earn('study');api.advance(40);note('二层专注学习');say('完成自习，已推进 40 分钟')}],['回楼梯',()=>view(9,8.09,-8,Math.PI)],['返回一层',reset])
    }else if(height===0&&floor){floor=0;reset();view(9,1.69,7,Math.PI/2)}
    p.y=height+1.69
   }else{
    if(clear(x,p.z))p.x=x
    if(clear(p.x,z))p.z=z
   }
  }
  c.rotation.set(pitch,yaw,0,'YXZ')
  c.fov=T.MathUtils.clamp(72/Math.sqrt(c.aspect),53,86);c.updateProjectionMatrix()
  return room.scene
 }
 canvas.addEventListener('pointerdown',e=>{if(room){drag=e.pointerId;canvas.setPointerCapture(drag)}})
 canvas.addEventListener('pointermove',e=>{if(room&&drag===e.pointerId){yaw-=e.movementX*.004;pitch=T.MathUtils.clamp(pitch-e.movementY*.004,-1.3,1.25)}})
 canvas.addEventListener('lostpointercapture',()=>drag=null)
 $('leaveHall').onclick=exit
 $('openHall').onclick=()=>{$('activityList').hidden=true;$('rooms').hidden=!$('rooms').hidden}
 for(let [j,name] of halls.entries()){
  for(let box of [$('rooms'),$('switches')]){
   const b=document.createElement('button');b.textContent=name;b.onclick=()=>open(j);box.append(b)
  }
 }
 function approach(point){
   const i=point?.room>=0?point.room:point?doors.findIndex(([x,z,r])=>Math.hypot(point.x-x,point.z-z)<r):-1
   if(i>=0&&api.onFoot()&&point?.room===undefined&&api.forward()&&Math.hypot(point.x-doors[i][0],point.z-doors[i][1])<1.64){
    queueMicrotask(()=>{if(!room)open(i,true)})
   }
   if(nearby!==i){
    nearby=i;$('door').hidden=i===-1
    $('door').textContent=i<0?'':'进入'+halls[i]+'　↵'
   }
 }
 $('door').onclick=()=>{if(nearby!==-1)open(nearby)}
 return {open,exit,frame,get id(){return id},approach,get nearby(){return nearby},get active(){return !!room}}
}
