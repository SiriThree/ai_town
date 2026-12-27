import {local,sleep} from './local.mjs'
import {spawn,execFileSync} from 'node:child_process'
import {networkInterfaces} from 'node:os'
import {writeFileSync,readFileSync,copyFileSync,mkdtempSync,rmSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
const d=mkdtempSync(tmpdir()+'/sjtu-vm-'),ip='192.168.64.1',images=resolve(process.argv[2]||'../vm/mirror')
let vm,done,s,guest='',roster=false,move=false,party=false,out=[],hello=[]
try{
 for(const f of readdirSync(new URL('vm/',import.meta.url)))copyFileSync(new URL('vm/'+f,import.meta.url),d+'/'+f)
 const hash=['ebf299aa6829b15166008db24b076ac0a8b3e778c72ed66be488742aaf05d741','0f7da92ca19e6b87b8f0a250e3ce84cc8335c16b2369b18d96f68cc486d638b8']
 for(const [i,f] of ['vmlinuz-virt','initramfs-virt'].entries())assert.equal(createHash('sha256').update(readFileSync(images+'/'+f)).digest('hex'),hash[i])
 execFileSync('ln',['-s',images,d+'/mirror'])
 execFileSync('go',['build','-o','client','guest.go'],{cwd:d,env:{...process.env,CGO_ENABLED:'0',GOOS:'linux',GOARCH:'arm64'}})
 s=await local(ip,18238,async ca=>{
  writeFileSync(d+'/cert.pem',ca)
  vm=spawn('bash',['pack.sh','client','cert.pem'],{cwd:d,stdio:['ignore','pipe','inherit']});done=once(vm,'exit')
  vm.stdout.on('data',b=>{guest+=b.toString();process.stdout.write(b)})
  for(let i=0;i<300;i++){
   if(guest.includes('inet 192.168.64.')&&Object.values(networkInterfaces()).flat().some(n=>n.address===ip))return
   if(vm.exitCode!=null)break
   await sleep(100)
  }
  throw Error('未发现预期的 VZ 网关')
 })
 const w=await s.connect(await s.account('Mac'),'虚拟联机',(m,w)=>{
  if(m.t==='roster'){
   if(m.players.some(p=>p.name==='Linux')&&m.players.length===2)roster=true
   if(m.players.some(p=>p.name==='Linux'&&p.yaw===1.125))move=true
  }
  if(m.t==='chat'&&m.name==='Linux'&&m.text.startsWith('hello-')){
   hello.push(m.text);w.tell({t:'chat',text:m.text.replace('hello','ack')})
   if(m.text==='hello-0')setTimeout(()=>w.tell({t:'speak',agent:0,text:'明天中午12点一起去七餐吧'}),750)
  }
  if(m.t==='world'&&m.plans.some(p=>p.i===6&&p.members.length===2))party=true
 })
 const [exit]=await done
 assert.equal(exit,0);assert(guest.includes('GUEST_OK'));assert(roster&&move&&party);assert.deepEqual(hello,['hello-0','hello-1'])
 const db=new DatabaseSync(s.file,{readOnly:true})
 const sources=db.prepare("SELECT ip,count(*) AS joins FROM audit WHERE action='join' AND result='ok' GROUP BY ip").all();db.close()
 assert.equal(sources.length,2);assert.equal(sources.find(v=>v.ip!==ip).joins,2)
 const result={date:new Date(),host:process.platform,client:'Alpine 3.22 arm64 / Apple Virtualization NAT',protocol:'HTTPS + WSS',sources,roster,move,party,hello,guest:guest.split(/\r?\n/).filter(v=>v.includes('PASS')||v==='GUEST_OK')}
 writeFileSync(new URL('virtual.json',import.meta.url),JSON.stringify(result,null,2))
 console.log('PASS dual stack');w.close()
}finally{if(s)await s.stop();if(done)await done;rmSync(d,{recursive:true,force:true})}
