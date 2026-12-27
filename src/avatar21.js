import * as T from 'three'
import {book,save} from './bonds.js'
export function outfit({tab,line,button,range,api}){
 const p=api.walker,spine=p.getObjectByName('spine'),head=p.getObjectByName('neck')
 const wear=book.outfit??={height:100,width:100,hat:0,pack:0}
 function box(parent,w,h,d,x,y,z){
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial())
  o.position.set(x,y,z);parent.add(o);return o
 }
 const brim=box(head,.426,.046,.48,0,.185,-.076),hat=box(head,.409,.122,.39,0,.24,0)
 const pack=box(spine,.432,.482,.24,0,.317,.25),pocket=box(spine,.349,.21,.06,0,.274,.39)
 const palette=[0,0xb43126,0x153e58,0xdca248,0x326452]
 function apply(){
  p.scale.set(wear.width/100,wear.height/100,wear.width/100)
  for(let item of [brim,hat,pack,pocket]){
   const idx=item===brim||item===hat?wear.hat:wear.pack
   item.visible=!!idx;item.material.color.setHex(palette[idx]).multiplyScalar(item===pocket?.7:1)
  }
 }
 apply()
 tab('形象',()=>{
  line('第三人称步行角色 · 配件与体型')
  for(const [k,t] of [['height','身高'],['width','肩宽']])range(t,86,114,1,wear[k],v=>{wear[k]=v;apply()})
  for(const [k,n] of [['hat','帽子'],['pack','背包']]){
   line(n)
   ;['无','红','蓝','金','绿'].forEach((t,i)=>button(t,()=>{wear[k]=i;apply()}))
  }
  button('保存形象',()=>api.toast(save()?'已保存步行形象':'本次有效'))
  button('步行查看',()=>api.walk())
 })
}
export function legs(walker,elevation){
 const legs=[-1,1].map(n=>['hip','knee','ankle'].map(t=>walker.getObjectByName(t+n)))
 const v=new T.Vector3()
 return ()=>{
  walker.updateMatrixWorld(true)
  for(const [hip,knee,ankle] of legs){
   ankle.getWorldPosition(v)
   const diff=(elevation(v.x,v.z)+.168-v.y)/walker.scale.y
   if(Math.abs(diff)>.19||diff<=0)continue
   const a=.361,b=.339,r=hip.rotation.x,s=knee.rotation.x
   const z=a*Math.sin(r)+b*Math.sin(r+s),y=a*Math.cos(r)+b*Math.cos(r+s)-diff
   const bend=-Math.acos(T.MathUtils.clamp((z*z+y*y-a*a-b*b)/(2*a*b),-1,1))
   hip.rotation.x=Math.atan2(z,y)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend))
   knee.rotation.x=bend;ankle.rotation.x=-hip.rotation.x-bend
  }
 }
}
