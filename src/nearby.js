import * as T from 'three'
import {s,shade} from './core.js'
// Small articulated residents. Feet stay planted through a head turn.
export const cats=[[-208, -1144],[-212,-1158],[-295,-1700],[-342,-1795],[-299,-2022],[-258,-1245],[11,-1051],[-4,16]]
export function wildlife(){
 const geo=new T.BoxGeometry(),mat=new T.MeshStandardMaterial({roughness:.92})
 const pets=cats.map(([x,z],i)=>{
  const pet=new T.Group(),face=new T.Group(),tail=new T.Group()
  s.add(pet);pet.add(face,tail);pet.position.set(x,.085,z);pet.rotation.y=1.28+i*2.47
  const fur=[0xdb8d36,0x43404a,0xe48a32,0x747270][i%4],white=0xffecd6,ink=0x2a2425
  const coat=i===2?mat.clone():mat
  if(i===2)coat.emissive.setRGB(.067,.029,.008)
  function parts(parent,rows){
   const mesh=new T.InstancedMesh(geo,coat,rows.length)
   rows.forEach(([x,y,z,w,h,d,k],j)=>{mesh.setMatrixAt(j,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));mesh.setColorAt(j,new T.Color(k))})
   mesh.receiveShadow=true;parent.add(mesh);return mesh
  }
  parts(pet,[[0,.203,0,.24,.26,.38,fur],[0,.23,.147,.23,.16,.116,white],[0,.125,-.13,.262,.21,.212,fur],...[-1,1].flatMap(k=>[[k*.073,.117,.147,.076,.23,.094,fur],[k*.073,.039,.177,.083,.063,.128,white],[k*.12,.231,-.04,.017,.115,.052,ink]])])
  face.position.set(0,.387,.153);tail.position.set(.05,.061,-.182)
  parts(face,[[0,0,0,.274,.206,.214,fur],[0,-.05,.111,.172,.09,.079,white],[0,-.013,.158,.047,.023,.022,0xe38374],...[-1,1].flatMap(k=>[[.091*k,.121,0,.086,.083,.066,fur],[.107*k,.173,0,.049,.043,.054,fur],[.09*k,.12,.035,.049,.055,.01,0xffaa87],[k*.13,-.033,.129,.149,.007,.009,ink],[k*.13,-.051,.129,.13,.006,.009,ink]])])
  const eyes=parts(face,[-1,1].flatMap(k=>[[.07*k,.021,.113,.049,.049,.016,ink],[.07*k+.012,.031,.125,.013,.015,.009,white]]))
  parts(tail,Array.from({length:9},(_,k)=>[.031*k,.025+.00098*k*k,-.031*k,.077,.073,.072,k>6?white:k%3?fur:ink]))
  shade(0,0,.58,.82,.68,pet)
  return {pet,face,tail,eyes}
 })
 let greeting=-10
 const step=(cam,t)=>pets.forEach(({pet,face,tail,eyes},i)=>{
  pet.visible=cam.position.distanceToSquared(pet.position)<65*65
  if(!pet.visible)return
  const q=t+i*21
  tail.rotation.y=.54*Math.sin(q*2.2);face.rotation.y=.59*Math.sin(q*.73)
  face.rotation.x=.17*Math.sin(q*1.73)
  if(i===2&&t-greeting<3){face.rotation.y=-1;face.rotation.x=-.27+.15*Math.cos(t*6);tail.rotation.y=Math.sin(t*7)}
  eyes.scale.y=q%4.19<.13?.09:1
 })
 step.greet=t=>greeting=t;return step
}
