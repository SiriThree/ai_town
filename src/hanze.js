import {crowns} from './botany.js'
import {a,b,block,publish,facadeTile as tile} from './core.js'
import {tree,lamp,sign,halls} from './east.js'
import {branch,rod} from './planting.js'
import {outline} from './network.js'

const white=0xeee8dc,concrete=0xc7bfb1,iron=0x3b4549,glass=0x437586,peach=0xe4a36a,S=[-1,1]
let seed=11437
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function bank(z){
 let i=outline.findIndex(v=>v[0]>-z),a=outline[i-1],d=outline[i]
 return [1,2].map(k=>a[k]+(d[k]-a[k])*(-z-a[0])/(d[0]-a[0]))
}
export function cutLake(z,right){
 const [l,h]=bank(z)
 b((right+l)/2,-1.02,z,l-right,2,1.006,0x78933b)
 b((410+h)/2,-1.02,z,410-h,2,1.006,0x78933b)
 let low=Math.abs(1372+z)<8.5?Math.max(l,5+Math.sqrt(8.5**2-(1372+z)**2)):l

 let high=Math.abs(z+1302)<2?41:Math.abs(z+1302)<5?47:h
 block((low+high)/2,z,high-low,1,1)
}
function center(){
 b(60,.012,-1420,162,.05,37,concrete)
 b(63,12,-1469,135,24,17,0xc4c2b9)
 b(63,24,-1469,136,.65,18,white)
 block(63,-1469,135,17)
 for(let j=0;j<5;j++){
  b(63,2.5+j*4.3,-1460.3,133,3.7,.4,glass)
  b(63,4.5+j*4.3,-1459.8,134,.55,1.5,white)
 }
 for(let i=0;i<78;i++)b(-3+i*1.7,12,-1459.9,.14,24,.58,concrete)
 // Local u runs across a wing. v is measured back from its glazed east end.
 for(const [x,z,angle,w,level,rows] of [[-1,-1417,-.25,20,8.6,3],[36,-1418,-.09,18,8.6,3],[68,-1419,.046,18,4.4,4],[119,-1424,.45,26,8.6,3]]){
  const C=Math.cos(angle),D=Math.sin(angle),depth=51,top=21.2
  function put(u,y,v,W,H,L,k){tile(x+u*C-v*D,y,z-u*D-v*C,W,H,L,angle,k)}
  put(0,level*.5,28,w-3,level,44,glass)
  put(0,level-.42,23,w,.85,48,iron)
  put(0,level-.12,23,w+.3,.18,48,0xb28856)
  put(0,(level+top)/2,26,w-.5,top-level,depth,0xa8a9a4)
  put(0,top+.2,24,w-.25,.4,47,0x849632)
  for(let j=-2;j<=2;j++){
   put(j*w*.16,top+.54,14,w*.138,.31,15,glass)
   for(let k=0;k<8;k++)put(j*w*.16,top+.73,7+k*2,w*.15,.1,.12,0xd6d6c9)
  }
  for(let j=1;j<5;j++)put(0,top+1,29+j*3,w*.68,1.6,2.5,0xb8babb)
  for(let d of S){
   put(d*(w/2-.2),(top+level)/2+.23,25,.55,top-level+1.2,52,0xe0dcd4)
   put(d*(w/2-2),level/2,3,1.1,level,2.7,concrete)
   for(let i=0;i<rows;i++){
    let Y=level+2.22+i*4.2
    for(let j=0;j<4;j++){
     let start=j*12+(i%2?2:1),u=d*w/2
     put(u,Y,start+5,.21,1.84,9.94,glass)
     put(u+d*.13,Y+.29,start+5,.2,.15,10,white)
     for(let k=0;k<6;k++)put(u+d*.1,Y,start+k*1.67,.19,1.82,.09,iron)
    }
    for(let j=0;j<24;j++)put(d*(w/2+.086),Y,1+j*2,.025,4.16,.034,0xa6a6a3)
   }
  }
  let n=Math.round(w/1.54)
  for(let i=0;i<rows;i++){
   let Y=level+i*4.2
   put(0,Y+2.04,.33,w-.65,4.17,.38,glass)
   put(0,Y+.38,.065,w-.66,.79,.18,0x384953)
   put(0,Y+3.55,.03,w-.7,.104,.26,iron)
   for(let j=1;j<n;j++)if(r()<.21)put((j/n-.5)*(w-.6),Y+1.75,-.09,1.21,1.23,.11,0xa4b4bc)
  }
  for(let j=0;j<=n;j++)put((j/n-.5)*(w-.6),(top+level)/2,-.17,.104,top-level+.23,.49,0x687477)
  put(0,top+.27,.03,w,.28,.9,0xc7c6c0)
 }
 // Northern auditorium plinth, glazed lobby and south entrance stair.
 b(111,4,-1438,51,8,33,0xc9c4bc)
 b(97,3.67,-1421,24,7.3,.65,glass)
 for(let i=0;i<=15;i++)b(85+i*1.6,3.6,-1420.6,.105,7.3,.26,iron)
 b(97,3,-1420,24,.54,3,white)
 for(let i=0;i<20;i++)b(109+i*1.34,4,-1421+i*.28,1.35,8,.8,0xdfdcd5,.13)
 for(let i=0;i<3;i++)b(127,2.68+i*1.67,-1417,12,.57,.3,0x9d9b99)
 for(let i=0;i<11;i++)b(31+i*1.04,3.6,-1423.32,.09,7.22,.23,iron)
 b(28,4,-1423,10,8,8,concrete)
 b(1,2,-1427,30,4,23,glass)
 for(let i=0;i<24;i++){
  b(27-i*.52,2.03+i*.088,-1417, .55,4.1+i*.176,7,concrete)
  b(27-i*.52,4.26+i*.176,-1417,.54,.18,7.2,white)
  b(27-i*.52,4.78+i*.176,-1413.42,.535,1,.13,iron)
 }
 for(let i=0;i<24;i++)b(39,2.1-i*.09,-1431+i*.61,12,4.25-i*.18,.64,white)
 publish('学生中心 · 四翼',0)
}
function yifu(){
 b(96,.017,-1277,74,.064,58,concrete)
 b(95,5.8,-1297,33,11.6,12,peach)
 block(95,-1297,33,12)
 b(125,5.7,-1296,19,11.4,20,white);block(125,-1296,19,20)
 for(let j=0;j<12;j++)b(125,11.6,-1305+j*1.7,20,.42,1.6,concrete,.09)
 for(let X of [78,106]){
  block(X,-1277,12,54)
  b(X,6.2,-1277,12,12.4,54,peach)
  for(let side of S){
   for(let j=0;j<3;j++){
    let Y=2.17+j*4.08
    for(let i=0;i<9;i++){
     let Z=-1301+i*6
     b(X+6.05*side,Y,Z,.31,2.65,5.95,glass)
     for(let k=-2;k<=2;k++)b(X+6.26*side,Y,Z+k*1.2,.19,2.74,.091,iron)
     b(X+6.3*side,Y+.62,Z,.19,.108,6,iron)
     b(X+6.35*side,Y,Z+2.96,.54,3,.25,white)
    }
    b(X+6.33*side,Y-1.62,-1277,.83,.43,54.3,white)
    b(X,Y,-1277+side*27,11.4,2.62,.38,glass)
    for(let k=-4;k<=4;k++)b(X+k*1.32,Y,-1277+side*27.24,.094,2.68,.24,iron)
    b(X,Y-1.57,-1277+side*27.3,13,.54,.88,white)
   }
   for(let k=0;k<10;k++)b(X+side*5.89,13.61,-1304+k*6,.21,2.6,.21,iron)
   b(X+side*6.95,14.68,-1277,.21,.44,57,white)
  }
  b(X,12.46,-1277,13.7,.55,55,white)
  b(X,14.6,-1277,11.6,.18,50,0x89959b)
  for(let j=0;j<48;j++)b(X,14.87,-1305+j*1.19,15,.19,.26,concrete)
  b(X-6.31,6.38,-1283,2.8,12.8,5.8,white)
  for(let j=0;j<3;j++)b(X-7.74,2.16+j*4.11,-1283,.09,1.05,5.65,iron)
  b(X-7.81,6.48,-1284.5,.12,12.75,.31,iron)
 }
 b(71,5.93,-1297,5,11.9,14,peach)
 for(let j=0;j<3;j++){
  for(let k=0;k<4;k++)b(68.44,2.4+j*4,-1293-k*2.67,.12,.94,1.75,glass)
  for(let k=0;k<18;k++){
   let z=-1300+(j===1?17-k:k)*.39
   b(67,.12+k*.225+j*4.05,z,2,.26,.47,white)
   b(66,.65+k*.225+j*4.05,z,.18,1.06,.47,concrete)
  }
 }
 for(let i=1;i<4;i++){
   let z=i===2?-1301:-1292.45
   b(67,i*4.05,z,2.26,.28,2.2,white)
   b(65.91,i*4.05+.58,z,.13,1.19,2.26,white)
   b(68.36,i*4.05+.89,z,.13,1.96,1.36,iron)
  }
  for(let j=0;j<3;j++){
   b(98,j*3.93+2,-1303.08,12,1.96,.21,glass)
   b(98,j*3.93+1,-1303.32,13,.19,.54,white)
   for(let k=0;k<9;k++)b(92+k*1.5,j*3.93+2,-1303.21,.1,2,.2,iron)
  }
  for(let i=0;i<10;i++)b(116+i*1.96,5.78,-1306.16,.56,11.68,.36,concrete)
  b(125,9.86,-1306.33,17,1.55,.48,glass)
  block(69,-1297,7,14)
 for(let j=0;j<6;j++)b(70,6.3,-1278+j*4.3,.47,12.6,.47,white)
 b(70,5,-1267,4,.57,24,white)
 b(70,9,-1267,4,.39,24,white)
 b(70,12.47,-1267,4,.57,24,white)
 sign(78,-1246,'逸夫科技楼','YIFU SCIENCE BUILDING')
 publish('逸夫科技楼',0)
}
import {tagLeaf} from './botany.js'
export function willow(x,z,h){
 block(x,z,.57,.57,h*.6)
 b(x,h*.26,z,.53,h*.52,.5,0x533c29)
 for(let j=0;j<10;j++){
  let t=j*2.4,R=h*(.38-.022*j),X=x+R*Math.sin(t),Z=z+R*Math.cos(t),Y=h*(.65+.034*j)
  branch(x,z,h,X,Y,Z,t)
  for(let k=0;k<14;k++){
   let m=t+2.4*k,u=X+Math.cos(m)*r()*1.78,v=Z+Math.sin(m)*r()*1.78,H=Y+r()*1.53
   b(u,H,v,1.36,.95,1.22,k%3?0x719e2a:0x99b939,.38);tagLeaf(7,.78+.28*Math.sin(m))
   let len=Math.min(H-.66,1.6+r()*h*.61)
   for(let i=0;i<7;i++){
    let q=(i+.5)/7,d=.29-.021*i
    b(u+Math.sin(m)*q*.58,H-len*q,v+Math.cos(m)*q*.63,d,len/6,d*1.1,i%4?0x94b83b:0xbed655,.45);tagLeaf(7,.51+.58*q)
   }
  }
 }
}
export function spire(x,z,h,gold,small=0){
 crowns.push([x,z,h,small||(gold?3:h>9?6:1)])
 block(x,z,.49,.49,h*.65)
 b(x,.5*h,z,.46,h,.42,0x654632);a.at(-1)[3]=1
 for(let j=0;j<5;j++)rod(x+.54*Math.sin(j*1.26),.04,z+.54*Math.cos(j*1.26),x,1.03,z,.16,0x6c4931)
 const c=gold?[0xba6311,0xf59c0b,0xffce23,0xffea59]:[0x284a36,0x406029,0x729534,0xa1b248]
 for(let j=0;j<23;j++){
  let t=j*2.4,q=j/23,w=h*(gold?.32*Math.sin(1.08+q*1.92):.22*(1-q*.91))*(.68+r()*.36)
  const X=x+w*Math.sin(t),Z=z+w*Math.cos(t),Y=small?2.36+(h-2.65)*q:3.8+(h-3.8)*q
  rod(x,Y-1.62,z,X,Y,Z,.105,0x6c4b30)
  for(let i=0;i<12;i++){
   let s=i*2.4,d=r()*w*(small?.91:.42),u=(.29+r()*.63)*(small?.59:1)
   const U=X+d*Math.sin(s),V=Z+d*Math.cos(s),H=Y+r()*(small?.98:1.74)
   if(i%2===0||d>.69)rod(X,Y-.04,Z,U,H,V,.048,0x69513a)
   b(U,H,V,u,u*1.4,u,c[Math.min(3,Math.floor(1.88*q+r()*2.14))],.34);tagLeaf(small||(gold?3:h>9?6:1),.47+q*.79+.27*Math.cos(s))
  }
  b((x+X)/2,Y+.26,(z+Z)/2,w*.76+(small?.21:.6),small?.85:1.5,w*.76+(small?.21:.6),c[j%3],.45);tagLeaf(small||(gold?3:h>9?6:1),.41+q*.23)
 }
}
function banks(){
 for(let i=1240;i<1396;i++){
  let z=-i-.5,[l,h]=bank(z),[L,H]=bank(z-.498),[A,B]=bank(z+.498)
  for(let [x,a,d] of [[l,L-A,-1],[h,H-B,1]]){
   let theta=-Math.atan(a),len=Math.hypot(a,1)
   tile(x,-.76,z,.67,1.38,len+.24,theta,0x90877c)
   tile(x,-.075,z,.78,.17,len+.18,theta,concrete)
   if(i>1362&&l===x||d>0&&i>=1296&&i<1318)continue
   for(let k=0;k<6;k++){
    const X=x+d*(.65+r()*1.34),Z=z+r()-.5
    b(X,.23,Z,.93,.33+r()*.55,.91,k%4?0x618422:0x89aa37,.44)
    if(r()<.24)b(X,.63,Z,.24,.19,.25,k%2?0xedab32:0xffe9c1,.16)
   }
   if(i%27<14&&i<1362&&Math.abs(a)<.62){
    for(let j=0;j<15;j++){
     let X=x-d*(.42+1.7*r()),Z=z+r(),y=.47+r()*.92
     b(X,y/2-1.3,Z,.08,y,.09,j%2?0x909439:0x779532,.45)
     if(j%5===0)b(X,y-1.23,Z,.091,.34,.089,0xbd7532)
    }
   }
  }
 }
 for(let i=0;i<680;i++){
  let [x,z]=[[-7,-1304],[47,-1267],[2,-1350],[25,-1376],[119,-1340],[20,-1249]][i%6]
  let t=i*2.4,d=r()*9,u=x+d*Math.sin(t),v=z+.61*d*Math.cos(t),[l,h]=bank(v)
  if(u<=l+.52||u>=h-.52)continue
  let w=.29+r()*.56,y=-1.16+r()*.07
  tile(u,y,v,w,.087,w*.91,t,i%3?0x669134:0x9eb539)
  if(i%13===0)for(let k=0;k<6;k++)b(u+.12*Math.cos(k),y+.14+r()*.13,v+.12*Math.sin(k),.14,.18,.13,k%2?0xffb1b0:0xffebdf)
 }
 // Quay, T landing and circular stepped belvedere
 b(51,-.8,-1302,20,1.6,4,concrete)
 b(44,-.74,-1302,6,1.56,10,concrete)
 for(let i=0;i<36;i++)b(41.2+.43*i,.043,-1302,.412,.044,i<14?9.82:3.95,0xc6a783,.14)
 for(let k=0;k<3;k++)for(let j=0;j<40;j++)tile(5,-1.04+k*.19,-1372,17.6-k*1.21,1.41,1.28,j*Math.PI/40,white)
 b(5,-.062,-1390,5,.16,35,concrete)
 b(79,-.46,-1398,10,.95,10,concrete)
 for(let i=0;i<8;i++)b(79,-.039-i*.094,-1396.4+i*.48,9,.19,.51,white)
 b(62,.01,-1269,5,.065,72,0xd7c7aa)
 for(let [x,z] of [[-14,-1346],[-15,-1276],[34,-1395],[97,-1395],[119,-1388],[50,-1248],[135,-1340],[11,-1385]])willow(x,z,8+r()*3.6)
 for(let i=0;i<20;i++)spire(-15.4,-1248-i*6.1,11+r()*6,false)
 for(let j of [5,15,25,46,57,70,87,106,127])tree(j,-1399,3.6+r()*2.9,true,j===57)
 for(let i=0;i<340;i++){
  let x=-8+r()*139,z=-1398-r()*1.41
  if(Math.abs(x-79)<7||Math.abs(x-5)<3)continue
  b(x,.37,z,1,.32+1.05*r(),.94,i%3?0x658920:0x9ba839,.34)
  if(i%6===0)b(x,.95,z,.29,.34,.36,0xffdb92)
 }
 for(let i=0;i<21;i++){
  const x=42+i*.72
  for(let d of S)b(x,-.68,-1302+d*(i<8?5.02:2.01),.69,1.19,.09,0xa19684,.27)
 }
 for(let i=0;i<14;i++){
  let x=41.35+i*.4
  b(x,-.56,-1296.91,.38,1.1,.12,0x998977,.24)
 }
 for(let d of S){
  for(let j=0;j<5;j++){
   let x=41.4+j*1.3
   b(x,.45,-1302+d*4.78,.13,.91,.13,iron)
  }
  for(let y of [.46,.91])b(44,y,-1302+d*4.78,5.45,.082,.082,0x8a6741)
 }
 for(let i=0;i<156;i++){
  const t=i*2.41,m=r()*4,u=18+m*Math.cos(t),v=-1359+m*Math.sin(t),w=.27+.47*r()
  tile(u,-1.11+r()*.05,v,w,.08,w*.87,t, i%3?0x87a634:0x547626)
  if(i%16===0)for(let j=0;j<6;j++)b(u+.14*Math.cos(j),-.94+r()*.15,v+.14*Math.sin(j),.16,.21,.16,0xffbed3)
 }
 willow(1,-1366,9)
 for(let j=0;j<6;j++)tree(126-j*6,-1316,5+r()*4,true,j===3)
 for(let i=0;i<12;i++)tree(137,-1380+i*10,8+r()*6,true,i%6===0)
 for(let i=0;i<8;i++)tree(66,-1287+i*5.7,4.1+r()*2,true,i===6)
 for(let i=0;i<5;i++)tree(94,-1287+i*8,8+r()*3,true,i%3===0)
 publish('湖畔植被',1)
}
export function hanze(){
 center();yifu();banks()
 b(151,.014,-1358.75,14,.058,218.5,0x777476)
 b(60,.054,-1407,185,.03,7,0xbeb6a8)
 for(let d of S){
  b(62,.012,-1224+d*9.3,174,.073,4.6,0xcdbd9f)
  b(62,.088,-1224+d*7,174,.145,.26,white)
  b(62,.058,-1224+d*5.6,174,.01,.121,white)
  for(let i=0;i<17;i++){
   let x=-15+i*9.53,z=-1224+d*11.82
   if(i===8)continue
   if((i+(d+1))%4===0)spire(x,z,10+r()*3,true)
   else tree(x,z,9+r()*3,true,i%7===0)
   if(i%2===0)lamp(x+2.6,z-d*1.28)
   for(let j=0;j<14;j++){
    let u=x-3.7+j*.55
    for(let q=0;q<7;q++){
     const s=q*2.4+u, v=z+.71*Math.sin(s),H=.53+.15*Math.cos(q*4+x)
     b(u+.26*Math.cos(s),H,v,.22,.23,.24,0x577632)
     tagLeaf(1,.67+.19*Math.sin(s*5)+H*.38)
    }
    b(u,.24,z,.65,.54+r()*.21,1.55,0x6a8927,.26)
    if(j%3===0)for(let k=0;k<4;k++){
      const s=k*1.57+u
      b(u+.14*Math.sin(s),.72+.035*k,z+.13*Math.cos(s),.105,.095,.13,d===1?0xffc153:0xffe7d6)
    }
    if(i%4===0)tile(u,.067,z-d*(5.5+r()*7),.16,.015,.21,r()*3,0xe5a82a)
   }
  }
 }
 for(let x=-20;x<144;x+=6)b(x,.066,-1224,2.9,.018,.15,0xf0c872)
 for(let x of [-19,140])for(let j=0;j<14;j++)b(x,.072,-1230.5+j,3.6,.02,.53,white)
 for(let x of [14,34,55,75,100,125]){
  b(x,.51,-1401,2.8,.15,.74,0xad6540)
  b(x,.8,-1401.34,2.8,.48,.125,0x9f5537)
  for(let d of S)b(x+d,.26,-1401,.14,.53,.69,iron)
  lamp(x+2,-1401)
 }
 sign(-15,-1233,'学森路','XUESEN ROAD',Math.PI/2)
 publish('学森路',1)
 for(let d of S)for(let j=0;j<860;j++){
  const x=-15+151*((j*.618034)%1),v=-1224+d*(10.85-3.61*Math.pow(Math.abs(Math.sin(j*73.51)),3))
  tile(x,.058,v,.104+.052*Math.cos(j),.012,.077,j*2.4,0xa67127)
  tagLeaf(9,.63+.34*Math.cos(x+j))
 }
 publish('银杏落叶',2)
 for(let j=0;j<24;j++)tree(183+r()*15,-1259+j*3,10+r()*8,false,j%5===0)
 for(let j=0;j<6;j++)halls(214,-1470+40*j,73,18,5,j%3)
 for(let j=0;j<290;j++){
  let z=-1242-r()*271,x=j<135?163+r()*38:-73-r()*84
  if(x>0||z< -1390)tree(x,z,8+r()*12,false,j%8===0)
 }
 publish('背景',0)
}
