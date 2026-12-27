import {b,block,publish,lit} from './core.js'
import {name} from './commons.js'
import {lamp,tree} from './east.js'
import {cycle} from './library.js'
import {landmarks} from './atlas.js'
export const sites=[3,4,5,6].map((i,j)=>{
 const {x,z}=landmarks[i+12]
 return ['canteen'+i,'第'+'三四五六'[j]+'餐饮大楼',Math.round(x),Math.round(z),[54,60,48,42][j],30,[2,2,3,2][j],i+13]
})
export function expand(){
 for(const [i,[id,label,x,z,w,d,n]] of sites.entries()){
 const h=n*4.4,stone=0xf1e3cb,trim=[0xb46b49,0x904236,0x497678,0x845339][i],ink=0x344553
 b(x,-.49,z,143,1,128,0x839749);b(x,.025,z+24,105,.039,31,0xcdbea2)
 b(x,h/2,z,w,h,30,trim);block(x,z,w,30,h)
 for(let j=0;j<n;j++){
 const y=j*4.4
 b(x,y+4.31,z,w+2,.38,32,stone)
 for(const sign of [-1,1]){
 const Z=z+15*sign
 b(x,y+2.1,Z,w-.8,3.53,.18,ink)
 for(let k=-w/2+1;k<w/2;k+=2){
 b(x+k,y+2.2,Z+.23*sign,.14,4.1,.5,stone)
 b(x+k+.94,y+2.34,Z+.12*sign,1.7,2.86,.11,(k+j)%4?0x577787:0x839599)
 }
 for(let k=-11;k<=11;k+=3)b(x+w/2*sign,y+2.3,z+k,.2,2.9,2.45,ink)
 }
 }
 b(x,h+.4,z,w+1,.65,31,ink)
 for(let k=-2;k<=2;k++)b(x+k*6,h+1,z-5,4,1.6,2,0xb3aca2)
 if(i===2)for(let j=0;j<10;j++)b(x,h+.81+j*.23,z,w+3-j,.29,33-j*3,0x344e55)
 if(i===1)for(let k=0;k<5;k++){
 const X=x-38,Z=z+6*k
 b(X,1.12,Z,3,2.24,4,stone);b(X,2.42,Z,4,.42,4.5,k%2?trim:0xefb352);b(X+1.53,1.48,Z,.2,1,3,ink)
 }
 b(x,2,z+16,15,4,2,ink)
 for(let k=-3;k<=3;k++){
 b(x+k*2,1.95,z+17,1.87,3.71,.16,0x678998)
 b(x+k*2+.72,1.3,z+17.15,.067,.64,.13,stone)
 }
 b(x,4,z+18,21,.92,6,trim);name(x,4,z+21.06,label,6.7,.84,0,'#fff0cb')
 lit(x,3.5,z+20.8,20,.07,.12,0xffd28b,2)
 for(let a of [-1,1]){
 b(x+a*9,1.8,z+20,.48,3.6,.48,stone)
 for(let k=0;k<6;k++){
 tree(x+a*(18+k*6),z+34+k%2*3,8+k%4,false,k%2===1)
 cycle(x+a*16,z+19+k*.91,k)
 }
 lamp(x+a*12,z+26)
 }
 for(let u=-21;u<=21;u++)b(x+u*2,.051,z+26,.018,.009,25,0xa29684)
 for(let j=0;j<13;j++)b(x,.052,z+15+j*2,84,.009,.019,0xb1a690)
 for(let d of [-1,1]){
  const X=x+d*(w/4+5)
  for(let floor=0;floor<n;floor++){
   const Y=floor*4.4
   b(X,Y+.55,z+15.42,w/2-10,1.11,.32,trim)
   b(X,Y+1.14,z+15.62,w/2-10,.09,.63,stone)
   b(X,Y+3.24,z+15.4,w/2-10,.092,.13,ink)
   for(let j=0;j<3;j++)b(X,Y+3.61+.21*j,z+15.71,w/2-10,.08,.55,i===2?ink:stone)
   for(let k=11;k<w/2;k+=2){
    b(x+d*k,Y+2.26,z+15.61,.13,2.1,.34,stone)
    if((k+floor*2)%6===1)b(x+d*k,Y+2.31,z+15.81,.36,4.19,.64,trim)
   }
  }
  for(let k=0;k<2;k++){
   const xx=x+d*(12+k*10),zz=z+29
   b(xx,.31,zz,6,.59,1.8,0xab9481);b(xx,.59,zz,6.14,.16,1.94,stone)
   for(let j=-11;j<=11;j++)for(let u=-2;u<=2;u++){
    const a=Math.sin(j*75+u*241),q=xx+.234*j,r=zz+.32*u
    b(q,.76+.09*a,r,.33,.33+.14*a,.39,a>.38?0x749136:0x425932)
    if(a>.6)b(q,1.06+.12*a,r,.17,.15,.18,j%2?0xf19758:0xffd880)
   }
  }
  for(let k=0;k<3;k++){
   const xx=x+d*(11+k*2.02)
   b(xx,3.46,z+16,1.95,.12,2,trim)
   b(xx,2.18,z+15.78,1.63,1.95,.17,0xeee1be)
   b(xx,2.37,z+15.89,1.44,1.41,.11,[0xd26b37,0x487667,0xb23b2b][k])
   name(xx,2.4,z+15.96,['今日','风味','窗口'][k],1.16,.54,0,'#fff5d9')
  }
  for(let k=-2;k<=2;k++)b(x+d*8,2,z+18+k*.91,.08,3.96,.1,ink)
  b(x+d*8.93,2.37,z+21.16,.84,1.82,.078,trim)
  name(x+d*8.93,2.42,z+21.24,'0'+(i+3),.68,.43,0,'#fff7dc')
  b(x+d*5.7,2.85,z+17.19,2.4,.25,.18,trim)
  for(let k=0;k<6;k++)b(x+d*(2+k*.74),.063,z+34,.46,.013,4,0xf7ecce)
 }
 if(i===1){
  for(let k=0;k<7;k++){
   let a=x+12+k*2.6
   b(a,5.22,z+16.21,2.44,.23,1.98,0xb65332)
   b(a,4.94,z+17.17,2.44,.45,.14,0xb65332)
   b(a,4.79,z+17.25,2.44,.078,.09,0xf5c891)
  }
  name(x,6.76,z+15.61,'美 食 广 场',6,.96,0,'#ffedbc')
 }
 publish(label,0)
 }
 for(let [x,z,w,d] of [[335,-1575,219,1090],[-334,-816,135,536],[180,-1462,150,210],[203,-314,130,150]]){
 b(x,-1.07,z,w,2,d,0x869951)
 }
 for(const [x,z,l] of [[314,-1619,996],[-298,-818,576]]){
 b(x,.015,z,9,.034,l,0x686968)
 for(let j=0;j<l;j+=15){b(x,.04,z-l/2+j,.12,.02,5,0xffebc8);if(j%30===0)lamp(x+5,z-l/2+j)}
 }
 for(let [x,z] of [[243,-1406],[271,-1986],[-341,-749],[151,-275]]){
 const end=x<0?-298:x===151?215:314;b((x+end)/2,.041,z,Math.abs(end-x),.019,6,0x878681)
 }
 publish('餐饮连廊',0)
}
