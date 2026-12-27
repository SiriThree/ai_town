import {DatabaseSync} from 'node:sqlite'
import {simulation} from './world22.js'
import {socialWorld} from './social228.js'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:'),world=simulation(db),log=[],live=new Map()
const social=socialWorld(db,live,(w,m)=>log.push(m),world)
const w={room:'测试',p:{id:1,x:0,z:19,name:'阿唐'}}
live.set(1,w)
const t=Date.now
try{
 social.tick()
 await social.handle(w,{t:'speak',agent:0,text:'我喜欢摄影'})
 Date.now=()=>t()+20000
 world.tick();social.tick()
 const m=social.scene(w)
 assert.equal(m.plans[0].i,9)
 assert.equal(m.plans[0].members.length,0)
 assert(log.some(a=>a.via==='招呼'))
 for(let i=0;i<30;i++)social.tick()
 const q=social.scene(w).friends[0]
 assert(Math.hypot(q.x,q.z-19)<3)
 console.log('PASS proactive greeting, approach and preference-based invitation')
 const [,x,z]=world.near({x:-12,z:-1048}).actors[0];const at={...w,p:{...w.p,x,z}}
 const actors=social.scene(at).students
 assert(actors.length);{
  await social.handle(at,{t:'speak',agent:actors[0][0],text:'我喜欢看书'})
  assert(log.some(m=>m.t==='voice'&&m.name===actors[0][1]&&m.text.includes('看书')))
  console.log('PASS nearby student',actors[0])
 }
}finally{Date.now=t;db.close()}
