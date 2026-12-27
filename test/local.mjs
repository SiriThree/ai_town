import {spawn,execFileSync} from 'node:child_process'
import {once} from 'node:events'
import {mkdtempSync,rmSync,writeFileSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {randomBytes} from 'node:crypto'
import {request} from 'node:https'
import WebSocket from '../src/node_modules/ws/wrapper.mjs'
import {fileURLToPath} from 'node:url'
export const sleep=ms=>new Promise(res=>setTimeout(res,ms))
export async function local(ip='127.0.0.1',port=18237,prepare){
 process.umask(0o077)
 const d=mkdtempSync(tmpdir()+'/sjtu-'),cert=d+'/cert.pem',key=d+'/key.pem',lan=ip!=='127.0.0.1'
 const origin='https://'+ip+':'+port
 writeFileSync(d+'/cert.conf','[req]\nprompt=no\ndistinguished_name=dn\nx509_extensions=ext\n[dn]\nCN=localhost\n[ext]\nsubjectAltName=IP:'+ip+',DNS:localhost\n')
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-config',d+'/cert.conf','-keyout',key,'-out',cert],{stdio:'ignore'})
 const ca=readFileSync(cert),file=d+'/test.sqlite'
 if(prepare)await prepare(ca)
 const p=spawn(process.execPath,['--require',fileURLToPath(new URL('metrics.cjs',import.meta.url)),fileURLToPath(new URL('../src/dist/SJTU-v23.1-server.cjs',import.meta.url)),...(lan?['--lan']:[])],{env:{...process.env,TLS_CERT:cert,TLS_KEY:key,PORT:String(port),AI_OFF:'1',PRODUCTION:'1',LAN_BIND:ip,WORLD_DB:file},stdio:['ignore','pipe','inherit','ipc']})
 await new Promise((ok,fail)=>{p.stdout.once('data',ok);p.once('exit',()=>fail(Error('启动失败')))})
 const call=(path,data)=>new Promise((resolve,reject)=>{
  const r=request({hostname:ip,port,path,method:data?'POST':'GET',ca,headers:{origin,'Content-Type':'application/json'}},res=>{
   let body='';res.setEncoding('utf8');res.on('data',c=>body+=c)
   res.on('end',()=>resolve({body:JSON.parse(body),cookie:res.headers['set-cookie']?.[0].split(';')[0],status:res.statusCode}))
  });r.on('error',reject);r.end(data?JSON.stringify(data):undefined)
 })
 async function account(name){
  const r=await call('/api/register',{account:name,password:'Aa1'+randomBytes(16).toString('hex'),name,color:3})
  if(!r.body.token)throw Error(name+' '+r.status)
  return {cookie:r.cookie,token:r.body.token}
 }
 function connect(a,room,onmessage=()=>{}){
  const w=new WebSocket('wss://'+ip+':'+port+'/live',{ca,origin,headers:{Cookie:a.cookie},handshakeTimeout:4500})
  w.tell=o=>w.send(JSON.stringify(o));w.on('open',()=>w.tell({t:'join',token:a.token,room}))
  return new Promise((ok,fail)=>{
   const timer=setTimeout(()=>{w.terminate();fail(Error('join timeout'))},6000)
   w.on('message',m=>{let msg=JSON.parse(m);if(msg.t==='ready'){w.player=msg.p;clearTimeout(timer);ok(w)}onmessage(msg,w)})
   w.on('error',e=>{clearTimeout(timer);fail(e)})
   w.on('close',code=>{clearTimeout(timer);fail(Error('close '+code))})
  })
 }
 async function stop(){if(p.exitCode===null){const done=once(p,'exit');p.kill();await done}rmSync(d,{recursive:true,force:true})}
 return {p,call,account,connect,stop,ca,file}
}
