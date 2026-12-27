import './verify.mjs'
import {s,stream,recolor} from './core.js'
import {setSky,seats} from './phenology.js'
import {Vector3,Matrix4} from 'three'
import {flow} from './flow.js'
import {locate,residents} from './students.js'
import assert from 'node:assert/strict'
const camera=new Vector3(-326,4,-1996)
stream(camera)
const run=flow()
assert(seats.length>3)
function digest(){
 let total=0
 for(const m of s.children)if(m.isInstancedMesh&&m.name.includes('/')){
 for(const v of m.instanceColor.array)total+=v
 }
 return total
}
const original=digest(),values=[]
for(let k of [0,1,3,2]){
 setSky(k,0);recolor();values.push(digest())
 for(let w=0;w<6;w++){
  setSky(k,w)
  const n=run(camera,1+w*.04,985,new Matrix4(),1,true)
  assert(n>0)
 }
}
assert.equal(new Set(values).size,4)
assert.equal(values.at(-1),original)
let shelters=0
for(let m=900;m<1210;m+=10)for(const a of residents){
 setSky(1,0);locate(a,m,1)
 if(!a.running&&!a.playing)continue
 setSky(1,2);locate(a,m,1)
 assert(a.status.startsWith('避雨雪'));shelters++
}
assert(shelters>0)
console.log('season restore, 24 combinations, shelters OK',seats.length,shelters)
