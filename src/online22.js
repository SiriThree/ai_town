import {desk} from './desk.js'
import {circle} from './circle228.js'
import * as T from 'three'
import {pick,gates,names,palette,roomPattern} from './landmarks22.js'
import {makeBike,makeWalker} from './cast.js'
import {a,take} from './core.js'
import {state,hm,residents} from './students.js'
const el=id=>document.getElementById(id)
function avatar(p){
 const saved=take(),color=parseInt(palette[p.color].slice(1),16)
 const obj=p.bike?makeBike(1,1,color):makeWalker(0,1,color)
 a.push(...saved)
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96
 const ctx=canvas.getContext('2d'),label=(p.id>0?'':'AI · ')+p.name+(p.id>0?' #'+p.id:'')
 ctx.font='bold 41px sans-serif';ctx.textAlign='center'
 const width=Math.min(508,ctx.measureText(label).width+60)
 ctx.fillStyle=p.id>0?'#132f3bed':'#236655ee';ctx.beginPath();ctx.roundRect(256-width/2,6,width,82,40);ctx.fill()
 ctx.fillStyle='#fff';ctx.fillText(label,256,62,454)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const badge=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,toneMapped:false}))
 badge.position.y=2.24;badge.scale.set(2.7,.51,1);obj.add(badge)
 obj.position.set(p.x,0,p.z);obj.rotation.y=p.yaw
 return {obj,badge,bike:p.bike,d:0,dispose(){obj.removeFromParent();map.dispose();obj.traverse(v=>{if(!v.isSprite)v.geometry?.dispose();v.material?.dispose();if(v.isInstancedMesh)v.dispose()})}}
}
export function online(api){
 const query=new URLSearchParams(location.search)
 el('online22').onclick=()=>location.href=(location.protocol==='file:'?'http://127.0.0.1:8230/':'/')+'?online=1'
 if(!query.has('online'))return
 document.body.classList.add('multi')
 const $=id=>el('m22'+id), form=$('auth'),hud=$('hud'),room=$('room'),note=$('note'),chat=$('chat')
 room.value=query.get('room')||'思源'
 for(const [i,n] of names.entries())$('color').add(new Option(n,i))
 for(const [i,[n]] of gates.entries())$('gate').add(new Option(n,i))
 let token=sessionStorage.getItem('campus22'),socket,self,world,stamp=0,roster=[],ready=false,entered=false,retry=0,last=0,lastPose='',prevSky='',register=true
 const models=new Map(),npcs=new Map()
 const send=m=>{if(socket?.readyState===1)socket.send(JSON.stringify(m))}
 const portal=desk(send,()=>token,api.clear)
 const social=circle($,send,line,chat)
 function line(text){
  const node=document.createElement('div');node.textContent=text
  $('log').append(node);social.trim()
  $('log').scrollTop=$('log').scrollHeight
 }
 function toggle(){
  $('profile').hidden=!register;$('name').required=register
  $('submit').textContent=register?'注册并进入　→':'登录并进入　→'
  $('toggle').textContent=register?'已有账号 · 登录':'创建新账号'
  $('pass').autocomplete=register?'new-password':'current-password'
 }
 $('toggle').onclick=()=>{register=!register;toggle()};toggle()
 form.onsubmit=async e=>{
  e.preventDefault()
  if(!roomPattern.test(room.value))return note.textContent='房间名请用中英文、数字、_ 或 -'
  $('submit').disabled=true;note.textContent='正在连接世界…'
  try{
   const res=await fetch('/api/'+(register?'register':'login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({account:$('account').value,password:$('pass').value,name:$('name').value,color:+$('color').value})})
   const data=await res.json()
   if(!res.ok)throw Error(data.error)
   token=data.token;sessionStorage.setItem('campus22',token);$('pass').value='';connect()
  }catch(err){note.textContent=err.message;$('submit').disabled=false}
 }
 function connect(){
  note.textContent='正在进入 '+room.value
  const ws=socket=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/live')
  ws.onopen=()=>send({t:'join',token,room:room.value})
  ws.onclose=e=>{
   ready=false;api.clear();el('close23').click()
   if(e.code===4005){location.replace('/?online=1&room=思源');return}
   const reason={4001:'请重新登录',4003:'房间名称无效',4004:'房间已满，请更换房间',4009:'账号已在另一页面登录'}[e.code]
   if(reason){
    sessionStorage.removeItem('campus22')
    if(entered){sessionStorage.setItem('reason22',reason);location.reload();return}
    note.textContent=reason;register=false;toggle();$('submit').disabled=false;return
   }
   note.textContent=$('status').textContent='连接中断 · 正在重连'
   setTimeout(connect,Math.min(8000,800*2**retry++))
  }
  ws.onmessage=e=>{
   const m=JSON.parse(e.data);social.receive(m);portal(m)
   if(m.t==='ready'){
    ready=true;retry=0;self=m.p;roster=[self];lastPose=''
    if(!entered){entered=true;el('begin').click();form.hidden=true;hud.hidden=false}
    api.reset(self);$('status').textContent=m.room+' · 在线'
    history.replaceState(null,'','/?online=1&room='+encodeURIComponent(m.room))
    line('已进入 '+m.room+' · '+self.name+' #'+self.id)
   }
   if(m.t==='reset'){api.reset(m.p);lastPose=''}
   if(m.t==='roster'){
    roster=m.players
    $('status').textContent=room.value+'　·　'+roster.length+' 人在线'
    $('peers').textContent=roster.map(p=>p.name+' #'+p.id+(p.wave?' 挥手':'')).join('　')
   }
   if(m.t==='chat')line(m.name+' #'+m.id+(m.target?' → '+m.target:'')+'　'+m.text)
   if(m.t==='world'){
    world=m;stamp=performance.now()
    $('time').textContent='D'+m.day+'　'+hm(m.minute)+'　·　'+m.outside+' / '+m.total+' 名 AI 在室外'
    const present=new Set()
    state.shared=m.actors.filter(row=>Array.isArray(row)&&pick(residents,row[0])).map(([index,x,z,yaw,ride,skin,phase,velocity,lean,scale,status])=>{
     const resident=pick(residents,index)
     const q=npcs.get(index)||{index,x,z,phase,day:true,fabric:resident.fabric,tint:resident.tint}
     Object.assign(q,{tx:x,tz:z,yaw,R:{ride},skin,target:phase,velocity,lean,scale,status})
     present.add(index);npcs.set(index,q);return q
    })
    for(const k of npcs.keys())if(!present.has(k))npcs.delete(k)
   }
  }
 }
 $('quit').onclick=()=>{
  sessionStorage.removeItem('campus22');sessionStorage.removeItem('reason22')
  socket.onclose=null
  if(ready)send({t:'logout'})
  location.replace('/')
 }
 $('go').onclick=()=>send({t:'jump',i:+$('gate').value})
 $('bike').onclick=()=>{if(ready)api.bike()}
 $('wave').onclick=()=>send({t:'wave'})
 $('view').onclick=()=>api.view()
 $('say').onsubmit=e=>{e.preventDefault();if(ready&&chat.value.trim()){social.say()}}
 addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return
  e.stopImmediatePropagation()
  if(!el('office23').hidden){if(e.key==='Escape')el('close23').click();return}
  if(!ready||e.target.matches('input,select')){if(e.key==='Escape')e.target.blur();return}
  const k=e.key.toLowerCase()
  if(['w','a','s','d','shift'].includes(k)){api.key(k);e.preventDefault()}
  else if(!e.repeat){
   if(k==='enter'){e.preventDefault();chat.focus()}
   if(k==='b')api.bike()
   if(k==='v')api.view()
   if(k==='h')$('wave').click()
  }
 },true)
 hud.onfocusin=()=>api.clear()
 if(token)connect()
 else if(sessionStorage.getItem('reason22')){note.textContent=sessionStorage.getItem('reason22');sessionStorage.removeItem('reason22');register=false;toggle()}
 return function tick(dt){
  if(!ready||!world)return
  const now=performance.now(),pose=api.pose(),sky=world.season+'-'+world.weather
  api.time((world.minute+Math.min(now-stamp,1200)*world.rate/60000)%1440)
  if(prevSky!==sky){api.sky(world.season,world.weather);prevSky=sky}
  $('bike').textContent=pose.bike?'下车 B':'骑行 B'
  if(now-last>=90){
   last=now;const next=JSON.stringify(pose)
   if(next!==lastPose){send({t:'move',...pose});lastPose=next}
  }
  for(const q of npcs.values()){
   const f=Math.hypot(q.x-q.tx,q.z-q.tz)>5?1:1-Math.exp(-dt*6)
   q.x+=(q.tx-q.x)*f;q.z+=(q.tz-q.z)*f;q.phase+=(q.target-q.phase)*f
  }
  const seen=new Set()
  for(const p of [...roster,...world.friends]){
   const mine=p.id===self.id,target=mine?pose:p
   if(Math.hypot(target.x-pose.x,target.z-pose.z)>165)continue
   seen.add(p.id)
   let model=models.get(p.id)
   if(!model||model.bike!==target.bike){model?.dispose();model=avatar({...p,...target});models.set(p.id,model)}
   const {obj}=model,pos=obj.position,dx=target.x-pos.x,dz=target.z-pos.z,d=Math.hypot(dx,dz)
   const f=mine||d>5?1:1-Math.exp(-dt*(p.id?13:5))
   pos.x+=dx*f;pos.z+=dz*f;pos.y=api.height(pos.x,pos.z)+.064
   const angle=target.yaw-obj.rotation.y
   obj.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*f
   model.badge.visible=!mine;model.d+=d*f;obj.visible=!mine||!pose.first
   obj.userData.motion(target.bike?model.d:p.wave?now*.006:d<.003?now*.001:model.d*4.65,p.wave?5:d<.003?6:0)
  }
  for(const [id,m] of models)if(!seen.has(id)){m.dispose();models.delete(id)}
 }
}
