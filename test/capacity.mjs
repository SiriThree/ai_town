import {local,sleep} from './local.mjs'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'
const report={start:new Date(),runtime:process.version,platform:process.platform+' '+process.arch,seconds:20,stages:[],targets:{p95ms:200,receipt:1,drops:0,roomLimit:12,serverLimit:80}}
const save=()=>writeFileSync(new URL('capacity.json',import.meta.url),JSON.stringify(report,null,2))
const s=await local(),accounts=[],clients=[],pending=new Map()
let drops=0,leaks=0,total=0,metrics=[],lat=[],world=0,count=0,timer
const pct=(list,k)=>list.slice().sort((a,b)=>a-b)[Math.ceil(list.length*k)-1]
const room=i=>'班级'+Math.floor(i/12)
function receive(m,w){
 if(m.t==='ready')w.base=m.p
 if(m.t==='world')world++
 if(m.t!=='chat')return
 const q=pending.get(m.text)
 if(!q)return
 if(q.room!==w.room){leaks++;return}
 if(q.seen.has(w))return
 q.seen.add(w);lat.push(+(performance.now()-q.start).toFixed(2))
}
s.p.on('message',v=>metrics.push(v))
try{
 for(let i=0;i<81;i++){
  if(i&&i%30===0)await sleep(61000)
  accounts.push(await s.account('同学'+i))
  if(accounts.length%10===0)console.log('registered',accounts.length)
 }
 timer=setInterval(()=>{for(const w of clients)if(w.readyState===1)w.tell({t:'move',x:w.base.x,z:w.base.z,yaw:Math.sin(performance.now()/1000),bike:false})},100)
 for(const n of [12,36,60,80]){
  for(let i=clients.length;i<n;i++){
   const w=await s.connect(accounts[i],room(i),receive);w.room=room(i)
   w.on('close',()=>drops++);clients.push(w)
  }
  if(n===12||n===80){
   const err=await s.connect(accounts[n],room(n===12?0:n)).then(w=>{w.close();return 'unexpected'},e=>e.message)
   console.log(n,err);if(n===12){report.thirteenth=err;assert.match(err,/4004/)}else{report.eightyFirst=err;assert.match(err,/503/)}
  }
  await sleep(1500)
  total=0;lat=[];metrics=[];world=0;pending.clear()
  const start=performance.now()
  for(let j=0;j<20;j++){
   clients.forEach((w,i)=>{
    const text=n+'-'+j+'-'+i
    if(w.readyState!==1)return
    pending.set(text,{start:performance.now(),room:w.room,seen:new Set()})
    total+=clients.filter(x=>x.room===w.room).length;w.tell({t:'chat',text});count++
   })
   await sleep(Math.max(1,start+(j+1)*1000-performance.now()))
  }
  const online=(await s.call('/health')).body.players
  const record={n,rooms:Math.ceil(n/12),online,sent:pending.size,expected:total,received:lat.length,p50:pct(lat,.5),p95:pct(lat,.95),p99:pct(lat,.99),max:pct(lat,1),rssMB:Math.max(...metrics.map(m=>m.rss)),cpuAvg:+(metrics.reduce((v,m)=>v+m.cpu,0)/metrics.length).toFixed(1),world,drops,leaks,metrics}
  record.pass=online===n&&pending.size===20*n&&lat.length===total&&!drops&&!leaks&&record.p95<=200&&world>0
  console.log(JSON.stringify({...record,metrics:undefined}));report.stages.push(record);save()
 }
 clearInterval(timer)
 for(const w of clients)w.close()
 await sleep(1800);report.after=(await s.call('/health')).body.players
 const w=await s.connect(accounts[80],'恢复');report.rejoin=!!w.player;w.close()
 report.end=new Date();save()
 assert(report.stages.every(x=>x.pass)&&report.after===0&&report.rejoin)
}finally{clearInterval(timer);await s.stop()}
