import * as T from 'three'
// Static occupancy in half-metre cells. Texture axes are campus X,Z,height.
const width=512,depth=48
function field(width,rows){const volume=new T.Data3DTexture(new Uint8Array(width*rows*depth),width,rows,depth)
volume.format=T.RedFormat
volume.generateMipmaps=true
volume.magFilter=T.LinearFilter
volume.minFilter=T.LinearMipmapLinearFilter
volume.unpackAlignment=1
return volume}
export const west=field(832,896),volume=field(width,width),park=field(640,768),libraryField=field(736,768)
export function buildVolume(pages){
 bake(pages,west,832,896,628,2230,1)
 bake(pages,volume,512,512,160,160,2)
 bake(pages,libraryField,736,768,518,1532,1)
 bake(pages,park,640,768,408,744,1.25)
}
function bake(pages,volume,width,rows,dx,dz,scale){
 const data=volume.image.data
 data.fill(0)
 for(const {list,label} of pages){
  if(label==='铺装'||label==='树梢')continue
  for(let [matrix] of list){
   const e=matrix.elements
   const x=(e[12]+dx)*scale,z=(e[14]+dz)*scale,y=e[13]*2
   let w=Math.abs(e[0])+Math.abs(e[4])+Math.abs(e[8]),d=Math.abs(e[2])+Math.abs(e[6])+Math.abs(e[10]),h=Math.abs(e[1])+Math.abs(e[5])+Math.abs(e[9])
   w*=scale*.5;d*=scale*.5
   if(y+h<.36||y-h>=depth||x+w<0||z+d<0||x-w>=width||z-d>=rows||w*d*h<.009)continue
   const X=Math.max(0,Math.round(x-w)),Z=Math.max(0,Math.round(z-d)),Y=Math.max(0,Math.round(y-h))
   const right=Math.min(width,Math.max(X+1,Math.round(x+w))),far=Math.min(rows,Math.max(Z+1,Math.round(z+d)))
   const top=Math.min(depth,Math.max(Y+1,Math.round(y+h)))
   const density=Math.min(255,Math.round(255*Math.min(1,w*2)*Math.min(1,h*2)*Math.min(1,d*2)))
   for(let k=Y;k<top;k++)for(let row=Z;row<far;row++){
    let index=(k*rows+row)*width
    if(density===255)data.fill(255,index+X,index+right)
    else for(let i=index+X;i<index+right;i++)if(data[i]<density)data[i]=density
   }
  }
 }
 volume.needsUpdate=true
}
