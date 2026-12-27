import './verify.mjs'
import {blocks} from './core.js'
for(let a of blocks)if(a.w>4&&a.d>3&&((a.x< -80&&a.z> -350)||(a.x> -110&&a.x<210&&a.z< -1730)||(a.x< -385&&a.z< -530&&a.z> -1110)))console.log([a.x,a.z,a.w,a.d].map(Math.round).join(','))
