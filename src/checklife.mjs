import './verify.mjs'
import {residents,locate} from './students.js'
import {valid} from './navigation.js'
import {extra,sample} from './flow.js'
import assert from 'node:assert/strict'
const tested=new Set()
assert.equal(new Set(residents.map(a=>a.name)).size,504)
for(const a of residents){
 assert.equal(a.day.length,10)
 assert.equal(residents.find(q=>q.name===a.peerName).peerName,a.name)
 for(const h of a.day.slice(1)){
  const k=h.from+'-'+h.to
  locate(a,h.m,0)
  assert(a.inTransit&&a.leg===h)
  locate(a,h.m+Math.ceil((h.length/h.speed+1)/60),0)
  assert(!a.inTransit&&a.leg===h&&valid(a.x,a.z),'arrival '+k+' '+a.x+','+a.z)
  if(tested.has(k))continue
  tested.add(k)
  for(let d=0;d<h.length;d+=.35){
   const p=h.curve.getPoint(d/h.length),v=h.curve.getTangent(d/h.length)
   for(let l of [-1.38,0,1.38])assert(valid(p.x+v.z*l,p.z-v.x*l),k+' blocked at '+d)
  }
 }
}
for(let [j,R] of extra.entries())for(let d=0;d<R.length;d+=.24)for(let v of [-1,0,1])assert(valid(...sample(R,d,v)),'street '+j+' at '+d)
for(let [x,z] of [[-297,-1702],[-450,-1656],[-282,-1649],[-283,-1479],[-166,-1649],[-330,-1779],[-297,-1706]])assert(valid(x,z),'spawn '+x+','+z)
console.log('Students',residents.length,'daily trips',tested.size,'local routes',extra.length,'OK')
