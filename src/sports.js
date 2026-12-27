import * as T from 'three'
import {b,s,block,publish,facadeTile as tile} from './core.js'
import {tree,lamp,sign} from './east.js'
import {rod} from './planting.js'
import {name} from './commons.js'
import {cycle} from './library.js'
const pale=0xfff3da,red=0xb84b35,green=0x59843d,steel=0x364957,glass=0x426078,S=[-1,1],pi=Math.PI
export {track} from './track22.js'
function ring(x,z,r,h,width,color,N=54,start=0,end=2*pi){
 for(let j=0;j<N;j++){
  const a=start+(j+.5)*(end-start)/N
  tile(x+Math.sin(a)*r,h,z+Math.cos(a)*r,r*(end-start)/N+.016,.021,width,a,color)
 }
}
function stadium(){
 b(-406,.062,-1620,96,.107,86,red)
 for(let i of S){
  const x=-406+i*48
  for(let j=0;j<118;j++){
   const u=(j+.5)*43/118,w=2*Math.sqrt(43**2-u*u)
   b(x+i*u,.061,-1620,.37,.108,w,red)
  }
  for(let j=0;j<=8;j++){
   let r=33+j*1.22
   b(-406,.128,-1620+i*r,96,.016,.078,pale)
   ring(x,-1620,r,.128,.085,pale,78,i<0?pi:0,i<0?2*pi:pi)
  }
  for(let j=0;j<16;j++)b(-404+j*6,.132,-1620+i*37.87,.083,.02,1.42,pale)
  b(-449,.132,-1620+i*37.89,.15,.02,9.65,pale)
  

 }
 for(let j=0;j<18;j++)b(-457+j*6,.095,-1620,6,.084,65.5,j%2?0x679742:0x588a3e)
 b(-406,.157,-1620,.15,.023,63.5,pale)
 ring(-406,-1620,9.15,.157,.16,pale)
 for(let i of S){
  b(-406,.157,-1620+i*31.7,104,.023,.15,pale)
  b(-406+i*52,.157,-1620,.15,.023,63.5,pale)
  for(let l of [5.5,16.5]){
   b(-406+i*(52-l),.157,-1620,.16,.025,l*2+7.28,pale)
   for(let k of S)b(-406+i*(52-l/2),.157,-1620+k*(l+3.64),l,.025,.16,pale)
  }
  const x=-406+i*52
  b(x,2.58,-1620,.15,.15,7.58,pale)
  for(let k of S){
   b(x,1.34,-1620+k*3.66,.14,2.5,.14,pale)
   rod(x,2.59,-1620+k*3.66,x+i*2,.14,-1620+k*3.66,.09,pale)
   b(x,.76,-1620+k*31.6,.05,1.42,.05,pale)
   b(x,1.3,-1620+k*31.6+.22,.05,.37,.48,0xffbf35)
  }
  for(let j=0;j<24;j++)rod(x,2.51,-1623.63+j*.316,x+i*2,.16,-1623.63+j*.316,.024,pale)
  for(let j=0;j<10;j++)b(x+i*j*.21,2.49-j*.25,-1620,.024,.025,7.33,pale)
  for(let j=0;j<23;j++){
   let X=-514+j*9.6
   if(i<0&&(j===12||j===18))continue
   tree(X,-1620+i*47,10+j%7,j%7===2,j%9===3)
  }
  for(let j=0;j<4;j++){
   let X=-479+j*49,Z=-1620+i*44.2
   b(X,8.8,Z,.25,17.6,.25,steel)
   for(let u=-2;u<=2;u++)for(let k=0;k<2;k++){
    b(X+u*.77,17+k*.71,Z,.75,.66,.49,steel)
    b(X+u*.77,17+k*.71,Z-i*.26,.59,.49,.16,pale)
   }
  }
 }
 for(let j=0;j<14;j++)tree(-507,-1659+j*6,9+j%6,false,j%8===2)
 for(let j=0;j<8;j++){
  let z=-1653.6-j*1.22
  b(-450,.127,z,.32,.016,.51,0xe8ce85)
  b(-447,.128,z,.28,.016,.58,pale)
 }
 for(let i of S)for(let j=0;j<5;j++){
  const x=-432+j*12,z=-1620+44*i
  b(x,.58,z,5.7,.16,.62,0xa96a3d)
  for(let k of S)b(x+2*k,.29,z,.18,.53,.6,steel)
 }
 publish('南区体育场',0)
}
function gym(){
 const X=-282,Z=-1599
 b(X,9,Z,43,18,38,pale);block(X,Z,43,38)
 b(X,18.22,Z,44,.57,39,0xe2dfd6)
 b(X,18.56,Z,41,.22,36,0x918983)
 for(let i of S){
  for(let j=-8;j<=8;j++){
   const x=X+j*2.42
   b(x,8.07,Z+19.16*i,1.73,14.5,.38,glass)
   b(x+1.03,8.04,Z+19.7*i,.48,15.8,1.5,pale)
   for(let k of [4,8,12,15])b(x,k,Z+19.36*i,2.21,.47,.66,pale)
  }
  for(let j=-6;j<=6;j++)b(X+i*21.61,10,Z+j*2.63,.44,11.3,1.42,glass)
 }
 name(X,16.72,Z-19.06,'体育馆',7.56,1.72,pi,'#ae7729')
 b(X,4.14,Z-21.46,22,.55,5.92,pale)
 for(let i of S)b(X+i*9.54,2.07,Z-23.4,.72,4.14,.72,pale)
 b(X,.024,-1640,19,.094,44,0xbaaf99)
 for(let i of S)for(let j=0;j<6;j++){
  tree(X+i*12,-1628-j*5.2,11+j%4,j%3===2,j===4)
  b(X+i*9,.43,-1628-j*5.2,1.86,.84,5.21,0x526c27)
  if(j%2)lamp(X+i*7,-1628-j*5.2)
 }
 for(let j=0;j<15;j++)cycle(-300,-1653+j*.87,j)
 publish('南区体育馆',0)
}
function hoops(){
 b(-256,.016,-1492,76,.105,8,0x8c8981)
 b(-274,.016,-1445,7,.098,108,0x929080)
 for(let j=0;j<5;j++){
  const z=-1480+j*19,x=-303
  b(x,.021,z,33,.11,18.89,0xb54f40)
  b(x,.087,z,28,.039,15,0x416a8f)
  b(x,.127,z,.106,.017,15,pale)
  ring(x,z,1.8,.127,.1,pale,30)
  for(let i of S){
   b(x+14*i,.13,z,.11,.021,15,pale)
   b(x,.13,z+i*7.5,28,.021,.11,pale)
   b(x+11*i,.12,z,5.8,.019,4.87,0xc26549)
   ring(x+i*12,z,6.32,.142,.1,pale,32,i>0?pi:0,i>0?2*pi:pi)
   ring(x+i*8.2,z,1.82,.143,.1,pale,32)
   b(x+i*15,.99,z,.58,1.94,.82,0x245e5e)
   rod(x+i*15,1.92,z,x+i*13.11,3.69,z,.18,0x245e5e)
   b(x+i*12.98,3.56,z,.12,1.1,1.83,pale)
   b(x+i*12.9,3.41,z,.075,.62,.82,0xb54b2a)
   b(x+i*12.84,3.41,z,.07,.49,.69,pale)
   ring(x+i*12.52,z,.26,3.13,.054,red,14)
   for(let q=0;q<10;q++)b(x+i*12.52+.18*Math.sin(q*.628),2.93,z+.18*Math.cos(q*.628),.03,.38,.03,pale)
  }
 }
 for(let i of S)for(let j=0;j<22;j++){
  b(-303+i*17,.97,-1492+j*5,.14,2,.14,steel)
  if(j%2===0)tree(-303+i*21,-1492+j*5,10+j%6,false,j%8===0)
 }
 for(let j=0;j<57;j++)tree(-337-j%4*8,-1501+j*2.12,11+j%9,false,j%7===0)
 for(let j=0;j<8;j++){
  let Z=-1485+j*12
  b(-331,1.23,Z,.14,2.43,.13,steel)
  b(-320,2.23,Z,.13,4.41,.12,steel)
  b(-320,4.43,Z+6,.12,.09,12,steel)
  for(let k=0;k<12;k++)b(-320,2.22,Z+k,.03,4.43,.027,steel)
 }
 for(let j=0;j<18;j++)tree(-265,-1493+j*6,10+j%7,j%5===0,false)
 for(let i of S)for(let j=0;j<12;j++)tree(-275-j*5,-1442+i*56,11+j%5,false,false)
 publish('室外篮球场',0)
}
export function courtSports(){stadium();gym();hoops()}
