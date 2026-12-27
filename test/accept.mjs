import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {randomBytes} from 'node:crypto'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
import WebSocket from '../src/node_modules/ws/wrapper.mjs'
import {setTimeout as sleep} from 'node:timers/promises'
const dir=mkdtempSync(tmpdir()+'/campus-'),file=dir+'/world.sqlite',origin='http://127.0.0.1:18235'
let proc
async function start(){
 proc=spawn(process.execPath,[process.argv[2]||'dist/SJTU-v23.1-server.cjs'],{env:{...process.env,WORLD_DB:file,PORT:'18235'},stdio:['ignore','pipe','inherit']})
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
import {readFileSync,writeFileSync} from 'node:fs'
const results=[]
function check(id,what,actual,expected=true){
 console.log(id,what,actual===expected?'PASS':'FAIL')
 assert.deepEqual(actual,expected)
 results.push({id,what,expected,actual,result:'PASS'})
}
async function op(w,action,args={},deny=false){
 w.tell({t:'office',action,cid:1,...args})
 return w.next(deny?'officeError':'office')
}
const denied=async(...args)=>!!(await op(...args,true)).error
try{
 await start()
 const [a,b,c,d]=await Promise.all(['管理员','社长','学生甲','学生乙'].map(n=>auth(n)))
 check('F01','四名用户注册', [a,b,c,d].filter(i=>i.token).length,4)
 check('F02','重复账号拒绝',!!(await auth('社长')).error)
 check('F03','登录建立新会话',!!(await auth('社长','login')).token)
 check('S01','短口令拒绝',!!(await auth('朋友','register','abc')).error)
 let [r,l,x,y]=await Promise.all([a,b,c,d].map(i=>join(i.token)))
 const code=readFileSync(file+'.secret','utf8')
 check('F04','本机授予首位管理员',(await op(r,'claim',{code})).root)
 check('S02','初始授权不可重复使用',await denied(y,'claim',{code}))
 check('F05','创建社团',(await op(r,'create',{body:'摄影部'})).club.name,'摄影部')
 check('F06','更名',(await op(r,'rename',{body:'摄影社'})).club.name,'摄影社')
 check('S03','保留最后一名负责人',await denied(r,'remove',{id:r.p.id}))
 await op(r,'leader',{id:l.p.id})
 check('F07','任命负责人',(await op(l,'view')).club.role,'leader')
 await op(l,'member',{id:x.p.id})
 check('F08','添加成员',(await op(x,'view')).club.role,'member')
 check('S04','非成员不可读取社团',(await op(y,'view')).clubs.length,0)
 check('S05','成员不可发布',await denied(x,'publish',{body:'集合'}))
 check('S06','负责人不能授予负责人权限',await denied(l,'leader',{id:x.p.id}))
 const literal="O'Brien <b>集合</b>"
 check('F09','发布公告',(await op(l,'publish',{body:literal})).notices.length,1)
 check('S07','含引号正文参数化往返',(await op(x,'view')).notices[0].body,literal)
 check('S08','超长公告拒绝',await denied(l,'publish',{body:'文'.repeat(161)}))
 await op(r,'create',{body:'合唱团'})
 check('S09','跨社团编辑被拒',await denied(r,'edit',{cid:2,id:1,body:'排练'}))
 check('F10','更新公告',(await op(l,'edit',{id:1,body:'北门'})).notices[0].body,'北门')
 await op(l,'withdraw',{id:1})
 check('F11','撤下后成员不可见',(await op(x,'view')).notices.length,0)
 check('F12','归档无活动组织',(await op(r,'archive',{cid:2})).clubs.length,1)
 await op(l,'member',{id:y.p.id})
 ;[l,x,y]=await Promise.all([b,c,d].map(i=>join(i.token,'社团_1')))
 check('F13','社团专属房间',(await op(x,'view')).room,'社团_1')
 speak(l,'明天中午12点一起去七餐吧')
 const plan=(await x.next('world',m=>m.plans.some(p=>p.i===6))).plans.find(p=>p.i===6)
 const apply={event:plan.key,body:'课程冲突'}
 check('S10','未报名不能请假',await denied(x,'apply',apply))
 for(const w of [x,y])w.tell({t:'rsvp',agent:0,key:plan.key,yes:true})
 await l.next('world',m=>m.plans.some(p=>p.members.length===3))
 check('F14','报名后可选活动',(await op(x,'view')).events.length,1)
 const one=(await op(l,'apply',apply)).leaves[0]
 check('S11','禁止自批',await denied(l,'approve',{id:one.id}))
 await op(l,'cancel',{id:one.id})
 const {id,status}=(await op(x,'apply',apply)).leaves[0]
 check('F15','提交申请',status,'待审')
 check('S12','禁止重复提交',await denied(x,'apply',apply))
 check('S13','成员看不到他人事由',(await op(y,'view')).leaves.length,0)
 check('S14','成员不可审批他人申请',await denied(y,'approve',{id}))
 check('F16','申请人撤回',(await op(x,'cancel',{id})).leaves[0].status,'撤回')
 await op(x,'apply',apply)
 check('F17','负责人驳回',(await op(l,'reject',{id})).leaves.find(j=>j.id===id).status,'驳回')
 check('F18','驳回后重提',(await op(x,'apply',apply)).leaves[0].status,'待审')
 await op(l,'approve',{id})
 check('F19','申请人看到批准',(await op(x,'view')).leaves[0].status,'批准')
 check('S15','已批不能再驳回',await denied(l,'reject',{id}))
 check('S16','普通成员无审计记录',!('audit' in await op(y,'view')))
 const u=(await inspect(x)).score,v=(await inspect(y)).score
 await stop();jumpTime((1440+720+23-460)*20000);await start();await sleep(900)
 ;[r,l,x,y]=await Promise.all([a,b,c,d].map(i=>join(i.token,'社团_1')))
 check('F20','重启后批准状态保留',(await op(x,'view')).leaves[0].status,'批准')
 check('F21','获批缺席关系分变化',(await inspect(x)).score-u,0)
 check('F22','普通缺席关系分变化',(await inspect(y)).score-v,-2)
 const closed=once(y,'close')
 await op(l,'remove',{id:y.p.id})
 check('F23','移除成员断开专属房间',(await closed)[0],4005)
 const history=(await op(r,'view')).audit
 check('F24','审计包含审批允许和拒绝',['ok','deny'].every(k=>history.some(h=>h.action==='approve'&&h.result===k)))
 check('S17','审计不记事由和密码',![apply.body,password,code].some(s=>JSON.stringify(history).includes(s)))
 const out=once(l,'close');l.tell({t:'logout'})
 check('F25','退出断线',(await out)[0],4001)
 const reply=await fetch(origin+'/api/password',{method:'POST',headers:{origin,Cookie:cookies.get(c.token),'Content-Type':'application/json'},body:JSON.stringify({handle:c.token,password,next:password+'X'})})
 check('F26','修改密码',reply.status,200)
 check('F27','新密码重新登录',!!(await auth('学生甲','login',password+'X')).token)
 await stop()
 const db=new DatabaseSync(file)
 check('S18','退出后会话注销',db.prepare('select count(*) n from sessions where id=?').get(l.p.id).n,1)
 check('S19','密码变更清除旧会话',db.prepare('select count(*) n from sessions where id=?').get(x.p.id).n,1)
 assert.throws(()=>db.exec('UPDATE audit SET actor=NULL'),/append only/)
 assert.throws(()=>db.exec('DELETE FROM audit'),/retain/)
 check('S20','近期审计禁止改删',true)
 db.close()
 writeFileSync('../test/results.json',JSON.stringify({date:new Date(),node:process.version,results},null,2))
}finally{if(proc)await stop();rmSync(dir,{recursive:true,force:true})}
