import {writeFileSync} from 'node:fs'
import {gates} from './landmarks22.js'
await import('./verify.mjs')
const {blocks}=await import('./core.js')
const {valid}=await import('./navigation.js')
for(const [name,x,z] of gates)if(!valid(x,z))throw Error(name+' blocked')
writeFileSync('barriers22.json',JSON.stringify(blocks.filter(q=>q.h>0).map(q=>[q.x,q.z,q.w,q.d])))
console.log('Compiled obstacles',blocks.length)
