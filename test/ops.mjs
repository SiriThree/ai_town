import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync,rmSync,writeFileSync,readFileSync,copyFileSync,statSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {DatabaseSync,backup} from 'node:sqlite'
import {randomBytes,createHash} from 'node:crypto'
import {request} from 'node:https'
import assert from 'node:assert/strict'
process.umask(0o077)
const d=mkdtempSync(tmpdir()+'/sjtu-'),file=d+'/a.sqlite',cert=d+'/cert.pem',key=d+'/key.pem',port=18236
let p
const env={...process.env,TLS_CERT:cert,TLS_KEY:key,WORLD_DB:file,PORT:String(port),PRODUCTION:'1'}
async function up(){
 p=spawn(process.execPath,['dist/SJTU-v23.1-server.cjs'],{env,stdio:['ignore','pipe','inherit']})
 await once(p.stdout,'data')
}
async function stop(){const done=once(p,'exit');p.kill();await done;p=null}
const call=(path,data)=>new Promise((resolve,reject)=>{
 const r=request({hostname:'127.0.0.1',port,path,method:data?'POST':'GET',ca:readFileSync(cert),headers:{origin:'https://127.0.0.1:'+port,'Content-Type':'application/json'}},res=>{
 let body='';res.setEncoding('utf8');res.on('data',c=>body+=c)
 res.on('end',()=>resolve({body,h:res.headers,status:res.statusCode}))
 });r.on('error',reject);r.end(data?JSON.stringify(data):undefined)
})
const test=(v,t)=>{assert.ok(v,t);console.log('PASS',t)}
try{
 console.log(new Date().toISOString(),process.version)
 writeFileSync(d+'/cert.conf','[req]\nprompt=no\ndistinguished_name=dn\nx509_extensions=ext\n[dn]\nCN=localhost\n[ext]\nsubjectAltName=IP:127.0.0.1,DNS:localhost\n')
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-config',d+'/cert.conf','-keyout',key,'-out',cert],{stdio:'ignore'})
 await up()
 const {h,body,status}=await call('/')
 test(status===200,'B01 本地临时证书校验与 HTTPS 页面')
 test(h['strict-transport-security']==='max-age=31536000','B02 HSTS')
 test(h['content-security-policy'].includes("frame-ancestors 'none'"),'B03 拒绝嵌入')
 test(h['content-security-policy'].includes(createHash('sha256').update(body.split('<script>')[1].split('</script>')[0].replaceAll('\r\n','\n')).digest('base64')),'B04 正文脚本摘要匹配 CSP')
 test(h['referrer-policy']==='no-referrer'&&h['x-content-type-options']==='nosniff','B05 来源和类型策略')
 const account='测试样本',password='A1'+randomBytes(10).toString('hex')
 const result=await call('/api/register',{account,name:account,password,color:3})
 test(result.status===200&&['HttpOnly','SameSite=Strict','Secure'].every(v=>result.h['set-cookie'][0].includes(v)),'B06 Cookie 属性')
 test(result.h['cache-control']==='no-store','B07 认证响应不缓存')
 test((statSync(file).mode&511)===384,'B08 数据库权限 0600')
 const db=new DatabaseSync(file)
 const row=db.prepare('select id,salt,key from users').get()
 test(row.salt.length===32&&row.key.length===64&&!Buffer.from(row.key).equals(Buffer.from(password)),'S22 口令派生存储')
 db.prepare('INSERT OR REPLACE INTO failures VALUES(?,?,?)').run(account,4,0)
 await call('/api/login',{account,password:password+'b'})
 const locked=db.prepare('select * from failures').get()
 test(locked.n===5&&locked.until>Date.now()+590000&&(await call('/api/login',{account,password})).status===429,'S23 预置四次失败后第五次锁定十分钟')
 await backup(db,d+'/copy.sqlite');db.close()
 await stop()
 env.WORLD_DB=d+'/restored.sqlite'
 copyFileSync(d+'/copy.sqlite',env.WORLD_DB)
 const restore=new DatabaseSync(env.WORLD_DB)
 test(restore.prepare('pragma integrity_check').get().integrity_check==='ok'&&restore.prepare('select count(*) n from users').get().n===1,'R01 在线备份后异路径恢复，完整性和账号数正确')
 restore.exec('DELETE FROM sessions');restore.close()
 await up()
 test((await call('/health')).status===200,'R02 恢复库启动')
 await stop();env.WORLD_DB=file;await up()
 test(JSON.parse((await call('/health')).body).version==='0.23.1','R03 回退原数据库配置并启动')
}finally{if(p)await stop();rmSync(d,{recursive:true,force:true})}
