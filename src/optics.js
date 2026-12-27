import * as T from 'three'
import {snow,wet,overcast} from './phenology.js'
import {solar,daylight,noise,breeze} from './surfaces.js'
export const lensSettings={ev:0,focus:0,temperature:0,aperture:1}
export function optics(renderer,camera){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const target=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,samples:2,stencilBuffer:true,depthTexture:new T.DepthTexture(1,1,T.UnsignedInt248Type,undefined,undefined,undefined,undefined,undefined,undefined,T.DepthStencilFormat)})
 const small=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const camera2=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2))
 const u={gain:{value:1},temp:{value:0},stop19:{value:1},wet:{value:0},snow,overcast,daylight,breeze,grain:{value:noise},sunUV:{value:new T.Vector3()},invProj:{value:camera.projectionMatrixInverse},camWorld:{value:camera.matrixWorld},proj:{value:camera.projectionMatrix},sceneTex:{value:target.texture},zTex:{value:target.depthTexture},soft:{value:small.texture},px:{value:new T.Vector2()},focus:{value:0},lens:{value:1}}
 const pass=fragmentShader=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D sceneTex,zTex,soft;uniform vec2 px;uniform float gain,temp,stop19,lens,focus,wet,snow,overcast,daylight,breeze;uniform mat4 camWorld,invProj,proj;uniform sampler2D grain;uniform vec3 sunUV;\n'+fragmentShader})
 const highlights=pass(`
 void main(){
 vec3 sum=vec3(0.);
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
 vec3 rgb=texture2D(sceneTex,v+vec2(float(i),float(j))*px*2.).rgb;
 sum+=max(rgb-.86,0.)*.11;
 }
 // Store visibility of the sky through the depth buffer in the
 // low-resolution alpha channel. Sample only inside the frustum.
 float shafts19=0.;
 if(sunUV.z>.26 && daylight>.05 && overcast<.75){
  vec2 delta=sunUV.xy-v;
  float jitter=texture2D(grain,gl_FragCoord.xy/256.).b;
  for(int i=0;i<22;i++){
   float t=(float(i)+jitter)/22.;
   vec2 p19=v+delta*t*.56;
   if(any(lessThan(p19,vec2(0.)))||any(greaterThan(p19,vec2(1.))))break;
   float sky19=smoothstep(.99921,.99985,texture2D(zTex,p19).r);
   shafts19+=sky19*(1.-t)*.091;
  }
 }
 gl_FragColor=vec4(sum,shafts19);
 }`)
 const grade=pass(`
 float depthAt(vec2 uv){return 52.5/(350.-texture2D(zTex,uv).r*349.85);}
 float shoulder(float x){return x<.67?x:.67+.33*(1.-exp(-3.03*(x-.67)));}
 void main(){
 vec3 col=texture2D(sceneTex,v).rgb;
 float z=depthAt(v),occlusion=0.;
 vec3 bounce=vec3(0.);vec3 bloom=vec3(0.);
 vec2 ray=vec2(.918,.397);
 for(int j=0;j<8;j++){
 float r=(float(j)+1.)/8.;
 vec2 d=ray*r*px*clamp(lens/max(z,1.),3.,36.);
 vec2 pair=z-vec2(depthAt(v+d),depthAt(v-d));
 vec2 horizon=smoothstep(vec2(.012),vec2(.19),pair)*(1.-smoothstep(vec2(.20),vec2(.95),pair));
 occlusion+=max(horizon.x,horizon.y)*(1.-smoothstep(.02,.09,-min(pair.x,pair.y)));
 bounce+=max(horizon.x,horizon.y)*min(vec3(.92),texture2D(sceneTex,v+d).rgb);
 bloom+=texture2D(soft,v+ray*r*px*24.).rgb;
 ray=mat2(.38268,.92388,-.92388,.38268)*ray;
 }
 if(focus>.1 && z>focus+1.){
 float radius=stop19*min(2.75,(1.-focus/z)*2.75)*smoothstep(focus+1.,focus+5.,z);
 vec3 sum=col;
 for(int k=0;k<12;k++){
 ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
 sum+=texture2D(sceneTex,v+ray*px*radius*sqrt(float(k+1)/12.)).rgb;
 }
 col=sum/13.;
 }
 col+=bounce*.018*daylight*(1.-smoothstep(12.,75.,z));
 col*=1.-occlusion*.086*(1.-smoothstep(75.,230.,z));
 float haze=smoothstep(132.,332.,z);
 col+=vec3(.92,.45,.106)*haze*pow(max(0.,v.x),3.)*.13*daylight*(1.-overcast)*smoothstep(.04,.33,dot(col,vec3(.33)));
 if(wet>.01&&z<65.){
  vec3 incident=(invProj*vec4(v*2.-1.,1.,1.)).xyz;
  vec3 hit=incident*(-z/incident.z);
  vec3 world=(camWorld*vec4(hit,1.)).xyz;
  if(world.y>-.08&&world.y<.23){
   vec3 up=vec3(camWorld[0].y,camWorld[1].y,camWorld[2].y);
   vec3 reflected=reflect(normalize(hit),up);
   vec2 n=texture2D(grain,world.xz*.025).rg;
   float puddle=smoothstep(.23,.69,texture2D(grain,world.xz*.0018).b);
   vec3 gloss=vec3(.13,.16,.215)*daylight;
   for(int k=1;k<=14;k++){
    float t=float(k);
    vec3 p=hit+reflected*(.28*t+.136*t*t);
    vec4 clip=proj*vec4(p,1.);
    vec2 uv=clip.xy/clip.w*.5+.5+(n-.5)*.008;
    if(min(uv.x,uv.y)<0.||max(uv.x,uv.y)>1.)break;
    float diff=-p.z-depthAt(uv);
    if(diff>.04&&diff<.59+.29*t){gloss=texture2D(sceneTex,uv).rgb;break;}
   }
   col=mix(col,gloss,wet*(.15+.37*puddle)*pow(1.-abs(dot(normalize(hit),up)),.62));
  }
 }
 if(sunUV.z>.26&&overcast<.75&&daylight>.05){
   vec2 dir19=sunUV.xy-v;
   vec2 du=px*3.8;
   float beams=texture2D(soft,v).a*.42;
   beams+=.145*(texture2D(soft,v+du).a+texture2D(soft,v-du).a+
                texture2D(soft,v+vec2(du.x,-du.y)).a+texture2D(soft,v+vec2(-du.x,du.y)).a);
   float halo=exp(-2.82*length(dir19))*smoothstep(.26,.73,sunUV.z);
   col+=vec3(1.,.706,.357)*beams*(.028+.34*halo)*daylight*(1.-overcast)*smoothstep(1.,23.,z);
 }
 if(z<320.){
  float near21=1.-smoothstep(8.,91.,z);
  float ao21=0.;
  for(int i=0;i<6;i++){
   float ang21=float(i)*1.0472;
   vec2 uv21=v+vec2(cos(ang21),sin(ang21))*px*clamp(42./max(z,1.),1.55,8.);
   float delta21=z-depthAt(uv21);
   ao21+=smoothstep(.005,.078,delta21)*(1.-smoothstep(.16,.66,delta21));
  }
  col*=1.-near21*ao21*.026;
 }
 col*=gain*vec3(1.+temp*.17,1.,1.-temp*.18);
 if(sunUV.z>.01&&overcast<.5){
  float a=distance(sunUV.xy,v);
  col+=vec3(.8,.43,.15)*exp(-a*5.2)*.16*daylight*smoothstep(2.,28.,z);
 }
 col+=bloom*(.049+.025*(1.-daylight));
 float mist=exp(-abs(v.y-.55)*3.)*smoothstep(35.,245.,z);
 col=mix(col,vec3(.82,.73,.58),mist*.083*daylight*(1.-overcast));
 col=mix(col,vec3(dot(col,vec3(.26,.63,.11)))*vec3(.9,.98,1.09),overcast*.31);
 float l=dot(col,vec3(.23,.67,.10));
 col=mix(vec3(l),col,1.075);
 col*=mix(vec3(.96,1.,1.085),vec3(1.055,1.02,.99),smoothstep(.09,.72,l));
 col*=1.-.28*dot(v-.5,v-.5);
 col=max(vec3(0.),col*1.052-.001);
 // Compress high luminance before the RGB shoulder to retain sunlit leaf colour.
 float max19=max(max(col.r,col.g),col.b);
 col*=mix(1.,(.84+.69*log(1.+max(0.,max19-.84)))/max(max19,.001),smoothstep(.87,1.65,max19)*.68);
 col=vec3(shoulder(col.r),shoulder(col.g),shoulder(col.b));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`)
 const size=new T.Vector2()
 return (scene,focus,indoor=false)=>{
 u.wet.value=indoor?0:wet.value
 const sun=u.sunUV.value.copy(solar.value).transformDirection(camera.matrixWorldInverse)
 const front=-sun.z;sun.applyMatrix4(camera.projectionMatrix);sun.set(.5+.5*sun.x,.5+.5*sun.y,indoor?-1:front)
 const desired=(indoor?1.11:1.015+.23*(1-daylight.value)+.047*overcast.value)*Math.pow(2,lensSettings.ev)
 u.gain.value+=(desired-u.gain.value)*.075
 u.temp.value=lensSettings.temperature
 u.stop19.value=lensSettings.aperture
 u.focus.value=lensSettings.focus||focus
 renderer.getDrawingBufferSize(size)
 target.setSize(size.x,size.y);small.setSize(Math.ceil(size.x/5),Math.ceil(size.y/5))
 u.px.value.set(1/size.x,1/size.y);u.lens.value=size.y*camera.projectionMatrix.elements[5]*.18
 renderer.setRenderTarget(target);renderer.render(scene,camera)
 quad.material=highlights;renderer.setRenderTarget(small);renderer.render(quad,camera2)
 quad.material=grade;renderer.setRenderTarget(null);renderer.render(quad,camera2)
 }
}
