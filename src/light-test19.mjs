import './verify.mjs'
import assert from 'node:assert/strict'
import {lightWalk} from './sunwalk19.js'
import {stream,s,collision,recolor} from './core.js'
import {setSky} from './phenology.js'
import {shade19} from './foliage19.js'
import {crowns} from './botany.js'
import {Vector3} from 'three'
let tips=0, peak=0, cine=0
assert.equal(lightWalk.length,11)
assert(shade19.image.data.some(n=>n>0))
for(const [name,min,a,b] of lightWalk){
 for(let j=0;j<=30;j++){
  let [x,y,z]=a.map((v,i)=>v+(b[i]-v)*j/30)
  assert(!collision(x,z,.15,y),name+' '+[x,y,z])
  cine++
 }
 stream(new Vector3(...a))
 let count=0
 for(let m of s.children)if(m.isInstancedMesh&&m.name.includes('/')){
  let attr=m.geometry.getAttribute('flora19')
  if(!attr)continue
  assert.equal(attr.count,m.count)
  if(m.name.startsWith('叶缘/'))count+=m.count
  if(attr.array.some(x=>x>0&&x<8))assert(m.customDepthMaterial)
 }
 peak=Math.max(count,peak)
 if(count)tips++
}
assert(tips>=5)
for(const k of [3,0,1,2]){setSky(k,0);recolor()}
stream(new Vector3(0,2,24),true)
console.log(JSON.stringify({trees:crowns.length,shots:lightWalk.length,cameraSamples:cine,closeShots:tips,peakTips:peak}))
