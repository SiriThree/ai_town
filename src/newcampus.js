import {terraces18} from './terraces18.js'
import {streets18} from './shade18.js'
import {endGrain,life18,back18} from './courts18.js'
import {enrich} from "./relief17.js"
import {layers16} from "./layers16.js"
import {commonGround} from "./commons16.js"
import {b,block,publish} from './core.js'
import {bay} from './signature.js'
import {name} from './commons.js'
import {tree,lamp} from './east.js'
import {infill,buildInfill} from './infill.js'
import {schools,schools17} from './faculties17.js'
import {lee,lantern,medicine,libraryCourt,screen,roof} from './landmarks17.js'
export const projects=[...infill,...schools,
 ['clocktower','行政楼',49,-742,68,23,5,39],
 ["ship", "木兰船建大楼", 213, -76, 77, 60, 4, 50],
 ["forge", "新工程馆", -347, -44, 91, 57, 8, 51],
 ['arena21','霍英东体育中心',519,-2210,119,119,3,38],
 ["tdlib", "李政道图书馆", 319, -2097, 74, 48, 5, 32],
 ["medicine", "文选医学大楼", 352, -543, 85, 42, 6, 52],
 ["biology", "生命科学技术学院", 266, -381, 111, 92, 5, 40],
 ["farm", "农生实验温室", 539, -255, 102, 84, 1, 53],
 ['residence','北区生活街',548,-1169,140,66,6]
]
const ivory=0xece5d6,red=0xb44933,g=0x384e61,blue=0x74909c,slate=0x484754
function row(x,z,w,d,n,style=0){
 const B=bay(x,z)
 block(x,z,w,d,n*3.8);B(0,1.9*n,0,w,n*3.8,d,style?ivory:red)
 for(let a of [-1,1])for(let f=0;f<n;f++){
  let y=2+3.8*f
  B(0,y-1.85,a*d/2,w+.41,.26,.97,ivory)
  for(let j=2;j<w;j+=3.63){
   B(j-w/2,y,a*d/2,style?3.31:2.46,2.52,.37,(j+f)%4<2?blue:g)
   B(j-w/2,y,a*(d/2+.25),.1,2.56,.17,slate)
   B(j-w/2,y+.66,a*(d/2+.24),2.5,.11,.13,ivory)
  }
  for(let j=2;j<d;j+=4)B(a*w/2,y,j-d/2,.21,2.37,1.71,g)
 }
 B(0,n*3.8+.31,0,w+1,.61,d+1,ivory)
 endGrain(B,w,d,n,style)
 for(let j=-2;j<=2;j++)B(j*w*.15,n*3.8+1,0,2.63,1.1,4,blue)
}
export function additions(){
 b(311,-1.1,-1680,226,2,740,0x83944c)
 b(538,-1.1,-1730,246,2,248,0x83944c)
 b(453,-1.1,-1730,135,2,30,0x83944c)
 b(407,.022,-1638,10,.034,881,0x666867)
 b(478,.024,-1674,150,.037,8,0x666867)
 b(-178,-1.08,-958,220,2,259,0x83944c)
 for(const [x,z,w,d] of [[-285,-125,277,267],[221,-135,163,228],[-454,-807,364,591],[163,-2060,514,510],[552,-312,259,319]])b(x,-1.08,z,w,2,d,0x84994b)
 buildInfill(row);schools17(row)
 b(431,-1.15,-2131,474,2,359,0x819346)
 b(541,-1.12,-769,222,2,541,0x819346)
 b(452,.012,-2055,280,.043,9,0x65656a)
 b(519,.015,-2105,11,.041,103,0x696a6a)
 for(const [key,title,x,z,w,d,n] of projects.slice(infill.length+schools.length)){
  let B=bay(x,z)
  B(0,-.51,0,w+37,1,d+46,0x809447)
  B(0,.029,d/2+10,w+11,.054,19,0xcbbca2)
  for(const a of [-1,1])for(let i=1;i<5;i++){
   const X=x+a*(w*.19+i*w*.075)
   tree(X,z+d/2+17,6+i*1.55,true,i%3===2)
   if(i===1)lamp(X,z+d/2+13)
  }
  if(key==='clocktower'){
   lantern(B,x,z)
   row(x,z,w,d,n)
   for(let j=0;j<13;j++)B(0,19.5+j*.44,0,72-j*1.3,.54,26-j*2,red)
   B(0,25,4,10,16,10,red)
   for(let j of [31,34])B(0,j,4,13,.7,13,ivory)
   for(let i=0;i<9;i++)B(0,34.5+i*.62,4,12-i*1.38,.66,12-i*1.38,red)
   for(let i=0;i<4;i++){
    const C=bay(x,z+4,i*Math.PI/2)
    for(let j=-10;j<=10;j++)C(j*.25,27,5.04,.27,.32+Math.sqrt(100-j*j)*.5,.32,slate)
    for(let j=0;j<12;j++)C(2.44*Math.cos(j*.524),27+2.44*Math.sin(j*.524),5.34,.27,.27,.15,ivory)
    C(0,28,5.41,.18,2,.14,ivory);C(.69,27,5.41,1.38,.21,.15,ivory)
   }
  }else if(key==='ship'){
   row(x,z,w,d,4)
   for(let j=-6;j<=6;j++)B(j*5,8,31,.6,16,1.6,ivory)
   for(let j=0;j<12;j++)B(0,16+j*.54,0,80,.72,63-j*5.1,j%3?0x544946:slate)
   for(let a of [-1,1])B(a*17,8,31,2.64,16,3,ivory)
   B(0,15.6,27,36,1.85,10,ivory)
  }else if(key==='forge'){
   for(let a of [-1,1]){
    row(x+a*34,z,22,56,3,1)
    row(x,z+a*21,46,14,3,1)
   }
   for(const a of [-1,1]){
    B(a*27,22,0,37,21,43,g)
    for(let i=0;i<27;i++)B(a*27,12+i*.78,0,38,.36,45,ivory)
    for(let k=0;k<18;k++)B(a*27+k-8,22,22.61,.41,21,1,0xb9babc)
   }
  }else if(key==='arena21'){
   for(let i=0;i<80;i++){
    const a=i*Math.PI/40,C=bay(x,z,a)
    block(x+55*Math.sin(a),z+55*Math.cos(a),6,6,18)
    C(0,7,55,4.9,14,9,ivory);C(0,14,54,4.94,.73,12,roof21)
    C(0,5,59.55,3.76,8,.38,g)
    for(let j=0;j<17;j++){
     const r=49-3*j
     C(0,14+12*Math.sqrt(1-(r/50)**2),r,r*.082+.21,1.81,3.6,i%4?0x87a8b8:ivory)
    }
   }
  }else if(key==='tdlib'){
   lee(B,x,z);libraryCourt(B,x,z);publish(title,0);continue
  }else if(key==='medicine'){
   medicine(B,x,z);publish(title,0);continue
  }else if(key==='biology'){
   const bio=key==='biology'
   for(let j=-15;j<=15;j++){
    const a=j*(bio?.098:.04),r=bio?49:61,X=x+Math.sin(a)*r,Z=z+(bio?11:-44)+(bio?-1:1)*r*Math.cos(a),C=bay(X,Z,bio?-a:a)
    const W=bio?5.2:2.71
    C(0,1.9*n,0,W,n*3.8,12,g);block(X,Z,W,11,23)
    for(let dir of [-1,1]){
     C(0,1.9*n,6.16*dir,.6,n*3.8,1.1,bio?red:ivory)
     for(let k=0;k<n;k++)C(0,k*3.8,dir*6,W+.14,.89,1.16,ivory)
    }
    C(0,n*3.8,0,W+.4,.72,14,ivory)
    if(bio)C(0,n*3.8+1,0,.43,1.6,17,red)
   }
   life18(B,x,z,row);publish(title,0);continue
  }else if(key==='farm'){
   for(let i=-3;i<=3;i++){
    let u=i*14
    B(u,1.87,0,11,3.7,75,blue);block(x+u,z,11,75,6)
    for(let j=-5;j<=5;j++)B(u+j,4+2.4*Math.sqrt(1-j*j/26),0,1.06,.76,75,0xa6c3cd)
    for(let j=-35;j<=35;j+=5)B(u,3.41,j,11.36,.21,.12,ivory)
   }
  }else{
   for(let i=-1;i<=1;i++){
    row(x+i*46,z,39,55,6)
    for(let k=0;k<5;k++)B(i*46+k*7-14,3.45,30,6.8,.48,5,[red,0x387069,slate][k%3])
   }
  }
  B(0,2.78,d/2+2,18,5.52,3,slate)
  B(0,1.9,d/2+3.55,13,3.72,.21,g)
  for(let i=-4;i<=4;i++)B(i*1.62,1.92,d/2+3.7,.09,3.8,.2,ivory)
  name(x,4.65,z+d/2+3.59,title,title.length*1.03,1,0,'#ffe5b0')
  publish(title,0)
 }
 enrich(projects);commonGround(row);layers16(row);back18();terraces18();streets18()
}

const roof21=0xd4dce3
