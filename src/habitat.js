import * as T from 'three'
import {s} from './core.js'
import {skyState} from './phenology.js'
export function habitat(){
 let seed=14
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const beds=[[-216,-1144,.87],[-204,-1144,.87],[-216,-1164,.87],[-204,-1164,.87],[-257,-501,.05],[-238,-504,.05],[-271,-530,.05],[-283,-2020,.1],[-60,-485,.05],[-5,-41,.05]]
 const unit=new T.BoxGeometry(),o=new T.Object3D(),col=new T.Color()
 const swaying=new T.MeshStandardMaterial({roughness:.85}),wind={value:0}
 swaying.onBeforeCompile=h=>{
  h.uniforms.wind=wind
  h.vertexShader='uniform float wind;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(wind*1.85+instanceMatrix[3].x*2.+instanceMatrix[3].z)*(.52+position.y)*.6;')
 }
 const groups=beds.map(([x,z,y])=>{
  const m=new T.InstancedMesh(unit,swaying,720)
  for(let i=0;i<m.count;i++){
   const h=.08+rng()*.24
   o.position.set(x+(rng()-.5)*(y>.8?1.98:4),y+h*.5,z+(rng()-.5)*5)
   o.rotation.set(rng()-.5,rng()*6,rng()-.5)
   o.scale.set(.026,h,.033)
   if(i%8===0){o.position.y+=h*.46;o.scale.set(.084,.052,.072)}
   o.updateMatrix();m.setMatrixAt(i,o.matrix)
   m.setColorAt(i,col.set(i%8===0?[0xffad89,0xffebbf,0xffd456][i%3]:[0x718847,0x95a652,0x648740][i%3]).multiplyScalar(.66+rng()*.6))
  }
  m.receiveShadow=true;s.add(m);return m
 })
 const wings=new T.InstancedMesh(unit,new T.MeshStandardMaterial({roughness:.8}),240)
 wings.frustumCulled=false;s.add(wings)
 return (cam,t,m,eco)=>{
  wind.value=t
  const warm=skyState.season!==3
  let n=0
  function pair(x,y,z,w,a,b,k){
   for(let d of [-1,1]){
    o.rotation.set(0,a,d*b,'YXZ')
    o.position.set(x+d*w*.48*Math.cos(a)*Math.cos(b),y+w*.47*Math.sin(b),z-d*w*.48*Math.sin(a)*Math.cos(b))
    o.scale.set(w,.019,w*.57);o.updateMatrix();wings.setMatrixAt(n,o.matrix);wings.setColorAt(n++,col.set(k))
   }
  }
  beds.forEach(([x,z,y],i)=>{
   const d=Math.hypot(cam.position.x-x,cam.position.z-z)
   groups[i].visible=d<(eco?22:56)&&warm
   if(d>110||m<370||m>1090||[2,5].includes(skyState.weather))return
   for(let j=0;j<(eco?3:9);j++){
    const u=t*.53+j*11+i,v=u*1.6
    if(j<3&&warm)pair(x+Math.sin(u)*3,y+.68+.4*Math.sin(v),z+2*Math.cos(v),.082,u,Math.sin(t*22+j)*1.13,j?0xffca52:0xffeee1)
    else pair(x+Math.sin(u*.31)*21+j,14+j*.68+Math.sin(u),z+Math.cos(u*.31)*21,.36,-u*.31,.24+.47*Math.sin(t*5.9+j),0x384352)
   }
  })
  wings.count=n;wings.instanceMatrix.needsUpdate=true;if(n)wings.instanceColor.needsUpdate=true
 }
}
