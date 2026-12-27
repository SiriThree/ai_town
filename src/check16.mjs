import './verify.mjs'
import {valid} from './navigation.js'
import {buildings} from './registry.js'
import {blocks} from './core.js'
import {projects} from './newcampus.js'
import {journey} from './students.js'
for(const [k,t,x,z,w,d] of projects){
 const bad=blocks.filter(b=>b.w>4&&b.d>3&&Math.abs(b.x-x)<b.w+w/2&&Math.abs(b.z-z)<b.d+d/2&&(Math.abs(b.x-x)>w/2||Math.abs(b.z-z)>d/2))
 if(!valid(x,z+d/2+14)||bad.length)console.log(k,bad.slice(0,2),valid(x,z+d/2+14))
}
let c=journey('mech','lib'),fail=[]
for(let i=0;i<=800;i++){let {x,z}=c.getPoint(i/800);if(!valid(x,z))fail.push([x,z].map(Math.round))}
console.log(fail.length,fail.filter((_,i)=>i%10===0).slice(0,25))
console.log(buildings.filter(q=>!q.anchor).map(q=>q.id))
