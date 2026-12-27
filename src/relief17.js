import {bay} from './signature.js'
import {screen,roof} from './landmarks17.js'
import {name} from './commons.js'
import {tree} from './east.js'
import {publish} from './core.js'
const red=0xa74c36,cream=0xeee6d6,stone=0xc7bba8,glass=0x52778a,iron=0x324557,copper=0x9c6b42,S=[-1,1]
export function enrich(list){
 for(let [id,title,x,z,w,d,n] of list){
  const B=bay(x,z),v=d/2,H=3.8*n
  if(id==='ship'){
   screen(B,0,31.1,0,30,4,14,3.66,0x3d5d71,iron)
   for(let j=-7;j<=7;j++)B(j*2.03,8,31.64,.17,14.5,.39,cream)
   for(let a of S){
    for(let j=0;j<6;j++)B(a*(19+j*3.54),8,30.4,.44,16,.91,red)
    for(let j=0;j<4;j++)B(a*27.8,1.04+j*3.8,30.97,20.2,.14,.76,stone)
   }
   for(let j=-26;j<=26;j++)for(let a of S)for(let k=0;k<6;k++)B(j*1.49,16.54+k*1.08,a*(29-5.06*k),.11,.29,4.93,iron)
   B(0,22.62,0,80.2,.42,2,0x71665a)
   for(let j=-7;j<=7;j++)B(j*5,15.62,32.14,.14,1.75,.27,stone)
  }else if(id==='forge'){
   for(let a of S){
    roof(B,a*27,32.55,0,36,42,7)
    for(let f=0;f<6;f++){
     B(a*27,f*3.5+12.21,22.88,38,.52,1.68,0xc4caca)
     B(a*27,f*3.5+12.6,22.75,38,.19,1.23,iron)
    }
    for(let q=0;q<10;q++)B(a*(28+q*1.8),15,23.15,.39,29.87,.67,0x979e9f)
   }
   screen(B,0,18.46,11.9,17,3,7,3.8)
   B(0,23.44,17,18,1,5,cream)
   for(let j=-4;j<=4;j++)B(j*1.91,8.2,28.94,.22,6.95,.81,iron)
  }else if(id==='longbin'){
   for(let a of S){
    B(0,19.86,a*29.93,82,.49,.92,stone)
    B(0,20.08,a*29.93,82,.094,1.33,cream)
    B(0,19.82,a*21.8,66,.35,5.8,0x7c9046)
    for(let i=-10;i<=10;i++)B(i*3,20.08,a*17.65,2.82,.51,1.71,glass)
    roof(B,a*32.8,H+.75,0,15,31,3)
    for(let j=0;j<5;j++){
     let C=bay(x+a*41,z,a*Math.PI/2)
     C(0,j*3.8+.89,.22,d,.29,.54,cream)
     for(let t=-7;t<=7;t++)C(t*3.71,j*3.8+2,.33,.76,3.69,1,0x975437)
    }
    for(let j=-1;j<=1;j++){
     tree(x+14*a,z+j*8,6.9,false,j===1)
     B(a*16,.41,j*8,7,.83,5,0x748743)
    }
   }
   B(0,.08,0,17,.14,31,0xbbae98)
   for(let j=-8;j<=8;j++)for(let k of S)B(j*3.4+k*.64,11.72,33.06,.092,14.91,.18,0xd4b394)
  }else if(id==='biology'){
   for(let j=-21;j<=21;j++){
    const t=j*.07,C=bay(x,z+11,-t)
    C(0,21,-49,.35,2.67,15.6,copper)
    for(let k=-3;k<=3;k++)C(0,22.44,-49+k*2.44,3.95,.29,.21,copper)
    for(let k=0;k<5;k++){
     C(0,k*3.8+2,-55.32,.123,3.29,.41,cream)
     C(0,k*3.8+2.83,-55.24,4.02,.15,.31,cream)
    }
   }
   for(let a of S){
    B(a*16,19.77,-6,6,.26,56,iron)
    for(let j=-6;j<=6;j++)B(a*16,20.12,j*3.3-6,4.74,.66,2.9,glass)
   }
  }else if(id==='arena21'){
   for(let j=0;j<80;j++){
    const C=bay(x,z,j*Math.PI/40)
    for(let l=0;l<8;l++){
     const r=48-6*l
     C(0,15.36+12*Math.sqrt(1-r*r/2500),r,r*.084+.22,.31,.4,cream)
    }
    C(0,12.37,60,4.96,.71,2.89,0xbfbdb5)
    C(0,8.63,59.83,4.86,.29,1.41,cream)
    C(0,5,60.16,.14,8.09,.39,stone)
    if(j%2===0&&j>2&&j<78)C(0,1.15,64.2,9.14,2.32,3.81,0x71893c)
   }
   for(let j=0;j<3;j++){
    let C=bay(x,z,.45+j*2.094)
    C(0,5.4,62,10,10,16,cream);C(0,5.1,70.1,8.8,8,.37,glass)
    for(let i=-3;i<=3;i++)C(i*1.31,5,70.36,.18,8,.33,iron)
    C(0,10.44,64,13,.53,17,stone)
   }
  }else if(id==='innovation'){
   for(let a of S){
    screen(B,a*32,32.45,4,10,2,6,4,0x345c73,iron)
    for(let j=0;j<=4;j++)B(a*32,4+j*2,32.89,10.4,.23,.45,0x7f9eac)
    B(a*32,12.29,32,11.88,.48,4.78,cream)
    for(let j=-5;j<=5;j++)B(a*17+j*1.92,8.05,31.93,.32,13.87,.23,0x8f3726)
   }
   for(let a of [-23,0,23])for(let k of S){
    const C=bay(x+k*46.61,z+a,k*Math.PI/2)
    C(0,8,.23,14.6,14.88,.69,red)
    for(let j=-4;j<=4;j++)for(let i=0;i<11;i++)C(j*1.48,1.56+1.27*i,.61,.76,.78,.18,iron)
   }
  }else if(id==='physics'){
   for(let a of S){
    B(a*9.82,23.23,23.17,6.46,27.5,3,red)
    for(let j=-1;j<=1;j++)B(a*9.82+j*1.56,24,24.78,.84,22,.36,iron)
    roof(B,a*9.82,37.22,12,8,22,2)
    for(let k of S){
     let N=a===1&&k===1?4:5
     for(let i=-3;i<=3;i++)for(let f=0;f<N;f++){
      B(a*42+i*7,f*3.8+3.44,k*35+18.59,4.64,.37,1.92,stone)
      B(a*42+i*7,f*3.8+.69,k*35+18.28,4.32,.24,1.84,cream)
     }
    }
   }
  }else if(id==='agri'){
   for(let i=-7;i<=7;i++)for(let j=0;j<4;j++){
    B(i*3.78,14.9+j*1.33,-4,1.11,1.24,.84,red)
    B(i*3.78,14.8+j*1.33,-3.46,3.8,.14,1.56,cream)
   }
   for(let a of S){
    B(a*29,11,-3,4,22,6,red)
    B(a*29,11,.23,2.38,21,.46,glass)
    for(let i=0;i<6;i++)B(a*29,i*3.78,.58,4,.26,.81,cream)
   }
   roof(B,0,12.27,9,51,18,10)
  }else if(id==='paris'){
   for(let i=-5;i<=5;i++){
    B(i*4.6,10.28,24.67,3.9,18.4,.95,red)
    for(let j=0;j<4;j++)B(i*4.6,4.81+j*4.09,25.19,2.54,2.62,.16,0x263640)
   }
   for(let i=0;i<4;i++)B(0,i*.52+18.7,24.48,54,.23,1.86,iron)
   B(0,19.86,0,68,.39,29,0x7d9349)
   roof(B,0,20.08,0,75,39)
  }else if(id==='materials'){
   for(let a of S){
    const u=a*(w/2-11)
    for(let j=0;j<=5;j++)screen(B,u,v+.56,.9+3.8*j,21,1,9,2.24,0x395664,iron)
    roof(B,u,H+.66,6,20,64,4)
    for(let i=-3;i<=3;i++)B(u+i*2.72,2.4,v+1.19,.61,4.66,1.05,cream)
   }
   B(0,12,v-7,w-42,.55,12,0xa7bcbd)
  }else if(id==='micro'){
   screen(B,0,-4.16,3.6,51,4,17,3.8,0x3b5669,stone)
   for(let j=-8;j<=8;j++)B(j*3,12,-3.48,.45,16,1.12,cream)
   B(0,19.83,-4,56,1.42,4,cream)
   roof(B,0,H+.66,-16,81,21,12)
   for(let j=0;j<7;j++)B(5,13.2,-5+j*1.85,29,.31,.32,iron)
  }else if(id==='chen'){
   for(let a of S){
    for(let j=0;j<4;j++)for(let k=-1;k<=1;k++)B(a*30+k*8,3.82+j*3.8,23.47,6.31,.16,1.28,cream)
    for(let j=0;j<7;j++)B(a*30+j*2.47-7,a===1?19.84:22.71,12,1.93,.33,10,glass)
   }
   for(let j=0;j<14;j++)B(-22,1.56*j,26.4,7.1,.17,.31,iron)
   roof(B,0,H+.66,-11,83,22,9)
  }else if(id==='tdinst'){
   for(let a of S)for(let j=-10;j<=10;j++){
    B(a*63.41,10,4*j,.74,20,.64,cream)
    B(a*43,19.87,4*j,30,.13,3,glass)
   }
  }else if(id==='farm'){
   for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)B(j*14+i*1.21,2,37.66,.072,3.78,.19,cream)
  }
  publish(title+' · 外墙与屋面',1)
 }
}
