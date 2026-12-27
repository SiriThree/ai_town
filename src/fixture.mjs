import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {once} from 'node:events'
import WebSocket from 'ws'
import {setTimeout as sleep} from 'node:timers/promises'
const origin='http://127.0.0.1:'+(process.env.PORT||8230)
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
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
const secret=process.argv[2]||'campus23.sqlite.secret'
if(!existsSync(secret))throw Error('仅用于独立演示库，需在主机首次授权之前运行')
const accounts=['社务老师','校园摄影师','小林同学']
const [a,b,c]=await Promise.all(accounts.map(n=>auth(n)))
if(!a.token||!b.token||!c.token)throw Error('请用全新独立演示库')
const [r,l,x]=await Promise.all([a,b,c].map(n=>join(n.token)))
async function op(w,action,args={}){
 w.tell({t:'office',action,cid:1,...args});return w.next('office')
}
await op(r,'claim',{code:readFileSync(secret,'utf8')})
const cid=(await op(r,'create',{body:'校园摄影社'})).club.id
assert.equal(cid,1)
await op(r,'leader',{id:l.p.id})
await op(l,'member',{id:x.p.id})
await op(l,'publish',{body:'明天中午 12 点在七餐集合，一起拍摄校园午间的人流。请带好相机，无法参加的同学请在活动页请假。'})
await op(l,'publish',{body:'本周主题是「交大的光影」。每人选一张照片，周五在社团房间分享。'})
const s=await join(c.token,'社团_1')
speak(s,'明天中午12点一起去七餐吧')
const p=(await s.next('world',m=>m.plans.some(p=>p.i===6))).plans.find(p=>p.i===6)
await op(s,'apply',{event:p.key,body:'中午有实验课，申请本次活动请假。'})
writeFileSync(secret+'.demo','仅限隔离演示，禁止开放网络。账号依次为管理员、负责人、学生。\n'+accounts.join('、')+'\n随机演示口令 '+password+'\n',{flag:'wx',mode:0o600})
console.log('演示信息见 '+secret+'.demo')
for(const w of [r,l,s])w.close()
