import {projects,additions} from './newcampus.js'
import {electric,machine} from './signature.js'
import {sites,expand} from './quarter.js'
import {b,block,publish} from './core.js'
import {cycle} from './library.js'
import {tree,lamp} from './east.js'
import {name} from './commons.js'
import {north,seven} from './north.js'
export const districts={...Object.fromEntries(projects.map(([k,t,x,z,w,d])=>[k,[x,z+d/2-17,t,'MINHANG']])),...Object.fromEntries(sites.map(([k,t,x,z])=>[k,[x,z,t,'CAMPUS DINING']])),
 electric:[-160,-723,'电子信息楼群','INFORMATION'],
 machine:[-264,-206,'机械楼群','MECHANICAL'],
 northside:[820,-1041,'北校区 · 湖心栈桥','NORTH CAMPUS'],seven:[316,-616,'第七餐饮大楼','DINING 07']
}
export function faculty(){
 b(550,-1.04,-790,724,2,1420,0x82954a);b(-470,-1.04,-446,210,2,440,0x81904a)
 for(const [x,z,w,d] of [[428,-781,12,918],[311,-288,240,12],[302,-1224,260,12],[-437,-476,170,10],[-427,-420,11,120]]){
  b(x,.006,z,w,.066,d,0x6b7072)
  for(let u=-Math.max(w,d)*.5+3;u<Math.max(w,d)*.5;u+=6)b(x+(w>d?u:0),.049,z+(w>d?0:u),w>d?2.4:.14,.014,w>d?.14:2.4,0xffefc3)
 }
 for(let z=-1220;z< -349;z+=16){
  for(let side of [-1,1])tree(428+side*11,z,8+Math.sin(z)*2,false,z%3===0)
  lamp(435,z)
 }
 electric();machine();north();seven()
}
