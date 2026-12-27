import {socialWorld} from './social228.js'
import {createServer} from 'node:http'
import {createServer as secureServer} from 'node:https'
import {readAsset,prepareDb,writeClaim,clearClaim} from './storage23.mjs'
import {office} from './office.mjs'
process.umask(0o077)
import {DatabaseSync} from 'node:sqlite'
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {networkInterfaces} from 'node:os'
import {dirname,resolve} from 'node:path'
import {isIPv4} from 'node:net'
import {WebSocketServer} from 'ws'
import {simulation,clear} from './world22.js'
import {gateAt,pick,palette,roomPattern} from './landmarks22.js'
const root=dirname(resolve(process.argv[1])), port=Number(process.env.PORT||8230),lan=process.argv.includes('--lan')
const page=readAsset(resolve(root,'SJTU-v23.1.html'),'page')
const dbFile=prepareDb(process.env.WORLD_DB||resolve(root,'campus23.sqlite'))
const db=new DatabaseSync(dbFile)

db.exec(`PRAGMA journal_mode=WAL;PRAGMA busy_timeout=3000;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,account TEXT UNIQUE,salt TEXT,key BLOB,name TEXT,color INTEGER);
CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,id INTEGER,expiry INTEGER);
CREATE TABLE IF NOT EXISTS poses(id INTEGER,room TEXT,data TEXT,PRIMARY KEY(id,room));`)
const sql=s=>db.prepare(s),world=simulation(db)
world.save()
const hash=t=>createHash('sha256').update(t).digest('hex')
const derive=promisify(scrypt),attempts=new Map(),live=new Map()
const tls=!!process.env.TLS_CERT,scheme=tls?'https':'http'
if((lan||process.env.PRODUCTION==='1')&&!tls)throw Error('局域网和正式模式必须配置 TLS_CERT、TLS_KEY')
const hosts=new Set(['127.0.0.1','localhost',...(lan?Object.values(networkInterfaces()).flat().filter(v=>v.family==='IPv4').map(v=>v.address):[]),...(process.env.CAMPUS_HOSTS||'').split(',').filter(Boolean)].map(n=>n+':'+port))
const allowed=req=>hosts.has(req.headers.host)&&req.headers.origin===scheme+'://'+req.headers.host
const nonceHash=createHash('sha256').update(page.toString().split('<script>')[1].split('</script>')[0].replaceAll('\r\n','\n')).digest('base64')
const locks=new Set()
const authCookie=(req,h)=>typeof h==='string'&&/^[0-9a-f]{24}$/.test(h)?(req.headers.cookie||'').split('; ').find(v=>v.startsWith('sj'+h+'='))?.slice(27):null
const handler=async(req,res)=>{
 res.setHeader('Content-Security-Policy',`default-src 'self'; script-src 'sha256-${nonceHash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' ${tls?'wss':'ws'}://${hosts.has(req.headers.host)?req.headers.host:'localhost'}; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`)
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Referrer-Policy','no-referrer')
 if(tls)res.setHeader('Strict-Transport-Security','max-age=31536000')
 let held

 const reply=(status,msg)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(msg))}
 try{
 if(!hosts.has(req.headers.host))return reply(403,{error:'Host'})
 const path=req.url.split('?')[0]
 if(req.method==='GET'&&path==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});return res.end(page)}
 if(req.method==='GET'&&path==='/health')return reply(200,{version:'0.23.1',players:live.size,lan})
 if(req.method!=='POST'||!allowed(req)||!req.headers['content-type']?.startsWith('application/json')||!['/api/register','/api/login','/api/password'].includes(path))return reply(403,{error:'请求无效'})
 const ip=req.socket.remoteAddress
 attempts.set(ip,(attempts.get(ip)||0)+1)
 if(attempts.get(ip)>30)return reply(429,{error:'尝试过于频繁，请稍后重试'})
 let raw='';req.setEncoding('utf8')
 for await(const chunk of req){raw+=chunk;if(raw.length>2048)return reply(413,{error:'输入太长'})}
 const input=JSON.parse(raw)
 const {password,name,color}=input
 let account=input.account,changing=path==='/api/password'
 if(changing){
  const h=hash(authCookie(req,input.handle)||'')
  account=sql('SELECT account FROM users JOIN sessions ON sessions.id=users.id WHERE hash=? AND expiry>?').get(h,Date.now())?.account
  if(!account)return reply(401,{error:'会话过期'})
 }

 if(typeof account!=='string'||!roomPattern.test(account)||typeof password!=='string'||password.length<8||password.length>100)return reply(400,{error:'账号限 1–18 位中英文、数字、_ 或 -，口令限 8–100 位'})
 const key=account.toLowerCase()
 if(locks.has(key))return reply(429,{error:'请稍候再试'})
 held=key;locks.add(key)
 const fail=sql('SELECT n,until FROM failures WHERE account=?').get(key)
 if(fail?.until>Date.now()){school.audit(null,ip,'login','','locked');return reply(429,{error:'账号暂时锁定'})}
 let user=sql('SELECT * FROM users WHERE account=?').get(key)
 if(path.endsWith('register')){
  if(!/[a-zA-Z]/.test(password)||!/[0-9]/.test(password))return reply(400,{error:'口令至少含一个英文字母和一个数字'})
  if(typeof name!=='string'||!roomPattern.test(name)||name.length>10||!pick(palette,color))return reply(400,{error:'请填写 1–10 位昵称和衣色'})
  const salt=randomBytes(16).toString('hex')
  const result=sql('INSERT OR IGNORE INTO users(account,salt,key,name,color) VALUES(?,?,?,?,?)').run(key,salt,await derive(password,salt,64),name,color)
  if(!result.changes)return reply(409,{error:'这个账号已注册，请登录'})
  user={id:result.lastInsertRowid}
  school.audit(user.id,ip,'register')
 }else {
  const verify=await derive(password,user?.salt||'unknown',64)
  if(!user||!timingSafeEqual(user.key,verify)){
   const n=(fail?.until?0:fail?.n||0)+1
   if(user)sql('INSERT OR REPLACE INTO failures VALUES(?,?,?)').run(key,n,n>=5?Date.now()+600000:0)
   school.audit(user?.id,ip,'login','','deny');return reply(401,{error:'账号或口令错误'})
  }
  sql('DELETE FROM failures WHERE account=?').run(key)
  if(changing){
   const next=input.next
   if(typeof next!=='string'||next===password||next.length<8||next.length>100||!/[a-zA-Z]/.test(next)||!/[0-9]/.test(next))return reply(400,{error:'请输入不同的新口令，8–100 位，含英文字母和数字'})
   const salt=randomBytes(16).toString('hex'),k=await derive(next,salt,64)
   if(!sql('SELECT 1 FROM sessions WHERE hash=? AND expiry>?').get(hash(authCookie(req,input.handle)||''),Date.now()))return reply(401,{error:'会话过期'})
   db.exec('BEGIN IMMEDIATE')
   sql('UPDATE users SET salt=?,key=? WHERE id=?').run(salt,k,user.id)
   sql('DELETE FROM sessions WHERE id=?').run(user.id)
   school.audit(user.id,ip,'password');db.exec('COMMIT')
   const old=live.get(user.id);if(old){drop(old);old.close(4001)}
   return reply(200,{ok:true})
  }
 }

 const token=randomBytes(32).toString('hex')
 sql('INSERT INTO sessions VALUES(?,?,?)').run(hash(token),user.id,Date.now()+86400000)
 const handle=randomBytes(12).toString('hex')
 res.setHeader('Set-Cookie','sj'+handle+'='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400'+(tls?'; Secure':''))
 school.audit(user.id,ip,'login')
 reply(200,{token:handle})
 }catch{reply(400,{error:'请检查输入'})}finally{if(held)locks.delete(held)}
}
const server=tls?secureServer({cert:readAsset(process.env.TLS_CERT,'cert'),key:readAsset(process.env.TLS_KEY,'key'),minVersion:'TLSv1.2'},handler):createServer(handler)
const sockets=new WebSocketServer({noServer:true,maxPayload:2048})
server.on('upgrade',(req,s,h)=>{
 if(!allowed(req)||req.url!=='/live')return s.destroy()
 if(sockets.clients.size>=80)return s.end('HTTP/1.1 503 Service Unavailable\r\nRetry-After: 5\r\nContent-Length: 0\r\nConnection: close\r\n\r\n')
 sockets.handleUpgrade(req,s,h,w=>sockets.emit('connection',w,req))
})
const send=(w,msg)=>{if(w.readyState===1&&w.bufferedAmount<131072)w.send(JSON.stringify(msg))}
const claimPath=dbFile+'.secret'
const claim=sql("SELECT count(*) n FROM sqlite_master WHERE type='table' AND name='admins'").get().n&&sql('SELECT 1 FROM admins').get()?null:Buffer.from(randomBytes(12).toString('hex'))
clearClaim(claimPath)
if(claim){writeClaim(claimPath,claim);console.error('首次管理员授权码文件',claimPath)}
const school=office(db,live,send,world,claim)
const social=socialWorld(db,live,send,world,school)
const store=sql('INSERT OR REPLACE INTO poses VALUES(?,?,?)')
function persist(w){if(w.p&&live.get(w.p.id)===w)store.run(w.p.id,w.room,JSON.stringify(w.p))}
function drop(w){if(w.p&&live.get(w.p.id)===w){persist(w);live.delete(w.p.id)}}
function gate(i,peers=[]){
 const [,x,z,yaw]=gateAt(i),base={x,z,yaw,bike:false}
 for(let row=0;row<5;row++)for(const col of [0,1,-1,2,-2]){
  const u=col*1.75,v=row*1.7
  const a=x+u*Math.cos(yaw)-v*Math.sin(yaw),b=z-u*Math.sin(yaw)-v*Math.cos(yaw)
  if(clear(base,a,b)&&peers.every(w=>Math.hypot(w.p.x-a,w.p.z-b)>1.4))return {...base,x:a,z:b}
 }
 return base
}
sockets.on('connection',(w,req)=>{
 w.ip=req.socket.remoteAddress;w.local=['127.0.0.1','::1'].includes(w.ip)

 let count=0,last=Date.now(),budget=1,chat=0,jump=0,lastWave=0
 w.alive=true;w.on('pong',()=>w.alive=true)
 const timeout=setTimeout(()=>{if(!w.p)w.terminate()},8000)
 w.on('error',()=>w.terminate())
 w.on('close',()=>{clearTimeout(timeout);drop(w)})
 w.on('message',buf=>{
  const now=Date.now()
  if(++count>90)return w.close(4008)
  if(!w.reset)w.reset=setTimeout(()=>{count=0;w.reset=null},1000)
  let m
  try{m=JSON.parse(buf)}catch{return w.close(4002)}
  if(!m||typeof m!=='object')return
  const p=w.p
  if(!p){
   if(m.t!=='join'||typeof m.token!=='string'||typeof m.room!=='string'||!roomPattern.test(m.room))return w.close(4003)
   w.hash=hash(authCookie(req,m.token)||'')
   const u=sql('SELECT users.id,name,color,expiry FROM users JOIN sessions ON users.id=sessions.id WHERE hash=? AND expiry>?').get(w.hash,now)
   if(!u)return w.close(4001)
   if(!school.access(m.room,u.id)){school.audit(u.id,w.ip,'join',m.room,'deny');return w.close(4005)}
   const peers=[...live.values()].filter(v=>v.room===m.room&&v.p.id!==u.id)
   if(peers.length>=12){school.audit(u.id,w.ip,'join',m.room,'full');return w.close(4004)}
   school.audit(u.id,w.ip,'join',m.room)
   const old=live.get(u.id)
   if(old){drop(old);old.close(4009)}
   w.room=m.room;w.expiry=u.expiry
   const saved=sql('SELECT data FROM poses WHERE id=? AND room=?').get(u.id,m.room)
   let pos=saved?JSON.parse(saved.data):gate(0,peers)
   if(!clear(pos,pos.x,pos.z))pos=gate(0)
   w.p={...pos,id:u.id,name:u.name,color:u.color,wave:0}
   live.set(u.id,w);send(w,{t:'ready',p:w.p,room:w.room});send(w,social.scene(w));return
  }
  if(live.get(p.id)!==w)return
  if(w.expiry<=now||w.readyState!==1)return w.close(4001)
  if(m.t==='office'){
   if(count>25)return
   school.handle(w,m)
   if(m.action==='claim'&&sql('SELECT 1 FROM admins').get())clearClaim(claimPath)
   return
  }
  if(m.t==='forget')school.audit(p.id,w.ip,'forget.request',Number.isInteger(m.agent)?m.agent:'')
  if(m.t==='logout'){school.audit(p.id,w.ip,'logout');sql('DELETE FROM sessions WHERE hash=?').run(w.hash);drop(w);return w.close(4001)}
  if(['speak','rsvp','inspect','forget'].includes(m.t)){
   if(m.t==='speak'&&now-chat<550)return send(w,{t:'notice',text:'稍等片刻再发言。'})
   if(m.t==='speak')chat=now
   social.handle(w,m).catch(e=>{console.error(e.message);send(w,{t:'notice',text:'暂时没有回应，请再试一次。'})})
   return
  }
  if(m.t==='chat'&&typeof m.text==='string'&&now-chat>400){
   const text=m.text.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,120)
   if(!text)return
   chat=now
   for(const v of live.values())if(v.room===w.room)send(v,{t:'chat',name:p.name,id:p.id,text})
  }
  if(m.t==='wave'&&now-lastWave>1500){p.wave=now+2200;lastWave=now}
  if(m.t==='jump'&&Number.isInteger(m.i)&&gateAt(m.i)&&now-jump>800){
   jump=now;Object.assign(p,gate(m.i,[...live.values()].filter(v=>v!==w&&v.room===w.room)));send(w,{t:'reset',p});send(w,social.scene(w))
  }
  if(m.t==='move'){
   const {x,z,yaw,bike}=m
   if(![x,z,yaw].every(Number.isFinite)||Math.abs(yaw)>1e6||typeof bike!=='boolean')return
   budget=Math.min(3,budget+(now-last)*((bike||p.bike) ? .0115 : .006));last=now
   const d=Math.hypot(x-p.x,z-p.z)
   if(d>budget||!clear(p,x,z))return send(w,{t:'reset',p})
   budget-=d;Object.assign(p,{x,z,yaw,bike})
  }
 })
})
setInterval(()=>{
 const rooms=new Map()
 for(const w of live.values()){
  if(!rooms.has(w.room))rooms.set(w.room,[])
  rooms.get(w.room).push({...w.p,wave:w.p.wave>Date.now()})
 }
 for(const w of live.values())send(w,{t:'roster',players:rooms.get(w.room)})
},100)
setInterval(()=>{world.tick();social.tick();for(const w of live.values())send(w,social.scene(w))},500)
function save(){world.save();for(const w of live.values())persist(w)}
setInterval(save,3000)
setInterval(()=>{attempts.clear();sql('DELETE FROM sessions WHERE expiry<?').run(Date.now())},60000)
setInterval(()=>{for(const w of sockets.clients){
 if(!w.alive)w.terminate()
 else if(w.expiry<Date.now())w.close(4001)
 else {w.alive=false;w.ping()}
}},15000)
for(const sig of ['SIGINT','SIGTERM'])process.on(sig,()=>{save();db.close();process.exit(0)})
const bind=lan?(process.env.LAN_BIND||'0.0.0.0'):'127.0.0.1'
if(!isIPv4(bind))throw Error('LAN_BIND 需要本机 IPv4 地址')
server.listen(port,bind,()=>{
 console.log('SJTU 0.23.1 '+scheme+'://'+(bind==='0.0.0.0'?'127.0.0.1':bind)+':'+port+'/?online=1')
 if(lan)for(const n of Object.values(networkInterfaces()).flat())if(!n.internal&&n.family==='IPv4'&&(bind==='0.0.0.0'||bind===n.address))console.log('LAN https://'+n.address+':'+port+'/?online=1')
})
