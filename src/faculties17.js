import {design18} from './courts18.js'
import {bay} from './signature.js'
import {block,publish} from './core.js'
import {name} from './commons.js'
import {screen,roof} from './landmarks17.js'
import {tree,lamp} from './east.js'
export const schools=[
 ['media','媒体、马院与凯原法学院',-226,-1033,70,79,5,61],
 ['design','设计学院',-306,-1031,61,72,5,62],
 ['enviro','环境科学与工程学院',165,-1810,82,49,6,63],
 ['software','软件学院',-493,-751,78,68,5,64],
 ['systembio','系统生物医学研究院',342,-730,73,92,5,65],
 ['chem','化学化工学院',50,-1905,81,92,5,66]
]
const both=[-1,1],red=0xa34030,white=0xe7e0d0,slate=0x35404b,blue=0x3d6274
export function schools17(row){
 for(const [id,title,x,z,w,d,n] of schools){
  const B=bay(x,z),front=d/2
  B(0,-.56,0,w+17,1.09,d+41,0x799046)
  B(0,.025,front+7,w+4,.085,16,0xbeb5a4)
  const wing=(u,v,W,D,h,style=0)=>row(x+u,z+v,W,D,h,style)
  function arc(u,v,r,h,m,col){
   for(let j=-m;j<=m;j++){
    let t=1.47*j/m,C=bay(x+u,z+v,t),step=1.51*r/m
    C(0,h/2,r-2,step,h,4.21,slate)
    for(let f=0;f<5;f++)C(0,f*h/5+.51,r,step+.28,1.05,.87,col)
    C(0,h/2,r+.19,step*.37,h,.97,red);C(0,h+.26,r-2,step+.46,.54,5.87,white)
    block(x+u+Math.sin(t)*(r-1.6),z+v+Math.cos(t)*(r-1.6),4,4,h)
   }
   B(u,h-.2,v+r*.29,r*1.66,.5,r*.88,slate)
  }
  let door=front
  if(id==='media'){
   wing(-26,-4,16,63,5,1);wing(7,-27,48,21,5)
   wing(14,4,34,34,5)
   arc(12,19,16,18.5,14,white)
   for(let j=0;j<7;j++){
    B(-17,10,j*8-29,1.06,19.8,.87,red)
    for(let f=0;f<4;f++)B(-16.15,3.4+f*3.9,j*8-29,1.44,.87,1.21,0xd0cdc4)
   }
   screen(B,-25,28,0,12,5,5)
   B(0,3.12,34,21,6.24,10,red);block(x,z+34,21,10,6)
   B(0,6.51,34,23,.62,12,white)
   for(let i=-4;i<=4;i++)B(i*2,5.38,39.17,1.48,.79,.38,blue)
   door=39
  }else if(id==='design'){
   wing(0,-26,61,19,5);wing(-22,7,16,47,4);wing(23,-3,15,32,5)
   B(6,11,19,48,12,16,red);B(6,17.4,19,49,1,17,white)
   for(let i=0;i<3;i++)screen(B,6,27.2,6+i*3.64,43,1,19,2.28,blue,slate)
   for(let a of both)B(3+a*15,3,19,1.2,6,13,white)
   screen(B,0,6,.1,17,2,8,3.1);block(x,z+4,17,4,6)
   design18(B,x,z)
   door=6
   for(let j=0;j<12;j++)B(9+j*1.29,18,18,.36,1.4,15,0xae6d48)
  }else if(id==='enviro'){
   wing(0,-13,80,22,5,1)
   wing(21,10,39,26,6,1);wing(-21,10,40,28,5)
   B(-21,9.7,24,39.7,19.5,1.4,red)
   for(let i=0;i<8;i++)for(let j=0;j<4;j++){
    B(-37.6+i*4.67,3.2+j*4.34,24.73,2.7,2.6,.18,0x692f26)
    B(-37.6+i*4.67,3.3+j*4.34,24.88,2.33,2.37,.16,0x293c45)
   }
   for(let i=1;i<=5;i++){
    screen(B,21,23.54,i*3.8,39,1,14,2.19,dark17,slate)
    B(21,i*3.8+2.9,10,41,1.43,29,white)
   }
   B(-19,19.94,9,29,.32,14,0x78974c)
   for(let i=-2;i<=2;i++)B(-19+i*6,20.16,9,.39,.14,15,white)
  }else if(id==='software'){
   wing(0,-24,78,19,5,1);wing(-29,7,20,47,4)
   wing(10,-7,48,16,5,1)
   arc(18,12,17,18.8,13,white)
   screen(B,-5,9,1,22,4,7,3.88,blue,white);door=10
   for(let f=1;f<=5;f++)B(-4,f*3.7,7,26,.54,8,white)
  }else if(id==='systembio'){
   wing(0,-34,71,22,5)
   wing(26,3,17,53,5);wing(-24,2,18,46,5)
   arc(5,23,19,19,16,white)
   for(let i=0;i<4;i++)B(4,20+i*.15,20,26-i*3,.24,18-i*2,i%2?slate:alum17)
   door=42
  }else{
   for(let v of [-35,0,34]){
    wing(0,v,77,17,v===0?4:5,1)
    for(let i=0;i<29;i++)B(-36+i*2.55,9,v+8.97,.48,18,1.05,white)
    for(let i=-6;i<=6;i++)B(i*5,20.49,v,3.89,1.71,3.28,i%3?alum17:slate)
   }
   for(let a of both)B(a*24,8,0,8,7,65,blue)
   door=43
  }
  B(0,.079,(front+door+7)/2,10,.05,front-door+8,0xc6baa5)
  screen(B,0,door+.48,0,10,1,6,3.8,blue,slate)
  B(0,4.31,door+2,15,.59,4.84,white)
  name(x,4.37,z+door+4.49,title,Math.min(14,title.length*1.06),.54,0,'#5b342c')
  for(let a of both){
   for(let j=0;j<4;j++)tree(x+a*(11+j*6.43),z+front+8+Math.sin(j*3),6.4+j*1.51,false,j===2)
   lamp(x+a*9,z+front+6)
   for(let j=0;j<8;j++)B(a*(10+j*3),.46,front+4,2.82,.83,1.91,j%3?0x648134:0x859541)
  }
  publish(title,0)
 }
}
const dark17=0x233542,alum17=0xa9acad
