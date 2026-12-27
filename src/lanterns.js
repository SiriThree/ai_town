import * as T from 'three'
// One illumination atlas at 1 m per texel and a single draw call for visible lamps.
const W=1024,H=2560,data=new Uint8Array(W*H)
export const pool=new T.DataTexture(data,W,H,T.RedFormat)
pool.minFilter=pool.magFilter=T.LinearFilter
export const lanterns=[]
export function register(x,z){
 lanterns.push([x,z])
 const u=x+678,v=z+2310
 for(let i=Math.floor(u)-11;i<=u+11;i++)for(let j=Math.floor(v)-11;j<=v+11;j++){
  const d=(i+.5-u)**2+(j+.5-v)**2
  if(i<0||j<0||i>=W||j>=H)continue
  const idx=i+W*j
  data[idx]=Math.min(255,data[idx]+Math.round(255*Math.exp(-d*.052)))
 }
 pool.needsUpdate=true
}
export function lamplight(scene){
 const count=lanterns.length
 const geo=new T.InstancedBufferGeometry()
 const quad=new T.PlaneGeometry(1,1)
 geo.index=quad.index;geo.setAttribute('position',quad.attributes.position)
 geo.setAttribute('uv',quad.attributes.uv)
 const offset=new T.InstancedBufferAttribute(new Float32Array(count*3),3)
 geo.setAttribute('offset',offset);geo.instanceCount=count
 const glow={value:0}
 const mat=new T.ShaderMaterial({uniforms:{glow},blending:T.AdditiveBlending,transparent:true,depthWrite:false,
 vertexShader:`attribute vec3 offset;varying vec2 p;
 void main(){p=uv*2.-1.;vec4 centre=modelViewMatrix*vec4(offset,1.);centre.xy+=p*1.82;centre.z+=.34;gl_Position=projectionMatrix*centre;}`,
 fragmentShader:`uniform float glow;varying vec2 p;void main(){
 float r=length(p);float radial=pow(max(0.,1.-r),3.5);
 vec3 tint=vec3(1.,.52,.134)*(.36*radial+.38*exp(-r*13.));
 float bulb=1.-smoothstep(.085,.121,max(abs(p.x),abs(p.y)*.8));
 gl_FragColor=vec4(tint+vec3(2.4,1.7,.76)*bulb,glow);}`})
 const dots=new T.Mesh(geo,mat);dots.frustumCulled=false;scene.add(dots)
 return (cam,light)=>{
  dots.visible=light<.94
  if(!dots.visible)return
  let n=0
  for(const [x,z] of lanterns)if((x-cam.x)**2+(z-cam.z)**2<198**2)offset.setXYZ(n++,x,4.54,z)
  geo.instanceCount=n;offset.needsUpdate=true;glow.value=(1-light)**1.6
 }
}
