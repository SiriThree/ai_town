// Only startup configuration enters this module. No request paths.
import {constants as C,openSync,closeSync,fstatSync,fchmodSync,readSync,writeSync,unlinkSync,realpathSync} from 'node:fs'
import {resolve,dirname,basename,join} from 'node:path'
function pathFor(path){
 if(typeof path!=='string'||!path.trim()||path.includes('\0'))throw Error('无效的本机路径')
 const abs=resolve(path),dir=realpathSync(dirname(abs))
 return join(dir,basename(abs))
}
function check(st,owned){
 if(!st.isFile()||st.nlink!==1||owned&&process.getuid&&st.uid!==process.getuid())throw Error('需要可信的普通文件')
}
function withFile(path,flags,owned,fn){
 const fd=openSync(pathFor(path),flags|C.O_NOFOLLOW|C.O_NONBLOCK,0o600)
 try{
  const st=fstatSync(fd);check(st,owned)
  return fn(fd,st)
 }finally{closeSync(fd)}
}
export function readAsset(path,kind){
 const page=kind==='page'
 if(!['page','cert','key'].includes(kind))throw Error('未知文件类型')
 return withFile(path,C.O_RDONLY,kind==='key',(fd,st)=>{
  if(st.size===0||st.size>(page?8*1024*1024:256*1024))throw Error('文件大小无效')
  if((st.mode&(kind==='key'?0o077:0o022))!==0)throw Error('文件权限过宽')
  const b=Buffer.alloc(st.size)
  for(let off=0;off<b.length;){
   const n=readSync(fd,b,off,b.length-off,null)
   if(!n)throw Error('文件在启动时发生变化')
   off+=n
  }
  if(!page&&!b.toString('utf8').includes(kind==='key'?'PRIVATE KEY-----':'-----BEGIN CERTIFICATE-----'))throw Error('TLS 文件格式不正确')
  return b
 })
}
export function prepareDb(path){
 const file=pathFor(path)
 if(!/\.(db|sqlite|sqlite3)$/i.test(file))throw Error('数据库应使用 .sqlite、.sqlite3 或 .db')
 // Reject links before SQLite opens its database and adjacent journals.
 for(const suffix of ['','-wal','-shm','-journal']){
  try{
   withFile(file+suffix,C.O_RDWR|(suffix?0:C.O_CREAT),true,(fd,st)=>{
    if(!suffix&&st.size){
     const buf=Buffer.alloc(16);readSync(fd,buf,0,16,0)
     if(buf.toString()!=='SQLite format 3\0')throw Error('数据库格式不正确')
    }
    fchmodSync(fd,0o600)
   })
  }catch(e){if(!suffix||e.code!=='ENOENT')throw e}
 }
 return file
}
export function clearClaim(file){
 if(!file.endsWith('.secret'))throw Error('授权文件名无效')
 try{
  withFile(file,C.O_RDONLY,true,(_,st)=>{if(st.size!==24)throw Error('无法确认授权文件')})
  unlinkSync(pathFor(file))
 }catch(e){if(e.code!=='ENOENT')throw e}
}
export function writeClaim(file,code){
 if(!file.endsWith('.secret')||!Buffer.isBuffer(code)||code.length!==24)throw Error('授权码格式无效')
 withFile(file,C.O_WRONLY|C.O_CREAT|C.O_EXCL,true,fd=>{
  if(writeSync(fd,code)!==code.length)throw Error('授权码保存失败')
 })
}
