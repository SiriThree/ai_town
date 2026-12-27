import './verify.mjs'
import {extra,sample} from './flow.js'
import {collision,blocks} from './core.js'
import {valid} from './navigation.js'
import {journey} from './students.js'
let failures=0
for(let R of extra.filter(a=>a.zone).concat([{label:'机动主图',curve:journey('mech','lib'),width:0}])){
 let bad=[]
 R.length=R.curve.getLength()
 for(let j=0;j<R.length;j+=.66)for(let side of [-.8,0,.8]){
  const [x,z]=sample(R,j,side)
  if(!valid(x,z))bad.push([Math.round(x),Math.round(z)])
 }
 if(bad.length){failures++;let [x,z]=bad[0];console.log(R.label,bad.length,bad[0],bad.at(-1),blocks.filter(q=>Math.abs(x-q.x)<q.w+1&&Math.abs(z-q.z)<q.d+1).map(q=>Object.values(q).map(Math.round)).slice(0,1))}
}
if(failures)process.exitCode=1
import {doors} from './atlas.js'
import {reel16} from './fly16.js'
import assert from 'node:assert/strict'
for(let [x,z,r,id] of doors)assert(valid(x,z),id)
assert.equal(reel16().length,34)
for(const [n,t,a,b] of reel16())assert([...a,...b,t].every(Number.isFinite),n)
