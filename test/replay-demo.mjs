import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
import {tmpdir} from 'node:os'
import {mkdtempSync,rmSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=mkdtempSync(tmpdir()+'/run231-'),file=dir+'/mock.sqlite',env={...process.env,PORT:'18239',WORLD_DB:file,AI_OFF:'1'}
const p=spawn(process.execPath,['SJTU-v23.1-server.cjs'],{env,stdio:['ignore','pipe','inherit']})
try{
 await once(p.stdout,'data')
 const h=await(await fetch('http://127.0.0.1:18239/health')).json();assert.equal(h.version,'0.23.1')
 execFileSync(process.execPath,['demo.mjs',file+'.secret'],{env,timeout:26000})
 const db=new DatabaseSync(file,{readOnly:true})
 assert.equal(db.prepare('SELECT COUNT(*) n FROM users').get().n,3)
 assert.equal(db.prepare('SELECT COUNT(*) n FROM admins').get().n,1)
 assert.equal(db.prepare("SELECT COUNT(*) n FROM leaves WHERE status='待审'").get().n,1)
 assert(!existsSync(file+'.secret'));db.close()
 console.log('PASS 0.23.1 demo startup, 3 users, one administrator, one pending leave, initial code consumed')
}finally{p.kill();await once(p,'exit');rmSync(dir,{recursive:true,force:true})}
