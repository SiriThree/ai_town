import {bay} from './signature.js'
import {b,publish,collision} from './core.js'
import {grove,crowns,tagLeaf} from './botany.js'
import {tree,lamp} from './east.js'
import {nearLane} from './links18.js'
const iron=0x35444a,tan=0xc6b9a4,ivory=0xe9e2d4,oak=0x9b613b
function bed(x,z,w,d,num){
 const B=bay(x,z)
 B(0,.37,0,w,.64,d,0xaba08a)
 B(0,.74,0,w+.13,.15,d+.13,ivory)
 B(0,.89,0,w-.42,.23,d-.42,0x59753c)
 for(let j=0;j<Math.ceil(w*d*.68);j++){
  let u=(w-.84)*Math.sin(j*32.19)*.5,v=(d-.84)*Math.cos(j*5.281)*.5,h=1.04+.29*Math.sin(j*4.07)
  B(u,h,v,.79,.65,.73,0x698937);tagLeaf(1,.56+(h-.75)*.52)
  if(j%3===1)B(u,h+.41,v,.25,.23,.26,j%2?0xf6bdb9:0xffda8c)
 }
 for(let j=0;j<num;j++){
  let u=x+(w>d?w:0)*((j+.5)/num-.5),v=z+(w>d?0:d)*((j+.5)/num-.5)
  if(nearLane(u,v,.45)||collision(u,v,1.6)||crowns.some(([x,z])=>Math.hypot(x-u,z-v)<2.3))continue
  grove(u,v,6.9+2.5*Math.cos(u*1.32)+j*.44,false,j%3===1,[])
 }
 for(let j=0;j<5;j++)B(0,.58,d/2+.12+j*.14,Math.min(w,4.6),.11,.11,oak)
 for(let a of [-1,1])B(a*Math.min(w*.4,1.9),.3,d/2+.37,.17,.56,.69,iron)
}
function portico(x,z,w){
 const P=bay(x,z,Math.PI)
 P(0,2.04,0,w,4.08,.84,0x2a4350)
 P(0,4.31,2,w+2,.36,5.11,ivory)
 P(0,4.13,4.5,w+2,.18,.17,iron)
 for(let k=-4;k<=4;k++)P(k*w/9,2.02,.52,.14,4.06,.21,0x97a7a5)
 for(let a of [-1,1])P(a*(w/2-.49),2.1,4,.33,4.21,.33,iron)
}
export function terraces18(){
 const M=bay(-264,-250)
 M(0,.044,0,75,.073,43,0xa4a190)
 for(let j=-6;j<=6;j++)for(let k=-3;k<=3;k++)M(j*5.7,.089,k*5.78,5.64,.033,5.71,(j+k)%3?0xc7bdab:0xbcaf98)
 M(0,.109,18,13,.043,11,tan)
 portico(-264,-227.45,14)
 for(let a of [-1,1]){
  for(let j of [-1,1])bed(-264+a*16,-250+j*11,17,9,3)
  let u=a*30
  M(u,3.72,0,6.2,.23,35.5,iron)
  for(let i=-4;i<=4;i++)for(let k of [-1,1])M(u+k*2.6,1.82,4.12*i,.19,3.71,.21,iron)
  for(let i=-22;i<=22;i++)M(u,3.97,i*.79,6.24,.27,.39,oak)
  for(let j of [-1,1])lamp(-264+5*a,-250+j*15)
  // Two interlocking steel rings on a low plinth, clear of the arrival axis.
  M(11*a,.43,0,5,.73,4,0x726e66)
  for(let j=0;j<26;j++){
   const r=j*2*Math.PI/26
   M(11*a+1.92*Math.cos(r),2.84+1.92*Math.sin(r),0,.54,.55,.45,0xa14329)
   M(11*a,2.29+1.46*Math.sin(r),1.46*Math.cos(r),.39,.47,.41,0x475b66)
  }
 }
 for(let [x,z] of [[352,-574],[319,-2129]]){
  const B=bay(x,z)
  const med=x===352
  B(0,.064,0,med?75:70,.064,med?4.5:4.1,0xb7ab9b)
  B(0,.081,0,9,.053,med?22:24,tan)
  for(let a of [-1,1]){
   bed(x+a*19,z-4.64,23,3.3,4)
   B(a*29,.074,0,3.5,.06,med?19:22,tan)
   lamp(x+a*6,z-2.72)
   for(let j=-4;j<=4;j++)B(a*4,.12,j*2, .24,.032,1.91,0xe5deca)
  }
  portico(x,med?-562:-2120.8,10)
 }
 b(278,.077,-2129,32,.054,4.1,tan)
 b(375,.073,-2129,44,.065,4.1,tan)
 for(let a of [-1,1]){
  bed(266+6.6*a,-392,4.2,16,3)
  b(266+a*6,.058,-399,12,.074,3.46,tan)
  b(266+28*a,.079,-361,5,.064,23,tan)
  b(266+26*a,.079,-351,20,.064,3.61,tan)
  b(266+49*a,.052,-364,3.3,.074,31,tan)
  b(266+48*a,.062,-344,3,.084,17,tan)
  for(let j=0;j<6;j++)tree(266+54*a,-340-j*6.6,6+j%3*2,false,j===2)
  // Finish both ends of the arc and carry the bridges into the outer wings.
  const A=bay(266,-370,-1.47*a)
  A(0,9.52,-49,1.36,19.04,12.07,0xa05138)
  for(let k=0;k<5;k++)A(0,2.3+k*3.79,-49,1.66,2.31,3.4,0x557384)
  const W=bay(266+41*a,-375)
  W(0,6.44,0,4.8,4.18,9,0x49647b)
  W(0,8.63,0,5.32,.32,9.5,ivory)
  for(let j=0;j<6;j++)W(0,6.54,4-j*1.53,5.04,3.97,.14,iron)
 }
 for(let u of [-237,-198,-115,-80])b(u,.057,-831.5,4,.091,12,tan)
 for(let [x,z,w,d] of [[-65,-837,16,12],[-73,-1090,11,16],[-160,-751,10,12],[266,-401,15,8]]){
  const B=bay(x,z)
  B(0,.047,0,w,.069,d,tan)
  for(let a of [-1,1])B(a*(w/2-.3),.097,0,.19,.049,d,ivory)
 }
 publish('机动内庭与楼后花园',1)
}
