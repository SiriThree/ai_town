import './verify.mjs'
import {routes,sample,flow,shifts} from './flow.js'
import {collision} from './core.js'
import {Matrix4} from 'three'
let fail=0
for(const [i,R] of routes.entries()){
 let errors=[]
 for(let d=0;d<=R.length;d+=.2)for(let lane of [-1,0,1]){
  let [x,z]=sample(R,d,lane)
  if(collision(x,z,.34))errors.push([x.toFixed(1),z.toFixed(1)])
 }
 if(errors.length){console.log(i,errors.length,errors[0],errors.at(-1));fail++}
}
const run=flow()
for(let m of shifts.concat(120))console.log(m,run({x:-255,z:-1780},12,m,new Matrix4(),1,true))
if(fail)throw Error('blocked routes '+fail)
import {valid} from './navigation.js'
import assert from 'node:assert/strict'
for(const [x,z] of [[-265,-1792],[-341,-1792],[-430,-1823],[-407,-1955],[-493,-2018],[-222,-1747],[-265,-1781]])assert(valid(x,z),'spawn '+x+' '+z)
const all=shifts.concat(120).map(m=>run({x:-265,z:-1780},1,m,new Matrix4(),1,true))
assert.deepEqual(all,[364,371,470,206,0])
assert.equal(run({x:-265,z:-1780},1,710,new Matrix4(),1,false),0)
// Run 90 s of lunch service, headless camera beyond draw range.
const far={x:0,z:-1502},sun=new Matrix4(),queues=routes.filter(r=>r.queue)
const passed=queues.map(()=>0)
let tight=0,crossings=0,least=100, pair=0,brakes=0,paused
for(let k=0;k<=900;k++){
 const last=queues.map(r=>r.agents.map(a=>a.d))
 run(far,2+k/10,710,sun,1,true)
 queues.forEach((R,i)=>{
  const positions=[]
  R.agents.forEach((a,j)=>{
   if(a.d<1&&last[i][j]>R.length-1)passed[i]++
   if(R.length-a.d<9)positions.push(a.d)
   if(a.velocity<.25)brakes++
   assert(Number.isFinite(a.x+a.z+a.velocity))
  })
  positions.sort((a,b)=>a-b)
  for(let j=1;j<positions.length;j++)least=Math.min(least,positions[j]-positions[j-1])
 })
 if(k%10===0){
  const junction=routes.flatMap(r=>r.agents.slice(0,r.count)).filter(a=>a.x> -235&&a.x< -211&&a.z> -1794&&a.z< -1740)
  crossings+=junction.length
  for(const [i,a] of junction.entries()){
   assert(!collision(a.x,a.z,.3))
   for(const b of junction.slice(i+1))if(Math.hypot(a.x-b.x,a.z-b.z)<.42)tight++
  }
 }
 for(const R of routes)for(const a of R.agents.slice(0,R.count))if(a.peer&&Math.abs(a.d-a.peer.d)<1)pair++
}
const state=()=>routes.flatMap(r=>r.agents.map(a=>[a.d,a.lat,a.phase]))
paused=state();run(far,92,710,sun,1,true);assert.deepEqual(state(),paused)
console.log({passed,least,pair,brakes,crossings,tight})
assert(passed.every(v=>v>5)&&least>.54&&pair>200&&brakes>200)
console.log(routes.length+' routes, shifts, queue intervals, pause & spawns OK')
