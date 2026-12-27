import {tagLeaf} from './botany.js'
import * as T from 'three'
import {a,b,publish} from './core.js'
import {banks} from './network.js'
let seed=572
const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const up=new T.Vector3(0,1,0)
export function rod(x,y,z,X,Y,Z,w,k,d=w){
 let v=new T.Vector3(X-x,Y-y,Z-z),l=v.length()
 a.push([new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize())).scale(new T.Vector3(w,l+.025,d)).setPosition((x+X)/2,(y+Y)/2,(z+Z)/2),new T.Color(k)])
}
export function branch(x,z,h,X,Y,Z,t){
 const u=x+(X-x)*.4+.35*Math.cos(t+1),v=z+(Z-z)*.4+.35*Math.sin(t+1),y=h*(.39+.12*random())
 rod(x,h*.24,z,u,y,v,.23,0x4e3727)
 rod(u,y,v,X,Y,Z,.16,0x684c35)
 rod(u,y,v,X+.96*Math.sin(t),Y-.41,Z+.96*Math.cos(t),.094,0x594437)
}
export function lace(x,z,h,r,c,phase){
 for(let j=0;j<9;j++){
  const t=phase+j*2.39
  rod(x+.13*Math.cos(t),1.45*random(),z+.13*Math.sin(t),x+.78*Math.cos(t),.012,z+.78*Math.sin(t),.14,0x513f2d,.2)
 }
 for(let j=0;j<26;j++){
  let t=j*2.4+phase,q=random(),R=r*(.68+.59*random()-.25*q),X=x+R*Math.cos(t),Y=h*(.594+.476*q),Z=z+R*Math.sin(t)
  rod(x,h*.38,z,X,Y,Z,.079,0x423225)
  for(let i=0;i<9;i++){
   const w=r*(.029+.066*random()),C=c[Math.min(3,Math.floor(q*2.42+random()*1.54))]
   b(X+r*.19*Math.cos(2.4*i),Y+r*.2*(random()-.5),Z+r*.19*Math.sin(2.4*i),w,w*.76,w*1.28,C,.3)
  }
 }
}
export function rug(x,z){
 for(let k=0;k<5;k++)if(Math.abs(x+227+k*19)<1.86&&Math.abs(z+480-(k%2?1:-1)*(41+k*3))<1.28)return true
 return false
}
export function shoreGarden(){
 // Low bough over the shore path and hanging leaf sprays.
 for(let m=0;m<16;m++){
  let X=-43.8-random()*3.6,Z=-526+random()*6,Y=5+random()*1.85
  rod(banks(-531)[1]+3,4,-531,X,Y,Z,.085,0x483727)
  for(let j=0;j<9;j++){
    let x=X+random()*1.5,z=Z+random()*1.65,len=1.34+random()*1.57
    rod(X,Y,Z,x,Y+.1,z,.042,0x6f762a)
    for(let k=0;k<11;k++)b(x-.15*Math.sin(k*.3),Y-len*k/11,z+.24*Math.sin(k*.26),.082,len*.106,.117,k<5?0x54802b:0x9fb728,.39)
  }
 }
 for(let i=0;i<720;i++){
  let z=-536+random()*29,x=banks(z)[1]+.74+random()*1.65,y=.36+random()*.5
  b(x,y*.51,z,.283,y,.264,0x436b2b,.43)
  for(let k=0;k<6;k++){
   const X=x+.18*Math.cos(k),Z=z+.18*Math.sin(k)
   b(X,y,Z,.132,.118,.153,k%2?0x91a735:0x628929,.39)
   if(i%6===0){
    b(X,y+.099,Z,.108,.099,.106,k%2?0xd63861:0xf694a3,.2)
    b(X,y+.152,Z,.056,.033,.067,0xffdc69)
   }
  }
 }

 for(let z of [-564,-541,-514,-454,-424,-397,-371,-347,-316,-591,-612,-531,-441,-555,-418]){
  const x=z===-531||z===-441||z===-555||z===-418?banks(z)[1]+3:banks(z)[0]-3.45
  for(let j=0;j<84;j++){
   let t=j*2.4,r=3.1+random()*2.76,y=6.5+random()*2.8,len=1.8+random()*(y-2.25),X=x+r*Math.cos(t),Z=z+r*Math.sin(t)
   if(j%3===0)rod(x,.54*y,z,X,y,Z,.13,0x54412c)
   for(let k=0;k<9;k++){
    let u=k/9,w=.233-.149*u,off=Math.sin(u*2.2)*.78
    b(X+off*Math.cos(t)+.11*Math.sin(k),y-u*len,Z+off*Math.sin(t),w,len*.132,w*1.6,[0x496c23,0x809e29,0xabc438,0xc3d148][Math.floor(u*3+random())],.35);tagLeaf(7,.56+.62*u)
   }
  }
 }
 for(let m of [-1,1])for(let i=338;i<638;i+=.72){
   if(Math.abs(i-485)<19)continue
   let z=-i,x=banks(z)[m>0?1:0]
   if(Math.sin(i*.092+m)>.06){
    for(let j=0;j<7;j++){
     const X=x-m*(.43+random()*1.46),Z=z+random()*.81,H=.48+random()*1.11
     rod(X,-1.22,Z,X-m*.17,H-1.22,Z+.09,.055,0x829337,.093)
     if(j%3===0)b(X-m*.17,H-1.18,Z+.09,.077,.233,.082,0x8a512a)
    }
   }
   if(i%33<12){
    for(let j=0;j<6;j++){
     let X=x+m*(1.15+random()*1.44),Z=z+random(),H=.54+.49*random()
     b(X,H*.5,Z,.39,H,.45,0x427238,.32)
     b(X,H,Z,.167,.14,.195,j%3?0xd9568e:0xffb7cd,.18)
    }
   }
 }
 publish('柳梢与芦苇',2)
 for(let j=0;j<14500;j++){
  const x=-307+random()*110,z=-566+random()*158
  if(rug(x,z)||Math.abs(z+480)<11||Math.cos(x*.47)+Math.sin(z*.44)<-.5)continue
  let h=.066+.14*random()
  for(let i=-1;i<=1;i++)rod(x,0,z,x+.079*i,h*(1-.26*Math.abs(i)),z+.041*i,.042,i?0x779433:0xb2c955,.055)
  if(j%8===0)b(x,h,z,.098,.074,.098,j%5?0xfff5ce:0xffaf21)
 }
 publish('地被',3)
}
