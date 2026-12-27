import * as T from 'three'
import {daylight,solar} from './surfaces.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {s,lamps,glow} from './core.js'
import {season,weather,rain,overcast,snow} from './phenology.js'
export function climate(r){
 const hemi=new T.HemisphereLight(0xc9dfff,0xffb782,1.6);s.add(hemi)
 const sun=new T.DirectionalLight(0xffdfb6,5)
 sun.target.position.set(-24,0,-30);s.add(sun.target,sun);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-128,right:128,top:128,bottom:-128,near:1,far:440})
 sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.039;sun.shadow.bias=-.00008;sun.shadow.radius=1.32
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
 s.fog=new T.Fog(0xffefdb,166,344)
 const uniforms={season,weather,rain,overcast,snow,horizon:{value:s.fog.color},zenith:{value:new T.Color()},dir:{value:new T.Vector3()},brightness:{value:1},time:{value:0}}
 const sky=new T.Mesh(new T.SphereGeometry(298,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,
 vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 p;uniform vec3 horizon,zenith,dir;uniform float brightness,time,overcast,season,snow;
 float hash(vec2 p){vec3 c=fract(p.xyx*vec3(.109,.103,.097));c+=dot(c,c.yzx+23.3);return fract((c.x+c.y)*c.z);}
 float smoothNoise(vec2 p){
  vec2 i=floor(p),j=fract(p);j=j*j*(3.-2.*j);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),j.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),j.x),j.y);
 }
 float wisps(vec2 q){
  return smoothNoise(q)*.5+smoothNoise(q*2.23+.77)*.27+smoothNoise(q*5.3)*.155+smoothNoise(q*12.7)*.075;
 }
 void main(){vec3 ray=normalize(p);float k=max(0.,dot(ray,dir));
 float morning=smoothstep(.0,.36,dir.y)*brightness;
 vec3 rgb=mix(horizon,mix(zenith,vec3(.031,.208,.64),morning),smoothstep(-.093,.375,ray.y));
 if(ray.y>.015){
  vec2 uv=ray.xz/(.12+ray.y)*vec2(1.15,2.5)+vec2(time*.009,1.3);
  float mist=wisps(uv);
  float band=smoothstep(.49,.735,mist)*smoothstep(.015,.16,ray.y);
  vec3 ice=mix(vec3(.023,.041,.103),vec3(1.,.935,.815),brightness);
  rgb=mix(rgb,ice,band*.34);
 vec2 sheet=ray.xz/(.23+ray.y)*2.68+vec2(time*.003,1.8);
 float den=wisps(sheet)*.73+.27*wisps(sheet*4.);
 float edge=wisps(sheet+vec2(.024,.042))-.51;
 float billow=smoothstep(.552,.67,den)*smoothstep(.019,.11,ray.y)*(1.-smoothstep(.29,.64,ray.y));
 vec3 cloud=mix(vec3(.39,.48,.67),vec3(1.18,1.082,.94),smoothstep(-.06,.10,edge));
 rgb=mix(rgb,cloud,billow*morning*.86);
 }
 float sunVeil=pow(k,8.)*brightness*(1.-smoothstep(.16,.65,dir.y));
 rgb+=sunVeil*vec3(.64,.23,.059)*(.24+.76*wisps(ray.xz*6.+time*.004));
 float star=fract(sin(dot(floor(ray.xyz*780.),vec3(33.23,19.13,39.35)))*612.438);
 rgb+=vec3(1.,.65,.29)*brightness*(pow(k,16.)*.21+pow(k,350.)*.86+smoothstep(.9997,.99993,k)*5.);
 rgb+=step(.99968,star)*(1.-brightness)*smoothstep(.06,.42,ray.y)*.44;
 vec3 skyGrey=mix(horizon,vec3(.31,.385,.47)*(.13+.86*brightness),smoothstep(.01,.65,ray.y));
 skyGrey*=.71+.61*wisps(ray.xz*2./(.4+max(0.,ray.y))+vec2(time*.021));
 rgb=mix(rgb,skyGrey,overcast);
 if(season>2.5)rgb=mix(rgb,horizon,.17);
 gl_FragColor=vec4(rgb,1.);}`}))
 sky.name='skydome';sky.renderOrder=-100;s.add(sky)
 const water=new Reflector(new T.PlaneGeometry(736,2260),{textureWidth:1080,textureHeight:684,multisample:0,clipBias:.0007})
 water.rotation.x=-Math.PI/2;water.position.set(-167,-1.21,-1130)
 Object.assign(water.material.uniforms,uniforms,{pump:{value:1}})
 water.material.vertexShader=`uniform mat4 textureMatrix;varying vec4 refl;varying vec3 point;
 void main(){refl=textureMatrix*vec4(position,1.);point=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
 water.material.fragmentShader=`varying vec4 refl;varying vec3 point;uniform vec3 horizon;uniform sampler2D tDiffuse;uniform float time,brightness,pump,season,overcast,rain;uniform vec3 dir;
 void main(){
 if(point.z< -1462.&&point.z> -1620.&&point.x>132.)discard;
 if(point.z> -1580.&&point.x< -209.)discard;
 if(point.x> -5.15&&point.z> -1239.)discard;
 vec2 p=point.xz;float t=time*.73;
 p+=.19*vec2(sin(p.y*1.5+t*.74)+cos(p.x*.87-t*.28),sin(p.x*.47+t*.83)+cos(p.y*.72-t*.32));
 vec2 slope=vec2(sin(p.x*5.+t*1.5+sin(p.y*2.2))+sin(dot(p,vec2(9.,3.))-2.*t),sin(p.y*13.+1.5*t+sin(p.x*3.))+sin(5.*p.x+19.*p.y-t*2.))*0.5;
 slope+=vec2(.27*sin(19.*p.x+p.y*4.5+t*3.),.29*cos(p.y*29.+p.x*5.-t*3.1));
 if(rain>.1){
  vec2 q=point.xz*1.68;
  vec2 f=fract(q)-.5;
  float a=fract(dot(floor(q),vec2(.318,.713))+time*1.68);
  float b=length(f)-.47*a;
  slope+=f*(1.-a)*sin(88.*b)*exp(-45.*abs(b))*6.;
 }
 float radius=distance(point.xz,vec2(-266.,-1972.));
 float foam=0.,wake=0.;
 vec2 fromJet=point.xz-vec2(-266.,-1972.);
 if(radius<16.&&pump>.5){
  foam=.6*(1.-smoothstep(.6,3.9,radius))*(.56+.44*sin(radius*9.-t*8.+slope.y));
  for(int i=0;i<6;i++){
   float a=float(i)*1.04719755;
   vec2 splash=fromJet-vec2(8.9*cos(a),8.9*sin(a)+.94);
   float d=length(splash);
   foam+=.42*(1.-smoothstep(.17,1.31,d))*(.64+.36*sin(d*17.-time*6.));
   slope+=.27*sin(d*9.-t*7.)*(1.-smoothstep(1.,5.,d))*splash/max(.05,d);
  }
 }
 if(abs(point.x+302.)<22.&&abs(point.z+1973.)<20.){
  for(int i=0;i<7;i++){
   float j=float(i),a=time*.09-j*.094;
   vec2 pos=vec2(-301.+9.*sin(a)-j*.65,-1973.+7.*cos(a)+j*.27);
   vec2 rel=point.xz-pos;
   vec2 tangent=normalize(vec2(9.*cos(a),-7.*sin(a)));
   float aft=-dot(rel,tangent),span=abs(dot(rel,vec2(-tangent.y,tangent.x)));
   float lane=span-.15-.41*aft;
   float weight=smoothstep(-.08,.3,aft)*(1.-smoothstep(.26,2.75,aft))*exp(-6.*abs(lane));
   wake+=weight*(.52+.48*cos(19.*lane+time*2.));
   slope+=weight*tangent*.55*cos(16.*lane+time*2.);
  }
 }
 slope+=pump*.38*sin(radius*6.-t*5.)*(1.-smoothstep(4.,17.,radius))*normalize(point.xz-vec2(-266.,-1972.)+.001);
 float gust=.76+.23*sin(dot(p,vec2(.189,.074))-t*.61)+.09*sin(p.y*.8+t*.44);
 slope*=gust*(point.z< -1241.?.81:1.);
 vec2 delta=point.xz-vec2(38.,-1301.);
 float distRing=length(delta),ring=mod(t*1.48,12.);
 slope+=delta/max(.1,distRing)*.56*sin(9.*(distRing-ring))*exp(-1.6*abs(distRing-ring))*smoothstep(0.,1.,ring)*(1.-smoothstep(5.,12.,ring));
 vec3 n=normalize(vec3(.074*slope.x,1.,.091*slope.y));
 vec3 v=normalize(cameraPosition-point);float f=1.-max(0.,dot(v,n));
 vec3 reflection=texture2D(tDiffuse,clamp(refl.xy/refl.w+.0039*slope,.001,.999)).rgb;
 vec3 pool=mix(vec3(.003,.014,.029),vec3(.009,.059,.061)+slope.y*.009,brightness);
 if(point.z< -1820.){
  float haze=smoothstep(90.,170.,distance(cameraPosition,point));
  pool+=vec3(.01,.032,.007)*brightness*(.55+haze);
 }
 pool*=mix(vec3(1.),vec3(.92,1.08,1.36),step(2.5,season));
 if(point.z< -1820.){
  float shallow=smoothstep(.76,1.04,length((point.xz-vec2(-270.,-1960.))/vec2(90.,70.)));
  pool+=shallow*vec3(.057,.082,.049)*brightness;
  pool+=vec3(.015,.046,.031)*brightness*smoothstep(.55,1.,sin(p.x*1.7+slope.y)*cos(p.y*1.82+slope.x));
 }
 float glint=pow(max(0.,dot(reflect(-v,n),dir)),76.);
 vec3 rgb=mix(pool,reflection*vec3(.58,.79,.84),.38+.50*f*f);
 rgb+=vec3(.62,.79,.88)*(.36+.64*brightness)*(foam*.66+wake*.26);
 float streak=exp(-.087*pow(abs(p.y+25.+(p.x+65.)*.8+slope.x*2.),2.));
 rgb+=brightness*vec3(1.,.52,.093)*(.7*glint+.31*streak*pow(max(0.,slope.y),2.));
 rgb+=brightness*vec3(2.8,1.9,1.1)*pow(max(0.,dot(reflect(-v,n),dir)),210.);
 float bank=mix(-9.,-30.,step(-45.,point.z));
 float edge=point.z< -145.?10.:min(abs(bank-point.x),min(abs(point.z),abs(point.z+100.)));
 rgb*=.52+.48*smoothstep(0.,3.25,edge);
 float flake=pow(max(0.,slope.y*.76+slope.x*.31),14.);
 rgb+=vec3(.047,.025,.008)*pow(f,3.)*brightness;
 float dist=distance(point,cameraPosition);
 rgb=mix(rgb,horizon,overcast*.48*smoothstep(16.,160.,dist));
 float fade=smoothstep(172.,306.,dist);
 rgb=mix(rgb,mix(pool,horizon,.32+.68*smoothstep(259.,350.,dist)),fade);
 
 rgb+=vec3(1.,.74,.34)*brightness*min(1.3,flake)*(.127+.47*streak);
 gl_FragColor=vec4(rgb,1.);}`
 s.add(water);s.background=s.fog.color
 const before=water.onBeforeRender
 let lastMat=new T.Matrix4(),stamp=-10,dirty=true,prevHour=-1
 water.onBeforeRender=function(renderer,scene,camera){
  if(!lastMat.equals(camera.matrixWorld)||dirty||uniforms.time.value-stamp>.16){
   before.call(this,renderer,scene,camera);lastMat.copy(camera.matrixWorld);stamp=uniforms.time.value;dirty=false
  }
 }
 const tint=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t)
 const ramp=T.MathUtils.smoothstep
 let colorTime=1,prevWeather=-1
 function setHour(hour){
  if(hour===prevHour&&prevWeather===weather.value+10*season.value)return
  prevWeather=weather.value+10*season.value
  prevHour=hour;water.material.uniforms.pump.value=hour>=6.5&&hour<1270/60?1:0
  let alt=Math.sin((hour-6.15)*Math.PI/12.28),light=ramp(alt,-.21,.165),clear=ramp(alt,.02,.64)
  const d=uniforms.dir.value.set(-.86+.56*Math.sin((hour-7)*.49),Math.max(.115,alt*.97),-.54*Math.cos((hour-6.15)*Math.PI/12.28)).normalize()
  solar.value.copy(d);sun.position.copy(sun.target.position).addScaledVector(d,215)
  sun.intensity=light*(5.92-clear*1.35)+.28;sun.color.copy(tint(0xffaa51,0xffebc6,clear))
  if(!light)sun.color.set(0x8aafff)
  hemi.intensity=.79+light*.50;hemi.color.copy(tint(0x7499db,0xbad4ff,light));hemi.groundColor.copy(tint(0x91798e,0xffb678,light))
  let dusk=1-Math.min(1,Math.abs(alt+.04)*5)
  s.fog.near=158-62*Math.exp(-Math.pow((hour-6.93)/.81,2));s.fog.far=s.fog.near+212;
  s.fog.color.copy(tint(0x112344,0xffddb0,light)).lerp(new T.Color(0xff8e58),dusk*.86)
  uniforms.zenith.value.copy(tint(0x020620,0x3e93ef,light)).lerp(new T.Color(0x4b569b),dusk*.75)
  uniforms.brightness.value=light;colorTime=daylight.value=light
  const grey=overcast.value,winter=season.value===3
  sun.intensity*=1-grey*.89
  hemi.intensity+=light*grey*.46
  hemi.groundColor.lerp(new T.Color(0x9eaec0),Math.max(grey,winter?.57:0))
  s.fog.color.lerp(new T.Color(0xc6d6e2).multiplyScalar(.083+.92*light),Math.min(1,grey+(winter?.37:0)))
  if(weather.value===3)s.fog.near=7
  else if(grey>.5)s.fog.near=39
  for(let [mat,col,g] of lamps){
    if(g>1.6)mat.color.copy(col).multiplyScalar(2.5-1.8*light)
    else mat.color.copy(col).multiplyScalar(g*1.13).lerp(new T.Color(0x28485c).multiplyScalar(.4+.38*g),light*(.45+clear*.42))
  }
  r.shadowMap.needsUpdate=true;dirty=true
 }
 function update(c,t){
 sky.position.copy(c.position);uniforms.time.value=t
 s.fog.far=s.fog.near+(weather.value===3?102:weather.value===2?159:212)+Math.max(0,c.position.y-28)*(c.position.x< -215?1.66:.76)
 const p=c.position,v=c.getWorldDirection(new T.Vector3()),focus=p.clone().addScaledVector(v,Math.min(144,35+p.y*1.1))
 if(p.y>14&&focus.z>-145&&p.z>-185&&Math.abs(p.x)<86)focus.set(-24,0,-30)
 focus.y=0
 const span=p.y<9?55:p.y<38?98:164
 if(focus.distanceTo(sun.target.position)>span*.25||sun.shadow.camera.right!==span){
  Object.assign(sun.shadow.camera,{left:-span,right:span,bottom:-span,top:span})
  sun.shadow.camera.updateProjectionMatrix()
  sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(uniforms.dir.value,215)
  dirty=true;r.shadowMap.needsUpdate=true
 }
}
 return {setHour,update,dir:uniforms.dir.value,refresh(){dirty=true;r.shadowMap.needsUpdate=true},get light(){return colorTime}}
}
