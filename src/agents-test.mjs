import './verify.mjs'
import {residents,places,locate,journey} from './students.js'
import {agent,booking,relations,meetings} from './agents.js'
import {valid} from './navigation.js'
import assert from 'node:assert/strict'
for(const a of residents){
 locate(a,435,0)
 agent(a,'你好',435,journey,places)
 assert(agent(a,'还记得我吗',435,journey,places).includes('招呼'))
 const text=agent(a,'晚上20:00一起去'+(a.east?'主图':'中院'),435,journey,places)
 const slot=booking(a)
 assert(slot,text)
 locate(a,slot.depart,0);assert.equal(a.step,10)
 locate(a,1200,0);assert.equal(a.room,a.east?0:2);assert(valid(a.x,a.z))
 agent(a,'取消',435,journey,places);locate(a,435,0);assert.equal(a.day.length,10)
}
console.log('504 meetings, recall, route changes, seat destinations and cancellation OK')
