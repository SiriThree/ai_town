import {pane as sheet,raise,furnish,TOWER} from './reading.js'
import * as T from 'three'
import {s,b,block,facadeTile as tile,publish,shade} from './core.js'
import {ribbon,tree,lamp,sign,halls} from './east.js'
import {path} from './network.js'
// Local x points inland from the facade, z runs right when looking at it.
let seed=632
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const ivory=0xe8e5d7,stone=0xcabea9,clay=0xbb542c,brick=0xcc5b30,slate=0x304550,metal=0x819399,glass=0x215169,black=0x182b33
const S=[-1,1],c=-1145
function axis(x,y,z,w,h,d,k,angle=0){tile(x,y,z,w,h,d,angle,k)}
function text(x,y,z,w,h,label,color='#243942',angle=-Math.PI/2){
 const el=document.createElement('canvas');el.width=1536;el.height=192
 const g=el.getContext('2d');g.font='bold 146px "Songti SC",serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;g.fillText(label,768,101,1510)
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.2,roughness:.7}))
 m.position.set(x,y,z);m.rotation.y=angle;s.add(m)
}
function drum(){
 // Chords share end posts. Solid wing walls mask both tangencies.
 const cx=32,R=16.2,N=48,step=2*Math.PI/N
 for(let i=0;i<N;i++){
  let t=i*step,cs=Math.cos(t),sn=Math.sin(t)
  const pane=(v,y,w,h,d,k)=>axis(cx-(R+v)*cs,y,c+(R+v)*sn,d,h,w,k,t)
  for(let k of [-1,1]){
   pane(.05,45.95+k*.76,2.24,.19,1.42,ivory)
   pane(.16,46.42+k*.46,.12,1.34,.39,metal)
  }
  for(let j=0;j<3;j++)pane(.23,42.17+.23*j,2.19,.07,.58,stone)
  let W=2*R*Math.tan(step/2)
  if(i<=6||i>=42)sheet(cx-R*cs,23,c+R*sn,W+.012,46,t,TOWER)
  else pane(0,23,W+.025,46,.23,glass)
  pane(-.45,45.96,W+.04,.18,1.3,metal)
  let ang=t-step/2
  axis(cx-16.31*Math.cos(ang),23,c+16.31*Math.sin(ang),.23,46,.105,ivory,ang)
  pane(.145,23,.056,46,.095,metal)
  for(let j=1;j<=10;j++){
   const y=j*4.22
   pane(.14,y,W+.034,.19,.15,ivory)
   pane(.127,y+.36,W+.024,.075,.12,metal)
   pane(.14,y-1.09,W+.042,.064,.12,ivory)
   pane(.13,y-.46,W+.043,.063,.1,metal)
  }
  pane(.15,.19,W,.38,.21,slate)
  if(i<=6||i>=42){
   pane(.171,45.83,W+.021,.22,.15,ivory)
   pane(.171,42.73,W+.021,.136,.16,metal)
  }
  if(i%2===0)block(cx-R*cs,c+R*sn,4.35,4.35,61.2)
 }
 for(let j=-31;j<=31;j++){
  let u=j*.5
  b(cx+u,45.53,c,.51,.43,2*Math.sqrt(15.97**2-u*u),0x566370)
 }
 for(let rad of [6,13.7])for(let j=0;j<72;j++){
  let ang=j*Math.PI/36
  axis(cx-rad*Math.cos(ang),45.86,c+rad*Math.sin(ang),.196,.32,.095*rad,stone,ang)
 }
 for(let j=-9;j<=9;j++)b(cx+j*.6,45.84,c,.565,.22,2*Math.sqrt(5.83**2-(j*.6)**2),glass)
 b(cx,46,c,2.28,.22,2.28,metal)
 for(let k of S){
  const z=c+14.5*k
  b(30.4,21.3,z,24.8,42.6,10.24,clay)
  b(18.12,21.3,z-k*4.95,.45,42.6,.48,0x893417)
  block(30.4,z,24.8,10.24,56.66)
  b(30.4,42.65,z,25.1,.16,10.44,stone)
  for(let j=0;j<11;j++){
   for(let m of S)b(30.4+m*12.47,j*3.9+1.62,z-k*3.98,.24,1.91,.59,black)
   b(17.78,j*3.9+1.61,z-k*3.98,.07,1.76,.28,0x132733)
  }
  for(let j=0;j<6;j++)b(17.986,21.3,z+k*(j*1.5-3.8),.052,42.6,.029,0x914423)
 }
 for(let j=-5;j<=5;j++){
  const t=j*.036
  axis(cx-16.65*Math.cos(t),2.27,c+16.65*Math.sin(t),.23,4.54,.083,metal,t)
  b(15.25,4.53,c+j*.62,.36,.18,.63,ivory)
 }
 for(let m of S)for(let j=0;j<20;j++)b(15.51,6.41-.085*j,c+m*j*.148,.104,.136,.21,ivory)
}
function wing(start,end){
 const z=(start+end)/2,W=end-start
 b(45.91,12.9,z,12.78,16.2,W,ivory)
 b(42,4.86,z,20.9,.22,W,stone)
 for(let j=0;j<4;j++)b(35.1,5.39+j*5.05,z,9.23,.67,W,0xa8aba0)
 for(let j=0;j<W;j+=5.8)b(37.48,13,z-W/2+j,.79,15.6,.54,stone)
 b(42,21.18,z,20,.32,W,0x938c80)
 block(43.44,z,17.12,W,27)
 for(let side of S){
  let x=41.65+side*10.78
  for(let j=0;j<3;j++){
   let y=7.92+j*5.05
   if(side<0)sheet(x,y,z,W,4.72)
   else b(x,y,z,.33,4.28,W,glass)
   for(let h of [-1.24,.33,1.36])b(x+side*.21,y+h,z,.14,.075,W,metal)
   for(let k of S)b(x+side*.23,y+k*2.19,z,.51,.204,W,ivory)
  }
  for(let i=0,n=Math.round(W/1.48);i<=n;i++){
   let Z=start+i*W/n
   b(x+side*.232,13.04,Z,.19,15.42,i%4===0?.146:.065,i%4===0?ivory:metal)
  }
  for(let j=0;j<4;j++)b(x+side*.19,5.4+j*5.06,z,.65,.74,W+.24,ivory)
  b(x+side*.42,5.04,z,.6,.097,W+.42,metal)
 }
 for(let k=start+2.8;k<end;k+=5.33){
  if(Math.abs(k+1048)<16)continue
  b(33.9,2.46,k,5.7,4.93,5.32,ivory)
  b(30.91,2.63,k,.31,2.74,1.87,slate)
  b(30.7,2.63,k,.145,2.47,1.58,glass)
  b(30.58,2.63,k,.23,2.49,.072,metal)
  b(30.5,1.31,k,.59,.12,2.01,stone)
  b(30.94,.28,k,.4,.56,5.32,stone)
  block(33.9,k,5.7,5.32,5)
 }
 for(let e of [start,end]){
  b(41.5,10.58,e,22,21.16,.49,ivory)
  for(let j=0;j<3;j++){
   let Y=7.9+j*5.05
   b(41.5,Y,e,19.6,4.1,.62,glass)
   for(let k=0;k<13;k++)b(32.5+1.5*k,Y,e,.11,4.1,.76,ivory)
  }
 }
}
function entry(){
 const Z=-1048
 b(42.6,2.43,Z,1.8,4.87,34,black)
 for(let k of S){
  b(34.4,2.43,Z+k*16.05,6.48,4.86,1.27,stone)
  b(30.77,2.4,Z+k*15.37,.14,2.21,.82,0x254054)
  for(let j=0;j<7;j++)b(30.68,3.12-j*.224,Z+k*15.37,.058,.044,j%2?.38:.54,ivory)
 }
 for(let x of [31.8,33.9]){
  b(x,4.76,Z,.093,.22,31,metal)
  for(let j=-4;j<=4;j++)b(x-.26,4.62,Z+j*3.44,.25,.09,1.76,0xffeabd)
 }
 block(36.55,Z,2.3,34,5)
 for(let i=-4;i<=4;i++){
  let z=Z+i*3.44
  b(35.3,1.98,z-1.66,.62,3.96,.129,black)
  for(let k of S){
   sheet(34.94,1.94,z+k*.81,1.63,3.84)
   b(34.91,1.98,z,.155,3.96,.077,black)
   b(34.79,1.43,z+k*.17,.083,.87,.05,ivory)
   b(34.79,.24,z+k*.81,.08,.21,1.53,metal)
  }
  b(34.94,4.03,z,.16,.25,3.48,metal)
  b(34.795,1.59,z,.063,.087,3.38,0xb8c6c5)
  b(34.84,3.47,z,.19,.135,3.43,black)
  b(34.83,4.42,z,.13,.55,3.23,0x426671)
  b(34.74,3.07,z,.13,.43,.48,i%3?0x176f69:0xb92e22)
  b(34.65,3.07,z,.09,.081,.313,ivory)
  b(32.56,4.76,z,2.76,.062,.22,0xffedb1)
 }
 for(let j of [-14,-6,6,14]){
  b(30.56,2.48,Z+j,1.21,5,1.24,ivory)
  b(30.56,.37,Z+j,1.4,.74,1.45,stone)
  block(30.56,Z+j,1.4,1.45,5)
 }
 for(let j=-7;j<=7;j++){
  b(33.3,4.83,Z+j*1.89,4.83,.12,.125,metal)
  b(31.92,4.76,Z+j*1.89,.34,.04,.34,0xffe697)
 }
 for(let k of S){
  for(let j=0;j<5;j++){
   const z=Z+k*(10.5+j*.74)
   b(27.4,.204,z,.95,.334,.68,0x8f7b6a)
   b(27.4,.53,z,.87,.47,.71,0x547423,.31)
   for(let t=0;t<6;t++)b(27.15+.56*r(),.8+r()*.111,z+.49*r()-.245,.16,.16,.165,t%2?0xca3525:0xff9729)
  }
 }
 b(30.32,5.27,Z,1.1,1.25,32,ivory)
 text(29.74,6.5,Z,12.6,1.28,'图  书  馆')
 for(let j=0;j<3;j++)b(28.7-j*.47,.036+j*-.006,Z,.47,.07-j*.012,29,stone)
 for(let k of S){
  for(let j=0;j<8;j++){
   const z=Z+k*(18.22+3.8*j)
   b(29.94,13.59,z,2.05,16.39,1.92,brick)
   b(29.94,21.83,z,2.08,.12,1.96,stone)
   b(29,13.58,z+k*.94,.18,16.3,.08,clay)
  }
 }
 for(let j=0;j<5;j++)b(29.94,13.59,-1186+j*3.8,2.05,16.39,1.92,brick)
}
function rear(z){
 // Three separate reading-room blocks with cross-links and distinct skylights.
 const X=89,w=49,d=48
 b(58.2,12.53,z,14.4,15.7,11,glass)
 block(58.2,z,14.4,11,21)
 for(let i=0;i<4;i++)b(58.2,5+i*5.05,z,14.52,.53,11.85,ivory)
 b(X,10.5,z,w,21,d,ivory);block(X,z,w+1,d+1,22)
 for(let i=0;i<4;i++){
  const t=i*Math.PI*.5,A=i%2?d:w,B=i%2?w:d
  const face=(u,y,v,width,h,depth,col)=>axis(X+u*Math.cos(t)+(B/2+v)*Math.sin(t),y,z-u*Math.sin(t)+(B/2+v)*Math.cos(t),width,h,depth,col,t)
  for(let f=0;f<4;f++){
   let y=2.88+5.04*f
   face(0,y,.05,A-2.7,3.97,.26,glass)
   face(0,y+1.06,.24,A-2.7,.082,.136,metal)
   face(0,y-2.1,.26,A+.45,.32,.83,ivory)
  }
  for(let k=-14;k<=14;k++){
   face(k*1.56,10.46,.29,.104,19.81,.24,metal)
   if(k%3===0)face(k*1.56,10.52,.49,.79,21,.98,i===1?brick:ivory)
  }
  face(0,21.39,0,A+.55,1.09,.66,stone)
  face(0,22.02,0,A+.85,.17,.98,ivory)
 }
 b(X,21.13,z,48,.31,47,0xb0ada0)
 for(let m of S){
  for(let k=0;k<14;k++){
   b(X-17+k*2.64,21.62,z+m*12,2.43,.42,13.25,0x40494e)
   b(X-17+k*2.64,21.97,z+m*12,2.23,.124,13,0x384a57)
  }
 }
 b(X,22.1,z,27,2,7,stone)
 b(X,23.22,z,27,.32,6,glass)
 for(let i=-7;i<=7;i++)b(X+1.79*i,23.43,z,.17,.17,6.3,ivory)
 for(let k of S)b(X+k*19,22.5,z,5,3,8,ivory)
}
export function library(){
 raise(drum,TOWER)
 raise(()=>{
 wing(-1189,-1161);wing(-1130,-992);entry()
 for(let j=0;j<3;j++)rear(-1165+73*j)
 for(let j=0;j<4;j++){
  b(42,21.63,-1107+30*j,7,.88,27,stone)
  b(42,22.07,-1107+30*j,6.4,.27,26,glass)
  for(let i=0;i<11;i++)b(42,22.29,-1119+30*j+2.4*i,6.74,.14,.158,ivory)
 }
 })
 furnish()
 publish('主图书馆',0)
 campus()
}
export function cycle(x,z,i){
 let k=[0x318892,0xf2b228,0x4c6d8e,0x268ea5,0x9c3821][i%5]
 for(let m of S){
  for(let j=0;j<16;j++){
   const t=j*Math.PI/8
   b(x+m*.56+.306*Math.cos(t),.372+.306*Math.sin(t),z,.11,.113,.061,black)
  }
  b(x+m*.56,.37,z,.09,.59,.05,metal)
  b(x+m*.56,.38,z,.55,.049,.04,metal)
 }
 b(x,.56,z,1.14,.085,.081,k)
 b(x-.46,.76,z,.074,.84,.081,k);b(x-.46,1.16,z,.09,.072,.58,slate)
 b(x+.23,.72,z,.072,.46,.076,black);b(x+.23,.959,z,.31,.078,.195,slate)
 if(i%3)b(x-.724,.846,z,.35,.244,.29,k)
}
function gardens(){
 for(let k of S){
  for(let j=0;j<6;j++){
   let z=-1048+k*(11+j*3.85),x=-2+j*.77
   b(x,.27,z,8,.47,2.99,stone)
   block(x,z,8,3,.92)
   for(let n=0;n<96;n++){
    let X=x+r()*7.68-3.84,Z=z+r()*2.71-1.355
    b(X,.57+r()*.19,Z,.44,.44,.46,n%5?0x638628:0x9e3624,.48)
    if(n%4===2)b(X,.91,Z,.146,.144,.151,n%3?0xffb733:0xe66139)
   }
  }
 }
 for(let k of S){
   for(let j=0;j<72;j++){
    let t=(j/71-.5)*2.62
    let x=-8+5.6*Math.sin(t),z=-1048+k*(7.42+2.7*Math.cos(t))
    b(x,.19,z,.32,.31,.64,stone)
    for(let l=0;l<6;l++){
     let u=x+.49*r(),v=z+k*r()*.72
     b(u,.428+r()*.18,v,.25,.48,.264,0x46712c,.41)
     b(u,.735+r()*.1,v,.144,.13,.16,l%2?0xda4d26:0xffb333,.32)
    }
   }
  }
 for(let z of [-1181,-1158,-1131,-1106,-1083,-987]){
   tree(1,z,7.4+r()*2,true,z===-1106)
   for(let j=-2;j<=2;j++)b(-2,.53,z+j*.15,3.4,.091,.14,0x9c592e)
   for(let m of S)b(-2+m*1.36,.29,z,.21,.54,.8,slate)
   shade(1,z,8,7,.53)
 }
 for(let z of [-1169,-1135,-1090,-1070,-1025,-988]){
   lamp(14,z);shade(14,z,2,2,.63)
 }
 for(let z of [-1020,-1191,-1117]){
  let n=z===-1020?35:21
  for(let x of [6.8,9.26,11.8,14.52,17.1]){
   block(x,z+(n-1)*.38,1.95,n*.76,1.15)
   for(let j=0;j<n;j++){
    if(r()<.1)continue
    cycle(x+r()*.36,z+j*.76+r()*.14,j+Math.floor(9*r()))
   }
  }
 }
 for(let z of [-1128.5,-1054,-1042,-997]){
  for(let m of S){
   const Z=z+.34*m
   b(22,.34,Z,.69,.62,.66,stone)
   b(22,.682,Z,.73,.12,.69,ivory)
  }
 }
 for(let k=0;k<13;k++){let z=-1062+k*2.3
   if(Math.abs(z+1048)<1)continue
   b(22,.33,z,.22,.62,.22,metal);b(22,.59,z,.229,.08,.229,ivory)
   block(22,z,.22,.22,.67)
  }
 for(let z of [-1128,-1067,-1029]){
  b(19,1.45,z,.24,2.9,1.02,slate);b(19,2.88,z,.27,.14,1.06,brick)
  text(18.87,2.42,z,.95,.25,'LIBRARY','#ffffff')
  for(let j=0;j<6;j++)b(18.87,1.95-j*.18,z,.027,.045,.72,ivory)
  block(19,z,.3,1,3)
 }
}
import {cutRamp} from './crossing.js'
import {cutLake} from './hanze.js'
function campus(){
 b(-95,-3.1,-1170,1050,2,596,0x546b30)
 for(let i=821;i<1580;i++){
  let z=-i-.5,x=roadCenter(z)
  let left=x-36,right=x-15
  const cross=[-943,-1107,-1224].some(t=>Math.abs(z-t)<7)
  b((left-620)/2,-1.02,z,left+620,2,1.008,0x719338)
  if(i>=1468)cutRamp(z,right);else if(i>=1240&&i<1396)cutLake(z,right);else b((right+410)/2,-1.02,z,410-right,2,1.008,0x78933b)
  if(!cross)block(x-25.5,z,21,1,1)
  for(let m of S){
   const X=m===1?right:left
   b(X,-.653,z,.66,1.51,1.05,stone,.16)
   if(cross)continue
   b(X,.13,z,.9,.19,1.02,ivory)
   if(i%4===0){
    b(X,.54,z,.56,1.35,.52,ivory)
    b(X,1.27,z,.63,.15,.59,stone)
    b(X,-.45,z,.85,1.13,.79,stone)
   }
   b(X,.62,z,.31,.77,.997,0xdbcab0,.136)
   b(X,-.66,z,.76,.062,1,0x786752)
   b(X,-1.03,z,.77,.24,.994,0x958879,.24)
   b(X,1.04,z,.184,.159,1.08,metal)
   if(m===1&&i%3===0)for(let j=0;j<6;j++)b(X+1+r(),.34+r()*.25,z+r()*2,.84,.69,.65,j%4?0x638425:0xb96529,.36)
  }
 }
 const road=path([[-5,-819],...Array.from({length:18},(_,i)=>[roadCenter(-821-i*8),-821-i*8]),[-30,-1070],[-30,-1455]])
 ribbon(road,25,.006,0xb9b3a2);ribbon(road,13,.027,0x575861)
 for(let k of S)ribbon(road,.15,.036,ivory,k*6.18)
 for(let i=823;i<1450;i+=6)b(roadCenter(-i),.039,-i,.152,.015,2.9,0xffe494)
 for(let z of [-943,-1107,-1224]){
  let len=z===-1107?58:310
  b(-95+len/2,.01,z,len,.084,14,0x777476)
  for(let m of S){
   b(-56,.526,z+m*7,23,.94,.34,stone)
   block(-56,z+m*7,23,.33,1)
   for(let j=0;j<8;j++)b(-66+j*3,.69,z+m*7,.52,1.38,.5,ivory)
   b(-56,1.14,z+m*7,23,.16,.35,ivory)
  }
  for(let j=0;j<12;j++)b(-35.5+j,.06,z+9,.49,.013,3.5,ivory)
 }
 for(let x of [58,127])b(x,.009,-1082,4,.031,251,stone)
 b(151,.014,-1083,14,.058,333,0x777476)
 b(132,.005,-1083,6,.042,258,stone)
 for(let z of [-1200,-1128,-1055,-984]){
  b(95,.008,z,99,.036,6,stone)
  for(let x of [64,78,107,121]){
   tree(x,z-6,9+r()*4,true,x===78)
   tree(x,z+6,8+r()*3,true,false)
  }
 }
 b(1.1,.02,-1089,47.8,.052,220,0xd3bc9e)
 for(let j=0;j<18;j++)b(6,.05,-1192+12*j,52,.009,.23,0x9a7459)
 for(let j=0;j<7;j++)b(-12+j*6,.052,-1090,.18,.012,211,0x947d6b)
 for(let j=0;j<3;j++)b(9+j*9,.049,-1048,6,.01,23,0xdfd4bd)
 b(28,.016,-1091,10,.039,212,0xbaa78e)
 b(-11,.014,-1048,22,.07,12,0xd4c8ae)
 for(let j=0;j<12;j++)b(-30,.051,-1053.5+j,12.6,.022,.47,ivory)
 sign(-17,-992,'主图书馆  →','MAIN LIBRARY')
 sign(-18,-1195,'学森路 ↑','XUESEN ROAD')
 publish('宣怀大道西段',0)
 gardens()
 publish('主图广场',1)
 for(let i=811;i<1390;i+=10){
  const z=-i,x=roadCenter(z)
  if([-943,-1107,-1224,-1048].some(q=>Math.abs(q-z)<8))continue
  for(let m of S){
   let X=x+(m>0?10.5:-10.35)
   tree(X,z,6.28+r()*1.4,true,i%110<8)
   if(i%20<10){
    lamp(X+.98,z+3)
    for(let k of S)b(X+.98+k*.21,4.545,z+3,.05,.53,.49,slate)
   }
   b(X,.09,z,2.45,.14,2.4,stone)
   for(let k of S)b(X+k*1.14,.19,z,.18,.244,2.4,0xb2a087)
   for(let j=0;j<14;j++)b(X+r()*1.8-.9,.34,z+r()*1.8-.9,.46,.46,.48,0x748928,.4)
  }
  if(z> -975||z< -1198)tree(x-42,z,5+r()*2,true,i%77<11)
 }
 for(let z=-970;z> -1211;z-=1.04){
  if(Math.abs(z+1048)<8||Math.abs(z+1107)<10)continue
  for(let x of [-38.1,-21.8]){
   b(x,.224,z,.82,.436,1.045,0x415629,.25)
   for(let j=0;j<6;j++){
    let u=x+r()*.8-.4,w=z+r(),y=.337+.24*r()
    b(u,y,w,.32,.29,.34,0x75992a,.41)
    if(j%4===0)b(u,y+.148,w,.132,.124,.133,j?0xfd9129:0xf4d473,.19)
   }
  }
 }
 for(let z of [-1175,-1165,-1138,-1121,-1094,-1082,-1067,-1030,-1013,-996]){
  tree(-13.4,z,4.5+r()*1.25,true,false)
  b(-13.4,.18,z,2.21,.27,2.2,stone)
  for(let i=0;i<36;i++)b(-14.4+2*r(),.41+r()*.24,z-1+r()*2,.29,.49,.33,0x6e9228,.32)
 }
 for(let i=0;i<640;i++){
  let x=r()*456-198,z=-831-r()*560
  if(z<-1211&&x>-20||x<169&&x> -75&&z> -1246&&z< -932||Math.abs(x-roadCenter(z)+11)<41||Math.abs(z+943)<12||Math.abs(z+1224)<12||Math.abs(z+1107)<10)continue
  if(x<-80&&z< -1060)continue
  tree(x,z,7+r()*12,false,i%9===0)
 }
 
 for(let j=0;j<4;j++)halls(206,-1180+j*61,32,48,5,j%3)
 halls(88,-884,94,24,4,1)
 for(let i=0;i<310;i++){
   let x=10+r()*140,z=i<155?-1246-r()*40:-941+r()*38
   if(z<-1211||Math.abs(z+943)<13||Math.abs(x-90)<4||x<21&&z< -1242)continue
   tree(x,z,8+r()*10,false,i%8===0)
 }
 for(let i=0;i<175;i++){
  let x=166+r()*22,z=-1230+295*r()
  if(z<-1211||Math.abs(z+1224)<10||Math.abs(z+943)<10)continue
  tree(x,z,8+r()*9,false,i%7===0)
 }
 for(let j=0;j<4;j++){
  for(let z of [-1200,-1128,-1055,-984]){
   for(let k of S){
    const x=68+j*13
    b(x,.45,z+3.64*k,4,.92,.91,0x50742e,.38)
    b(x,.53,z+2.45*k,2.5,.134,.55,0x9a6642)
    for(let d of S)b(x+d,.27,z+2.45*k,.14,.54,.5,black)
   }
  }
 }
 // Keep the near bank open in the frontal shot and frame the long canal view.
 b(-70,.004,-1095,4.55,.04,259,0xc9b596)
 for(let z=-1199;z< -1028;z+=8){
   if(Math.abs(z+1107)<12)continue
   const x=-76.5-3*r()
   tree(x,z,6.4+r()*2.6,true,z%3===0)
   for(let i=0;i<49;i++){
     let X=x+4*r()-2,Z=z+5*r()-2.5
     b(X,.25+r()*.26,Z,.46,.55,.48,0x719026,.35)
     if(i%6===0)b(X,.76,Z,.17,.206,.18,i%4?0xffab29:0xf86138)
   }
   if(z%3===0)lamp(-72.9,z+2.8)
 }
 for(let i=0;i<860;i++){
   let z=-1213+r()*186
   if(Math.abs(z+1107)<8)continue
   b(-67.17,.187,z,.67,.37,.56,0x708d32,.39)
   if(i%5===0)b(-67.17,.43,z,.24,.187,.22,i%3?0xe6913c:0xf5b8af)
 }
 publish('主图环境',1)
}
export function roadCenter(z){let t=Math.min(1,Math.max(0,(-z-821)/122));return -5-25*t*t*(3-2*t)}
