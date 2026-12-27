// Optional on-device dialogue endpoint. Never logs conversation content.
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {getLlama,LlamaChatSession} from 'node-llama-cpp'
import {resolve} from 'node:path'
const modelPath=resolve('qwen.gguf')
if(createHash('sha256').update(await readFile(modelPath)).digest('hex')!=='74a4da8c9fdbcd15bd1f6d01d621410d31c6fc00986f5eb687824e7b93d7a9db')throw Error('请核对官方模型文件')
const llama=await getLlama({build:'never'})
const model=await llama.loadModel({modelPath})
const ctx=await model.createContext({contextSize:1536,sequences:1,threads:4})
const seq=ctx.getSequence()
let busy=false
createServer(async(req,res)=>{
 const origin=req.headers.origin
 if(req.headers.host!=='127.0.0.1:8221'||origin&&!['http://127.0.0.1:8196','http://127.0.0.1:8221'].includes(origin))return res.writeHead(403).end()
 if(origin)res.setHeader('Access-Control-Allow-Origin',origin)
 res.setHeader('Access-Control-Allow-Headers','content-type')
 res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS')
 res.setHeader('Cache-Control','no-store')
 if(req.method==='OPTIONS')return res.writeHead(204).end()
 if(req.url==='/ready')return res.end('Qwen2.5')
 if(req.url==='/'&&req.method==='GET'){
  try{res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(await readFile(process.argv[2]||'dist/SJTU-v21.12.html'))}catch{return res.writeHead(404).end()}
 }
 if(req.method!=='POST'||req.url!=='/dialog'||!req.headers['content-type']?.startsWith('application/json'))return res.writeHead(400).end()
 if(busy)return res.writeHead(429).end()
 busy=true
 try{
  let input=''
  req.setEncoding('utf8')
  for await(const chunk of req){input+=chunk;if(input.length>1200)throw Error()}
  const {role,question}=JSON.parse(input)
  await seq.clearHistory()
  const chat=new LlamaChatSession({contextSequence:seq,systemPrompt:'你是上海交大学生，正在和同学聊天。根据以下虚构近况第一人称自然回复。用中文，最多两句，直接回答，不要自我介绍，不要编造约定。'+String(role).slice(0,420)})
  const text=await chat.prompt(String(question).slice(0,100),{maxTokens:84,temperature:.54,repeatPenalty:{penalty:1.14}})
  chat.dispose({disposeSequence:false})
  res.end(text.trim())
 }catch{res.writeHead(503).end()}finally{busy=false}
}).listen(8221,'127.0.0.1',()=>console.log('Ready on 127.0.0.1:8221',llama.gpu))
