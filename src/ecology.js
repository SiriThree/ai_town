import * as T from 'three'
import {s} from './core.js'
import {skyState} from './phenology.js'
export function wetlands(){
 const mat=new T.MeshStandardMaterial({roughness:.84})
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),mat,2000)
 mesh.frustumCulled=false;mesh.receiveShadow=true
 s.add(mesh)
 let n=0
 const o=new T.Object3D(),color=new T.Color()
 function add(x,y,z,w,h,d,c,a=0,r=0){
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(0,a,r,'YXZ');o.updateMatrix()
  mesh.setMatrixAt(n,o.matrix);mesh.setColorAt(n++,color.set(c))
 }
 return (p,t,m,eco)=>{
  mesh.visible=p.x>592&&p.z< -774&&p.z> -1318
  if(!mesh.visible)return
  n=0
  for(let j=0;j<64;j++){
   const i=j+4,z=-1156+i*3.5,w=42+16*Math.sin(i*.079)+8*Math.cos(i*.21)
   if(Math.abs(z+1010)<6||Math.abs(z-p.z)>(eco?50:114))continue
   for(let d of [-1,1])for(let k=0;k<5;k++){
    const x=820+d*(w+Math.sin(k*1.16+j)),Z=z+.52*k,h=.63+.28*Math.sin(k*47+j*.71),a=.15*Math.sin(t*2+Z)+.18*Math.cos(j+k)
    add(x,h*.5,Z,.051,h,.048,skyState.season===3?0xb3a177:0x819645,0,a)
    add(x-a*h*.52,h,Z,.083,.21,.09,0xa57646,0,a)
    add(x-d*(2+Math.sin(k)),.034,Z,.52,.045,.54,k%2?0x527647:0x718f43,t*.05+k)
   }
  }
  if(skyState.season!==3)for(let i=0;i<7;i++){
   const a=t*.086-i*.17,x=823+12*Math.sin(a)+i*.85,z=-1027+4*Math.cos(a)+i*.34,y=.13+.027*Math.sin(t*3+i)
   const yaw=Math.atan2(.34*Math.sin(a),Math.cos(a))
   function piece(dx,dy,dz,w,h,d,k){add(x+dx*Math.cos(yaw)+dz*Math.sin(yaw),y+dy,z+dz*Math.cos(yaw)-dx*Math.sin(yaw),w,h,d,k,yaw)}
   piece(0,0,0,.64,.26,.32,0xe2cdb4);piece(.25,.23,0,.24,.26,.24,i%2?0x305044:0x774d39)
   piece(.42,.17,0,.16,.073,.15,0xf3a942)
   for(let side of [-1,1]){
    piece(.315,.26,.127*side,.036,.04,.018,0x181817)
    piece(-.058,.063,.159*side,.38,.148,.07,0x74523d)
    piece(-.48,-.1,.18*side,.3,.019,.044,0x9ac9cc)
   }
  }
  mesh.count=n;mesh.instanceMatrix.needsUpdate=true;if(n)mesh.instanceColor.needsUpdate=true
 }
}
