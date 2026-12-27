import './verify.mjs'
import assert from 'node:assert/strict'
import {references} from './references.js'
import {residents,places,journey} from './students.js'
import {valid} from './navigation.js'
import {buildings} from './registry.js'
import {book,record} from './bonds.js'
import {advanceDay} from './term.js'
import {profile} from './passport.js'
import {recruit} from './project21.js'
import {nodes} from './atlas.js'
import {projects} from './newcampus.js'
assert.equal(references.length,34)
for(const [k,n,x,z,w,d] of projects)assert(valid(x,z+d/2+14),k)
for(const k of Object.keys(places))assert(nodes[k])
for(const k of ['lib','food2','mech','middle','cafe7','electric','phd']){
 for(const v of ['lib','food2','mech','middle','cafe7','electric','phd']){
  if(k===v)continue
  const curve=journey(k,v);assert(curve.getLength()>0)
  if(k==='electric'&&v==='lib'){
   const issues=[]
   for(let i=0;i<=500;i++){
    const {x,z}=curve.getPoint(i/500)
    if(!valid(x,z))issues.push([Math.round(x),Math.round(z)])
   }
   assert.equal(issues.length,0)
  }
 }
}
const peer=residents[72];peer.energy=80;profile().research={stage:0}
record(peer,'12:00','同组',4)
recruit(peer);assert.equal(profile().research.peer,peer.name)
for(let j=0;j<12;j++)advanceDay(residents,places)
assert.equal(book.moments.length,80)
assert(book.moments.every(e=>places[e.to]&&residents[e.id]))
assert.equal(JSON.parse(JSON.stringify(book)).player.research.peer,peer.name)
console.log(buildings.length,references.length,book.moments.length)
