import * as T from 'three'
import {b,s,block,publish,facadeTile as tile} from './core.js'
import {tree, lamp, ribbon, sign} from './east.js'
import {cycle} from './library.js'
import {name} from './commons.js'
import {path} from './network.js'
import {rod} from './planting.js'
import {courtSports} from './sports.js'
const ivory=0xf3dfbb,peach=0xd99270,stone=0xc6b69b,slate=0x323f49,glass=0x426078,white=0xf7edd7,red=0xa23d2c,S=[-1,1],pi=Math.PI
let seed=273
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function hall(x,z,no,len){
 const wall=no%3===1?0xe6b598:peach,h=19.8,L=len*3.4,D=L/2
 b(x,h/2,z,13,h,L,wall);block(x,z,13,L,h)
 b(x,.39,z,13.3,.76,L+.2,0x7e7365)
 b(x,h,z,14,.41,L+1.4,ivory)
 for(let i of S){
  for(let j=0;j<15;j++){
   const u=7.1-j*.468
   b(x+i*u,h+.34+j*.187,z,.57,.22,L+1.25,0xc35c42,.13)
   for(let k of S)b(x+i*u,h+.35+j*.187,z+k*(D+.62),.54,.23,.22,red)
  }
  for(let j=0;j<6;j++){
   const Y=j*3.3
   b(x+6.57*i,Y+3.22,z,.4,.17,L+.2,j%2?ivory:0xb65f44)
   b(x,Y+3.19,z+i*(D+.02),13,.07,.13,0xb57e63)
   b(x,Y+1.66,z+i*(D+.24),2.12,3.28,.51,ivory)
   b(x,Y+1.79,z+i*(D+.54),.88,1.42,.13,glass)
   b(x,Y+1.76,z+i*(D+.64),.91,.073,.085,white)
   for(let a=0;a<len;a++){
    const Z=z+(a+.5)*3.4-D,X=x+6.6*i
    if(!j&&i<0&&Math.abs(Z-z)<2)continue
    b(X,Y+1.93,Z,.26,1.83,2.72,glass,.24)
    b(X+.21*i,Y+1.02,Z,.43,.13,2.97,white)
    b(X+.18*i,Y+2.44,Z,.12,.086,2.74,ivory)
    for(let k of S)b(X+.18*i,Y+1.91,Z+k*.49,.1,1.84,.08,white)
    if(r()<.32)b(X+.17*i,Y+2.09,Z+r()-.5,.09,1.25,.66,[0xbbbbb3,0x868d93,0xb0987c][a%3])
    if(j>0){
     b(X+i*.27,Y+.64,Z+.81,.53,.59,.9,0xd6cfbc)
     b(X+i*.55,Y+.62,Z+.82,.04,.44,.57,0x7b8380)
     if(i<0&&a%2===0){
      b(X-.5,Y+1.07,Z,.092,.088,2.8,slate)
      for(let c=0;c<5;c++)b(X-.5,Y+.7,Z-1.17+c*.58,.05,.73,.047,slate)
      if(r()<.49)for(let c=0;c<3;c++)b(X-.56,Y+.78,Z-1+c*.53,.12,.63+r()*.35,.46,[0x457f94,0xf6e6c4,0xc56143,0xeab654][Math.floor(r()*4)])
     }
    }
   }
  }
  for(let j=-1;j<=1;j++)b(x+6.96*i,9.92,z+j*(D-.08),.14,19.8,.15,ivory)
  const X=x+3
  b(X,4.7,z+i*(D+.12),2.18,1.38,.15,0x356870)
  name(X,4.7,z+i*(D+.215),'西'+no,1.98,.94,i<0?pi:0,'#fcf1d5')
 }
 b(x,22.98,z,.65,.27,L+1.5,red)
 for(let q of S){
  for(let j=0;j<13;j++)b(x,20.12+j*.205,z+q*D,13-j*.97,.23,.29,ivory)
  b(x,20.97,z+q*(D+.22),1.18,.82,.15,slate)
  for(let l=0;l<4;l++)b(x,20.67+l*.19,z+q*(D+.32),1.14,.064,.07,stone)
 }
 for(let i of S){
  b(x-6.67,1.48,z+i*1.17,.32,2.9,2.27,slate)
  b(x-6.86,1.58,z+i*1.17,.1,2.42,2,glass)
  b(x-7.95,1.55,z+i*2.64,.36,3.1,.31,wall)
  b(x-6.83,1.73,z+i*3.77,.18,1.26,1.92,slate)
  for(let j=0;j<3;j++)b(x-6.94,1.76,z+i*3.77+j*.54-.54,.04,.8,.46,j===2?0x86b7bd:ivory)
 }
 b(x-7.54,3.15,z,3.14,.33,6.06,ivory)
 b(x-9.12,3.31,z,.17,.77,5.98,0x28616a)
 name(x-9.23,3.32,z,'西 '+no+' 舍',3.6,.67,-pi/2,'#fff1ca')
 b(x-11,.027,z,8,.085,5.7,stone)
 for(let i of S){
  for(let j=0;j<8;j++)b(x-9,.41,z+i*(4.03+j*.86),1.56,.61+r()*.5,.9,0x658228,.26)
  if(no===21||no===19||no===23){
   for(let k of S)b(x-11+k*.96,1.15,z+i*7.31,.1,2.28,.11,slate)
   b(x-11,2.31,z+i*7.31,2.4,.12,6.78,0x557279)
   b(x-12.14,2.44,z+i*7.31,.16,.12,6.78,ivory)
  }
  if(no>=17||no===12)for(let j=0;j<7;j++)cycle(x-11+r()*.29,z+i*(4.5+j*.89),j)
 }
 publish('西一区 · X'+no,0)
}
function avenue(){
 for(let row=0;row<8;row++){
  const x=-248-row*33
  hall(x,-1733-row*1.5,24-row*2,10)
  hall(x,-1682,23-row*2,9)
  const X=x-16
  b(X,.013,-1711,11,.084,129,stone)
  b(X,.057,-1711,7,.026,129,0x807e74)
  for(let i of S){
   b(X+i*3.46,.076,-1711,.086,.013,127,white)
   for(let j of [-1758,-1746,-1721,-1695,-1671]){
    if(i>0&&j===-1746)continue
    tree(X+i*6.81,j,10+r()*6,row<3&&j===-1695,j===-1721&&row%3===1)
   }
  }
  for(let j of [-1752,-1717,-1674])lamp(X-4.73,j)
 }
 hall(-490,-1723,8,9)
 for(let z of [-1706,-1663]){
  b(-360,.08,z,277,.046,10,0x807b71)
  for(let i of S)b(-360,.112,z+i*4.69,277,.015,.14,ivory)
  for(let i=0;i<50;i++)b(-229-i*5.38,.114,z,2.21,.019,.104,0xe5ca7b)
 }
 for(let j=0;j<8;j++){
  const x=-264-j*33
  for(let k=-3;k<=3;k++)b(x+k*.97,.13,-1706,.45,.016,8,white)
  for(let i of S)tree(x+10*i,-1713.2,10+r()*5,j===1,j%4===2)
 }
 for(let j=0;j<22;j++){
  let x=-239-j*11
  if(Math.abs(x+330)<20)continue
  tree(x,-1764+r()*3,10+r()*6,false,j%5===1)
 }
 sign(-302,-1713,'西一区   X21','SOUTH STADIUM   →',pi/2)
 sign(-229,-1668,'南区体育馆','SOUTH GYM   →',pi)
 publish('宿舍林荫道',1)
}
function storefront(x,z,lab,w,d,color){
 block(x,z,w,d,5.4)
 b(x,2.6,z,w,5.2,d,glass)
 b(x,5.27,z,w+1.07,.59,d+1.74,slate)
 for(let i of S){
  const v=z+i*(d/2+.14)
  b(x,4.39,v,w,1.23,.29,color)
  name(x,4.39,v+.17*i,lab,Math.min(w-.4,lab.length*1.33),1.04,i<0?pi:0,'#fff5d8')
  for(let j=0;j<=w;j+=2)b(x-w/2+j,2,v,.126,4,.18,slate)
  for(let j=0;j<d;j+=2)b(x+i*w/2,2.5,z+j-d*.5,.24,5,.114,slate)
  for(let j=0;j<w-1;j+=2){
   let X=x+j+1-w/2
   if(Math.abs(X-x)<3)continue
   for(let k=0;k<4;k++)b(X,.68+k*.54,v+i*.13,1.78,.43,.17,[0xd79142,0x72a890,0xebe3b7,0x388d90,0xa54832][Math.floor(r()*5)])
  }
  b(x,3.64,v+i,.24+w,.2,2.77,stone)
  for(let j of S)b(x+j*2.53,1.76,v+i*1.95,.13,3.56,.13,slate)
  for(let j=-1;j<=1;j++)b(x+2*j,3.48,v+i,1.46,.095,.23,0xffdf8b)
 }
}
function services(){
 b(-330,.04,-1765,42,.09,25,stone)
 storefront(-322,-1764,'教育超市',16,11,0x176955)
 storefront(-339,-1764,'哈乐餐厅',16,11,0xa13f2b)
 for(let i of S){
  tree(-331+i*19,-1770,11,true,false)
  for(let j=0;j<7;j++)cycle(-332+i*16,-1775+j*.74,j)
 }
 b(-223,.03,-1584,11,.091,170,0x777970)
 b(-182,.03,-1650,82,.09,10,0x777970)
 b(-164,.04,-1631,67,.09,28,stone)
 storefront(-163,-1628,'子衿街快递中心',44,15,0x304b46)
 for(let j=0;j<10;j++){
  let x=-184+j*4.1
  if(Math.abs(x+163)<4)continue
  b(x+1.35,1.26,-1638,3.57,2.49,1.04,slate)
  b(x+1.35,2.6,-1638,3.66,.19,1.37,0x2a605c)
  for(let k=0;k<4;k++)for(let l=0;l<5;l++){
   b(x+l*.681,.41+k*.59,-1638,.634,.538,1.11,l===2?0x6eb78c:0xe7e6d6)
   b(x+l*.681+.19,.43+k*.59,-1638.57,.136,.067,.049,slate)
  }
  b(x+1.36,1.55,-1638.591,.45,.57,.11,slate)
  b(x+1.36,1.55,-1638.66,.39,.48,.04,0x76c2d6)
 }
 for(let j=0;j<23;j++)tree(-212+j*4,-1605+r()*3,12+r()*8,false,j%8===0)
 for(let j=0;j<10;j++){
  tree(-202+j*7,-1657,10+r()*7,j%4===0,j%5===1)
  if(j%2)lamp(-202+j*7,-1644)
  b(-203+j*8,.224,-1643.5,4.6,.36,1.65,stone)
  for(let k=0;k<26;k++){
   const X=-205+j*8+r()*4,Z=-1644+r()
   b(X,.55,Z,.5,.46+r()*.21,.53,0x617329)
   b(X,.83+r()*.12,Z,.23,.16,.25,k%3?0xcf3c36:0xfa8563)
  }
 }
 for(let j=0;j<8;j++)b(-200+j*10,.098,-1650,4,.014,.13,ivory)
 for(let k of S){
  for(let j=0;j<13;j++){
   b(-223+k*6.94,1.36,-1569+j*4.91,.37,2.7,4.9,j%2?0xb2a892:0xd1c6ad)
   b(-223+k*5.95,2.4,-1569+j*4.91,.21,.2,3.93,0xffe3a1)
  }
  b(-223+4*k,.091,-1540,.11,.018,139,ivory)
 }
 publish('子衿街与生活服务',0)
}
export function village(){avenue();services();courtSports()}
