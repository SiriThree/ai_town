import './verify.mjs'
import {valid} from './navigation.js'
import assert from 'node:assert/strict'
for(let [x,z] of [[-210,-1128],[-427,-1107],[-132,-1107],[-262,-1244],[-148,-1244],[-210,-1107]])assert(valid(x,z),'east '+x+','+z)
for(let z of [-1107,-1224])for(let x=-480;x<-26;x++)assert(valid(x,z),'bridge '+x+','+z)
