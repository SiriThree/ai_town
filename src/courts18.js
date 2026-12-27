import {bay} from './signature.js'
import {tree,lamp} from './east.js'
import {block,publish} from './core.js'
import {name} from './commons.js'
const sides=[-1,1], brick=0xb65c42,glaze=0x456479,iron=0x344451,chalk=0xeae4d6,concrete=0xb5aea0,clay=0xa94934
// A separate datum for the occupied windows, parapets and insulated services.
export function service(B,u,v,L,H){
 for(let a of sides)B(u+a*1.1,H+.31,v,.14,.68,L,concrete)
 for(let i=0;i<Math.floor(L/5);i++){
  const z=v-L/2+2.5+5*i
  B(u,H+.56,z,1.93,.97,3.15,0x9ca7a8)
  for(let k of sides)B(u,H+1.07,z+k*.74,1.06,.12,1.08,iron)
 }
}
export function endGrain(B,w,d,h,style){
 for(const side of sides){
  const u=side*(w/2+.14)
  for(let j=2;j<d;j+=4){
   const v=j-d/2
   for(let i=0;i<h;i++){
    const y=i*3.8
    B(u,y+.78,v,.42,.16,2.24,chalk)
    B(u,y+2,v,.12,2.4,.115,0x98a2a6)
    if(style)B(u,y+3.24,v,.83,.16,2.52,iron)
   }
  }
  for(let a of sides)B(u,h*1.9,a*(d/2-.54),.33,h*3.8,.32,style?iron:concrete)
  if(d>28){
   const v=side*(d/2-6)
   B(u,h*1.9,v,1.12,h*3.8,3.52,iron)
   for(let j=0;j<h*2;j++){
    B(u+.57*side,1+j*1.9,v,.13,1.69,3.02,j%2?glaze:0x668392)
    B(u+.71*side,.1+j*1.9,v,.36,.15,3.43,chalk)
   }
   B(u,h*3.8+.73,v,1.86,.34,4.03,chalk)
  }
 }
 if(d>22&&w>14)service(B,w*.24,0,d*.61,h*3.8+.61)
}
export function design18(B,x,z){
 // Glazed stair towers frame an irregular ceramic rainscreen, with a vaulted timber hall behind.
 B(0,9.53,-35.99,61,19.05,.78,clay)
 for(let i=0;i<5;i++){
  const y=i*3.8
  for(let j=-10;j<=10;j++){
   const u=j*2.79
   if(Math.abs(j)<2&&i===0)continue
   let high=(j+2*i+18)%5<2
   B(u,y+2.72,-36.41,2.79,.69,.21,glaze)
   if(high)B(u,y+1.71,-36.43,2.32,1.48,.21,glaze)
   B(u-1.35,y+2.67,-36.54,.11,.76,.17,chalk)
   B(u,y+(high?.93:2.22),-36.59,2.82,.16,.54,chalk)
   B(u,y+.33,-36.44,2.73,.49,.18,(i+j)%3?brick:clay)
  }
 }
 for(let a of sides){
  let u=a*17.6
  B(u,9.99,-36.99,3.7,19.98,2.04,glaze)
  for(let j=-1;j<=1;j++)B(u+j*1.77,10,-38.09,.14,20,.21,chalk)
  for(let j=0;j<11;j++)B(u,j*1.92+.51,-38.12,3.78,.14,.22,chalk)
  B(u,20.11,-37,4.35,.34,3.13,chalk)
 }
 B(0,1.8,-36.67,6.9,3.61,.68,iron);B(0,3.8,-38,8,.31,4,chalk)
 // Eight barrel vaults. Each rib has a wood soffit and a pale outer shell.
 for(let j=0;j<8;j++){
  const u=j*4.18-14.63
  for(let k=-5;k<=5;k++){
   const y=19.87+1.54*Math.sqrt(1-(k/5.36)**2)
   B(u+.38*k,y,-10,.4,.47,52,0xe4dfcf)
   for(let i=0;i<7;i++)B(u+.38*k,y-.45,-35+i*8.35,.4,.52,.41,0x91603b)
  }
  for(let i=0;i<4;i++)B(u-2.05,12.62,-15+i*8,.27,14.65,.27,0xa87041)
 }
 for(let j=-1;j<=1;j++)B(0,19.71,j*8,34,.32,.56,0x88522c)
}
export function life18(B,x,z,row){
 // Four slender wings and elevated links leave sightlines through both courts.
 for(let a of sides){
  row(x+a*16,z-6,12,64,5)
  row(x+a*41,z+25,12,34,5)
  for(let [u,v] of [[16,26],[41,42]]){
   B(u*a,9.51,v+.44,12.02,19,.76,brick)
   B(u*a+2.9*a,9.51,v+.9,2.86,19.02,1.29,glaze)
   for(let k=0;k<=10;k++)B(u*a+2.9*a,k*1.88+.28,v+1.61,3,.18,.36,chalk)
   for(let k of sides)B(u*a+2.9*a+1.53*k,9.51,v+1.63,.24,19,.38,chalk)
  }
  for(let j=0;j<4;j++)tree(x+a*(26+j%2*4),z-12+j*9,8+j*.8,false,j===1)
 }
 for(let [u,v,w] of [[0,17,21],[-28.5,17,14],[28.5,17,14],[-28.5,3,14],[28.5,3,14]]){
  B(u,6.66,v,w,3.73,4.2,glaze)
  B(u,4.67,v,w,.58,4.41,clay)
  B(u,8.61,v,w,.29,4.58,chalk)
  for(let j=0;j<w;j+=1.52)B(u-w/2+j,6.62,v,.13,3.49,4.43,iron)
 }
 B(0,.06,29,19,.09,36,0xb6aea0)
 for(let j=-6;j<=6;j++)B(0,.12,30+j*2.58,18,.035,.18,0xe7dfca)
 for(let a of sides){
  B(a*8,2.37,26,.53,4.74,1.4,clay)
  B(a*8,2.37,20,.53,4.74,1.4,clay)
  for(let j=0;j<4;j++){
   const u=a*(12+j*5.67)
   B(u,.35,35,5.58,.64,4,concrete)
   B(u,.94,35,5.48,.68,3.71,0x5a743c)
   if(j!==1)tree(x+u,z+35,7+j,false,j===2)
  }
 }
 B(0,4.83,23,18,.51,10.5,chalk)
 name(x,6.85,z+19.28,'生命科学技术学院',10,.89,0,'#f2dfba')
}
export function back18(){
 const M=bay(352,-543)
 for(let s of sides){
  for(let i=-4;i<=4;i++){
   for(let k=0;k<5;k++){
    M(42.61*s,2.22+k*4,i*3.79,.38,2.36,2.65,glaze)
    M(42.94*s,1.01+k*4,i*3.79,.69,.14,2.98,chalk)
   }
   M(43*s,10,i*3.79-1.53,.64,20,.23,concrete)
  }
  for(let k=0;k<5;k++)M(33*s,2.45+k*4,-18.69,15,2,.42,glaze)
  M(s*20,10.86,-19.6,6,21.72,3.14,brick)
  for(let k=0;k<11;k++)M(s*20,1.32+k*1.88,-21.22,2.87,1.18,.28,glaze)
 }
 for(let k=0;k<5;k++){
  M(0,2.26+k*3.8,-18.66,33,2.17,.51,glaze)
  M(0,1.15+k*3.8,-19,33,.21,.71,chalk)
 }
 for(let i=-7;i<=7;i++)M(i*2.2,10,-18.96,.16,20,.33,concrete)
 const L=bay(319,-2097)
 for(let j=-10;j<=10;j++){
  for(let i=0;i<4;i++){
   const h=10.24+i*2.91
   if((i+j+11)%6===0)continue
   L(j*3.25,h,-23.13,1.79,1.64,.34,0xb6ae9f)
   L(j*3.25,h-.08,-23.34,1.46,1.35,.13,iron)
  }
 }
 for(let i=-7;i<=7;i++)L(i*4.47,4,-23.56,.22,8.03,.85,concrete)
 L(0,4,-23.06,67,7.8,.6,glaze)
 for(let d of sides){
  const B=bay(316,-616)
  B(d*17,4.5,-15.06,23,9,.37,iron)
  for(let j=0;j<7;j++){
   B(d*(8+j*3),6.28,-15.37,2.76,2.78,.4,glaze)
   B(d*(8+j*3),6.31,-15.62,.13,2.86,.16,chalk)
  }
  B(d*14,1.9,-15.48,9,3.83,.34,0x849597)
  for(let k=0;k<13;k++)B(d*14,k*.28+.26,-15.69,9,.085,.23,iron)
  B(d*14,4.07,-17,12,.31,4.43,concrete)
  service(B,d*6,-6,12,9.81)
 }
 for(let [x,z,w,h] of [[213,-106,77,15],[-347,-72,89,11],[-262,-1333,43,11],[49,-753.5,65,19]]){
  const B=bay(x,z)
  for(let s of sides){
   let u=s*w*.32
   B(u,h/2,-.69,4.1,h,1.47,glaze)
   for(let i=0;i<h;i+=1.84)B(u,i,-1.5,4.26,.21,.4,chalk)
   for(let i of sides)B(u+2*i,h/2,-1.48,.31,h,.49,concrete)
   B(u,3.47,-2.23,6.24,.35,4.68,chalk)
  }
 }
 publish('楼后与服务入口',1)
}
