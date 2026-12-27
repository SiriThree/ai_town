import './verify.mjs'
import assert from 'node:assert/strict'
import {book} from './bonds.js'
import {residents as P,places as N,locate,dayActors,journey} from './students.js'
import {term,advanceDay,elapsedDays} from './term.js'
import {resolveEvents,circles} from './society.js'
import {setSky} from './phenology.js'
import {buildings} from './registry.js'
import {world} from './core.js'
import {landmarks} from './atlas.js'
import {towers} from './north.js'
import {valid} from './navigation.js'
for(const p of landmarks){
 const w=world(p.x,p.z);assert(Math.hypot(p.east-w.east,p.south-w.south)<.001)
}
assert.equal(P.length,504);assert.equal(towers.length,10)
assert.equal(new Set(buildings.map(b=>b.id)).size,buildings.length)
let events=0,cnt=0
for(let day=1;day<=365;day++){
 setSky(Math.floor((day%126)/32),day%6)
 const daily=circles(P,N)
 assert.equal(book.day,day)
 for(const m of [420,735,812,864,931,1140]){
  dayActors(m,day*1500+m,true)
  resolveEvents(P,N,m)
  for(const a of P){
   assert(Number.isFinite(a.x+a.z+a.yaw),a.name)
   for(let i=1;i<a.day.length;i++){
    assert.equal(a.day[i].from,a.day[i-1].to)
    assert(a.day[i].m>a.day[i-1].m)
   }
   cnt++
  }
 }
 for(const e of daily){
  assert(e.complete)
  const attendees=e.members.map(i=>P[i])
  assert.equal(new Set(attendees.map(a=>a.day[5].to)).size,1)
  events++
 }
 assert.equal(resolveEvents(P,N,1350),0)
 advanceDay(P,N)
}
const res=elapsedDays(P,N,480,1440*9)
assert.equal(res.days,7);assert.equal(res.m,480)
assert(Object.keys(book.circles).length<=8)
assert(Object.keys(book.deliberation).length<=15)
console.log(JSON.stringify({days:365,locations:landmarks.length,people:P.length,events,cnt,edges:Object.keys(book.network).length,bytes:Buffer.byteLength(JSON.stringify(book))}))
