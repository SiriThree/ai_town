import {b,block,publish,facadeTile as tile,lit,shade} from './core.js'
import {name} from './commons.js'
import {tree,lamp} from './east.js'
import {cycle} from './library.js'
const ivory=0xf4ead8,brick=0xab4934,glass=0x365264,steel=0x32424a,sky=0x7796a5,roof=0xdde0db
const signs=[-1,1]
export function bay(x,z,a=0){
 const c=Math.cos(a),s=Math.sin(a)
 return (u,y,v,w,h,d,k)=>tile(x+c*u+s*v,y,z-s*u+c*v,w,h,d,a,k)
}
function sash(B,u,y,z,w,h,i){
 B(u,y,z,w,h,.19,[0x3b5360,0x66818a,0x465f6e,0x324451][Math.abs(i)%4])
 B(u,y+.27*h,z+.12,w,.074,.09,steel)
 B(u,y,z+.125,.076,h,.12,ivory)
 B(u,y-h*.5,z+.14,w+.11,.13,.36,ivory)
 if(i%4===0)for(let j=0;j<5;j++)B(u,y+h*.44-j*.11,z+.19,w-.14,.06,.08,0xb4babb)
}
function entry(x,z,text,w,color){
 const B=bay(x,z)
 B(0,1.91,0,w,3.82,.6,glass)
 for(let j=-5;j<=5;j++){
  B(j*w/10,1.9,.36,.092,3.8,.17,steel)
  for(let d of signs)B(j*w/10+d*.12,1.34,.51,.04,.73,.078,ivory)
 }
 for(let i=0;i<6;i++)B(0,.075+.068*i,3-i*.47,w+4,.13,.52,0xb9b1a5)
 for(const d of signs)for(let j=0;j<2;j++)B(d*(w*.5+.75),2.03,1+j*3,.32,4.06,.34,steel)
 B(0,4.13,2,w+4,.27,6,ivory);B(0,4.67,4.93,w+4,1.14,.21,color)
 name(x,4.67,z+5.07,text,Math.min(w,text.length*.94),.88,0,'#ffecc1')
 lit(x,3.953,z+4.81,w+2,.065,.1,0xffe0a1,2)
 shade(x,z+2,w*1.7,12,.58)
}
function court(x,z,w){
 b(x,.019,z,w,.072,30,0xcac0ad)
 for(let j=-7;j<=7;j++)b(x,.06,z+j*2,w,.014,.032,0x908b84)
 for(let j=-w/2;j<w/2;j+=2)b(x+j,.061,z,.03,.015,30,0x918777)
 for(const d of signs){
  for(let j=0;j<3;j++){
   const X=x+d*(13+9*j)
   b(X,.37,z+3,6,.7,2.5,0xb7aa94);b(X,.73,z+3,6.3,.12,2.67,ivory)
   for(let i=0;i<23;i++){
    b(X+i*.24-2.65,.95,z+3,.47,.48+.22*Math.sin(i*32),1.94,i%3?0x648434:0x506c25,.27)
    b(X+i*.24-2.65,1.27,z+3.6,.19,.19,.29,i%2?0xffca60:0xd9673a)
   }
   tree(X,z+6,8+j*1.62,false,j===1);lamp(X-3,z+5)
  }
  for(let k=0;k<7;k++)cycle(x+d*22,z-6+k*.91,k)
 }
}
function wing(x,z,w,d,n){
 const H=n*3.85
 b(x,H/2,z,w,H,d,brick);block(x,z,w,d,H)
 for(let t of signs){
  const B=bay(x,z,t<0?Math.PI:0)
  for(let j=0;j<n;j++){
   for(let u=2;u<w-1;u+=3.7)sash(B,u-w/2,2.05+3.85*j,d/2,2.59,2.14,j+Math.round(u))
   B(0,3.85*(j+1),d/2,w+.38,.31,.75,ivory)
  }
  const C=bay(x+t*w/2,z,t*1.571)
  for(let j=0;j<n;j++)for(let k=2;k<d;k+=3.5)sash(C,k-d/2,2+j*3.85,0,2.41,2.23,j+k*2)
 }
 b(x,H+.37,z,w+1,.74,d+.9,roof)
 for(let u=-w/2;u<=w/2;u+=4)b(x+u,H+.92,z,.31,.44,d+.7,ivory)
 for(let a of signs)b(x,H+.88,z+a*d/2,w+1,.55,.31,ivory)
}
export function electric(){
 const x=-160,z=-723
 b(x,-.64,-767,260,1.22,161,0x80974d)
 for(let k of [-96,-58,-18,27,63,98])wing(x+k,z-57,16,92,k<0?4:5)
 for(let [i,u] of [-96,-58,-18,27,63,98].entries()){
  const C=bay(x+u,-826),H=i<3?15.4:19.25
  C(0,H/2,-.54,4.47,H,1.37,glass)
  for(let k=0;k<H;k+=1.92)C(0,k,-1.31,4.74,.2,.44,ivory)
  for(let a of signs)C(2.25*a,H/2,-1.28,.31,H,.54,ivory)
  C(0,3.61,-2.11,6,.42,4.74,steel)
  C(0,.036,-5.5,5,.066,10,0xb2ad9f)
 }
 for(let j=-13;j<=13;j++){
  if(!j)continue
  const v=j*8,Z=z-.00155*v*v,a=Math.atan(.0031*v),B=bay(x+v,Z,a)
  block(x+v,Z,8.2,15,16)
  B(0,7.8,0,8.34,15.6,15,j<0?0x994732:0xdacdbb)
  for(let f=0;f<4;f++){
   for(let k=-1;k<=1;k++)sash(B,k*2.65,f*3.9+2.11,7.54,2.37,2.37,j+f+k)
   B(0,f*3.9+.51,7.81,8.72,.72,1.16,ivory)
   for(let k of signs)B(k*3.91,f*3.9+2,7.95,.34,3.9,1.31,ivory)
  }
  for(let i=0;i<5;i++)B(0,15.8+i*.22,0,8.78,.32,17-i*2.27,roof)
  B(0,17.06,0,8.7,.39,2.44,ivory)
 }
 for(const d of signs){
  const X=x+10*d
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12,B=bay(X,z+6,a)
   B(0,8,3,1.71,16,6.06,glass)
   B(0,8,6.12,.25,16,.34,ivory)
   for(let i=0;i<5;i++)B(0,i*3.91+.17,6.18,1.78,.44,.72,ivory)
   B(0,16.67,3.51,1.94,.66,7.1,roof)
   B(0,17.31,2.95,1.7,.61,5.98,ivory)
  }
  block(X,z+6,11.5,11.5,18)
 }
 b(x,13.4,z,18,3.9,8,glass)
 b(x,13,z+6.61,8.04,1.34,1.61,brick);name(x,13,z+7.44,'电子信息与电气工程学院',7.52,.81,0,'#fff4d7')
 for(let j=0;j<6;j++){
  const X=x+[-96,-58,-18,27,63,98][j],Y=j<3?16.84:20.69
  for(let k=-3;k<=3;k++){
   b(X,Y,z-57+k*10,3.45,.58,8.35,0x67828d)
   for(let n=-3;n<=3;n++)b(X,Y+.33,z-57+k*10+n,3.72,.18,.106,ivory)
  }
  for(let k of [-1,1])b(X,Y+.94,z-57+38*k,8,2.58,9,ivory)
 }
 for(let u of [-77,-38,45,80]){
  for(let j=1;j<10;j++)for(const d of signs)tree(x+u+6*d,z-10*j,6+1.3*Math.sin(j*3.61+u),false,j%4===0)
  b(x+u,.061,z-58,4,.094,91,0xbdb39a)
  for(let j=0;j<6;j++)b(x+u,.064,z-19-j*14,22,.11,2,0xcebda4)
 }
 for(let j=0;j<13;j++)b(x,.071,z+3-6*j,9,.09,5.87,j%2?0xc2b6a6:0xb6ab9b)
 for(let k of [-1,1])for(let j=0;j<19;j++){
  const a=k*(.45+j*.135),X=x+Math.sin(a)*36,Z=z-78-Math.cos(a)*28
  const C=bay(X,Z,-a)
  C(0,9,0,5.6,18,9,brick);block(X,Z,5.3,8,18)
  for(let f=0;f<4;f++)sash(C,0,2.31+4.28*f,4.55,4.1,2.72,f+j)
  for(let f=0;f<4;f++){
   C(0,2.39+4.31*f,-4.57,4.27,2.62,.24,glass)
   C(0,2.4+4.31*f,-4.78,.14,2.65,.25,ivory)
   C(0,1.03+4.31*f,-4.85,4.65,.18,.74,ivory)
  }
  C(0,18.37,0,6,.81,11,roof)
 }
 court(x,z+23,111)
 for(let j=-4;j<=4;j++)b(x+j*24,.052,z-54,2,.08,98,0xc3b89e)
 publish('电院 · 弧廊',0)
}
export function machine(){
 const x=-264,z=-213
 b(x,-.63,z,167,1.16,146,0x87974e)
 for(let j=-8;j<=8;j++){
  const u=j*5.4,Z=z+.006*u*u,B=bay(x+u,Z,-Math.atan(.012*u))
  block(x+u,Z-7,5.74,14,31)
  B(0,15,-7,5.91,30,14,glass)
  for(let f=0;f<8;f++){
   sash(B,0,f*3.7+2,0,5.55,3.55,j+f)
   B(0,f*3.7+.18,.36,5.83,.49,1.04,ivory)
   for(let k of signs)B(1.41*k,f*3.7+2,.2,.12,3.53,.25,steel)
  }
  for(let k=0;k<8;k++){
   B(0,1.97+k*3.7,-14.06,5.64,2.83,.22,k%3?0x486373:0x364c5b)
   B(0,.46+k*3.7,-14.29,5.87,.43,.72,ivory)
   for(let u of [-1.8,0,1.8])B(u,1.97+k*3.7,-14.27,.12,2.87,.29,steel)
  }
  if(j%3===0)B(0,15,-14.61,.59,30,1.1,ivory)
  B(0,29.92,0,5.97,.5,4,ivory);B(0,30,-7,5.98,.44,16,roof)
  for(let i=0;i<7;i++)B(0,3.7*i+2.8,.59,5.83,.14,.57,ivory)
  if(j%2===0)B(0,15,.69,.95,30,1.4,ivory)
  if(Math.abs(j)>6)B(0,14.16,1,4.9,28.32,2,brick)
  for(let k of signs)B(k*1.69,30.48,-7,.23,.5,16.5,ivory)
 }
 for(let d of signs){
  wing(x+d*46,z-29,15,60,6)
  b(x+d*41,15,z+10,2,30,4,brick)
 }
 for(let j=-5;j<=5;j++){
  const B=bay(x+j*4.4,z+11-.007*j*j*19,.064*j)
  B(0,5.53,-5,4.73,11,10,glass)
  for(let k=0;k<3;k++){sash(B,0,2+k*3.69,0,4.5,3.51,j+k);B(0,3.66+k*3.69,.1,4.71,.46,.89,ivory)}
  B(0,5.5,.33,.51,11,.82,ivory)
  B(0,11.56,-4,4.74,.55,13,roof)
 }
 block(x,z+5,48,11,12)
 entry(x,z+11.4,'机械与动力工程学院',15,0x643e31)
 name(x-42,15,z+13.02,'机械与动力工程学院',1.23,15,0,'#f4e5c9',true)
 for(let j=-4;j<=4;j++){
  b(x-32+j*2,6,z+10,.41,.54,23,ivory)
  for(let i=0;i<11;i++)b(x-32+j*2,5.77,z+2*i,2,.12,.18,steel)
 }
 for(let k of [-39,-25])b(x+k,2.95,z+20,.68,5.9,.68,ivory)
 court(x,z+31,96)
 publish('机械楼 · 曲面中庭',0)
}
export function foodFront(seven){
 const x=seven?316:-262,z=seven?-600:-1263,h=seven?9:12,w=seven?60:44
 const B=bay(x,z)
 if(seven){
  b(x,4.36,z-16,58,8.61,30,glass);block(x,z-16,58,30,9)
  for(let d of signs){
   const C=bay(x+d*29,z-16,d*1.571)
   for(let i=-7;i<=7;i++)for(let j=0;j<2;j++){
    sash(C,i*2,2.31+j*4.35,.12,2,4.15,i+j)
    C(i*2,4.41,.61,.09,8.75,.91,steel)
   }
  }
 }
 for(let a of signs){
  for(let j=0;j<12;j++){
   const u=a*(10+j*(seven?1.62:1))
   B(u,h+.52,-14,.2,1.01,28,seven?ivory:brick)
   if(!seven)B(u,8.2,1.55,.14,7.64,.71,0xaf7143)
  }
  if(seven)for(let j=0;j<2;j++){
   const u=a*(23+4*j),v=6+j*3
   B(u,1.42,v,.09,2.84,.09,steel)
   B(u,.81,v,1.68,.16,1.68,ivory)
   for(let k=0;k<3;k++)B(u,2.6+k*.13,v,3.4-k,.15,3.4-k,j?0xcc7346:0xe9d4a4)
   for(let d of signs){
    B(u+d*1.19,.32,v,.46,.64,1.43,0x996039)
    B(u+d*1.43,.78,v,.09,.62,1.43,0xa26945)
   }
  }
 }
 const bays=seven?24:16,step=w/bays
 for(let j=0;j<bays;j++){
  const u=(j+.5)*step-w/2
  for(let i=0;i<(seven?2:3);i++){
   const Y=(i+.5)*(seven?4.48:4)
   sash(B,u,Y,.25,step,seven?4.34:3.25,i+j)
   if(!seven)B(u,i*4+.11,.58,step,.83,1.03,brick)
   if(seven||i)B(u,Y+.77,.56,step,.09,.2,steel)
   if(i===0&&Math.abs(u)>9){
    B(u,1.23,.43,step-.11,.73,.15,0xa17448)
    B(u,1.62,.52,step,.07,.27,ivory)
    B(u,3.12,.54,1.04,.09,.09,0xffdc8c)
   }
  }
  if(seven){
   for(let k=0;k<2;k++){
    B(u,3.48+k*4.47,.47,1.45,.093,.09,0xffecaa)
    B(u,3.68+k*4.47,.44,1.65,.085,.21,steel)
    for(let d of signs)B(u+d*.79,2.11+k*4.47,.41,.047,3.92,.056,0x96a59e)
   }
  }
  B(u-step/2,h/2,.76,seven?.13:.35,h,seven?1.05:1.55,seven?steel:ivory)
  if(!seven&&j%4===0)B(u,h/2,.79,1.28,h,1.51,brick)
  B(u,h+.15,-14,step+.02,.42,32,roof)
  if(seven)B(u,h+.56,-14,.27,.48,33,ivory)
 }
 for(let j=0;j<4;j++)B(0,h-.46+j*.29,1.19,w+2,.15,2+j*.32,seven?steel:ivory)
 if(!seven)for(let i=0;i<7;i++)B(0,12.36+.29*i,-8,w+2-i*.55,.37,21-i*3,0x4d5252)
 entry(x,z+1.28,seven?'第七餐饮大楼':'第二餐饮大楼',13,seven?0x246158:0x88352a)
 for(let d of signs){
  for(let j=0;j<6;j++){
   let u=d*(11+j*1.55)
   B(u,3.88,2.6,1.56,.24,3.6,seven?0x496152:0xb9623f)
   B(u,3.61,4.35,1.56,.38,.19,seven?0xe2c59a:0xf6dfc0)
  }
  B(d*13,.54,6.9,6.83,.91,1.72,ivory)
  for(let k=0;k<29;k++){B(d*(9.8+k*.23),1.23,6.91,.46,.57+.25*Math.sin(k),1.42,k%2?0x638136:0x587438);B(d*(9.8+k*.23),1.53,7.4,.15,.21,.21,k%2?0xffae66:0xffefd1)}
  for(let k=0;k<7;k++)cycle(x+d*20,z+7+k*.91,k)
 }
 for(let j=-15;j<=15;j++)B(j*2,.091,9,.024,.012,16,0x908476)
 if(seven)for(let i=0;i<7;i++){B(0,9.68+i*.13,-12,14,.15,20-i*2.7,0x91aeb4)}
}
