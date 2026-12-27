import {bay} from './signature.js'
import {block,b,publish} from './core.js'
import {tree,lamp} from './east.js'
import {name} from './commons.js'
const white=0xf2ebd9,alum=0xabb5b6,glass=0x405b6a,dark=0x233542,clay=0xab4632,iron=0x38454e
const both=[-1,1]
export function screen(B,x,z,bottom,w,rows,cols,h=3.8,tint=glass,rail=alum){
 B(x,bottom+h*rows/2,z,w,h*rows,.38,tint)
 for(let j=0;j<=cols;j++)B(x+w*(j/cols-.5),bottom+h*rows/2,z+.26,.11,rows*h,.22,rail)
 for(let j=0;j<=rows;j++){
  B(x,bottom+h*j,z+.28,w+.13,.17,.28,rail)
  if(j<rows){
   B(x,bottom+h*(j+.7),z+.22,w,.081,.092,iron)
   for(let i=0;i<cols;i++)if((i*3+j*11)%7<2)B(x+w*((i+.5)/cols-.5),bottom+h*(j+.84),z+.21,w/cols-.17,.24*h,.043,(j+i)%2?0x698395:0x263c49)
  }
 }
}
export function roof(B,x,y,z,w,d,count=6){
 for(let a of both){
  B(x+a*w/2,y+.32,z,.26,.7,d,alum)
  B(x,y+.32,z+a*d/2,w,.7,.26,alum)
 }
 const n=Math.min(count,Math.floor(w/3.3))
 if(!n)return
 B(x,y+.24,z,n*3.2,.48,3.7,iron)
 for(let i=0;i<n;i++){
  const u=x+(i-(n-1)*.5)*3.2
  B(u,y+.84,z,2.85,1.4,3,0xbbbdb6)
  for(let j=-3;j<=3;j++)B(u,y+1.59,z+j*.32,2.39,.096,.18,dark)
 }
 for(let a of both)B(x,y+.35,z+a*2.18,n*3.35,.32,.21,alum)
}
export function lee(B,x,z){
 // Long raised limestone volume, cut-out entrance and offset terracotta lecture theatre.
 const stone=0xe4dac5
 B(0,16.7,-3,72,17,40,stone);block(x,z-4,72,40,26)
 B(30,4,-3,12,8.5,40,stone)
 B(-9,4,-7,46,8.4,34,dark)
 screen(B,14,13,0,21,2,10,4.15,0x273d4c,iron)
 B(19,7.91,19,28,.61,13,iron)
 for(let i=0;i<12;i++){
  const u=-32.45+i*5.9,v=17.41+(i%3)*.35
  B(u,16.7,v,5.91,17,.97,white)
  for(let j=0;j<6;j++)for(let k of both){
   if((j===2&&i%3===0)||(i>9&&j>=3))continue
   const s=j<2?.75:1.34,Y=10.32+j*2.37
   B(u+k*1.39,Y,v+.52,s+.13,s+.19,.13,0x998b77)
   B(u+k*1.39,Y-.078,v+.59,s,s,.04,0x242c32)
  }
  if(i%3===1)B(u,15.3,v+.78,5.5,.85,.71,glass)
 }
 B(29.35,20.24,19.02,7.9,5.1,.45,dark)
 for(let a of both)B(29.35+a*4,20.24,19.52,.55,5.7,1.6,white)
 // The long blank return on the lecture theatre side has a fine punched band.
 for(let side of both){
  B(side*36.04,8.32,-3,.38,.31,40.28,0xb7b09e)
  B(side*36.08,25.1,-3,.28,.26,40.28,white)
  for(let i=0;i<9;i++){
   B(side*36.025,16.68,-21.5+i*4.55,.067,16.3,.043,0xc1bcae)
  }
  for(let j=0;j<3;j++){
   for(let y of [10.92,19.61,22.43]){
    B(side*36.14,y,-21+j*1.52,.34,1.61,1.27,0x9b9180)
    B(side*36.33,y-.12,-21+j*1.52,.072,1.37,1.08,dark)
   }
  }
  B(side*36.12,12.3,-19.4,.39,.24,5.76,0xa1957c)
  B(side*36.09,16.53,15.64,.35,4.83,1.61,dark)
  B(side*36.4,19.1,15.64,.85,.22,1.84,stone)
 }
 // Deep soffit, thin cantilever and recessed glazing facing the side street.
 B(-27,7.72,-2,18,.62,28,iron)
 B(-31,6.87,-2,9.3,.34,24.3,0x455364)
 B(-36.6,6.92,-2,8.5,.42,24.3,0x536372)
 B(-40.81,6.98,-2,.17,.21,24.35,alum)
 for(let k=0;k<11;k++){
  const v=-12+k*2
  B(-32.14,3.56,v,.21,6.78,1.98,glass)
  B(-32.38,3.56,v-.99,.22,6.78,.14,iron)
  B(-35,6.65,v,10,.13,.13,0x2c3843)
 }
 for(let y of [1.94,3.76,5.59])B(-32.36,y,-2,.24,.13,22,iron)
 B(-42,.061,-2,19,.065,25.4,0xb8b3a6)
 B(-53,.073,-2,10,.094,4.3,0xbeb7a7)
 for(let j=0;j<9;j++)B(-35-j*1.81,.108,-2,.052,.021,24.4,0x877d71)
 for(let k of both)for(let j=0;j<20;j++)for(let i=0;i<2;i++){
  B(k*36.035,16.7+i*.89,-17+j*1.42,.12,.47,.45,dark)
  B(-32+j*3.3,22+i*1.34,-23.05,1.11,.84,.2,dark)
 }
 for(let i=0;i<34;i++){
  const width=47-i*.756,u=4-width/2
  B(u,.18+.31*i,19.9,width,.336,14.2-i*.105,[0xb54d31,0xc1643f,0xaa4329,0xc05c38][i%4])
  B(u,.32+i*.31,27-i*.052,width,.054,.22,0x894331)
  if(i===9||i===10||i===17||i===18)B(-3,.18+i*.31,27.17-i*.052,10,.305,.13,dark)
  if(i%4===0)block(x-42+i*.75,z+20,2.95,13,1+i*.31)
 }
 block(x-7,z+20,22,13,11)
 for(let j=0;j<7;j++)B(15,.055+j*.085,23-j*.63,17,.11,.7,0xb4ac9b)
 name(x+29,4.1,z+17.06,'李政道图书馆',9,1.22,0,'#674a37')
 roof(B,0,25.24,-3,70,38,5)
 B(-12,25.32,-8,28,.28,6,0x6993a1)
 for(let i=0;i<=14;i++)B(-26+i*2,25.58,-8,.17,.27,6.4,white)
}
export function medicine(B,x,z){
 const red=0xb34638
 for(const a of both){
  const u=33*a
  B(u,11,0,19,22,37,red);block(x+u,z,19,37,22)
  for(let j=0;j<5;j++){
   for(let i=-1;i<=1;i++){
    B(u+i*3.28,j*3.93+2.71,18.58,2.53,2.18,.39,glass)
    B(u+i*3.28,j*3.93+2.71,18.87,.096,2.16,.13,alum)
   }
   B(u+a*7.82,j*4+2,19,3.3,3.8,1.4,dark)
   B(u+a*7.82,j*4+1,19.85,3.4,.67,.27,alum)
  }
  B(u+9.29*a,11,0,1.34,23,39,white)
  roof(B,u,22.05,0,18,36,3)
 }
 B(0,10,-5,49,20,27,red);block(x,z-3,49,32,21)
 for(let i=-12;i<=12;i++){
  const C=bay(x+i*2,z+13+.004*i*i,-.004*i)
  C(0,10.54,0,2.12,19.5,4,0x293e51)
  for(let j=0;j<=5;j++){
   C(0,1.21+j*3.68,2.14,2.09,.91,.32,0x9aa4a4)
   C(0,1.69+j*3.68,2.46,2.11,.13,.68,white)
   C(0,3+j*3.68,2.23,.095,3.53,.2,iron)
  }
  C(0,21.38,2,.16,.28,8,iron)
 }
 for(let j=0;j<6;j++)B(0,21.44,11+j*1.4,55,.18,.31,alum)
 B(-8,23,-6,3.4,6,3.4,alum)
 for(let i=0;i<11;i++)B(-8,20.4+i*.55,-6,3.7,.12,3.7,iron)
 B(0,4.31,18.5,21,.39,7.4,white)
 for(let i of [-9,-5,5,9])B(i,2,21,.31,4,.31,white)
 name(x,5.34,z+15.83,'文选医学大楼',11,1.18,0,'#efe7cc')
}
export function lantern(B,x,z){
 // Recessed clock faces and a ventilated lantern.
 for(let i=0;i<4;i++){
  const C=bay(x,z+4,i*Math.PI/2)
  for(let j=0;j<44;j++){
   const t=j*Math.PI/22
   C(2.78*Math.sin(t),27+2.78*Math.cos(t),5.34,.55,.55,.46,white)
  }
  for(let j=-2;j<=2;j++)C(j*2.57,32.5,5.31,.27,3,.64,white)
  C(0,32.5,5.02,10.4,2.58,.19,dark)
  for(let j=0;j<4;j++)C(0,31.52+j*.59,5.25,10,.12,.32,0x93715b)
 }
 for(let a of both){
  for(let j=0;j<8;j++){
   let u=a*(3.96+j*4.02)
   B(u,10.4,11.88,.48,18.1,.98,0xf2dbc0)
   B(u,17.4,12.32,3.61,2.87,.22,0x364352)
   B(u,18.96,12.41,4.09,.54,.81,white)
  }
  for(let i=0;i<15;i++)B(a*(2.25+i*2.12),22.28,0,.105,.25,14,0xaa472d)
 }
 for(let j=0;j<5;j++)B(0,j*3.8+.29,12,68,.36,.56,white)
 B(0,5.1,13,19,.87,5.7,white)
 for(let i of [-8,-5,5,8])B(i,2.65,15,.84,5.25,.84,white)
 B(0,40.75,4,.29,3.04,.29,0xc6975e)
}
export function libraryCourt(B,x,z){
 for(let i=0;i<12;i++){
  let u=-32+i*5.8
  B(u,.1,32,5.5,.06,5.8,i%2?0xb8b2a6:0xbfb9ac)
 }
 for(let j of both)for(let i=0;i<5;i++){
  let u=j*(17+i*4.4)
  B(u,.43,32,4.14,.77,3,0xb2a38b)
  B(u,.98,32,3.91,.58,2.83,0x668041)
  if(i%2)tree(x+u,z+32,9+i*.85,false,i===1)
 }
}
