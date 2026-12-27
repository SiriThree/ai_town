import * as T from 'three'
import {s} from './core.js'

// Short gusts share the crown shader clock. Individual leaves flutter around a moving centre.
export function gardenMotion(){
 const twig=new T.Object3D()
 const seeds=[]
 let seed=711
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let [x,z,h] of [[-13,27,9],[-10,19,9],[17,7,9],[28,-14,9],[26,-44,8],[-53,-7,10],[-49,-62,7],[-45,-75,7],[13,-74,9]]){
  for(let i=0;i<12;i++)seeds.push([x+6*random()-3,z+random()*8-4,h,random()*18,.72+random()*.6])
 }
 const leaves=new T.InstancedMesh(new T.BoxGeometry(.124,.014,.091),new T.MeshStandardMaterial({roughness:.78}),seeds.length)
 leaves.frustumCulled=false
 seeds.forEach((_,i)=>leaves.setColorAt(i,new T.Color([0xe49c22,0xf8cb40,0xffe285,0xb7ad35][i%4])))
 s.add(leaves)
 // Each bird banks around its own ellipse. The wingtips lag the shoulders.
 const birds=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x374453}),6*7)
 birds.frustumCulled=false;s.add(birds)
 const frame=new T.Object3D(),local=new T.Object3D(),mat=new T.Matrix4()
 function feather(i,x,y,z,w,h,d,a){
  local.position.set(x,y,z);local.rotation.z=a;local.scale.set(w,h,d);local.updateMatrix()
  birds.setMatrixAt(i,mat.multiplyMatrices(frame.matrix,local.matrix))
 }
 return t=>{
  seeds.forEach(([x,z,h,phase,speed],i)=>{
   const q=(t*speed+phase)%17,age=Math.min(q,11)
   const u=q*2.65+phase
   twig.position.set(x-age*.69+.52*Math.cos(u*.54),.058+h*(1-age/11)+.16*Math.sin(u)*Math.min(1,11-age),z+.8*Math.sin(u*.42)+age*.25)
   twig.rotation.set(q<11?Math.sin(u*2):0,u*.84,q<11?.9*Math.cos(u):0)
   twig.scale.setScalar(Math.min(1,(17-q)*.65,q*1.6))
   twig.updateMatrix();leaves.setMatrixAt(i,twig.matrix)
  })
  leaves.instanceMatrix.needsUpdate=true
  for(let i=0;i<7;i++){
   const a=t*.221+i*.125+.04*Math.sin(t+i),r=34+i*1.3
   const flap=t*18+i*1.7,gain=.16+.84*Math.pow(.5+.5*Math.sin(a*7+i*.65),2)
   frame.position.set(-22+r*Math.cos(a),20+i*.59+2.7*Math.sin(a*2+i*.4),-24+26*Math.sin(a))
   frame.rotation.set(0,Math.atan2(r*Math.sin(a),-26*Math.cos(a)),.35,'YXZ');frame.updateMatrix()
   feather(i*6,0,0,0,.115,.108,.39,0)
   feather(i*6+1,0,.012,.227,.195,.045,.143,0)
   for(let n=0;n<2;n++){
    const m=n?1:-1,theta=.21+gain*Math.sin(flap)*.88,beta=theta-.45+gain*.49*Math.sin(flap-.71)
    feather(i*6+2+n,m*.152*Math.cos(theta),.152*Math.sin(theta),0,.32,.052,.153,m*theta)
    feather(i*6+4+n,m*(.295*Math.cos(theta)+.14*Math.cos(beta)),.295*Math.sin(theta)+.14*Math.sin(beta),.058,.29,.038,.09,m*beta)
   }
  }
  birds.instanceMatrix.needsUpdate=true
 }
}
