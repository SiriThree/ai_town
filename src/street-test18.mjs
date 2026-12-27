import './verify.mjs'
import assert from 'node:assert/strict'
import {streetsFilm} from './streetsFilm18.js'
import {valid} from './navigation.js'
import {paths18,lanes,nearLane} from './links18.js'
import {crowns} from './botany.js'
import {collision} from './core.js'
assert.equal(paths18.length,19)
let checks=0
for(const {x,z,dx,dz,l} of lanes){
 for(let i=0;i<=Math.ceil(l*2);i++)for(let a of [-1.55,0,1.55]){
  let t=i/Math.ceil(l*2),u=x+t*dx+dz*a/l,v=z+t*dz-dx*a/l
  assert(valid(u,v),'blocked '+[u,v]);checks++
 }
}
assert.equal(crowns.filter(([x,z])=>nearLane(x,z,-.85)).length,0)
for(let [n,h,a,c] of streetsFilm){
 assert([...a,...c,h].every(Number.isFinite))
 for(let i=0;i<=36;i++){
  let [x,y,z]=a.map((v,j)=>v+(c[j]-v)*i/36)
  assert(!collision(x,z,.32,y),n+' '+[x,y,z])
 }
}
console.log(JSON.stringify({routes:paths18.length,metres:Math.round(lanes.reduce((a,k)=>a+k.l,0)),checks,shots:streetsFilm.length}))
