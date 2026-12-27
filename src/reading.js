import * as T from 'three'
import {s,a} from './core.js'
import {solar,daylight} from './surfaces.js'
// The transparent surfaces are intentionally single-sided. Only the outward
// face of each bay is present, so no sorting of overlapping shells is needed.
const panes=[],rooms=[],lights=[]
export const Y=1.225,TOWER=1.33
let reserve=898,seed=91833
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
export function pane(x,y,z,w,h,angle=0,scale=Y){
 panes.push(new T.Matrix4().makeRotationY(angle-Math.PI/2).scale(new T.Vector3(w,h*scale,1)).setPosition(x,y*scale,z))
}
export function raise(fn,scale=Y){
 const off=a.length
 fn()
 for(let i=off;i<a.length;i++){
  let e=a[i][0].elements
  e[5]*=scale;e[13]*=scale
 }
}
function inside(){
 const oak=0xcf9653,plaster=0xb4a486,iron=0x273139
 function room(x,y,z,ang,W,H,depth,style){
  const cos=Math.cos(ang),sin=Math.sin(ang)
  function box(u,v,d,w,h,l,k,lamp=false){
   const m=new T.Matrix4().makeRotationY(ang).scale(new T.Vector3(l,h,w)).setPosition(x+sin*u+cos*d,y+v,z+cos*u-sin*d)
   ;(lamp?lights:rooms).push([m,new T.Color(k)])
  }
  const shade=rnd()
  const detail=()=>((reserve=Math.imul(reserve,16807)>>>0)/4294967296)
  const feature=style===1&&Math.abs(z+1046.625)<3&&y>12&&y<15
  box(0,H/2,depth,W,H,.18,shade<.23?0x474744:0xbfa372)
  if(shade>.3)box(0,H-.92,depth-.17,W*.78,.27,.12,0xffcea2,true)
  box(0,H-.19,depth/2,W,.32,depth,shade>.35?0x7c6c52:0x464540)
  box(0,.15,depth/2,W,.28,depth,0x70644f)
  for(let k of [-1,1])box(k*W*.49,H/2,depth*.74,.15,H,depth*.5,0x6f6759)
  if(shade>.15)for(let d of [1.3,3.6]){
   box(0,H-.66,d,W*.67,.116,.26,0xffdf94,true)
   for(let k of [-1,1])box(k*W*.26,H-.44,d,.043,.5,.044,iron)
  }
  if(style===2){
   for(let i=-1;i<=1;i++){
    let u=i*1.4
    box(u,.76,2.9,.25,1.08,1.14,0xbebdb3)
    box(u,1.33,2.9,.25,.104,1.18,0x242c39)
    box(u,1.39,2.52,.146,.06,.113,0x3de7a4,true)
   }
   box(0,2.84,4.3,W-.5,.7,.19,0x4d392b)
   box(0,2.76,4.1,W*.62,.097,.07,0xffde81,true)
   return
  }
  if(shade>.2||feature){
   for(let i=0;i<5;i++)box(0,.43+i*.53,depth-.51,W-.25,.083,.85,oak)
   for(let i=0;i<15;i++){
    const k=[0xb58441,0x7a2820,0x365d61,0xaaa489,0x3b4851][Math.floor(rnd()*5)]
    box((i-7)*W*.061,.67+.53*(i%4),depth-.64,W*.059,.29+rnd()*.15,.51,k)
    if(style===1)for(let f=0;f<4;f++){
      if(i%4===f||detail()<.16)continue
      let h=.22+detail()*.23
      let u=(i-7)*W*.061
      const col=[0xb0956b,0xb0422d,0x376065,0x536340,0x99918b,0x3b4851][Math.floor(detail()*6)]
      box(u,.48+.53*f+h*.5,depth-.6,W*.052,h,.455,col)
      if(i%3===0)box(u,.56+.53*f,depth-.848,W*.052,.043,.018,0xffebc8)
    }
   }
  }
  box(0,1.09,1.59,W*.8,.124,1.24,oak)
  for(let i of [-1,1]){
   const u=i*W*.265
   box(u,.65,1.52,.09,.94,.8,iron)
   box(u,.69,2.45,.52,.115,.5,iron)
   box(u,1.01,2.69,.56,.72,.14,0xa16a3b)
   if(rnd()>.44||feature){
    box(u,1.23,2.36,.53,.73,.41,rnd()>.5?0x334a56:0xc28541)
    box(u,1.77,2.29,.344,.39,.31,0xffbd83)
    box(u,1.95,2.29,.39,.21,.38,0x231e1d)
    if(style===1){
     const coat=detail()<.45?0xbb5d31:0x235160
     box(u,1.43,2.25,.48,.39,.3,coat)
     box(u,1.54,2.041,.25,.085,.051,0xfff2cd)
     for(let k of [-1,1]){
      box(u+k*.106,1.773,2.124,.046,.062,.033,0x392723)
      box(u+k*.163,1.82,2.252,.064,.218,.31,0x2d231c)
      box(u+k*.28,1.31,2.12,.124,.32,.34,coat)
      box(u+k*.238,1.2,1.83,.115,.105,.33,0xf5c593)
      box(u+k*.139,.61,1.99,.154,.69,.164,iron)
      box(u+k*.139,.364,1.92,.173,.112,.32,plaster)
     }
     if(i>0)box(u,1.82,2.547,.235,.23,.23,0x33241b)
     box(u+.63,1.29,1.44,.158,.34,.158,0x577f85)
     box(u+.63,1.47,1.44,.172,.044,.172,0xf6e5c7)
    }
    box(u,1.4,1.34,.68,.41,.052,0x3c4646)
    box(u,1.3,1.32,.14,.071,.016,0x76c6dd,true)
   }else{
    box(u,1.19,1.42,.54,.08,.355,plaster)
   }
  }
  if(style===1&&feature){
    for(let k of [-1,1]){
     const u=k*.74
     box(u,1.49,1.22,.052,.72,.052,0x406363)
     box(u,1.83,1.24,.41,.14,.255,0x386461)
     box(u,1.743,1.24,.37,.052,.204,0xffc14b,true)
    }
  }
  if(style===1&&rnd()>.71)box(0,H-.65,.39,W*.95,.84,.064,plaster)
 }
 for(let [l,r] of [[-1189,-1161],[-1130,-992]]){
  let n=Math.round((r-l)/5.8),w=(r-l)/n
  for(let j=0;j<3;j++)for(let k=0;k<n;k++)room(30.91,(5.36+5.05*j)*Y,l+(k+.5)*w,0,w,5.05*Y,6.05,1)
 }
 for(let j=0;j<11;j++)for(let k=-2;k<=2;k++){
  let ang=k*.32
  room(32-15.69*Math.cos(ang),j*4.22*TOWER,-1145+15.69*Math.sin(ang),ang,5.14,4.22*TOWER,5.55,0)
 }
 for(let j=-3;j<=3;j++)room(35.1,0,-1048+j*4.51,0,4.52,5.24,6.6,2)
}
let probe,glass,sceneGlass,prev=-1
export function furnish(){
 inside()
 for(const list of [rooms,lights]){
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.ShaderMaterial({
    uniforms:{daylight},vertexShader:`varying vec3 tint;
    void main(){
      tint=instanceColor*(.65+.23*normal.y-.16*normal.x);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec3 tint;uniform float daylight;
    void main(){gl_FragColor=vec4(tint*vec3(1.,.92,.84)*${list===lights?'(3.8-daylight*1.93)':'(1.65-daylight*.97)'},1.);}`
  }),list.length)
  list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  s.add(mesh);list.length=0
 }
 const target=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 probe=new T.CubeCamera(.65,348,target)
 probe.position.set(9,11,-1081)
 glass=new T.ShaderMaterial({
  uniforms:{daylight,solar,exterior:{value:target.texture}},
  transparent:true,depthWrite:false,
  vertexShader:`varying vec3 P,N;
  void main(){mat4 M=modelMatrix*instanceMatrix;P=(M*vec4(position,1.)).xyz;N=normalize(mat3(M)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
  fragmentShader:`varying vec3 P,N;
  uniform float daylight;uniform vec3 solar;uniform samplerCube exterior;
  void main(){
   vec3 ray=normalize(P-cameraPosition),norm=N;
   if(P.x<23.){
    vec3 roundN=normalize(vec3(P.x-32.,0.,P.z+1145.));
    norm=normalize(mix(norm,roundN,.76));
   }
   float k=fract(sin(dot(floor(vec2(P.z*.676,P.y*.182)),vec2(17.63,87.26)))*611.43);
   vec3 refl=reflect(ray,norm);
   refl.y+=(k-.5)*.025;
   float F=pow(1.-max(0.,dot(norm,-ray)),3.);
   vec3 sampleDir=normalize(refl*vec3(70.,42.,70.)+(P-vec3(9.,11.,-1081.))*vec3(.19,.38,.33));
   vec3 scene=textureCube(exterior,sampleDir,1.2).rgb;
   scene=min(scene,vec3(.75,.87,.92));
   float gradient=smoothstep(.48,.95,abs(dot(ray,norm)));
   scene*=1.13-.33*gradient;
   float warm=pow(max(0.,dot(refl,solar)),90.);
   float low=1.-smoothstep(3.,7.,P.y);
   vec3 c=vec3(.006,.031,.055)+scene*vec3(.23,.44,.65)*(.44+.13*k)+vec3(1.,.63,.22)*warm;
   c=mix(vec3(.012,.038,.063)+.17*scene,c,daylight);
   float close=smoothstep(5.,22.,distance(P,cameraPosition));
   gl_FragColor=vec4(c,.16+.25*daylight+.213*F-.081*low+.133*close);
  }`
 })
 sceneGlass=new T.InstancedMesh(new T.PlaneGeometry(),glass,panes.length)
 panes.forEach((m,i)=>sceneGlass.setMatrixAt(i,m))
 s.add(sceneGlass)
}
export function reflections(renderer,camera,minutes){
 if(camera.position.z< -1420||camera.position.z> -715||Math.abs(prev-minutes)<10&&prev!==-1)return
 const excluded=[]
 s.traverse(obj=>{if(obj.visible&&(obj.isReflector||obj===sceneGlass)){excluded.push(obj);obj.visible=false}})
 const sky=s.getObjectByName('skydome')
 const prevSky=sky.position.clone()
 sky.position.copy(probe.position)
 try{probe.update(renderer,s)}finally{sky.position.copy(prevSky);for(let obj of excluded)obj.visible=true}
 prev=minutes
}
