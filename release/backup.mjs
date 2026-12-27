import {DatabaseSync,backup} from 'node:sqlite'
import {openSync,closeSync,existsSync} from 'node:fs'
const [src,dest]=process.argv.slice(2)
if(!src||!dest||!existsSync(src))throw Error('用法 node backup.mjs 原库 新备份文件')
process.umask(0o077)
const db=new DatabaseSync(src,{readOnly:true})
closeSync(openSync(dest,'wx',0o600))
await backup(db,dest);db.close()
const copy=new DatabaseSync(dest,{readOnly:true})
if(copy.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw Error('备份完整性检查未通过')
copy.close()
console.log('备份完整性检查通过')
