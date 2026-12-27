import * as T from 'three'
import {b,block,R,lit,s,publish,facadeTile} from './core.js'
// The datum for the north facade is x=-66. Glass slot opens toward the east plaza.
export function museum(){
 const copper=0xb95536,ink=0x203442,glass=0x224a5c,roof=0xd3c9b9
 block(-105,-40,80,91)
 b(-110,11.27,-40,66,22.5,88,copper)
 for(let k=0;k<26;k++){
  const x=-70.2-k*2.12
  lit(x,2.66,-84.2,2.06,5.05,.11,0xffcc72,.5+.27*Math.sin(k*23))
  b(x-1.03,2.7,-84.38,.103,5.42,.49,ink)
 }
 b(-97,4.14,-84.36,55,.17,.39,ink)
 b(-97,.23,-84.39,55,.46,.41,ink)
 b(-97,5.52,-84.45,55,.21,.46,0x955638)
 for(let i=0;i<4;i++)b(-104,5.8+i*.14,-84.83,69,.086,.15,0x85422d)
 for(let j=0;j<11;j++)b(-132.8,.2+j*2.13,-84.65,14.2,.075,.18,0x89422e)
 b(-75,11,-40,6,22,88,glass)
 b(-69.5,2.82,-40,5,5.67,88,glass)
 b(-69.8,12,-25,5,20,18,glass)
 for(let j=0;j<42;j++){
   let y=.29+j*.55
   let front=-66.86+2.45*(y/23),half=3.55+y*.25
   // Offset joints and angled facets on broad terracotta rainscreen
   for(let u=-84;u<4.99;){
    let span=Math.min(5-u,(u===-84&&j%2)?.83:1.63),z=u+span*.5
    let recess=Math.max(0,-z-74)*.55+Math.max(0,z-2)*.42
    if(Math.abs(z+25)>half&&(y>5.7||z>-36)){
     let trim=Math.max(0,half-Math.abs(z+25)+span*.5)
     z+=Math.sign(z+25)*trim*.5
     let cell=span-trim
     let x=front-recess
     if(z<-74&&y>5.7){
       facadeTile(x-.15,y,z+.07,.39,.542,cell*1.143,Math.atan(.55),[0xc05b38,0xcc6743,0xb65b41,0xc06449][(j+Math.floor(-z*4))%4])
       x=front-.55*Math.max(0,-z-74+cell*.5)-.16
     }
     b((x-79)/2,y,z,x+79,.538,cell-.009,0xc16445,.32)
    }
    if(Math.abs(z+25)<=half&&Math.abs(z+25)+span*.5>half){
     let cell=Math.abs(z+25)+span*.5-half,x=front-recess
     b((x-79)/2,y,-25+Math.sign(z+25)*(half+cell/2),x+79,.538,cell,0xc16445,.22)
    }
    u+=span
   }
   for(let x=-142;x<-69;x+=2.08){
    b(x,y,4.8,2.068,.539,.73,copper,.3)
    if(y>5.55||x<-124)b(x,y,-84.45,2.057,.539,.49,0xba583b,.39)
   }
 }
 for(let q=0;q<40;q++){
  let z=-83+q*2.21
  b(-66.76,2.81,z,.23,5.6,.096,ink)
  if(z<-36&&z>-83)lit(-66.88,2.7,z+1.1,.08,4.85,2.08,0xffcd84,q%3?.59:.17)
 }
 b(-66.6,4.1,-59,.6,.26,45,ink)
 for(let i=0;i<6;i++){
  const z=-75-i*1.61,x=-65.72-(i+.5)*.88
  facadeTile(x,5.68,z,.61,.18,1.86,.503,0x78442b)
  facadeTile(x-.14,5.52,z,.66,.12,1.86,.503,0xd69355)
 }
 for(let j=0;j<9;j++){
  let z=-74-j*1.19,x=-64.38-j*.654
  facadeTile(x,23.48,z,.53,.49,1.43,.503,0xb65c3c)
  facadeTile(x,23.74,z,.59,.054,1.43,.503,0xf3b180)
 }
 for(let i=0;i<23;i++){
  const z=-36.4-i*1.87
  b(-66.07,5.51,z,1.47,.15,1.85,0x553524)
  b(-65.35,5.42,z,.08,.082,1.85,0xd49862)
  b(-65.96,5.36,z,.93,.057,.087,ink)
 }
 for(let j=0;j<16;j++){
  let y=.76+j*1.42,w=3.6+y*.25
  for(let i=-4;i<=4;i++){
   let z=-25+i*w/4.5,x=-66.72+Math.abs(i)*.109
   b(x,y,z,.16,1.39,w/4.55,0x255366,.28)
   b(x+.12,y,z-w/9,.17,1.43,.065,ink)
   if(j%3!==2||j===14)lit(x+.09,y,z,.034,1.28,w/4.9,0xffb84a,(j+i)%5===0?.55:.92+R()*.53)
  }
  b(-66.14,y+.69,-25,.25,.084,w*2,ink)
  if(j%3===2)for(let k=0;k<3;k++)b(-66.05,y-.33+k*.34,-25,.16,.061,w*2,0x9b805e)
 }
 // Recessed entry, bronze canopy and vertical fins
 for(let z of [-28,-26,-24,-22]){
  b(-66.18,1.78,z,.46,3.5,.13,ink)
  b(-65.89,1.48,z+.22,.075,.87,.07,0xdbb16c)
 }
 b(-65.12,3.62,-25,3.7,.21,9.5,ink)
 b(-63.26,3.62,-25,.085,.15,9.56,0xe8bd7b)
 for(let j=0;j<17;j++){
  let y=1.1+j*1.32
  for(let m of [-1,1])b(-66.38+y*.106,y,-25+m*(3.52+y*.25),.45,1.36,.21,ink)
 }
 for(let j=0;j<40;j++){
  b(-66.4,2.65,-76+j,.41,5.33,.068,0x76513c)
  b(-66.18,2.65,-76+j,.046,5.33,.073,0xd1a371)
 }
 for(let n of [-1,1]){
  for(let j=0;j<14;j++)b(-65.4,3.48,-25+n*(j+.5)*.313,4.07,.12,.084,0x986133)
  for(let j=0;j<3;j++)b(-63.6+j*.42, .15-j*.052,-25+n*6.3,.43,.3-j*.104,3.52,0xb0a498)
 }
 for(let j=0;j<45;j++){
  let a=Math.PI*(j+.5)/45
  for(let r of [9.9,14.2,18.5])facadeTile(-66.46-r*Math.sin(a),23.63,-25+r*Math.cos(a),3.5,.124,.092,Math.PI/2-a,0xf5ca88)
 }
 for(let j=0;j<41;j++)for(let n=0;n<7;n++){
  const z=-82.96+j*2.12,offset=n===0?Math.max(0,-z-74)*.55:0
  b(-70.55-n*11-offset*.5,23.27,z,10.94-offset,.069,2.088,0xd1c2af,.115)
 }
 // Half-ring glazed roof lantern cut into the facade edge
 b(-106.9,23.08,-40,73.2,.28,89,roof)
 b(-67.59,23.08,-35,5.49,.28,78,roof)
 for(let j=0;j<20;j++){
  let w=5.65-j*.275
  b(-70.35+w*.5,23.08,-74.25-j*.5,w,.28,.51,roof)
 }
 for(let i=0;i<3;i++){
  let rad=10+i*4.25
  for(let j=0;j<70;j++){
    let t=Math.PI*(j+.5)/70,dx=Math.sin(t),dz=Math.cos(t)
    for(let [dr,k,Y,w] of [[0,glass,.15,3.4],[1.85,0xf0dcb5,.31,.42],[-1.8,ink,.22,.18]]){
      facadeTile(-66.46-(rad+dr)*dx,23.2+Y,-25+(rad+dr)*dz,w,.24,(rad+dr)*.0465,Math.PI/2-t,k)
    }
  }
 }
 for(let n of [-1,1]){
 b(n<0?-106.65:-105,23.39,-40+n*44.5,n<0?73.7:77,.54,.46,copper)
 b(-135,23.76,-40+n*34,9,1.1,15,copper)
 b(-135,24.33,-40+n*34,8.3,.12,14.4,roof)
 }
 for(let j=0;j<75;j++){
  if(j<73)b(-142+j,23.68,-84.51,.983,.11,.56,0xde9862,.2)
  b(-142+j,23.68,4.51,.983,.11,.56,0xde9862,.2)
 }
 for(let k=0;k<4;k++)for(let i=0;i<75;i++){
   const rad=8.2+k*4.15,t=Math.PI*(i+.5)/75
   facadeTile(-66.46-rad*Math.sin(t),23.77,-25+rad*Math.cos(t),.116,.15,rad*.043,Math.PI/2-t,0xd5ab61)
 }
 b(-143,23.39,-40,.55,.6,89,copper)
 for(let z of [-54.3, -2]){b(-64.62,23.37,z,.45,.54,z===-54.3?39.5:12,copper);b(-64.62,23.68,z,.49,.086,z===-54.3?39.5:12,0xdd9862)}
 for(let i=0;i<3;i++)b(-65+i*.55,.21-i*.067,-25,1,.42-.134*i,18,roof)
 publish('文博楼',0)
}
