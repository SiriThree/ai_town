import {randomBytes,timingSafeEqual} from 'node:crypto'
import {gateAt} from './landmarks22.js'
export function office(db,live,send,world,claim){
 const q=s=>db.prepare(s)
 db.exec(`
 CREATE TABLE IF NOT EXISTS admins(uid INTEGER PRIMARY KEY);
 CREATE TABLE IF NOT EXISTS clubs(id INTEGER PRIMARY KEY,name TEXT UNIQUE,active INTEGER DEFAULT 1);
 CREATE TABLE IF NOT EXISTS members(cid INTEGER,uid INTEGER,role TEXT CHECK(role IN ('leader','member')),PRIMARY KEY(cid,uid));
 CREATE TABLE IF NOT EXISTS notices(id INTEGER PRIMARY KEY,cid INTEGER,author INTEGER,body TEXT,active INTEGER DEFAULT 1,stamp INTEGER);
 CREATE TABLE IF NOT EXISTS leaves(id INTEGER PRIMARY KEY,cid INTEGER,uid INTEGER,event TEXT,place TEXT,reason TEXT,status TEXT,reviewer INTEGER,stamp INTEGER,UNIQUE(cid,uid,event));
 CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,stamp INTEGER,actor INTEGER,ip TEXT,action TEXT,object TEXT,result TEXT);
 CREATE TABLE IF NOT EXISTS failures(account TEXT PRIMARY KEY,n INTEGER,until INTEGER);
 CREATE INDEX IF NOT EXISTS audit_time ON audit(stamp);
 CREATE TRIGGER IF NOT EXISTS no_audit_edit BEFORE UPDATE ON audit BEGIN SELECT RAISE(ABORT,'append only');END;
 CREATE TRIGGER IF NOT EXISTS audit_keep BEFORE DELETE ON audit WHEN OLD.stamp > (unixepoch()-7776000)*1000 BEGIN SELECT RAISE(ABORT,'retain');END;
 `)
 function audit(id,ip,action,object='',result='ok'){q('INSERT INTO audit(stamp,actor,ip,action,object,result) VALUES(?,?,?,?,?,?)').run(Date.now(),id??null,ip,action,String(object),result)}
 const admin=id=>!!q('SELECT 1 FROM admins WHERE uid=?').get(id)
 const role=(cid,id)=>q('SELECT role FROM members WHERE cid=? AND uid=?').get(cid,id)?.role
 const channel=cid=>'社团_'+cid
 function access(room,id){
  if(!room.startsWith('社团_'))return true
  const n=Number(room.slice(3))
  return Number.isSafeInteger(n)&&room===channel(n)&&!!q('SELECT 1 FROM clubs WHERE id=? AND active=1').get(n)&&!!role(n,id)
 }
 const minute=()=>{const {day,minute}=world.info();return (day-1)*1440+Math.floor(minute)}
 function events(cid){
  return q('SELECT agent,data FROM gatherings WHERE room=?').all(channel(cid)).flatMap(row=>{
   const p=JSON.parse(row.data).plan
   if(!p||!gateAt(p.i)||minute()>p.at+20)return []
   return [{...p,place:gateAt(p.i)[0],time:'D'+(1+Math.floor(p.at/1440))+' '+String(Math.floor(p.at%1440/60)).padStart(2,'0')+':'+String(p.at%60).padStart(2,'0')}]
  })
 }
 function view(w,cid){
  const id=w.p.id,root=admin(id)
  const clubs=q('SELECT c.id,c.name,m.role FROM clubs c LEFT JOIN members m ON c.id=m.cid AND m.uid=? WHERE active=1 AND (? OR m.role IS NOT NULL) ORDER BY c.id').all(id,+root)
  const club=clubs.find(c=>c.id===cid)||clubs.find(c=>channel(c.id)===w.room)||clubs[0]
  const out={t:'office',id,root,clubs,club,room:w.room}
  if(club){
   const c=club.id,lead=club.role==='leader'
   out.members=q('SELECT u.name,m.uid,m.role FROM members m JOIN users u ON u.id=m.uid WHERE m.cid=?').all(c)
   if(club.role){
    out.notices=q('SELECT n.id,n.body,n.active,n.stamp,u.name FROM notices n JOIN users u ON u.id=n.author WHERE cid=? AND (active=1 OR ?) ORDER BY n.id DESC LIMIT 30').all(c,+lead)
    out.events=events(c).filter(p=>p.members.includes(id)&&!p.arrived.includes(id)).map(({key,place,time})=>({key,place,time}))
    out.leaves=q('SELECT l.*,u.name FROM leaves l JOIN users u ON u.id=l.uid WHERE cid=? AND (uid=? OR ?) ORDER BY l.id DESC LIMIT 60').all(c,id,+lead)
   }
  }
  if(root)out.audit=q('SELECT * FROM audit ORDER BY id DESC LIMIT 100').all()
  return out
 }
 function need(ok,reason='无权操作'){if(!ok)throw new Error(reason)}
 function str(v,n){need(typeof v==='string'&&v.trim().length>0&&v.length<=n&&!/[\x00-\x1f]/.test(v),'内容为空、过长或含控制字符');return v.trim()}
 const operations=['claim','create','rename','archive','member','leader','remove','publish','edit','withdraw','apply','cancel','approve','reject']
 function apply(w,m){
  const uid=w.p.id,root=admin(uid),a=m.action,c=m.cid,id=m.id
  if(a==='claim'){
   const v=Buffer.from(String(m.code||''))
   need(w.local&&claim&&v.length===claim.length&&timingSafeEqual(v,claim)&&!q('SELECT 1 FROM admins').get(),'本机初始授权码无效或已使用')
   q('INSERT INTO admins VALUES(?)').run(uid);claim=null;return
  }
  if(a==='create'){
   need(root)
   const title=str(m.body,24)
   need(q('INSERT OR IGNORE INTO clubs(name) VALUES(?)').run(title).changes,'名称已存在')
   const n=q('SELECT last_insert_rowid() id').get().id
   q("INSERT INTO members VALUES(?,?,'leader')").run(n,uid)
   return n
  }
  need(Number.isSafeInteger(c)&&q('SELECT id FROM clubs WHERE id=? AND active=1').get(c),'社团不可用')
  const own=role(c,uid),lead=own==='leader'
  if(a==='rename'){need(root);need(q('UPDATE OR IGNORE clubs SET name=? WHERE id=?').run(str(m.body,24),c).changes,'名称已存在');return}
  if(a==='archive'){need(root);need(!events(c).length,'邀约结束后才能归档');q('UPDATE clubs SET active=0 WHERE id=?').run(c);return}
  if(['member','leader','remove'].includes(a)){
   need(Number.isSafeInteger(id)&&q('SELECT id FROM users WHERE id=?').get(id),'找不到该成员编号')
   const old=role(c,id)
   need(root||(lead&&a!=='leader'&&old!=='leader'))
   if(old==='leader'&&a!=='leader')need(q("SELECT count(*) n FROM members WHERE cid=? AND role='leader'").get(c).n>1,'至少保留一名负责人')
   if(a==='remove'){
    need(old,'该用户不在社团内')
    q('DELETE FROM members WHERE uid=? AND cid=?').run(id,c)
    q("UPDATE leaves SET status='撤回' WHERE cid=? AND uid=? AND status='待审'").run(c,id)
   }else q('INSERT OR REPLACE INTO members VALUES(?,?,?)').run(c,id,a)
   return
  }
  need(own)
  if(a==='publish'){need(lead);q('INSERT INTO notices(cid,author,body,stamp) VALUES(?,?,?,?)').run(c,uid,str(m.body,160),Date.now());return}
  if(a==='edit'||a==='withdraw'){
   need(lead&&Number.isSafeInteger(id))
   const res=a==='edit'?q('UPDATE notices SET body=?,stamp=? WHERE id=? AND cid=? AND active=1').run(str(m.body,160),Date.now(),id,c):q('UPDATE notices SET active=0 WHERE id=? AND cid=? AND active=1').run(id,c)
   need(res.changes,'公告不可操作');return
  }
  if(a==='apply'){
   const ev=events(c).find(p=>p.key===m.event)
   need(ev&&ev.members.includes(uid)&&!ev.arrived.includes(uid),'请选择本人已报名且未到场的邀约')
   const result=q("INSERT INTO leaves(cid,uid,event,place,reason,status,stamp) VALUES(?,?,?,?,?,'待审',?) ON CONFLICT(cid,uid,event) DO UPDATE SET status='待审',reason=excluded.reason,stamp=excluded.stamp,reviewer=NULL WHERE status IN ('驳回','撤回')").run(c,uid,ev.key,ev.place,str(m.body,90),Date.now())
   need(result.changes,'已有待审或获批申请');return
  }
  need(Number.isSafeInteger(id))
  need(['cancel','approve','reject'].includes(a))
  const z=q("SELECT * FROM leaves WHERE id=? AND cid=? AND status='待审'").get(id,c)
  need(z,'申请不可操作')
  if(a==='cancel')need(z.uid===uid)
  else{
   need(lead&&z.uid!==uid)
   need(events(c).some(p=>p.key===z.event&&p.members.includes(z.uid)&&!p.arrived.includes(z.uid)),'该申请已失效')
  }
  q("UPDATE leaves SET status=?,reviewer=? WHERE id=? AND status='待审'").run(a==='cancel'?'撤回':a==='approve'?'批准':'驳回',uid,id)
 }
 function handle(w,m){
  const a=m.action
  if(a==='view')return send(w,view(w,m.cid))
  if(!operations.includes(a))return
  let cid
  const ref=()=>[cid||m.cid,m.id].filter(Number.isSafeInteger).join('/')
  db.exec('BEGIN IMMEDIATE')
  try{
   cid=apply(w,m)||m.cid
   audit(w.p.id,w.ip,a,ref())
   db.exec('COMMIT')
  }catch(e){
   db.exec('ROLLBACK');audit(w.p.id,w.ip,a,ref(),'deny')
   return send(w,{t:'officeError',error:e.code?'操作失败':e.message})
  }
  send(w,{...view(w,cid),ok:true})
  for(const v of live.values()){
   if(!access(v.room,v.p.id))v.close(4005)
   else if(w!==v&&(admin(v.p.id)||role(cid,v.p.id)||v.p.id===m.id))send(v,{t:'changed'})
  }
 }
 function settle(room,key,id){
  if(!room.startsWith('社团_'))return false
  const cid=Number(room.slice(3))
  return !!q("SELECT 1 FROM leaves WHERE cid=? AND event=? AND uid=? AND status='批准'").get(cid,key,id)
 }
 function expire(r,key,id=null){
  if(!r.startsWith('社团_'))return
  q("UPDATE leaves SET status='失效' WHERE cid=? AND event=? AND status='待审' AND (? IS NULL OR uid=?)").run(Number(r.slice(3)),key,id,id)
 }
 return {handle,access,audit,settle,expire}
}
