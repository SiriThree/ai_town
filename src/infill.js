import {bay} from './signature.js'
import {block,publish} from './core.js'
import {name} from './commons.js'
import {tree,lamp} from './east.js'
export const infill=[
 ["longbin", "龙宾楼", -227, -47, 82, 61, 5, 41],
 ["garden", "园林植物标本园", 270, -1106, 88, 114, 1, 23],
 ["innovation", "学生创新中心", 145, -2018, 94, 62, 4, 42],
 ["donghui", "东晖园", -565, -938, 86, 65, 2, 43],
 ["chen", "陈瑞球楼", -136, -1033, 86, 56, 5, 44],
 ['sports16','标本园东侧运动区',523,-1019,136,77,1],
 ["agri", "农业与生物学院", 597, -445, 108, 62, 5, 45],
 ["physics", "理科实验楼群", 286, -2218, 144, 124, 9, 46],
 ["micro", "微电子大楼", -478, -596, 83, 54, 6, 47],
 ["paris", "巴黎卓越工程师学院", 174, -1901, 80, 47, 5, 48],
 ["materials", "材料科学与工程学院", 38, -2176, 109, 86, 6, 49],
 ['tdinst','李政道研究所 · 概念展区',535,-1740,130,88,5]
]
export function buildInfill(row){
 const milk=0xede4cf,glass=0x456779,rust=0xac4933,ink=0x324957
 for(const [id,title,x,z,w,d,n] of infill){
 const B=bay(x,z),front=d/2,F=n*3.8
 B(0,-.55,0,w+27,1.08,d+52,0x83994f)
 B(0,.045,front+11,w+12,.06,20,0xd1c1a1)
 for(let i=-5;i<=5;i++)B(i*6,.083,front+11,.11,.02,19,0xa69c89)
 const wing=(u,v,W,D,N=n,t=0)=>row(x+u,z+v,W,D,N,t)
 function ridge(u,v,W,D,y,col){
  for(let i=0;i<10;i++)B(u,y+i*.38,v,W+2.6,.46,D*(1-i*.1)+1.6,col)
  B(u,y+3.93,v,W+3,.45,.75,milk)
 }
 function fins(u,v,W,y,h,step=3){
  for(let i=-W/2;i<=W/2;i+=step)B(u+i,y,v,.34,h,1.25,milk)
 }
 if(id==='sports16'){
  B(0,.088,0,132,.06,73,0xaf543c)
  B(0,.131,0,106,.029,55,0x598148)
  for(let j=-5;j<=5;j++)B(j*9.5,.153,0,9.51,.011,50,j%2?0x63934f:0x7a9e52)
  for(let a of [-1,1]){
   for(let j=0;j<6;j++){B(0,.137,a*(29+j*1.26),128,.02,.11,milk);B(a*(55+j*1.26),.138,0,.12,.021,58,milk)}
   B(0,.18,a*24,95,.032,.14,milk);B(a*47,.18,0,.16,.032,48,milk)
   for(let j of [-1,1])B(a*47,1.49,4*j,.17,3,.17,milk)
   B(a*47,3,0,.18,.18,8.2,milk)
   for(let j=0;j<20;j++)B(a*47.7,1.5,j*.41-4,.08,3,.033,milk)
  }
  B(0,.18,0,.15,.031,48,milk)
  for(let j=0;j<40;j++)B(Math.sin(j*.157)*7,.18,Math.cos(j*.157)*7,1,.032,.44,milk)
  for(let j=-7;j<=7;j++){
   B(j*8,3,-36,.25,6,.34,ink)
   B(j*8,6,-34,7.9,.35,8,j%2?0x34858c:0x70b6bf)
   for(let l=0;l<3;l++)B(j*8,.55+l*.52,-31-l*1.4,7.9,.5,1.4,0xc0bcb2)
  }
  publish(title,0);continue
 }else if(id==='garden'){
  for(let i=-3;i<=3;i++){
   B(i*11,.14,0,2.6,.2,108,0xaa8158)
   for(let j=-4;j<=4;j++){
    let u=i*11+5,v=j*11
    B(u,.24,v,7.4,.48,9.8,0x5c7939)
    tree(x+u,z+v,5+Math.abs(i*7+j*3)%9,j%3===0,(i+j)%4===0)
    B(u-3,.84,v+3,.14,1.45,.14,ink);B(u-3,1.52,v+3,1.4,.74,.11,milk)
   }
  }
  for(let v of [-49,-16,16,49])B(0,.25,v,84,.12,3,0xc69a65)
  for(let i=-8;i<=8;i++)B(i*1.35,3.5,53,.34,.45,8,0x885331)
  for(let a of [-1,1])B(a*9,1.8,53,.48,3.6,7,0x704333)
 }else if(id==='physics'){
  for(let a of [-1,1])for(let j of [-1,1]){
   let u=a*42,v=j*35,N=a===j&&a===1?4:5
   wing(u,v,51,35,N);ridge(u,v,51,35,3.8*N+.65,ink)
   for(let m of [-1,1]){
    B(u+m*16,N*1.9,v+18,9,N*3.8,2,rust)
    for(let j=0;j<N;j++)B(u+m*16,j*3.8+2,v+19.1,5.4,2.52,.41,glass)
    for(let j=0;j<9;j++)B(u+m*16,3.8*N+.61+j*.46,v+19,11-j*1.2,.49,1.32,j%8?rust:milk)
   }
  }
  wing(0,-8,26,60,9,1);fins(0,22.6,24,18,34)
  B(0,36,-8,29,2,62,ink)
 }else if(id==='donghui'){
  for(let i=-1;i<=1;i++)for(let a of [-1,1]){
   let u=i*28,v=17*a,N=i===0&&a>0?1:2
   let H=N*4.3
   B(u,H/2,v,23,H,20,0xfaf6ee);block(x+u,z+v,23,20,H)
   for(let m=-2;m<=2;m++)for(let j=0;j<N;j++){
    B(u+m*4,2.1+j*4,v+10,1.69,2.27,.27,ink);B(u+m*4,3.39+j*4,v+10.17,2.37,.16,.55,ink)
    B(u+m*4,2.1+j*4,v+10.21,.09,2.24,.08,milk)
   }
   for(let r=0;r<12;r++){
    B(u,H+r*.33,v,24-r*1.98,.39,21.1,ink)
    B(u,H+r*.33,v+10.41,23.4-r*1.98,.39,.42,0xf8f4e9)
   }
   if(i===0&&a>0){
    B(0,1.75,v+10.41,2.93,3.5,.58,0x984324)
    for(let r=0;r<5;r++)B(0,3.62+r*.26,v+10.44,4+r*.35,.22,.87,r%2?0x878481:ink)
   }
   
  }
  B(0,.035,-46,118,.17,20,0x537f80)
  for(let j=-18;j<=18;j++)B(j*3,.129,-46+Math.sin(j*28)*6,2,.03,.21,0x8ab1ac)
 }else if(id==='tdinst'){
  for(let a of [-1,1]){
   wing(a*43,0,40,86,5,1)
   fins(a*43,43.3,39,10,19)
  }
  for(let j=-22;j<=22;j++){
   const y=10+Math.sqrt(529-j*j)*.74
   B(j,y,0,1.1,.84,78,j%6?0x87b2bd:milk)
   B(j,y*.5,39,1.1,y,.35,j%6?glass:milk)
   for(let k=-3;k<=3;k++)B(j,y+.5,k*11,1.1,.31,.33,milk)
  }
  block(x,z,45,78,27)
 }else if(id==='longbin'){
  for(let a of [-1,1]){
   wing(0,a*(front-7),w,14)
   wing(a*(w/2-8),0,16,d-28)
   B(a*(w/2-8),F+.77,0,14,.23,d-29,0x6e8846)
   B(a*35,F/2,front+1,12,F,2.4,0x9e5d43)
  }
  B(0,11.66,front+1,58,15.1,2.26,ink)
  for(let j=-8;j<=8;j++){
   B(j*3.4,11.62,front+2.36,1.02,15.3,1.12,0x985538)
   for(let f=1;f<5;f++){
    B(j*3.4+1.7,2+f*3.8,front+2.17,2.12,3.1,.21,glass)
    B(j*3.4+1.7,.3+f*3.8,front+2.19,2.29,.28,.32,milk)
   }
  }
  B(0,4.35,front+2,59,.56,3.4,milk)
  for(let j=-4;j<=4;j++)B(j*6.8,2.1,front+1.8,.63,4.2,.81,milk)
 }else if(id==='innovation'){
  for(let v of [-23,0,23])wing(0,v,93,15,4)
  for(let a of [-1,1]){
   B(a*32,8,0,10,8,64,glass)
   for(let i=0;i<14;i++)B(a*32,4+i*.62,0,10.4,.085,64.3,milk)
   for(let i=-5;i<=5;i++)for(let j=0;j<9;j++)B(a*17+i*1.92,2+j*1.49,front+.5,1.52,1.18,.53,rust)
  }
  B(4,4.46,front+2,21,.59,5,milk)
 }else if(id==='materials'){
  wing(0,-front+8,w,16)
  for(let a of [-1,1]){
   let u=a*(w/2-11)
   wing(u,8,22,d-16,n,id==='innovation'?1:0)
   if(id==='longbin')B(u,F+.73,8,20,.58,d-18,0x678647)
   if(id==='innovation')for(let i=-4;i<=4;i++)for(let j=0;j<7;j++)B(u+i*2,2+j*1.96,front+.62,1.61,1.65,.43,rust)
   if(id==='materials')for(let j=2;j<=n;j++)B(u,j*3.8,8,24,1.45,d-14,milk)
  }
  B(0,9,front-7,w-43,5,10,glass)
  for(let y of [6.4,11.56])B(0,y,front-7,w-41,.58,11,milk)
  fins(0,front-1.8,w-45,9,5,2.2)
 }else if(id==='micro'){
  wing(0,-16,w,22,n,1);wing(-30,11,23,32,n,1)
  for(let i of [-1,1])B(5+i*14,6,1,1.8,12,12,milk)
  B(5,12,1,30,2,12,milk);fins(0,-4.5,28,F-5,10)
 }else if(id==='chen'){
  wing(0,-10,w,25)
  for(let a of [-1,1])wing(a*30,12,26,20)
  for(let i of [-1,1])for(let j=-1;j<=1;j++)for(let k=0;k<2;k++){
   let u=i*30+j*8,y=5.6+k*7.6
   for(let a of [-1,1]){
    B(u+a*3.7,y,23,.48,7.55,2,milk);B(u,y+a*3.56,23,7.75,.46,2,milk)
   }
  }
  B(0,8,13,35,4.5,9,glass);fins(0,18,32,8,5)
  B(-32,19,12,20,6,17,milk)
  B(-22,11,23,7,22,6,glass);B(-22,22,23,9,.48,8,milk)
  for(let i=0;i<13;i++)B(-22,1.7*i,26.08,7,.15,.19,ink)
  for(let i=-2;i<=2;i++)B(-22+i*1.6,11,26.12,.12,22,.18,ink)
  for(let a of [-1,1])B(a*13,9.43,24,3,18.86,4,rust)
  for(let j=-7;j<=7;j++){
   let C=bay(x+j*1.46,z+24-.05*j*j,.067*j)
   C(0,10,0,1.62,13,2.3,glass)
   for(let f=1;f<=4;f++)C(0,4.1*f,0,1.77,.66,3.11,milk)
  }
 }else if(id==='agri'){
  wing(0,-16,w,24)
  for(let a of [-1,1]){wing(a*42,12,24,33);ridge(a*42,12,24,33,F+.58,rust)}
  wing(0,9,52,19,3,1);fins(0,19,51,6,12)
 }else{
  wing(0,0,w,d,n,id==='infohall'?1:0)
  if(id==='infohall'){
   B(0,F/2,front,28,F,4,glass);fins(0,front+2,28,F/2,F,2);B(0,F+1,0,32,2,d+6,milk)
  }else{
   for(let j=2;j<=n;j++)B(0,j*3.8-.2,0,w+2,1.32,d+2,milk)
   B(-17,11,front+1,17,22,1.6,rust);fins(-17,front+2,15,11,19)
  }
 }
 if(id==='donghui'){publish(title,0);continue}
 if(id!=='garden'){
  const threshold={chen:25,physics:22,innovation:front,longbin:front,materials:-front+16,agri:18.5,micro:-5,infohall:front+2,tdinst:39,paris:front,donghui:27}[id]
  const len=front-threshold+1
  B(0,.066,threshold+len/2,9,.094,len,0xc9bba2)
  for(let v=threshold+1;v<front;v+=2)B(0,.122,v,9,.022,.066,0x917e6e)
  B(0,2,threshold+.36,10,4,.8,ink)
  for(let j=-3;j<=3;j++){
   B(j*1.32,1.88,threshold+.81,1.24,3.38,.17,0x537385)
   B(j*1.32+.52,1.31,threshold+.95,.06,.88,.12,milk)
  }
  B(0,4.12,threshold+1.28,12,.38,3.15,milk)
  if(len>10)for(let a of [-1,1]){
   for(let v=threshold+5;v<front-2;v+=8){
    B(a*7,.33,v,2,.58,5.6,0x958875)
    B(a*7,.86,v,1.86,.64,5.4,0x547644)
    for(let j=-2;j<=2;j++)B(a*7,1.21,v+j,.75,.18,.52,j%2?0xf8cb71:0xf7e8d0)
    B(a*5.4,.52,v,.84,.16,3.8,0x945836)
    for(let u of [-1,1])B(a*5.4,.27,v+u*1.4,.65,.5,.2,ink)
   }
  }
  for(let a of [-1,1]){
   B(a*7,2.22,front+1,.62,4.44,5,ink)
   for(let i=0;i<4;i++)tree(x+a*(w*.21+i*w*.085),z+front+17,7+i,true,i===1)
  }
  B(0,4.55,front+1,17,.55,6,milk)
 }
 for(let a of [-1,1])lamp(x+a*11,z+front+10)
 const L=Math.max(10,title.length*1.28)
 B(0,3.85,front+4,L,1.48,.45,ink)
 name(x,3.84,z+front+4.26,title,L-.56,1.04,0,'#fff0c7')
 publish(title,0)
 }
}
