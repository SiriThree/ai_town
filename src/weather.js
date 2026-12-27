import * as T from 'three'
import {s} from './core.js'
import {skyState} from './phenology.js'
import {crowns} from './botany.js'
export function particles(){
 let seed=7624
 const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const bits=Array.from({length:3800},()=>[r(),r(),r(),r()])
 const cloud=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.83}),bits.length)
 cloud.frustumCulled=false;cloud.instanceMatrix.setUsage(T.DynamicDrawUsage);cloud.renderOrder=5;s.add(cloud)
 const m=new T.Matrix4(),c=new T.Color(),v=new T.Vector3(),e=new T.Euler()
 const wrap=(p,L)=>p-L*Math.floor(p/L+.5)
 let trees=[],last=new T.Vector3(1000,0,0)
 return (cam,t,light,eco=false)=>{
  const k=skyState.season,w=skyState.weather,drops=w===2,flake=w===5,x0=cam.x,z0=cam.z
  if(last.distanceTo(cam)>12){
   trees=crowns.filter(([x,z,h,type])=>type>1&&Math.hypot(x-x0,z-z0)<56)
   last.copy(cam)
  }
  let n=0
  cloud.material.opacity=drops?.42:.86
  if(drops||flake)for(let i=0;i<(drops?3000:1500)*(eco?.44:1);i++){
    const [u,vv,g,d]=bits[i],size=.6+d
    const y=wrap(vv*20-t*(drops?16+d*4:1.12+d*.58)-cam.y,20)+cam.y
    if(y<.14)continue
    const x=x0+wrap(u*40-t*1.17+.25*Math.sin(t*1.14+i)-x0,40)
    const z=z0+wrap(g*40+.6*Math.cos(t+3*i)-z0,40)
    if(Math.hypot(x-x0,z-z0)<1.32)continue
    if(drops)m.makeRotationZ(-.084).scale(v.set(.011*size,.39*size,.011*size))
    else m.makeRotationX(i+t).scale(v.set(.043,.056,.048).multiplyScalar(size))
    cloud.setMatrixAt(n,m.setPosition(x,y,z));cloud.setColorAt(n++,c.setHex(drops?0xb8dcf3:0xfaffff).multiplyScalar(.35+light*.92))
  }
  if((k===0||k===2)&&!flake)for(let i=0;i<trees.length;i++){
    let [x,z,h,type]=trees[i]
    if(k===0&&type!==4)continue
    for(let j=0;j<(k===0?35:10)*(eco?.43:1)&&n<bits.length;j++){
     const [u,phase,g,d]=bits[(i*41+j)%bits.length],q=(phase+t*(.045+g*.065))%1
     const X=x+(u-.5)*h*.76-q*2+Math.sin(5*q+t+u*11)*.61,Z=z+(d-.5)*h*.71+Math.cos(t*.92+g*8)
     m.makeRotationFromEuler(e.set(4*d+t*1.5,phase+t,Math.cos(t+g*5))).scale(v.set(k===0?.083:.137,.022,k===0?.06:.076))
     cloud.setMatrixAt(n,m.setPosition(X,h*(.59+.21*g)*(1-q)+.09,Z))
     cloud.setColorAt(n++,c.setHex(k===0?0xffc9d6:(g>.41?0xffac23:0xc3551b)).multiplyScalar(.15+light))
    }
  }
  cloud.visible=n>0;cloud.count=n
  if(n){cloud.instanceMatrix.needsUpdate=true;cloud.instanceColor.needsUpdate=true}
 }
}
