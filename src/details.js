import * as T from 'three'
import {b,s,facadeTile as tile,publish,lit} from './core.js'
import {cycle} from './library.js'
import {rod} from './planting.js'
import {ox,oz,shore,promenadeRoute} from './road.js'
import {tree} from './east.js'
const B=(x,y,z,...args)=>b(ox+x,y,oz+z,...args)
const bar=(x,y,z,u,v,w,...args)=>rod(ox+x,y,oz+z,ox+u,v,oz+w,...args)
let seed=5326
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const red=0x974537,iron=0x303c44,ivory=0xe4d7bc
function shrub(x,y,z,w,h,k){
 for(let i=0;i<83;i++){
  let t=i*2.4,a=r(),d=w*Math.sqrt(1-a*a)*(.66+.37*r()),l=.19+w*.22*r()
  B(x+Math.sin(t)*d,y+h*a,z+Math.cos(t)*d,l,l*.9,l,k[a>.68?2:a>.39?1:0],.34)
 }
}
export function portico(){
 // Stepped stone edges, capped planters and a bicycle court.
 for(let i=0;i<10;i++){
  let x=100.64+i*.534,y=.15+i*.156
  B(x,y*.5,44,.56,y,41.6,0xbfae9a)
  B(x-.252,y-.017,44,.114,.049,41.71,ivory)
  for(let j=0;j<17;j++)B(x,y+.002,24+j*2.5+(i%2)*.66,.49,.008,.025,0x978c80)
 }
 for(let k of [-1,1]){
  let z=44+k*22.66
  B(104,.89,z,10.1,1.78,3.5,red)
  B(104,1.82,z,10.21,.17,3.71,0xd28a62)
  for(let j=0;j<4;j++)shrub(100.9+j*2.24,1.85,z,1.26,1.48,[0x36511b,0x587622,0x9ba439])
  for(let j=0;j<12;j++){
   let Z=44+k*(14+j*.79)
   cycle(ox+96.6+r()*.27,oz+Z,j)
   B(97.27,.26,Z,.058,.53,.06,iron)
  }
  B(97.27,.49,44+18.3*k,.079,.074,9.04,iron)
  for(let j=0;j<4;j++)shrub(87+j*3.7,1.64,43+24*k,1.75,1.7,[0x324728,0x527230,0x809837])
 }
 for(let z of [30,44,58]){
  for(let j=0;j<22;j++){
   let a=j*Math.PI/11
   B(110+.78*Math.cos(a),8.72,z+.78*Math.sin(a),.13,14.65,.13,0xab5646,.25)
  }
  B(110,15.58,z,2.13,.3,2.13,red)
 }
 B(115,15.686,44,19,.14,35.6,ivory)
 for(let i=0;i<=8;i++)B(105.62+i*2.3,15.55,44,.168,.18,35.6,0x623e38)
 for(let j=0;j<16;j++){
  let Z=26.4+j*2.34
  B(115,15.55,Z,19,.19,.14,0x623e38)
  if(j%2)for(let u of [106.78,113.68,120.58])lit(ox+u,15.56,oz+Z+1.17,.52,.135,.52,0xffcd76,1.12)
 }
 for(let i=0;i<15;i++){
  let z=14+4*i
  B(104.42,20.41,z,.49,.135,4,red)
  B(104.29,17.33,z,.62,.11,3.88,0x7d5141)
  B(104.47,18.87,z-1.91,.28,3.07,.165,0xbe6551)
  B(104.41,18.86,z,.095,2.89,.12,0x3c4545)
  B(104.45,19.83,z,.065,.065,3.8,0x222d32)
 }
 for(let y of [16.02,21.69]){
  B(104.82,y,42,.65,.18,61.34,0x72392d)
  B(104.67,y+.122,42,.83,.072,61.42,0xc77e5d)
 }
 B(118,22.14,43,1,1.4,65,0x35474d)
 for(let i=0;i<33;i++)B(117.39,22.73,11+i*2,.26,2,.065,iron)
 for(let j=0;j<6;j++){
  let z=39.1+j*2.32
  B(122.06,3.21,z,.19,3.35,.14,0xc9aa76)
  B(122.14,4.65,z+1.11,.23,.17,2.25,0xc7ac81)
  if(j!==5)B(122.3,2.16,z+1.08,.07,.18,2.11,ivory)
 }
 B(117.5,5.25,44.67,.2,.66,14.37,0x76403a)
 B(117.36,5.09,44.67,.095,.083,14.41,ivory)
 for(let z of [35.8,54.4]){
  for(let k=0;k<4;k++)B(117.2,1.75+.22*k,z,1.01+.095*k,.23,1.01+.095*k,0xb66640)
  shrub(117.2,2.56,z,1,1.46,[0x34562b,0x5c831e,0x9ab529])
 }
 for(let i=0;i<29;i++){
  let z=13.9+2*i
  B(85,.068,z,46,.008,.031,0xa08e75)
 }
 for(let i=0;i<22;i++)B(63+i*2,.067,42,.025,.008,60,0xaf9e85)
 publish('包图门廊与车场',1)
}
export function gardenStone(){
 // Small interlocked stones form an irregular granite silhouette around a flatter inscription face.
 for(let j=0;j<26;j++){
  let q=j/26,z=-63+.46*Math.sin(q*3.41)-.28+.22*q,w=1.04*(1-.48*q)*(1-.83*Math.pow(q,8)),y=.13+.111*j
  for(let i=0;i<13;i++){
   let u=(i-6)/6,d=w*Math.sqrt(1-u*u),l=.19+d*(1.36+.12*Math.sin(q*9+u))
   B(-25.35+.22*q-.18*d,y,z+w*u,l,.16,.236,[0x947c68,0x9e8675,0xa8927b][Math.floor(r()*3)],.16)
  }
 }
 for(let i=0;i<17;i++){
  let w=1.18-i*.022
  B(-25.65,.75+i*.121,-63,1.25,.15,w,0x988270,.12)
 }
 for(let i=0;i<12;i++){
  let q=i/12
  B(-26.55,.24+.061*i,-62,1.21-.45*q,.1,1.63-.88*q,0xad967e,.19)
 }
 for(let j=0;j<21;j++){
  let t=j*.3,x=-25+Math.cos(t)*2.17,z=-63+Math.sin(t)*2.17
  if(x<-25.6&&Math.abs(z+63)<1.31)continue
  shrub(x,.12,z,.75,.63,[0x42531a,0x697b20,0xb6bd32])
 }
 for(let i=0;i<1320;i++){
  const a=i*2.4,d=2.42+r()*.97,x=-25+Math.cos(a)*d,z=-63+Math.sin(a)*d
  const H=.31+.22*r()-.12*(d-2.43)
  B(x,H*.5+.06,z,.145,H,.16,0x688334,.47)
  B(x,H+.081,z,.11,.105,.104,[0xd91f56,0xfb6288,0xfe8993,0xb52c50][i%4],.21)
 }
}
function chain(a,b){
 const {x,y,z}=a
 for(let j=0;j<9;j++){
  let p=j/9,q=(j+1)/9
  rod(x+(b.x-x)*p,y-.25*Math.sin(p*Math.PI),z+(b.z-z)*p,x+(b.x-x)*q,y-.25*Math.sin(q*Math.PI),z+(b.z-z)*q,.036,0x554441)
 }
}
export function lakePlanting(){
 let prev
 for(let j=0;j<230;j++){
  let t=j/230,p=shore.getPointAt(t),v=shore.getTangentAt(t),x=p.x-v.z*.88,z=p.z+v.x*.88
  let deck=(x<ox+22&&x>ox-76&&z<oz-40)||(x>ox+46&&z<oz+55&&z>oz+2)
  if(deck){
   b(x,.56,z,.185,1.17,.185,0x59453b)
   b(x,1.16,z,.221,.087,.221,0xb09266)
   b(x,.16,z,.26,.29,.26,0x493f34)
   if(prev)chain(prev,{x,y:.99,z})
   prev={x,y:.99,z}
  }else prev=null
  for(let k=0;k<28;k++){
   let d=1.1+r()*1.42,q=r()*2.33,X=p.x-d*v.z+v.x*q,Z=p.z+d*v.x+v.z*q
   if(deck&&j%9<4)continue
   let h=.24+.51*r()+.1*Math.cos(j),col=[0x6b8c22,0x99b333,0x82964a,0xa29749][k%4]
   rod(X,.032,Z,X+.19*Math.sin(k),h,Z+.21*Math.cos(k),.047,col,.082)
   if(k%7===1&&j%8<5)b(X+.19*Math.sin(k),h,Z+.21*Math.cos(k),.11,.155,.125,[0xfaa335,0xffedd7,0xd095bc][j%3])
  }
  if(j%7===1){
   let d=.82+r()*1.55
   for(let h=0;h<14;h++){
    let X=p.x+d*v.z+v.x*h*.37,Z=p.z-d*v.x+v.z*h*.37
    b(X,-1.14+r()*.23,Z,.48+r()*.69,.24+r()*.41,.47+r()*.58,h%2?0x84796a:0x5e5944,.35)
   }
  }
 }
 for(let i=0;i<132;i++){
  let p=promenadeRoute.getPointAt(i/132),v=promenadeRoute.getTangentAt(i/132),x=p.x-4.4*v.z,z=p.z+4.4*v.x
  if(x>ox+50&&z>oz-7||x<ox-84&&z>oz-24&&z<oz+33)continue
  for(let m=0;m<58;m++){
   let X=x+(r()-.5)*3.55,Z=z+(r()-.5)*3.56,h=.1+r()*.32
   b(X,h*.5,Z,.094,h,.113,m%3?0x839a3b:0x547721,.32)
   if(m%11===0)b(X,h+.035,Z,.105,.099,.12,m%2?0xffedb6:0xffb445)
  }
  if(i%4===1){
   let a=Math.atan2(v.x,v.z)
   tile(p.x-v.z*3.12,.42,p.z+v.x*3.12,.77,.84,4.68,a,0xe0d6bb)
   tile(p.x-v.z*3.12,.82,p.z+v.x*3.12,.88,.116,4.84,a,0xefe6d4)
  }
 }
 publish('思源湖花境',2)
 for(let i=0;i<66;i++){
  let p=promenadeRoute.getPointAt((i+.5)/66),v=promenadeRoute.getTangentAt((i+.5)/66),x=p.x-(10+6*r())*v.z,z=p.z+(11+5*r())*v.x
  if(x>ox+42&&z>oz-68||x<ox-89&&z>oz-22&&z<oz+47||Math.abs(x-ox+25)<17&&z<oz-22)continue
  tree(x,z,7+9*r(),i%4===0,i%8===0)
 }
 publish('环湖林带',1)
}
