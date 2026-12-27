import {ESLint} from 'eslint'
import security from 'eslint-plugin-security'
import {JSDOM} from 'jsdom'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {desk} from './desk.js'
const win=new JSDOM(readFileSync('index.html','utf8')).window
globalThis.document=win.document
globalThis.Option=win.Option
const show=desk(()=>{},()=>'',()=>{})
document.getElementById('open23').click()
const literal="O'Brien <b>集合</b>"
const club={id:1,name:'摄影社',role:'member'}
show({t:'office',club,clubs:[club],room:'大厅',id:1,notices:[{name:'甲',stamp:Date.now(),active:1,body:literal}]})
const p=document.querySelector('#work23 article p')
assert.equal(p.textContent,literal);assert.equal(p.childElementCount,0)
writeFileSync('../test/dom.txt','S21 PASS 公告文本与输入相同，实际子元素数 '+p.childElementCount+'，DOM '+p.outerHTML+'\n')
const scanner=new ESLint({overrideConfigFile:true,overrideConfig:[{files:['**/*.js','**/*.mjs'],plugins:{security},rules:security.configs.recommended.rules}]})
const results=await scanner.lintFiles(['server22.mjs','office.mjs','desk.js','online22.js','social228.js','world22.js','storage23.mjs','landmarks22.js'])
writeFileSync('../test/static.json',JSON.stringify(results.map(r=>({file:r.filePath.split('/').pop(),messages:r.messages.map(({line,ruleId,message,column})=>[line,ruleId,message,column])})),null,2))
for(const r of results)console.log(r.filePath.split('/').pop(),r.messages.map(m=>m.line+':'+m.ruleId?.slice(16)).join(','))
