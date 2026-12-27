import {approach} from './food.js'
import * as T from 'three'
import {b,s,publish,block,facadeTile as tile} from './core.js'
import {tree,halls,lamp,ribbon} from './east.js'
import {spire} from './hanze.js'
import {rod} from './planting.js'
import {cycle} from './library.js'
import {path} from './network.js'
const brick=0xb35e48,clay=0xd47f5f,pale=0xf6dfbf,white=0xf3ecdf,glass=0x426078,steel=0x35414a,stone=0xc6b7a3,S=[-1,1],pi=Math.PI
let seed=461
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export function name(x,y,z,str,w,h,yaw=0,ink='#922314',vertical=false){
 const cv=document.createElement('canvas'),n=str.length
 cv.width=150*(vertical?1:n);cv.height=150*(vertical?n:1)
 const g=cv.getContext('2d');g.fillStyle=ink;g.textAlign='center';g.font='bold 134px "Kaiti SC","Songti SC",serif'
 Array.from(str).forEach((c,j)=>g.fillText(c,75+(vertical?0:j*150),123+(vertical?j*150:0)))
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
 m.position.set(x,y,z);m.rotation.y=yaw;s.add(m)
}
function plaza(x,z,w,d,k=stone){
 b(x,.013,z,w,.1,d,k)
 for(let i=2;i<w;i+=2)b(x-w/2+i,.066,z,.026,.006,d,0x998b79)
 for(let i=2;i<d;i+=2)b(x,.066,z-d/2+i,w,.006,.026,0x998b79)
}
function garden(x,z,len){
 b(x,.18,z,2.8,.29,len,pale)
 for(let j=0;j<len;j++)for(let i of S)b(x+i*.61,.61,z-len/2+j+.5,1.27,.79+r()*.25,1.04,0x738821,.27)
 for(let j=0;j<len;j+=8)spire(x,z-len/2+j+1,4.1+r()*1.77,false,j===8?4:j===16?3:1)
}
function rack(x,z,n){
 for(let j=0;j<n;j++)if(j%13!==7)cycle(x+r()*.56,z+j*.87+.11*r(),Math.floor(r()*5))
}
function wing(x,z,n,f,style){
 const L=n*3.6,H=f*3.8
 block(x,z,13,L,H)
 b(x,H/2,z,13,H,L,brick)
 b(x,H+.1,z,13.7,.28,L+.5,pale)
 b(x,H+.28,z,12.8,.15,L-.32,0xb3a794)
 for(let i=0;i<n;i++)b(x,H+.37,z-L/2+i*3.6,12.8,.05,.075,stone)
 for(let i of S){
  b(x+i*5.2,H+.58,z,.21,.19,L-1,white)
  for(let j=0;j<6;j++){
   b(x+i*5.2,H+.43,z+(j-2.5)*L/6,.38,.37,.22,steel)
   b(x+i*4,H+.67,z+(j-2.5)*2,1.3,.68,1.59,white)
   b(x+i*4,H+1.02,z+(j-2.5)*2,.92,.06,1.16,steel)
  }
 }
 for(let i of S){
  b(x+i*6.52,H+.34,z,.26,.79,L+.42,clay)
  b(x,H+.34,z+i*L/2,13,.79,.26,clay)
  for(let j=0;j<3;j++)for(let t=0;t<f;t++){
   const a=x+(j-1)*3,y=2+t*3.8
   b(a,y,z+i*(L/2+.06),1.62,2.27,.15,glass)
   b(a,y-.98,z+i*(L/2+.16),1.91,.16,.42,pale)
   b(a,y+.49,z+i*(L/2+.16),1.72,.09,.08,steel)
  }
 }
 for(let j=0;j<n;j++){
  let Z=z+(j+.5)*3.6-L/2
  for(let i of S){
   const X=x+i*6.61
   b(X,H*.5,Z-1.7,.46,H,.38,clay)
   for(let t=0;t<f;t++){
    let y=t*3.8
    b(X,y+2,Z,.27,2.44,2.96,glass,.25)
    b(X+i*.2,y+.8,Z,.48,.11,3.14,0xb5826e)
    b(X+i*.19,y+1.29,Z,.084,.086,3,steel)
    for(let u of S)b(X+i*.17,y+2,Z+u*1.41,.105,2.47,.086,steel)
    if(i===1&&j%4===1){
     b(X+.41,y+2.22,Z+1.51,.6,.73,.96,0xccc6b6)
     for(let l=0;l<6;l++)b(X+.72,y+1.96+l*.106,Z+1.51,.032,.043,.79,0x65706b)
     b(X+.29,y+1.9,Z+1.99,.104,3.81,.09,stone)
    }
    b(X+i*.16,y+2.67,Z,.095,.11,3,steel)
    for(let u of S)b(X+i*.16,y+2,Z+u*.5,.087,2.4,.078,steel)
    if((j+t*3)%8===1)b(X+i*.18,y+2.97,Z,.13,.49,2.89,stone)
   }
  }
 }
 // Recessed galleries, curved ends, stair flights articulated at half floors.
 for(let t=0;t<=f;t++){
  let y=.17+t*3.8
  for(let i of S)b(x-7.79,y,z+i*(L/4+2),3.19,.27,L/2-4,stone)
  b(x-7.79,y,z-2.61,3.19,.27,2.78,stone)
  if(t===0)b(x-7.79,y,z+1.36,3.19,.27,5.28,stone)
  for(let j=0;j<2;j++){
   const l=(L-8)*.5,Z=z+(j?1:-1)*(l/2+4)
   b(x-9.34,y+.48,Z,.38,1.21,l,clay)
   b(x-9.38,y-.13,Z,.46,.1,l,0x763925)
   for(let q=0;q<l;q+=.27)b(x-9.541,y+.48,Z-l/2+q,.03,1.14,.018,0xb0654c)
   b(x-9.37,y+1.12,Z,.45,.095,l,pale)
  }
  for(let i of S){
   b(x-7.5,y+.47,z+i*(L/2+.38),1.99,1.23,.38,clay)
   for(let j=0;j<5;j++){
    let a=(j+.5)*pi/10
    tile(x-8.47-.86*Math.cos(a),y+.48,z+i*(L/2-.43+.86*Math.sin(a)),.39,1.21,.36,i*a,clay)
   }
  }
  if(t===f){
   b(x-9.34,y+.48,z,.38,1.21,8,clay);break
  }
  for(let i of S){
   let X=x-8.37+i*.88, rise=i>0?0:1.9
   for(let j=0;j<12;j++)b(X,y+rise+.15+j*.158,z+3.8-(i>0?j:11-j)*.332,1.7,.18,.35,pale)
   rod(X-.79,y+.53+rise,z+i*2+2,X-.79,y+2.43+rise,z-i*2+2,.25,clay,.98)
   rod(X-.79,y+1.11+rise,z+i*2+2,X-.79,y+3.01+rise,z-i*2+2,.09,steel,.1)
  }
  b(x-8.3,y+1.9,z-.43,3.53,.25,1.32,pale)
  for(let i=0;i<n;i+=2)b(x-8.91,y+1.9,z-L/2+1.6+i*3.6,.34,3.8,.32,brick)
 }
 for(let j=0;j<style+1;j++){
  let Z=z+(j-style/2)*14
  b(x+2,H+1.62,Z,5.32,3.2,7,brick)
  b(x+2,H+3.3,Z,5.78,.27,7.5,pale)
  for(let i=0;i<4;i++)b(x+4.7,H+1.22+i*.32,Z,.2,.13,5,steel)
 }
}
function court(x,z,idx){
 const label=['下院','中院','上院'][idx],east=[-1781,-1781,-1808][idx],h=[11.4,11.4,15.2][idx]
 // North and middle courts step down towards the lake. The south court has longer uninterrupted bars.
 if(idx<2){
  wing(x+22,z+11,idx?12:11,6,idx)
  wing(x+19,z-21,6,4,0)
  wing(x-22,z-7,idx?14:13,4,1)
  wing(x-23,z+26,5,2,0)
  b(x-23,4,z+16,8,6.8,4,brick)
  block(x-23,z+16,8,4)
 }else{
  wing(x+22,z+6,22,6,2)
  wing(x-22,z+4,18,5,1)
  wing(x-40,z-8,12,5,0)
 }
 plaza(x,(east+z-34)/2,30,east-z+34)
 b(x,h/2+4,z-1,32,h,8,brick)
 // Open cross-gallery, round tiled piers, coffered soffit and a recessed white stone name tablet.
 for(let j=-2;j<=2;j++){
  const X=x+j*6.3
  for(let t=0;t<Math.round(h/3.8);t++){
   let Y=4+t*3.8
   for(let i of S){
    let Z=z-1+i*4.08
    b(X,Y+1.9,Z,5.76,2.62,.23,glass,.28)
    for(let u=-3;u<=3;u++)b(X+u*.92,Y+1.9,Z+i*.127,.083,2.66,.094,steel)
    for(let dy of [1,2.84])b(X,Y+dy,Z+i*.16,5.73,.084,.09,steel)
   }
   b(X,Y+1.9,z+6.91,.52,3.8,.57,brick)
   b(X,Y+3.51,z+5.28,.26,.27,4.69,stone)
  }
 }
 for(let i of S)for(let u of [3.14,9.42,14.18])for(let off of [-4,1,6.94]){
  for(let j=0;j<10;j++){
   let a=j*pi/5
   tile(x+i*u+.369*Math.sin(a),2,z+off+.369*Math.cos(a),.257,4,.067,a,j%2?0xbf6946:0xcb7551)
  }
  block(x+i*u,z+off,.76,.76)
 }
 for(let j=-7;j<=7;j++)b(x+j*2,3.77,z+1,.18,.29,13,pale)
 for(let j=-2;j<=2;j++)b(x,3.77,z+1+j*3,30,.29,.19,pale)
 for(let t=0;t<=Math.round(h/3.8);t++){
  let Y=4+t*3.8
  b(x,Y-.1,z+5.28,32,.31,4.79,stone)
  b(x,Y+.49,z+7.39,32,1.39,.45,clay)
  b(x,Y+1.18,z+7.4,32,.1,.5,0xb7634a)
  b(x,Y-.19,z+7.42,32,.09,.48,0x7e432e)
  for(let j=-70;j<=70;j++)b(x+j*.22,Y+.495,z+7.63,.016,1.33,.044,0xb66d55)
 }
 b(x,h+4,z+1,33,.34,12.67,stone)
 b(x,4.51,z+7.69,1.91,.89,.115,0xffedca)
 name(x,4.51,z+7.756,label,1.55,.745,0,'#31251d')
 for(let i of S){
  garden(x+i*8.7,z+24,21);rack(x+i*6.08,z+12,27)
  lamp(x+i*9.1,z+12)
  tree(x+i*11.9,z+36,idx===1?8:10,true,idx===1)
  tree(x+i*11,z-19,15,true,false)
  for(let j=0;j<19;j++)b(x+i*4.01,.077,z+9+j*1.54,.075,.036,1.5,0x8a6352)
  for(let j=0;j<5;j++)b(x+i*(4.22+j*.46),.42,z+9,.15,.75,.15,steel)
  b(x+i*5.14,.84,z+9,2.12,.082,.11,white)
 }
 publish(label,0)
}
function bridge(points){
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[X,Z]=points[i],a=Math.atan2(z-Z,X-x),l=Math.hypot(X-x,Z-z)
  tile((x+X)/2,3.84,(z+Z)/2,l+1.4,.38,3.2,a,brick)
  for(let k of S){
   const u=Math.sin(a)*1.5*k,v=Math.cos(a)*1.5*k
   tile((x+X)/2+u,4.54,(z+Z)/2+v,l+.42,1.13,.2,a,clay)
   tile((x+X)/2+u,5.11,(z+Z)/2+v,l+.42,.1,.29,a,pale)
  }
  if(i>1){b(x,1.9,z,.74,3.8,.74,brick);block(x,z,.74,.74)}
 }
}
function curtain(box,w,h,d){
 for(let i=-w/2;i<w/2;i+=2){
  for(let j=0;j<h;j+=2)box(i+1,j+1,d,1.98,1.99,.27,glass)
  box(i,h/2,d+.18,.105,h,.21,steel)
  box(i+.105,h/2,d+.21,.042,h,.12,stone)
 }
 for(let j=0;j<=h;j+=2)box(0,j,d+.18,w,.089,.16,steel)
}
function dining(){
 const a=Math.atan2(-.8,-.6)
 const F=(u,y,v,w,h,d,k)=>tile(...xyz(u,y,v),w,h,d,a,k)
 function xyz(u,y,v){let [x,z]=approach(u,v);return [x,y,z]}
 function wall(u,v,w,d){
  for(let x=-w/2+1;x<w/2;x+=2)for(let z=-d/2+1;z<d/2;z+=2)block(...approach(u+x,v+z),2.1,2.1)
 }
 F(0,6.55,-18,32,13.1,36,white);wall(0,-18,32,36)
 F(0,.016,12,49,.095,27,0x958f84)
 F(0,.07,5,30,.043,10,stone)
 for(let j=-11;j<=11;j++)F(j*2,.099,5,.024,.014,10,0x9e8b7b)
 F(0,13.25,-18,33.6,.36,37,white)
 F(0,13.52,-18,32,.22,36,0xa49e98)
 for(let j=-7;j<=7;j++)F(j*2,13.73,-18,.17,.19,35,white)
 curtain(F,30,12,0)
 for(let j=-14;j<15;j+=2)F(j,5.6,.34,.063,11.52,.085,0xa8aa9f)
 for(let j of [4,8,12])F(0,j,.38,30,.13,.18,0xc3c2b1)
 F(0,12.21,.41,32,1.52,.52,white)
 F(0,13.04,.54,32,.13,.49,steel)
 F(0,11.39,.54,32,.14,.51,steel)
 for(let j=-15;j<=15;j++)F(j,12.22,.68,.018,1.5,.023,stone)
 name(...xyz(0,12.2,.72),'第一餐饮大楼',12,1.22,a)
 F(0,4.28,1.98,10,.38,3.98,white)
 F(0,4.03,3.91,10,.11,.12,steel)
 F(0,2,2.34,7.42,4,1.1,stone);wall(0,2.34,6,1.6)
 F(0,2.08,2.96,7,3.44,.16,0xf7eee0)
 name(...xyz(0,2.38,3.057),'珍惜粮食',3.23,.66,a,'#b24a2a')
 for(let k=0;k<43;k++){
  let u=Math.sin(k*5)*2.84,h=1.26+Math.sin(k*13)*.21
  F(u,h,3.07,.35,.29,.044,[0xd34921,0xf7aa31,0x7f9a45][k%3])
 }
 for(let i of S){
  F(i*4.05,6,.54,.42,5,.42,white)
  F(i*5.94,1.89,.62,4.09,3.8,.47,steel)
  for(let j=0;j<3;j++){
   let u=i*(4.64+j*1.36)
   F(u,1.75,.88,1.27,3.43,.17,0x334b52)
   F(u,1.27,1,1.32,.13,.11,brick)
   F(u+.45,1.24,1.07,.043,.67,.08,white)
  }
  F(i*19.5,5.6,-14,9,11.2,34,0xefe4cf);wall(i*19.5,-14,8,34)
  F(i*19.5,11.22,-14,9.6,.43,34.6,white)
  for(let j=1;j<11;j++)F(i*19.5,j,3.03,9,.051,.09,stone)
  for(let j=0;j<3;j++)for(let p=0;p<8;p++){
   F(i*24,2.22+j*3.59,-p*4,.24,2.2,3.44,glass)
   F(i*24.13,1.21+j*3.59,-p*4,.41,.16,3.55,pale)
  }
  for(let j=0;j<3;j++){
   let p=approach(i*(15.52+j*1.2),6+j*7)
   tree(...p,10+j*2,true,false)
  }
  lamp(...approach(i*12,7))
  for(let j=0;j<6;j++){
   F(i*(8.4+j*2.54),.085,14,.085,.036,7,white)
   F(i*(8.4+j*2.54),.089,21,.085,.036,2.63,white)
  }
  for(let j of [0,2,3]){
   let u=i*(9.68+j*2.54),color=[0x36505b,0xddd6c8,0x8d3633,0x38526a][i>0?j:3-j]
   F(u,.64,14,1.92,.8,4.4,color)
   F(u,1.23,14,1.78,.58,2.65,0x293946)
   F(u,1.53,14,1.84,.13,2.56,color)
   for(let side of S){
    F(u+side*.904,1.18,14,.048,.64,.14,color)
    F(u+side*1.02,1.17,13.15,.32,.11,.16,color)
    F(u+side*.92,.67,14,.052,.063,3.4,steel)
    F(u+side*.77,1.13,15.35,.074,.58,.074,color)
    for(let l of S)F(u+side*1.027,.37,14+1.4*l,.025,.34,.34,stone)
   }
   F(u,.46,16.22,.51,.18,.05,0x36679d)
   for(let k of S){
    F(u+k*.69,.76,16.23,.42,.22,.06,0xac2416)
    for(let l of S)F(u+k*.88,.41,14+1.4*l,.28,.65,.69,0x24232b)
   }
   block(...approach(u,14),3.29,3.48,1.54)
  }
  for(let j=0;j<10;j++)cycle(...approach(i*(8.5+j*.89),5.17),j)
 }
 publish('第一餐饮大楼',0)
}
function auditorium(){
 const a=pi/4,c=Math.SQRT1_2,x=-540,z=-2061
 const F=(u,y,v,w,h,d,k)=>tile(x+c*(u+v),y,z+c*(v-u),w,h,d,a,k)
 F(0,10,0,59,20,48,white)
 for(let j=-28;j<=28;j+=2)for(let k=-23;k<=23;k+=2)block(x+c*(j+k),z+c*(k-j),2.14,2.14)
 F(0,20.15,0,59.6,.38,48.6,white)
 F(-4,22,-3,40,4,32,stone)
 F(-4,24,-3,40.8,.43,32.8,white)
 for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
  F(-4+i*3,24.35,-3+j*3.5,2.82,.27,3.28,0x486173)
  F(-4+i*3,24.5,-3+j*3.5,.067,.06,3.28,white)
 }
 F(0,.039,37,74,.088,26,stone)
 for(let i=-35;i<=35;i+=2)F(i,.09,37,.028,.017,26,0x988a73)
 // Offset curtain wall and stone reveal of the auditorium.
 curtain((u,y,v,...a)=>F(u+2,y,v,...a),36,14,25.82)
 for(let i of S){
  F(2+i*18.04,7,24.91,.21,14,2.12,glass)
  for(let j=0;j<8;j++)F(2+i*18.04,j*2,24.91,.27,.08,2.3,steel)
 }
 for(let j=0;j<17;j++)F(-15+j*2,7.44,26.18,.066,13.44,.096,steel)
 F(-18,6.82,24.91,4.36,13.8,2.02,white)
 for(let j=0;j<3;j++)F(-16.98-j*1.32,9.44,26,.67,3.83,.19,steel)
 F(2,14.17,25.53,36.42,.27,1.14,steel)
 F(-1,17.42,25.16,56.9,4.8,1.88,white)
 for(let j=0;j<17;j++)F(-29+j*3.4,17.42,26.111,.028,4.8,.028,0xc8c3b6)
 for(let j=0;j<4;j++)F(-1,15.66+j*1.13,26.12,56.9,.017,.023,0xc8c3b6)
 F(0,14.5,24.26,41,.93,.63,steel)
 F(-16,16.72,24.74,26,3.52,1.46,white)
 F(0,19.18,24.74,59,1.65,1.46,white)
 for(let i of S){
  F(i*25,9,24.9,9.2,18,2,white)
  if(i<0)for(let j=0;j<1;j++)F(i*(22+j*1.52),9,25.94,.85,3.85,.12,steel)
  for(let j=0;j<9;j++)for(let k=0;k<2;k++)F(i*29.55,8.6+k*6,-19+j*4.6,.18,2.71,3.75,glass)
  if(i>0)F(i*27,4.85,18,10,1.7,33,white)
  if(i>0)for(let j=0;j<4;j++)F(i*31,2.2,5+j*9,.67,4.4,.67,white)
 }
 name(x+c*53.73,16.37,z-c*1.15,'菁菁堂',1.84,6.02,a,'#291c19',true)
 F(21,4.7,29,20.5,1.26,9,white)
 F(21,4.12,29,20.51,.089,9.1,0x75372a)
 for(let j=0;j<5;j++){
  F(0,.107+j*.081,28.91-j*.54,22,.13,.63,pale)
  F(0,.15+j*.081,29.22-j*.54,22,.041,.056,white)
 }
 for(let u of [-15,-11,11,15]){
  F(u,.46,33.6,3.81,.63,2.85,stone)
  for(let j=0;j<23;j++)F(u+r()*3-1.5,.92+r()*.43,32.55+r()*2,.8,.81,.78,j%3?0x526525:0x344e24)
  for(let j=0;j<25;j++)F(u+r()*3-1.5,1.47+r()*.16,34.16+r()*.43,.21,.22,.22,j%4?0xe43735:0xf6a340)
 }
 for(let j=2;j<=5;j++)F(j*6,2,32,.51,4,.51,white)
 for(let j=-7;j<=7;j++){
  F(j*1.61,2,26.26,1.49,3.84,.27,0x253c48)
  F(j*1.61,2,26.43,1.49,.18,.08,brick)
 }
 for(let j=0;j<40;j++){
  let t=j*.154
  tile(x+c*45+4*Math.sin(t),1.28+j*.32,z-c*21+4*Math.cos(t),.75,2.58,.51,t,white)
 }
 for(let i of S)for(let j=0;j<5;j++){
  let u=i*(i>0?27+j*2.45:20+j*3.6)
  spire(x+c*(u+36),z+c*(36-u),7+r()*5,false)
  for(let k=0;k<5;k++)F(u+k*.69,1,37,1.4,1.39+r(),1.85,0x486327)
 }
 rack(-506,-2058,16);rack(-509,-2057,13);lamp(-505,-2038)
 for(let i of S)for(let j=0;j<13;j++)cycle(x+c*(i*(8+j*.87)+41),z+c*(41-i*(8+j*.87)),j)
 for(let j=0;j<46;j++)tree(-599+r()*117,-2111-r()*24,12+r()*11,j%13===0,j%7===1)
 for(let j=0;j<19;j++)tree(-590+r()*14,-2086+j*5,11+r()*9,false,j%5===2)
 for(let j=0;j<4;j++){
  const U=13+j*5
  F(U,4.01,31,2.95,.076,.23,0xffe69c)
  F(U,4.92,33.51,4.96,.78,.08,0xebebe4)
 }
 for(let j=0;j<13;j++)F(25,5.9+j,25.93,7.85,.024,.065,stone)
 for(let i of S){
  F(i*13,.16,33.7,10,.28,2,pale)
  F(i*13,.27,32.9,10,.37,1.4,white)
  F(i*13,1.44,30,4.6,2.6,.26,steel)
  for(let j=0;j<3;j++){
   F(i*13+j*1.45-1.45,1.48,30.14,1.36,2.24,.085,[0xb54029,0xca8936,0x226279][j])
   for(let k=0;k<3;k++)F(i*13+j*1.45-1.45,1.96-k*.31,30.21,.94-k*.17,.09,.08,white)
  }
 }
 publish('菁菁堂',0)
}
function lawn(){
 const x=-429,z=-1966,k=0x493c2d,metal=0x81603b
 const F=(u,y,v,w,h,d,col)=>b(x+u,y,z+v,w,h,d,col)
 for(let j=0;j<120;j++){
  const a=j*pi/60
  tile(x+8*Math.sin(a),.048,z+8*Math.cos(a),.53,.08,4,a,stone)
  tile(x+5.85*Math.sin(a),.16,z+5.85*Math.cos(a),.36,.34,.65,a,pale)
  for(let m=0;m<6;m++){
   const d=3+r()*2.6
   F(d*Math.sin(a),.3,d*Math.cos(a),.45,.44,.43,0x578128)
   F(d*Math.sin(a),.56+r()*.16,d*Math.cos(a),.25,.21,.26,m===0?0xffbc47:0xe63024)
  }
 }
 block(x,z,10.9,10.9)
 for(let j=0;j<4;j++)F(0,.23+j*.34,0,5.8-.65*j,.36,5.8-.65*j,0x85352a)
 F(0,2,0,3.21,1.48,3.21,0xa94432);F(0,2.81,0,3.52,.24,3.52,k)
 for(let j=0;j<7;j++)F(-.56+j*.19,3.06+j*.27,0,1.24,.53,1.48-.085*j,k)
 F(.94,4.92,0,.86,.61,.72,metal);F(1.49,4.85,0,.42,.26,.46,0xd69841);F(1.65,4.69,0,.15,.21,.34,metal)
 for(let i of S){
  F(1.17,5,.34*i,.13,.12,.09,0x191712)
  rod(x,4,z,x+.3,5.69,z+i*2.79,.75,k,.61)
  for(let j=0;j<21;j++){
   const u=j/20,d=.44+u*2.55,h=4.06+u*1.61
   rod(x+.29,h,z+i*d,x-.88+1.52*u,h-.51+u*1.78,z+i*(d+.75+u*1.65),.27,j%3?metal:k,.24)
   rod(x+.41,h,z+i*d,x+.01+u*.67,h+.49*u,z+i*(d+.51+u),.14,0xa37b46,.26)
  }
  for(let j=0;j<7;j++)F(4+i*.05,.2,i*(j+11),1.04,.15,.87,stone)
 }
 b(-477,.24,z,7,.5,10,stone);b(-477,9,z,.18,18,.18,white)
 for(let j=0;j<18;j++)b(-477+.22*Math.sin(j*.53),16.38-.08*Math.cos(j*.37),z+j*.22, .12,2.41,.25,0xd62213)
 b(-476.81,17,z+.54,.09,.46,.44,0xffda4a)
 for(let i=0;i<115;i++){
  let X=-582+r()*176,Z=-2019-r()*103
  if(X< -490&&Z> -2107)continue
  tree(X,Z,10+r()*13,false,i%9===0)
 }
 for(let j=0;j<10;j++){
  if(j<8)tree(-401-j*9,-2010,11+r()*8,j%4===1,j%4===0)
  tree(-401-j*9,-1927,11+r()*6,j%4===1,j%4===0)
  if(j%2===0)lamp(-401-j*9,-1933)
 }
 for(let j=0;j<4750;j++){
  let X=-395-r()*94,Z=-1931-r()*78
  if(Math.hypot(X-x,Z-z)<10||Math.abs(Z+1945)<3)continue
  b(X,.071,Z,.09+r()*.1,.09+r()*.15,.12,j%21?0x8faa38:0xffeca2,.31)
 }
 for(let j=0;j<55;j++){
  const X=-517-r()*69,Z=-1997+r()*166
  tree(X,Z,11+r()*12,false,j%8===0)
 }
 for(let j=0;j<3;j++)halls(-572,-1982+j*55,17,45,4,j%3)
 for(let i of S){
  for(let j=0;j<5;j++)rod(x+.31,5.14+.09*j,z+i*(1.9+.15*j),x-.57+.19*j,6.39+.23*j,z+i*(4.39+.23*j),.21,metal,.18)
  F(1.09,5.1,i*.31,.22,.13,.19,0x261c19)
  F(1.13,5.09,i*.42,.09,.073,.04,0xf9cb73)
 }
 F(1.11,5.24,0,.78,.13,.69,metal)
 F(1.71,4.8,0,.26,.14,.29,0xd39c51)
 publish('仰思坪',0)
}
export function commons(){
 const axis=path([[-210,-1781],[-265,-1781],[-341,-1781],[-380,-1785],[-430,-1808],[-483,-1822],[-495,-1840],[-495,-1945],[-495,-2056]])
 ribbon(axis,16,.048,stone);ribbon(axis,10,.078,0x777471)
 for(let i of S)ribbon(axis,.17,.084,pale,i*4.5)
 ribbon(path([[-223,-1820],[-223,-1781],[-223,-1719],[-223,-1660]]),11,.072,0x89817a)
 ribbon(path([[-393,-1945],[-477,-1945],[-495,-1953]]),5,.057,stone)
 for(let j=0;j<7;j++){
  b(-223+j*.99-3,.089,-1781,.51,.01,9,pale)
  b(-223,.089,-1748+j*.99-3,9,.01,.51,pale)
 }
 
 for(let j=0;j<34;j++){
  const p=axis.getPointAt((j+.5)/34)
  for(let i of S){
   if(Math.min(...[-223,-265,-341,-430].map(v=>Math.abs(v-p.x)))<9||p.x< -479)continue
   if(i>0&&p.x< -309&&p.x> -353)continue
   tree(p.x,p.z+i*10,10+r()*8,j%6===1,j%7===0)
  }
  if(j%3===0)lamp(p.x,p.z+7)
 }
 court(-265,-1827,0);court(-341,-1834,1);court(-430,-1883,2)
 bridge([[-292,-1822],[-302,-1822],[-309,-1811],[-315,-1811]])
 bridge([[-366,-1831],[-381,-1831],[-397,-1850],[-405,-1850]])
 for(let [x,z] of [[-302,-1848],[-381,-1872],[-238,-1870],[-465,-1822]]){
  for(let j=0;j<7;j++)tree(x+r()*6-3,z+j*5,9+r()*7,j===0,j%6===1)
 }
 
 for(let j=0;j<13;j++)tree(-389+r()*5,-1901+j*6,8+r()*6,false,j%6===1)
 for(let i of [-265,-341,-430]){
  const Z=i===-265?-1781:i===-341?-1781:-1808
  for(let j=-5;j<=5;j++)b(i+j*.92,.096,Z,.48,.018,9.1,pale)
 }
 ribbon(path([[-429,-1916],[-432,-1932],[-434,-1945]]),6,.055,stone)
 ribbon(path([[-341,-1865],[-341,-1876],[-385,-1883],[-385,-1937],[-406,-1945]]),3.5,.05,stone)
 ribbon(path([[-265,-1859],[-265,-1873],[-275,-1887]]),4,.051,stone)
 for(let j=0;j<7;j++)lamp(-490,-1858-j*21)
 publish('教学连桥',0)
 dining();lawn();auditorium()
}
