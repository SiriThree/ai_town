import {b,a,facadeTile as tile} from './core.js'
import {rod as makeRod} from './planting.js'
export const crowns=[]
function rod(...args){makeRod(...args);a.at(-1)[3]=1}
const species=(x,z,gold)=>{
 const n=Math.abs(Math.floor(Math.sin(7*x-3*z)*32767))
 if(Math.abs(x+5)<17&&z< -142&&z> -677)return 2
 if(Math.abs(z+1224)<18&&x> -18)return 3
 if(Math.hypot(x+332,z+1920)<15)return 5
 if(z< -1870&&x< -187&&x> -388&&n%3===0)return 4
 if(z< -1920&&x< -480)return 1
 if(gold)return 3
 if(x< -200&&x> -470&&z> -1910&&z< -1660)return [1,2,3,4,2,4][n%6]
 return [1,1,1,2,2,3,4,5][n%8]
}
export function tagLeaf(type,lum){a.at(-1)[2]=type+10*Math.max(10,Math.floor(lum*100))}
export function grove(x,z,h,rich,gold,detail){
 let seed=(Math.floor(x*317+z*193)*157+5345)>>>0
 const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const type=species(x,z,gold)
 const hero=rich||x< -183&&x> -475&&z< -1660&&z> -2070
 const trunk=h*(type===4?.32:.43),rad=h*(type===3?.24:type===2?.37:.336)
 crowns.push([x,z,h,type])
 const bark=type===2?0x79654a:0x4e3626
 const dx=rnd()*.35-.18,dz=rnd()*.35-.18
 rod(x,-.06,z,x+dx,trunk,z+dz,h*.034,bark)
 const ct=hero?10:6
 if(!hero)for(let i=0;i<3;i++){
  const t=i*2.094+x
  rod(x+.43*Math.cos(t),0,z+.43*Math.sin(t),x,.71,z,.14,bark)
 }
 if(hero)for(let i=0;i<5;i++){
  const q=i*2.4
  rod(x+.55*Math.sin(q),.07,z+.55*Math.cos(q),x,.82,z,.18,bark)
 }
 for(let i=0;i<ct;i++){
  let q=i*2.4+dx*8,t=i/ct,reach=(type===3?.58+.24*t:1-.62*t)*rad*(.73+.24*rnd()),H=trunk+h*(.157+t*(type===4?.22:.34))
  let X=x+reach*Math.sin(q),Z=z+reach*Math.cos(q)
  const u=x+reach*.51*Math.sin(q+.32),v=z+reach*.51*Math.cos(q+.32),y=trunk+(H-trunk)*.46
  rod(x+dx,trunk-.25,z+dz,u,y,v,h*.016,bark)
  rod(u,y,v,X,H,Z,h*.009,bark)
  const R=rad*(hero?.46:.56),squash=type===4?.54:type===3?1.13:.79
  if(!hero)for(let k of [-1,1]){
   const m=q+k*1.17
   rod(X,H-.09,Z,X+.69*R*Math.sin(m),H+.49*R*squash,Z+.69*R*Math.cos(m),h*.006,bark)
  }
  if(hero)for(let k=0;k<3;k++){
   let m=q+2.1*k
   const U=X+.74*R*Math.sin(m),V=Z+.74*R*Math.cos(m),Y=H+.47*R*squash
   rod(X,H-.22,Z,U,Y,V,.07,bark)
   rod(U,Y,V,U+.37*Math.sin(m+.6),Y+.52,V+.37*Math.cos(m+.6),.036,0x6c5140)
  }
  const cells=hero?17:10
  for(let k=0;k<cells;k++){
   let m=k*2.4+q,l=k/cells-.41,d=R*.75*Math.sqrt(1-l*l*2.5),w=R*(k===0?1.21:hero?.3+rnd()*.43:.41+rnd()*.45)
   b(X+(k?d*Math.sin(m):0),H+(k?l*1.56*R*squash:0),Z+(k?d*Math.cos(m):0),w,w*squash,w,0x639237)
   tagLeaf(type,(k===0?.22:.58+.36*rnd()+l*.98)*(.68+t*.48))
  }
  if(hero){
   let start=a.length
   for(let k=0;k<28;k++){
    const angle=q+2.399*k,l=(k-13)/15,d=R*(.83+.18*rnd())*Math.sqrt(1-l*l)
    const w=(.088+rnd()*.16)*Math.min(1.68,R)
    tile(X+Math.sin(angle)*d,H+R*squash*l,Z+Math.cos(angle)*d,w*1.29,w*.94,w,angle,0x9ab938)
    tagLeaf(type,.79+rnd()*.57+l*.52)
   }
   detail.push(...a.splice(start))
  }
 }
 if(!hero)return
 const start=a.length
 for(let i=0;i<49;i++){
  const q=i*2.399,d=.45+rnd()**2*rad*1.47,X=x+Math.sin(q)*d,Z=z+Math.cos(q)*d
  const w=.052+rnd()*.119
  if(d<1.55){
   rod(X,.02,Z,X+.095*Math.cos(q),.12+rnd()*.32,Z+.09*Math.sin(q),w*.64,i%3?0x799433:0x506e2c)
   if(i%9===0){b(X,.39,Z,.12,.13,.13,0xe4dada);tagLeaf(8,.94+rnd()*.4)}
  }else{
   tile(X,.099+rnd()*.006,Z,w,.018,w*.62,q,0xb67212);tagLeaf(9,.48+rnd()*.59)
  }
 }
 detail.push(...a.splice(start))
}
