import {mkdtempSync,writeFileSync,symlinkSync,linkSync,readFileSync,existsSync,statSync,rmSync,chmodSync} from 'node:fs'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {clearClaim,writeClaim,readAsset,prepareDb} from '../src/storage23.mjs'
import {pick,palette,gateAt,gates} from '../src/landmarks22.js'
const d=mkdtempSync(tmpdir()+'/sjtu-'),ok=[]
function test(id,claim,f){f();ok.push({id,claim,result:'PASS'})}
try{
 const page=d+'/page.html',file=d+'/sample.sqlite',key=d+'/key.pem',claim=file+'.secret',code=Buffer.alloc(24,97)
 writeFileSync(page,'<html></html>',{mode:0o600})
 test('H01','读取固定页面，拒绝页面符号链接',()=>{assert.equal(readAsset(page,'page').toString(),'<html></html>');symlinkSync(page,d+'/alias');assert.throws(()=>readAsset(d+'/alias','page'))})
 test('H02','拒绝数据库链接，原文件不变',()=>{symlinkSync(page,d+'/link.sqlite');assert.throws(()=>prepareDb(d+'/link.sqlite'));assert.equal(readFileSync(page,'utf8'),'<html></html>')})
 test('H03','数据库建立时权限为 0600',()=>{prepareDb(file);assert.equal(statSync(file).mode&511,384)})
 test('H04','拒绝数据库硬链接',()=>{linkSync(file,d+'/hard.db');assert.throws(()=>prepareDb(d+'/hard.db'))})
 test('H05','拒绝不正确的证书类型',()=>assert.throws(()=>readAsset(page,'cert'),/TLS/))
 test('H06','私钥对其他用户可读时拒绝启动',()=>{writeFileSync(key,'-----BEGIN PRIVATE KEY-----');chmodSync(key,0o644);assert.throws(()=>readAsset(key,'key'),/权限/)})
 test('H07','首次授权文件只允许独占创建，完成后删除',()=>{writeClaim(claim,code);assert.throws(()=>writeClaim(claim,code));assert.equal(statSync(claim).mode&511,384);clearClaim(claim);assert(!existsSync(claim))})
 test('H08','不会清除内容长度异常的授权文件',()=>{writeFileSync(claim,'keep');assert.throws(()=>clearClaim(claim));assert.equal(readFileSync(claim,'utf8'),'keep')})
 test('H09','拒绝链接目标被当作授权文件',()=>{symlinkSync(page,d+'/alias.secret');assert.throws(()=>clearClaim(d+'/alias.secret'));assert(existsSync(page))})
 test('H10','拒绝无效下标，保留零值及末项',()=>{for(const i of [-1,0.5,Infinity,NaN,null,'0',{},Number.MAX_SAFE_INTEGER]){assert.equal(pick(palette,i),undefined);assert.equal(gateAt(i),undefined)}assert.equal(gateAt(0),gates[0]);assert.equal(gateAt(gates.length-1),gates.at(-1))})
 test('H11','拒绝非 SQLite 数据及非规定扩展名',()=>{writeFileSync(d+'/wrong.db','other');assert.throws(()=>prepareDb(d+'/wrong.db'));assert.throws(()=>prepareDb(page))})
 test('H12','拒绝指向其他文件的预置 WAL 链接',()=>{symlinkSync(page,d+'/wal.db-wal');assert.throws(()=>prepareDb(d+'/wal.db'))})
 writeFileSync(new URL('hardening.json',import.meta.url),JSON.stringify({date:new Date(),ok},null,2))
 console.log('PASS',ok.length)
}finally{rmSync(d,{recursive:true,force:true})}
