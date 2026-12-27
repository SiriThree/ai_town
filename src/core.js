import * as T from 'three'
import {tips19} from './foliage19.js'
import {foliageDepth} from './light19.js'
import {daylight,solar,finish,noise} from './surfaces.js'
export const s=new T.Scene()
let seed=23,R=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),a=[],stone=0xffedd7,red=0xab3022,tile=0x364c60,gold=0xe4a441,blue=0x108d97
function b(x,y,z,w,h,d,k,f=0){a.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(k).multiplyScalar(1-f*R())])}
let sides=[-1,1]
const canvas=document.createElement('canvas');canvas.width=canvas.height=128
const ctx=canvas.getContext('2d'),rad=ctx.createRadialGradient(64,64,0,64,64,64)
for(let [pos,opacity] of [[0,1],[.22,.69],[.46,.26],[.72,.067],[1,0]])rad.addColorStop(pos,'rgba(255,255,255,'+opacity+')')
ctx.fillStyle=rad;ctx.fillRect(0,0,128,128)
const halo=new T.CanvasTexture(canvas)
function glow(x,y,z,size,opacity){
 const spr=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xffb643,blending:T.AdditiveBlending,transparent:true,opacity,depthWrite:false}))
 spr.scale.setScalar(size);spr.position.set(x,y,z);s.add(spr)
}
function shade(x,z,w,d,opacity,parent=s){
 const mesh=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:halo,transparent:true,color:0x291825,depthWrite:false,opacity}))
 mesh.rotation.x=-Math.PI/2;mesh.position.set(parent===s?x:0,.052,z);parent.add(mesh)
}
let leafDepth19
function batch(list=a,fast=false){let geo=new T.BoxGeometry(),v=geo.attributes.position,colors=[]
for(let i=0;i<v.count;i++){let light=v.getY(i)>0?1:.53;colors.push(light,light,light)}
geo.setAttribute("color",new T.Float32BufferAttribute(colors,3))
let mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.69,vertexColors:true}),list.length);list.forEach(([mat,col],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,col)});if(!fast){
 const codes=new Int8Array(list.length)
 let canopy=false
 for(let j=0;j<list.length;j++){
   const code=list[j][2]
   codes[j]=code?code%10:list[j][3]?-1:0
   if(codes[j]>0&&codes[j]<8)canopy=true
 }
 geo.setAttribute('flora19',new T.InstancedBufferAttribute(codes,1))
 if(canopy)mesh.customDepthMaterial=leafDepth19??=foliageDepth(noise)
 mesh.material.onBeforeCompile=finish
}
mesh.castShadow=mesh.receiveShadow=true;s.add(mesh);if(list===a)a=[];return mesh}

