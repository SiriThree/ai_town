import './verify.mjs'
import {buildHall} from './halls.js'
import assert from 'node:assert/strict'
for(let k=0;k<8;k++){
 let h=buildHall(k,720)
 assert(h.seats.length>0)
 h.scene.traverse(o=>{if(o.isInstancedMesh)assert(o.instanceMatrix.array.every(Number.isFinite))})
 console.log(k,h.seats.length,h.walls.length)
 h.dispose()
}
