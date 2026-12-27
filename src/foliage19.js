import * as T from 'three'
// A local shell around large branch masses. Only allocate it for resident
// close-up cells, retaining species and luminance for seasonal recolouring.
export function tips19(page){
 const out=[]
 // Dense entrance groves already contain a layer of authored twig clusters.
 const dense=page.list.length>2100

 for(const [mat,col,tag] of page.list){
  if(!tag||tag%10>7||tag<345)continue
  const e=mat.elements,x=e[12],z=e[14],y=e[13]
  const size=Math.abs(e[0])
  if(y<1.65||size<.74||(dense&&size<1.22))continue
  let seed=(x*14839+z*47371+y*372219)>>>0
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const count=Math.min(12,Math.ceil(size*(dense?2.8:4.2)))
  for(let j=0;j<count;j++){
   const theta=(j+r()*.56)*2.399,dy=(j+r())/count-.43,spread=Math.sqrt(1-dy*dy*2.36)
   const radius=(.51+r()*.12)*spread
   const X=x+size*radius*Math.sin(theta),Y=y+dy*e[5]*1.15,Z=z+e[10]*radius*Math.cos(theta)
   const t=Math.min(.43,size*(.14+.19*r()))
   const M=new T.Matrix4().makeRotationY(theta+.71).multiply(new T.Matrix4().makeRotationX((r()-.5)*1.23))
   M.scale(new T.Vector3(t*1.35,t*(.49+r()*.55),t)).setPosition(X,Y,Z)
   const scale=.81+r()*.44+.31*dy
   out.push([M,col,Math.floor(Math.floor(tag/10)*scale)*10+tag%10])
  }
 }
 return out
}
// Packed plan view of crowns. RG holds deciduous and evergreen cover, B is
// trunk contact and A is the density of the autumn litter beneath the crown.
const W=1792,H=2688
const raw=new Uint8Array(W*H*4)
export const shade19=new T.DataTexture(raw,W,H)
shade19.generateMipmaps=true;shade19.minFilter=T.LinearMipmapLinearFilter;shade19.magFilter=T.LinearFilter
export function understory19(crowns){
 raw.fill(0)
 for(const [x,z,h,type] of crowns){
  const cx=x+720,cy=z+2416,r=Math.min(13,h*(type===3?.32:.46)+.72)
  for(let v=Math.max(0,Math.floor(cy-r));v<=Math.min(H-1,cy+r);v++){
   for(let u=Math.max(0,Math.floor(cx-r));u<=Math.min(W-1,cx+r);u++){
    const d=Math.hypot(v+.5-cy,u+.5-cx)
    if(d>=r)continue
    const i=4*(u+W*v),j=i+(type===1?1:0)
    raw[j]=Math.min(255,raw[j]+Math.round(210*(1-d*d/(r*r))**2))
    raw[i+2]=Math.max(raw[i+2],Math.round(255*Math.max(0,1-d/1.65)))
    if(type!==1)raw[i+3]=Math.min(255,raw[i+3]+Math.round(223*(1-d/r)))
   }
  }
 }
 shade19.needsUpdate=true
}
