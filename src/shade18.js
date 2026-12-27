import {b,publish,collision} from './core.js'
import {bay} from './signature.js'
import {tree,lamp} from './east.js'
import {cycle} from './library.js'
import {lanes,nearLane} from './links18.js'
import {crowns,tagLeaf} from './botany.js'
import {walks} from './commons16.js'
const iron=0x364450,oak=0xa46944,pale=0xe8e1cb
function along(X,Z,x,z,u,v){
 const dx=u-x,dz=v-z,t=Math.min(1,Math.max(0,((X-x)*dx+(Z-z)*dz)/(dx*dx+dz*dz||1)))
 return (X-x-dx*t)**2+(Z-z-dz*t)**2
}
export function streets18(){
 // Roads already paved in the earlier district stay at their original elevation.
 const paved=(x,z)=>Math.abs(x+286)<1&&z>=-108||x===406&&z>-1220||x===-432||x===205&&z>=-2061||x===228||Math.abs(z+2141)<1&&x>221||z===-585&&x<392||z===-2057&&x<319
 const historic=walks.slice(0,25).flatMap(([,pts])=>pts.slice(1).map(([x,z],j)=>[...pts[j],x,z]))
 const free=(x,z,r)=>!(Math.abs(x+306)<23&&Math.abs(z+1079)<9)&&!(Math.abs(x-277)<11&&Math.abs(z+2099)<13)&&!collision(x,z,r)&&!nearLane(x,z,r)&&!historic.some(p=>along(x,z,...p)<(3+r)**2)&&!crowns.some(([u,v])=>(x-u)**2+(z-v)**2<(r+1.8)**2)
 let seed=218
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(const [i,{x,z,u,v,dx,dz,l,w}] of lanes.entries()){
  const X=(x+u)/2,Z=(z+v)/2,B=bay(X,Z,Math.atan2(dx,dz)),ride=w>3
  if(paved(X,Z))continue
  const h=.101+(i%7)*.003
  B(0,h,0,w*2,.052,l+.36,ride?0x696c6a:0xbeb7a8)
  for(let a of [-1,1]){
   B(a*(w-.26),h+.036,0,.16,.024,l,ride?0xf5ecd0:0xdbd0b7)
   if(ride)B(a*(w+.71),.078,0,1.41,.047,l+.11,0xafa895)
  }
  for(let j=1.5;j<l;j+=ride?6:3){
   if(ride)B(0,h+.036,j-l/2,.12,.024,2.78,0xe5c68c)
   else B(0,h+.036,j-l/2,2*w-.7,.017,.047,0x8e8e87)
  }
  for(let j=6;j<l-3;j+=12)for(let a of [-1,1]){
   const p=w+3.38+rand()*1.7,U=x+(dx*j+a*dz*p)/l,V=z+(dz*j-a*dx*p)/l
   if(!free(U,V,2.38))continue
   if(rand()<.14){lamp(U,V);continue}
   tree(U,V,6+rand()*8,false,rand()<.13)
   for(let k=0;k<6;k++){
    let m=(rand()-.5)*4,y=.41+rand()*.46
    b(U+m*dx/l,y/2,V+m*dz/l,1.16,y,1.27,k%2?0x687937:0x536832)
   }
  }
 }
 // Flush crossings cap the old kerbs at actual junctions.
 for(let [x,z,d] of [[-432,-837,0],[-348,-108,1],[-347,-108,1],[-350,-942,1],[406,-585,0],[406,-646,0],[406,-395,0],[406,-125,0],[185,-290,1],[205,-2141,0],[205,-2057,0],[-487,-1090,0]]){
  if(x===-347)continue
  const B=bay(x,z,d*Math.PI/2)
  B(0,.17,0,16.3,.032,5.72,0x707371)
  for(let j=-7;j<=7;j++)B(j*.66,.2,0,.36,.029,3.76,0xe1dece)
  for(let a of [-1,1])B(a*5.8,.2,0,1.46,.039,3.7,0xd4ad69)
 }
 publish('支路与无障碍过街',0)
 // Group trees into staggered patches. Gaps preserve long views between courtyards.
 for(const [x,z,X,Z,n] of [
 [174,-268,261,-224,59],[217,-132,394,-99,67],[332,-306,397,-151,90],[361,-426,399,-310,66],[213,-490,333,-450,83],[342,-501,392,-454,49],[419,-504,528,-385,106],[427,-664,586,-525,115],[165,-769,290,-693,64],
 [-380,-289,-324,-180,40],[-310,-162,-187,-121,56],[-281,-679,-188,-643,38],[-405,-831,-285,-678,80],[-265,-818,-68,-749,96],[-269,-876,-68,-845,64],[-434,-1081,-335,-985,61],[-473,-960,-327,-899,55],[-303,-1107,-102,-1071,72],
 [84,-1994,119,-1811,54],[141,-1870,215,-1838,38],[214,-2130,273,-2075,48],[363,-2128,481,-2059,75],[409,-1882,610,-1774,99],[207,-1720,384,-1651,43]
 ]){
  for(let j=0;j<n;j++){
   const u=x+(X-x)*rand(),v=z+(Z-z)*rand(),h=5+rand()*11
   if(!free(u,v,2.34)||Math.abs(u-406)<10||Math.abs(v+2061)<8||Math.abs(v+1863)<8||Math.abs(u-228)<8||Math.abs(v+942)<9||Math.abs(u+432)<9||Math.abs(v+290)<9||Math.abs(v+108)<9||Math.abs(u-282)<5||Math.abs(u-210)<5||Math.abs(u-390)<6)continue
   if(j%6===1){tree(u,v,h,false,j%5===1);continue}
   crowns.push([u,v,h,1])
   const kind=j%8===0?3:1+j%2
   b(u,h*.33,v,.035*h,h*.66,.034*h,0x564334)
   for(let k=0;k<19;k++){
    let t=k*2.4,r=Math.sqrt(k/19),a=h*(.12+rand()*.12),y=h*(.91-.32*r+rand()*.13)
    b(u+Math.sin(t)*r*h*.28,y,v+Math.cos(t)*r*h*.28,a,a*(1.05+rand()*.42),a,0x628338)
    tagLeaf(kind,.99-.49*r+.17*rand())
   }
   for(let k=0;k<7;k++)b(u-1.51+rand()*3,.39+rand()*.36,v-1.51+rand()*3,1.29,.92,1.4,k%2?0x506c39:0x73864a)
  }
 }
 publish('树冠与林下灌丛',0)
 // Reception court on the north side of the design building.
 const D=bay(-306,-1079)
 D(0,.05,0,44,.071,15,0xa49d92)
 for(let s of [-1,1]){
  for(let k=0;k<6;k++){
   let u=s*(6+k*2.9)
   D(u+1.41*s,.103,0,.1,.033,5.71,pale)
   if((k===2&&s===1)||k===0)continue
   let c=[0xf1ede5,0x303d48,0x6a8087,0x954434,0xdfdbce][k-1]
   D(u,.71,0,1.88,.8,4.55,c);D(u,1.24,-.27,1.74,.51,2.84,iron)
   D(u,1.54,-.23,1.66,.16,2.24,c)
   for(let a of [-1,1]){
    D(u+a*.63,.79,2.32,.52,.22,.08,pale)
    for(let v of [-1.43,1.43])D(u+a*.93,.39,v,.21,.59,.64,0x242729)
   }
  }
  for(let j=0;j<3;j++)tree(-306+s*(24+j*3),-1077+j%2*3,7+j,false)
 }
 for(let [x,z] of [[-373,-97],[-328,-275],[-380,-850],[239,-452],[363,-658],[373,-512],[241,-2118],[-229,-1078],[364,-414]]){
  const B=bay(x,z)
  if(!free(x,z,4.3))continue
  B(0,.061,0,12,.084,5,0xb7b3a5)
  for(let a of [-1,1]){
   B(a*5,1.42,0,.16,2.84,.15,iron)
   B(a*5,2.67,0,.21,.21,4.74,iron)
  }
  for(let i=-7;i<=7;i++)B(i*.76,2.91,0,.76,.13,4.77,i%2?0x526d77:0x85999d)
  for(let j=0;j<9;j++)if(rand()>.2)cycle(x+j-4,z+rand()*.51,j)
 }
 for(let [x,z,n] of [[-242,-828,5],[312,-568,4],[358,-568,4],[-336,-1008,3],[246,-431,3],[326,-438,4],[365,-636,3],[177,-182,5]]){
  for(let i=0;i<n;i++){
   let u=x+i*6
   if(!free(u,z,1.48))continue
   const B=bay(u,z)
   for(let j=-3;j<=3;j++)B(0,.53,j*.125,3.8,.11,.11,oak)
   for(let a of [-1,1])B(1.45*a,.28,0,.24,.56,.84,iron)
   B(0,.53,-1.47,5.47,.97,1.84,concrete18)
   for(let k=0;k<32;k++){
    let X=rand()*5-2.5,Z=rand()*1.5-2.2
    B(X,1.19,Z,.53,.5,.41,0x607c39)
    if(k%3===0)B(X,1.47,Z,.21,.21,.24,i%2?0xf2b3ad:0xffd787)
   }
  }
 }
 publish('后场车位与树下小坐',2)
}
const concrete18=0xb4a990
