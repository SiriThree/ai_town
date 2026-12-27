import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {randomBytes} from 'node:crypto'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
import WebSocket from 'ws'
import {setTimeout as sleep} from 'node:timers/promises'
import {gates} from './landmarks22.js'
import {clear} from './world22.js'
const dir=mkdtempSync(tmpdir()+'/campus-'),file=dir+'/world.sqlite',origin='http://127.0.0.1:18226'
let proc
async function start(){
 proc=spawn(process.execPath,[process.argv[2]||'dist/SJTU-v23.1-server.cjs'],{env:{...process.env,WORLD_DB:file,PORT:'18226'},stdio:['ignore','pipe','inherit']})
 await once(proc.stdout,'data')
}
async function stop(){const done=once(proc,'exit');proc.kill('SIGTERM');await done;proc=null}
const cookies=new Map(),password='a1'+randomBytes(12).toString('hex')
async function auth(account,action='register',pass=password){
 const r=await fetch(origin+'/api/'+action,{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({account,name:account,password:pass,color:3})})
 const body=await r.json()
 if(body.token)cookies.set(body.token,r.headers.get('set-cookie').split(';')[0])
 return body
}
async function join(token,room='东门'){
 const w=new WebSocket(origin.replace('http:','ws:')+'/live',{origin,headers:{Cookie:cookies.get(token)}})
 w.log=[];w.on('message',m=>w.log.push(JSON.parse(m)))
 w.tell=m=>w.send(JSON.stringify(m))
 w.next=async(t,fn=()=>true)=>{
  for(let i=0;i<650;i++){const j=w.log.findIndex(m=>m.t===t&&fn(m));if(j>=0)return w.log.splice(j,1)[0];await sleep(20)}
  throw Error('Timeout '+t)
 }
 await once(w,'open');w.tell({t:'join',token,room});w.p=(await w.next('ready')).p;return w
}
const speak=(w,text,agent=0)=>w.tell({t:'speak',agent,text})
const inspect=async(w,agent=0)=>{w.log=w.log.filter(m=>m.t!=='bond');w.tell({t:'inspect',agent});return w.next('bond',m=>m.agent===agent)}
const jumpTime=ms=>{const db=new DatabaseSync(file);db.prepare('UPDATE campus SET stamp=stamp-?').run(ms);db.close()}
try{
 await start()
 const [a,b,c]=await Promise.all(['小王','小李','小张'].map(n=>auth(n)))
 let x=await join(a.token),y=await join(b.token),z=await join(c.token,'另一个房间')
 speak(x,'我喜欢摄影');speak(y,'我喜欢打篮球')
 for(const w of [x,y]){
  await w.next('voice',m=>m.to?.startsWith('小王')&&m.text.includes('摄影'))
  await w.next('voice',m=>m.to?.startsWith('小李')&&m.text.includes('篮球'))
 }
 assert(!z.log.some(m=>m.text?.includes('摄影')))
 assert.equal((await inspect(x,1)).items.length,0)
 await sleep(600)
 speak(x,'在交大，怎么拍出好看的照片？');speak(y,'篮球训练后你一般做什么？')
 const model=async(w,name)=>w.next('voice',m=>m.to?.startsWith(name)&&['规则','本地模型'].includes(m.via))
 for(const name of ['小王','小李']){
  const left=await model(x,name),right=await model(y,name)
  assert.deepEqual(left,right)
  if(process.env.REQUIRE_MODEL)assert.equal(left.via,'本地模型')
  console.log('PASS shared reply',name,left.via,left.text.slice(0,45))
 }
 await sleep(650)
 speak(x,'明天中午12点一起去七餐吧')
 const plan=(await y.next('world',m=>m.plans.some(p=>p.i===6))).plans.find(p=>p.i===6)
 assert.equal(plan.at,'D2 12:00')
 y.tell({t:'rsvp',agent:0,key:plan.key,yes:true})
 await y.next('world',m=>m.plans.some(p=>p.members.length===2))
 const d=(await inspect(x)).score,e=(await inspect(y)).score
 await stop()
 jumpTime((1440+720-460)*20000)
 await start()
 x=await join(a.token);y=await join(b.token)
 await x.next('world',m=>m.plans.some(p=>p.members.length===2&&p.due)&&m.friends[0].place===6)
 speak(x,'你还记得我喜欢什么吗？');speak(y,'你还记得我喜欢什么吗？')
 await y.next('voice',m=>m.to?.startsWith('小王')&&m.text.includes('摄影')&&!m.text.includes('篮球'))
 await x.next('voice',m=>m.to?.startsWith('小李')&&m.text.includes('篮球')&&!m.text.includes('摄影'))
 console.log('PASS identity, isolated memories, persisted invitation and recall')
 x.tell({t:'jump',i:6})
 await y.next('voice',m=>m.text.includes('看到你啦'))
 assert.equal((await inspect(x)).score,d+6)
 await stop();jumpTime(23*20000);await start();await sleep(800)
 y=await join(b.token);assert.equal((await inspect(y)).score,e-2)
 const privateRoom=await join(a.token,'新房间')
 assert.equal((await inspect(privateRoom)).items.length,0)
 y.tell({t:'forget',agent:0});await y.next('bond',m=>m.items.length===0&&m.score===0)
 console.log('PASS arrival, offline absence, room isolation, forgetting')
}finally{if(proc)await stop();rmSync(dir,{recursive:true,force:true})}
