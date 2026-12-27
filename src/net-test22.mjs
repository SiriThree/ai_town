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
const dir=mkdtempSync(tmpdir()+'/campus-'),file=dir+'/world.sqlite',origin='http://127.0.0.1:18230'
let proc
async function start(){
 proc=spawn(process.execPath,[process.argv[2]||'dist/SJTU-v23.1-server.cjs'],{env:{...process.env,WORLD_DB:file,PORT:'18230'},stdio:['ignore','pipe','inherit']})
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
  for(let i=0;i<150;i++){const j=w.log.findIndex(m=>m.t===t&&fn(m));if(j>=0)return w.log.splice(j,1)[0];await sleep(20)}
  throw Error('Timeout '+t)
 }
 await once(w,'open');w.tell({t:'join',token,room});w.p=(await w.next('ready')).p;return w
}
try{
 for(const [,x,z] of gates)assert(clear({x,z},x,z))
 await start()
 const a=await auth('小王'),b=await auth('小李'),c=await auth('小张')
 assert(a.token&&b.token&&c.token);assert((await auth('小王')).error);assert((await auth('小王','login','123456789')).error)
 const x=await join(a.token),y=await join(b.token),z=await join(c.token,'另一间')
 assert.equal((await z.next('roster')).players.length,1)
 await y.next('roster',m=>m.players.length===2)
 const wx=await x.next('world'),wy=await y.next('world',m=>m.stamp===wx.stamp||m.stamp>wx.stamp)
 const shared=wx.stamp===wy.stamp?wx:await x.next('world',m=>m.stamp===wy.stamp)
 assert.deepEqual(shared.guide,wy.guide);assert.equal(wy.total,504)
 x.tell({t:'move',x:0,z:18.5,yaw:1,bike:true});x.tell({t:'wave'})
 await y.next('roster',m=>m.players.some(p=>p.id===x.p.id&&p.bike&&p.wave&&p.z===18.5))
 x.tell({t:'chat',text:'一起去主图'});assert.equal((await y.next('chat')).text,'一起去主图')
 x.tell({t:'move',x:150,z:-200,yaw:0,bike:false});assert.equal((await x.next('reset')).p.z,18.5)
 assert(!z.log.some(m=>m.t==='chat'))
 console.log('PASS identity, room isolation, movement, wave, chat, speed validation, shared clock + guide')
 x.tell({t:'jump',i:2});y.tell({t:'jump',i:2})
 await x.next('reset');await y.next('reset')
 const atLib=await x.next('world',m=>m.stamp>wy.stamp&&m.actors.length>0)
 const peer=await y.next('world',m=>m.stamp===atLib.stamp&&m.actors.length>0)
 assert(atLib.actors.every(a=>peer.actors.some(b=>b[0]===a[0]&&JSON.stringify(a)===JSON.stringify(b))||Math.hypot(a[1]+12,a[2]+1048)>191))
 console.log('PASS identical student snapshots at library',peer.actors.length)
 const replaced=once(x,'close')
 const twin=await join(a.token);assert.equal((await replaced)[0],4009)
 assert.equal(twin.p.z,-1048)
 twin.close();y.close();z.close();await sleep(750);await stop()
 const db=new DatabaseSync(file),row=db.prepare('SELECT * FROM campus').get()
 assert(row.stamp>peer.stamp)
 db.prepare('UPDATE campus SET stamp=stamp-86400000').run();db.close()
 await start()
 const again=await join((await auth('小王','login')).token)
 assert.equal(again.p.z,-1048);assert.equal(again.p.color,3)
 const w=await again.next('world')
 assert.equal(w.day,peer.day+3);assert(w.minute>=peer.minute)
 again.tell({t:'logout'});await once(again,'close')
 console.log('PASS replacement, empty world ticking, restart, pose + profile, 24h downtime → 3 campus days')
}finally{if(proc)await stop();rmSync(dir,{recursive:true,force:true})}
