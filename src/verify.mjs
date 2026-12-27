import assert from 'node:assert/strict'
import * as T from 'three'
globalThis.document={createElement(){return {getContext(){return new Proxy({},{get:(_,k)=>k==='createRadialGradient'?()=>({addColorStop(){}}):()=>{}})}}}}
const {district,bounds}=await import('./district.js')
const {collision,stream,world,s}=await import('./core.js')
const {promenade}=await import('./cast.js')
district()
const {volume}=await import('./canopy.js')
const {gardenMotion}=await import('./breeze.js')
const wind=gardenMotion()
for(const t of [0,4,20,47])wind(t)
assert(volume.image.data.some(x=>x>0))
const update=promenade()
for(let t=0;t<40;t+=.5)update(t)
for(let z=19;z>-136;z-=.1)assert(!collision(0,z,.42),'Blocked on axis '+z)
for(let z=-99;z<0;z++) {
 const [x,y]=bounds(z+.5)
 assert(collision((x+y)/2,z+.5,.42),'Missing bank '+z)
}
for(let [x,z] of [[-5,-41],[-59,-26],[38,-29],[0,-30],[0,-99],[0,19],[-27,-37],[0,3.7]])assert(!collision(x,z,.42),'Bad spawn '+[x,z])
for(let x=-16;x<17;x+=.1)if(Math.abs(x)>2)assert(collision(x,0,.42))
assert(Math.abs(world(0,-106).east+100)<1)
assert(Math.abs(world(0,-106).south-35)<1)
for(let [x,y,z] of [[62,73,-153],[0,2,29],[-150,50,60],[90,32,-140],[0,2,29]]){
 stream(new T.Vector3(x,y,z))
 s.updateMatrixWorld()
 let count=0
 s.traverse(o=>{if(o.isInstancedMesh){count+=o.count;assert(o.matrixWorld.elements.every(Number.isFinite))}})
 console.log(x,y,z,count)
}
