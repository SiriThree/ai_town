import {foodFront} from './signature.js'
import {tagLeaf} from './botany.js'
import {b,block,publish,facadeTile as tile} from './core.js'
import {tree,lamp,sign} from './east.js'
import {cycle} from './library.js'
import {name} from './commons.js'
const brick=0xae4d40,red=0xbd2531,cream=0xf1e7d9,glass=0x344f63,dark=0x324047,stone=0xbfb6a5
const S=[-1,1],pi=Math.PI
let seed=622
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function slab(x,z,w,d,n,kind=0){
 const h=kind===3?3.32:4,H=h*n,L=Math.round(d/3.6),l=d/L
 const color=kind===3?0xc6aa91:kind===2?0xc3a879:brick
 if(z===-1168||z===-1169){
  for(let a of S){
   for(let j=0;j<10;j++){
    const v=z+(j-4.5)*6
    b(x+a*2.7,H+.26,v,4.2,.47,5.4,z===-1168?0x526b77:0x979f9d)
    for(let k=-2;k<=2;k++)b(x+a*2.7,H+.52,v+k,4.21,.11,.09,cream)
   }
   b(x+a*(w/2-.7),H/2,z+d/2+.3,.58,H+1,.66,cream)
  }
 }
 b(x,H/2,z,w,H,d,color);block(x,z,w,d,H)
 for(let j of S){
  b(x+j*w*.5,H+.29,z,.27,.61,d+.43,cream)
  b(x,H+.29,z+j*d*.5,w,.61,.25,cream)
  for(let i=0;i<n;i++){
   const y=i*h
   b(x+j*(w/2+.22),y+.23,z,.48,.39,d+.35,cream)
   for(let t=0;t<L;t++){
    const Z=z-d/2+l*(t+.5),X=x+j*w/2
    b(X,y+h*.55,Z,.14,h*.55,l*.8,glass,.48)
    b(X+.106*j,y+h*.55,Z,.093,h*.56,.072,dark)
    b(X+.097*j,y+h*.7,Z,.11,.063,l*.8,cream)
    b(X+.176*j,y+.95,Z,.46,.11,l*.84,cream)
    if(kind===3||t%5===0){
     b(X+.285*j,y+.69,Z+.58,.49,.58,.88,0xddd8c8)
     b(X+.545*j,y+.71,Z+.58,.036,.38,.56,0x898d87)
    }
   }
   const Z=z+j*d/2
   for(let k of [-1,0,1]){
    b(x+k*w*.267,y+2,Z,2.83,2.19,.19,glass,.4)
    b(x+k*w*.267,y+2,Z+j*.133,.085,2.21,.076,cream)
    b(x+k*w*.267,y+2.51,Z+j*.133,2.87,.068,.082,cream)
   }
   b(x,y+.21,Z,w+.62,.32,.75,cream)
  }
 }
 b(x,H+.09,z,w+.58,.17,d+.6,stone)
 for(let i=-1;i<=1;i++){
  b(x,H+.76,z+i*d*.32,4.6,1.5,4.92,stone)
  for(let k=0;k<6;k++)b(x-1.7+k*.69,H+1.57,z+i*d*.32,.27,.19,3.9,dark)
 }
}
function gallery(x,z,w,n){
 for(let i=1;i<n;i++){
  const y=i*4
  b(x,y,z,w,.41,5,cream)
  b(x,y+1.84,z,w,3.4,4.33,glass)
  for(let k of S){
   b(x,y+.17,z+k*2.55,w,.46,.31,cream)
   b(x,y+2.43,z+k*2.22,w,.096,.095,cream)
   for(let t of [-.38,-.19,0,.19,.38])b(x+w*t,y+2,z+k*2.44,.97,3.8,.4,brick)
  }
  for(let j=0;j<=w;j+=1.35)b(x-w*.5+j,y+2,z+2.24,.086,4,.102,cream)
  for(let t of [-.38,-.19,0,.19,.38])b(x+w*t,y+2,z+2.33,.89,4,.37,brick)
 }
 b(x,n*4,z,w+.24,.27,5.18,cream)
}
function round(x,z,R,n){
 block(x,z,R*1.45,R*1.45)
 for(let i=0;i<n;i++){
  const y=i*4
  for(let j=0;j<36;j++){
   const q=pi*j/18,u=Math.sin(q),v=Math.cos(q)
   const arc=(d,h,w,k)=>tile(x+u*d,y+h,z+v*d,1.1+R*.055,w,.68,q,k)
   arc(R-.42,2,3.85,i===0||i===n-1?glass:brick)
   arc(R,.16,.41,cream);arc(R,1.07,.29,cream)
   arc(R-.34,2.69,1.52,glass)
  }
 }
 b(x,n*4,z,R*1.42,.52,R*1.42,cream)
}
function forecourt(){
 // Long low beds, varied ground cover, an outdoor reading bench and poster vitrines.
 for(let side of S){
  const x=side<0?-216.1:-203.9
  for(let z of [-1144,-1164,-1197]){
   b(x,.26,z,2.27,.44,6.28,cream);b(x,.51,z,2.06,.084,6.07,0x49392f)
   block(x,z,2.29,6.28,.61)
   for(let j=0;j<124;j++){
    const X=x+(r()-.5)*1.96,Z=z+(r()-.5)*5.9,y=.55+r()*.32
    b(X,y,Z,.19,.28,.19,j%5<3?0x4e7837:0x829f42)
    if(j%4===0)b(X,y+.18,Z,.105,.081,.113,j%3?0xf8d191:0xf7a7a3)
   }
   for(let j=-2;j<=2;j++)b(x-side*1.42,.527,z+j*.128,.46,.097,.112,0xb87549)
   for(let k of S)b(x-side*1.42,.279,z+k*.23,.23,.45,.084,dark)
  }
  for(let z of [-1140,-1154,-1175]){
   lamp(x,z)
   for(let y of [2.18,3.44])b(x+.51*side,y,z,.97,.05,.06,dark)
   b(x+.52*side,2.8,z,.86,1.23,.069,side<0?0x822033:0x225654)
   name(x+.52*side,2.81,z+.039,'交大',.51,.91,0,'#fff3c9',true)
  }
 }
 for(let i=0;i<160;i++){
  const x=-211+(r()-.5)*14,z=-1138-r()*32
  if(Math.abs(x+210)<3&&i%4!==1)continue
  tile(x,.081,z,.145,.016,.08,r()*pi,0xedbf47);tagLeaf(9,.55+.46*r())
 }
 for(let x of [-198,-222])for(let z of [-1121,-1188])lamp(x,z)
}
function letters(){
 const chars=['1111/1000/1111/0001/1111','0111/0010/0010/1010/1110','1111/0110/0110/0110/0110','1001/1001/1001/1001/1111']
 let X=-213.6
 for(let c of chars){
  c.split('/').forEach((line,i)=>[...line].forEach((v,j)=>{
   if(v==='0')return
   let x=X+j*.371,y=.25+(4-i)*.369
   b(x,y,-1153,.366,.36,.409,red,.27)
   if(r()<.34){
    const tint=r()
    if(tint<.63){
     b(x,y,-1152.787,.213,.197,.018,0xfff3de)
     b(x,y+.016,-1152.772,.18,.131,.016,tint<.3?0x84b2c9:0xe7ac78)
     b(x,y-.015,-1152.758,.18,.059,.013,tint<.3?0x578467:0xb15f48)
     b(x+.026,y+.011,-1152.749,.061,.067,.009,0xeae1bc)
    }
   }
  }))
  X+=1.86
 }
 b(-210.25,.069,-1153,7.63,.112,.95,0x88807b);block(-210.25,-1153,7.7,.9,2)
}
export function academy(){
 // The main north-south spine follows the west ends of the three canal crossings.
 for(let z of [-1107,-1224]){
  b(-293,.014,z,407,.061,14,0x696970)
  for(let k of S)b(-293,.051,z+7.14*k,407,.06,2.84,stone)
  for(let x=-485;x< -97;x+=6)b(x,.052,z,2.8,.013,.111,cream)
  for(let x=-481;x< -97;x+=13){
   if(Math.abs(x+343)<13||Math.abs(x+245)<9||Math.abs(x+210)<11||Math.abs(x+164)<10)continue
   for(let k of S){tree(x,z+k*9.56,7+r()*4,false,x%2===0);if(x%3===0)lamp(x+2,z+k*7.98)}
  }
 }
 for(let x of [-344,-88])b(x,.016,-1190,12,.081,318,0x757373)
 for(let k=0;k<14;k++)b(-344,.078,-1101-k,9.51,.021,.44,cream)
 for(let x of [-99,-132,-165])slab(x,-1168,13,74,4)
 gallery(-148.5,-1200,28,4);gallery(-115.5,-1140,26,4)
 name(-132,3,-1130.61,'东下院',4,.95,0,'#ffebcb')
 for(let [j,x] of [-293,-260,-227,-193].entries()){
  slab(x,-1169,14,79,4)
  gallery(x+16.5,j===1?-1145:-1181,28,4)
  name(x,3.48,-1128.95,'东中院 · '+(j+1),6.71,1.04,0,'#f9edcd')
  if(j===0||j===2)round(x+1.48,-1130,7.55,4)
  if(j===2)for(let f=0;f<4;f++){
   b(x+7.98,f*4+.29,-1155,3.27,.47,48,cream)
   b(x+9.03,f*4+.92,-1155,.52,.93,48,brick)
   b(x+9.03,f*4+1.45,-1155,.62,.14,48,cream)
  }
 }
 b(-195,.019,-1164,226,.064,96,0xd2c9ba)
 for(let j=0;j<25;j++)b(-210,.057,-1178+2.39*j,19.3,.011,.032,0x958679)
 for(let x of [-211,-244,-276,-147,-115])for(let z of [-1194,-1168,-1137]){
  if(x===-211&&z===-1137)continue
  const X=x===-211?x+4:x+2
  b(X,.32,z,4,.53,5,cream);b(X,.637,z,3.6,.154,4.6,0x689237)
  tree(X,z,6.25+2*r(),true,false);block(X,z,4,5,.72)
  for(let k=0;k<38;k++)b(X+r()*3.4-1.7,.82+r()*.24,z+4*r()-2,.37,.34,.38,k%7?0x5c802d:0xf6d4b2)
 }
 forecourt();letters();sign(-201,-1121,'东中院','EAST MIDDLE HALL')
 for(let j=0;j<3;j++)slab(-389-j*38,-1166,17,73,4,2)
 gallery(-407,-1185,31,4);gallery(-447,-1172,35,4)
 round(-386,-1194,12,4);name(-427,3.48,-1128.96,'东上院',4.8,1.11,0,'#ffebce')
 for(let x of [-399,-449,-478])for(let z of [-1210,-1123])tree(x,z,9,true)
 slab(-262,-1300,48,67,3,2)
 foodFront(false)

 for(let x of [-110,-148,-188,-385,-432,-475])for(let j=0;j<2;j++){
  const z=-1277-j*66
  slab(x,z,14,48,6,3)
  b(x,2,z+24.35,6,4,1,glass);b(x,3.7,z+25,7,.29,2.64,cream)
  b(x,4.78,z+24.48,5,1.39,.62,brick)
  name(x,4.77,z+24.83,'东区公寓',3.84,.89,0,'#fff4d9')
  tree(x-11,z+16,10,false);tree(x+11,z-10,8,false)
 }
 for(let x of [-262,-188,-148,-110,-385,-432,-475]){
  b(x,.015,-1247,21,.07,31,stone)
  for(let d of S)lamp(x+8*d,-1242)
 }
 b(-183,.014,-1244,210,.087,6,stone)
 for(let x of [-316,-358,-217])for(let j=0;j<17;j++)tree(x,-1320+j*11,9+r()*3,j%4===2,j%3===1)
 for(let k=0;k<30;k++)cycle(-310,-1157+k*.93,k%5)
 for(let j=0;j<46;j++)cycle(-303,-1254+j*.73,j%5)
 publish('东区教学生活圈',0)
}
