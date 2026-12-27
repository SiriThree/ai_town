import './verify.mjs'
import assert from 'node:assert/strict'
import {residents,locate,dayActors,places} from './students.js'
import {reply,link,record,book} from './bonds.js'
import {setSky} from './phenology.js'
import {lanterns,pool} from './lanterns.js'
import {valid} from './navigation.js'
const q=residents[0]
setSky(2,0)
dayActors(435,0,true)
assert(q.paired&&q.encounters.length===1)
reply(q,2,'07:15',places)
assert(reply(q,0,'07:16',places).includes('问起心情'))
for(let k=0;k<55;k++)record(q,String(k),'同行',4)
assert.equal(link(q).score,100)
assert.equal(book.log.length,40)
assert.equal(link(q).events.length,6)
for(const w of [0,2,5,0]){
 setSky(1,w)
 for(const a of residents){
  locate(a,1030,0)
  if(w&&!a.east)assert(a.leg.to==='gym'&&!a.R.ride)
  for(let i=1;i<a.day.length;i++){
   const h=a.day[i]
   assert.equal(h.from,a.day[i-1].to)
   assert(h.length>0)
   for(let k=0;k<=10;k++){
    locate(a,h.m,k*h.length/h.speed/10)
    assert(Number.isFinite(a.x+a.z+a.hunger+a.energy))
    assert(valid(a.x,a.z),'blocked '+a.index+' '+h.to)
   }
  }
 }
}
assert(lanterns.length>0&&pool.image.data.some(n=>n>200))
console.log('Memory, decisions, 504 itineraries, 4 forecasts and',lanterns.length,'lamp coordinates OK')