export {a,b,batch,R,sides,stone,red,blue,tile,gold,shade,glow}
export function take(){let list=a;a=[];return list}
// Gate-local metres. World conversion uses the provisional first junction vector.
import {project as world,cell} from './survey.js';export {world}
export const blocks=[],lamps=[],vehicles=[]
const cells=new Map()
export function block(x,z,w,d,h=30){
 const box={x,z,w:w/2,d:d/2,h};blocks.push(box)
 for(let i=Math.floor((x-w/2)/12);i<=Math.floor((x+w/2)/12);i++)for(let j=Math.floor((z-d/2)/12);j<=Math.floor((z+d/2)/12);j++){
  const id=i+1000*j
  if(!cells.has(id))cells.set(id,[])
  cells.get(id).push(box)
 }
}
export function collision(x,z,pad=.38,y=0){
 for(let i=Math.floor((x-pad)/12);i<=Math.floor((x+pad)/12);i++)for(let j=Math.floor((z-pad)/12);j<=Math.floor((z+pad)/12);j++){
  const group=cells.get(i+1000*j)
  if(group&&group.some(q=>y<q.h&&Math.abs(q.x-x)<q.w+pad&&Math.abs(q.z-z)<q.d+pad))return true
 }
 return false
}
import {buildVolume} from './canopy.js'
import {tintPage} from './phenology.js'
const pages=[]
export const residentPages=()=>pages.reduce((n,p)=>n+!!p.mesh,0)
export function recolor(){for(const p of pages){tintPage(p);if(p.tips)tintPage(p.tips)}}
export const bake=()=>buildVolume(pages)
export function publish(label,detail=1){
 const bins=new Map()
 for(let v of take()){
  const [x,z]=[v[0].elements[12],v[0].elements[14]]
  const key=cell(x,z)
  if(!bins.has(key))bins.set(key,[])
  bins.get(key).push(v)
 }
 for(let [key,list] of bins){
   const box=new T.Box3(),tmp=new T.Box3(),unit=new T.Box3(new T.Vector3(-.5,-.5,-.5),new T.Vector3(.5,.5,.5))
   for(let [m] of list)box.union(tmp.copy(unit).applyMatrix4(m))
   pages.push({label,key,list,box,detail,mesh:null})
 }
}
function release19(mesh){
 s.remove(mesh);mesh.geometry.dispose();mesh.material.dispose();mesh.dispose()
}
export function stream(point,eco=false,lead=point){
 for(let page of pages){
  const d=Math.min(page.box.distanceToPoint(point),page.box.distanceToPoint(lead)+6),range=((eco?[279,180,85,38]:[321,246,138,54])[page.detail]+Math.max(0,point.y-22)*.65)
  if(!page.mesh&&d<range){
   page.mesh=batch(page.list,page.label==='背景');if(page.label==='树梢')page.mesh.castShadow=false
   page.last=-1;tintPage(page);page.mesh.name=page.label+'/'+page.key
  }else if(page.mesh&&d>range+26){
   release19(page.mesh);page.mesh=null
  }
  const detail=eco?23:57
  if(page.mesh&&!page.tips&&!page.bare&&d<detail&&page.label!=='树梢'){
   const list=tips19(page)
   if(list.length){
    const mesh=batch(list);mesh.name='叶缘/'+page.key
    mesh.castShadow=false
    page.tips={mesh,list,last:-1};tintPage(page.tips)
   }else page.bare=true
  }else if(page.tips&&(!page.mesh||d>detail+16)){
   release19(page.tips.mesh);page.tips=null
  }
 }
}
export function lit(x,y,z,w,h,d,col,gain=1){
 const mat=new T.MeshBasicMaterial({color:col})
 if(gain<1.6){
  mat.onBeforeCompile=shader=>{
   shader.uniforms.daylight=daylight;shader.uniforms.sunDir=solar
   shader.vertexShader='varying vec3 pos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n pos=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 pos; uniform float daylight;uniform vec3 sunDir;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 ray=normalize(pos-cameraPosition);
    bool slot=pos.z>-36.;
    float t=slot?pos.z+25.:pos.z<-84.?pos.x:pos.z;
    vec3 N=pos.z<-84.?vec3(0.,0.,-1.):normalize(vec3(1.,0.,slot?-.063*t:0.));
    vec3 reflected=reflect(ray,N);
    float grazing=pow(1.-abs(dot(N,ray)),3.);
    float a=fract(t*.47+.19*ray.x);
    float floorMask=fract(pos.y*.235+.11*ray.y);
    float shadow=smoothstep(.0,.25,floorMask)*(1.-smoothstep(.73,1.,floorMask));
    float grille=smoothstep(.01,.05,a)*(1.-smoothstep(.95,.99,a));
    float warm=pow(max(0.,-sunDir.z),2.)*3.5;
    float band=exp(-.047*pow(abs(t+1.2+ray.z*3.),2.));
    vec3 sky=mix(vec3(.017,.047,.071),vec3(.26,.44,.57),smoothstep(-.28,.52,reflected.y));
    float pane=fract(sin(dot(floor(vec2(t*.58,pos.y*.7)),vec2(12.91,68.27)))*712.54);
    float vertical=smoothstep(.08,.51,reflected.y+.047*sin(t*.76));
    sky=mix(sky*.52,sky,vertical);
    outgoingLight*=(.37+.63*grille*shadow)*(.58+.52*pane);
    outgoingLight+=daylight*(sky*(.36+.72*grazing)+vec3(1.,.56,.14)*warm*shadow*grille*(slot?.19+1.15*band:.31));
    outgoingLight*=.81+.26*pane;
    outgoingLight+=vec3(.27,.2,.09)*step(.87,floorMask)*step(floorMask,.93);
    #include <opaque_fragment>`)
  }
 }
 const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);s.add(mesh)
 lamps.push([mat,new T.Color(col),gain]);return mesh
}
export function facadeTile(x,y,z,w,h,d,angle,k){
 a.push([new T.Matrix4().makeRotationY(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z),new T.Color(k)])
}
