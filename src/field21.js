import * as T from 'three'
import {s} from './core.js'
import {skyState} from './phenology.js'
import {crowns} from './botany.js'
export function field(){
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.85}),5000),o=new T.Object3D(),c=new T.Color()
 s.add(m);m.frustumCulled=false;m.receiveShadow=true
 let n=0,near=[],last=new T.Vector3(999,999,999)
 function add(x,y,z,w,h,d,k,r=0,a=0){
  o.position.set(x,y,z);o.rotation.set(0,a,r,'YXZ');o.scale.set(w,h,d);o.updateMatrix()
  m.setMatrixAt(n,o.matrix);m.setColorAt(n++,c.setHex(k))
 }
 return (p,t,eco)=>{
  if(last.distanceTo(p)>6){
   near=crowns.filter(([x,z])=>Math.hypot(x-p.x,z-p.z)<38).sort(([x,z],[X,Z])=>Math.hypot(x-p.x,z-p.z)-Math.hypot(X-p.x,Z-p.z)).slice(0,32)
   last.copy(p)
  }
  n=0
  const k=skyState.season
  for(const [x,z,h,type] of near.slice(0,eco?10:32)){
   for(let i=0;i<47;i++){
    const a=i*2.4+x,r=.47+i*.024,u=x+r*Math.cos(a),v=z+r*Math.sin(a),q=.16+.1*Math.sin(a*31)
    add(u,.09+q*.4,v,.049,q,.06,k===3?0xb0a07a:i%2?0x759239:0x596d2d,.53*Math.sin(a+t*2),a)
    if(i%9===2&&k<2)add(u,.11+q,v,.102,.071,.09,i%2?0xffefc8:0xe49ca8)
    // Crown detail now attaches to actual branch volumes in foliage19.
    if(k===2&&type!==1&&i%3===0){
     const spread=1.23+.32*Math.sin(a*2)
     add(x+spread*r*Math.cos(a),.085,z+spread*r*Math.sin(a),.11,.013,.072,type===3?0xdba331:i%2?0xad6327:0xc28634,0,a)
    }
   }
  }
  for(let i=0;i<11;i++){
   const a=t*.17+i*.095,x=820+Math.sin(a)*16+(i%3)*1.2,z=-1046+Math.cos(a)*12+i*.38
   if(Math.hypot(x-p.x,z-p.z)<142){
    const yaw=a+1.57,dx=Math.cos(a),dz=-Math.sin(a)
    add(x,.21,z,.29,.26,.56,i%2?0xb9966e:0xf0edd8,0,yaw)
    add(x+dx*.22,.39,z+dz*.22,.2,.19,.21,i%2?0x284432:0xf1ede1,0,yaw)
    add(x+dx*.38,.37,z+dz*.38,.13,.054,.14,0xec9327,0,yaw)
    for(let d of [-1,1])add(x-dx*.48+d*dz*.21,.031,z-dz*.48-d*dx*.21,.024,.011,.62,0xcddde1,0,yaw+d*.35)
   }
   if(p.y<48)for(let d of [-1,1])add(-193+Math.sin(t*.18+i*.18)*51+i*.85+d*.32,19+i%4+.96*Math.sin(a*3),-523+39*Math.cos(t*.18+i*.18),.66,.065,.2,0x54493d,d*.65*Math.sin(5*t+i))
  }
  m.count=n;m.instanceMatrix.needsUpdate=true;if(n)m.instanceColor.needsUpdate=true
 }
}
