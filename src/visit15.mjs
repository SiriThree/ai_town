import './verify.mjs'
import {valid} from './navigation.js'
import {buildings} from './registry.js'
import {blocks} from './core.js'
import {references} from './references.js'
import {infill} from './infill.js'
import assert from 'node:assert/strict'
for(const [s,n,d,id] of references)assert(buildings.some(b=>b.id===id),n)
for(const [k,t,x,z,w,d] of infill){
 const bad=blocks.filter(b=>b.w>4&&b.d>3&&Math.abs(b.x-x)<b.w+w/2&&Math.abs(b.z-z)<b.d+d/2&&(Math.abs(b.x-x)>w/2||Math.abs(b.z-z)>d/2))
 assert.equal(bad.length,0,k);for(let i=6;i<=16;i++)assert(valid(x,z+d/2+i),k)
}
assert(valid(48,-1397));console.log('visits OK')
