import * as T from 'three'
import {shade19} from './foliage19.js'
import {cuts,albedo19,bounce19} from './light19.js'
import {pool} from './lanterns.js'
import {volume,park,libraryField,west} from './canopy.js'
// Mipmapped, repeatable noise in object space. No fetched textures.
let seed=6731
const data=new Uint8Array(256*256*4)
for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed>>>24}
export const noise=new T.DataTexture(data,256,256)
noise.generateMipmaps=true;noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipMapLinearFilter
noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.needsUpdate=true
export const solar={value:new T.Vector3()},daylight={value:1},breeze={value:0}
import {season,snow,wet,overcast} from './phenology.js'
export function finish(shader){
 shader.uniforms.west={value:west};shader.uniforms.libraryField={value:libraryField};shader.uniforms.park={value:park};shader.uniforms.canopy={value:volume};shader.uniforms.solar=solar;shader.uniforms.breeze=breeze;shader.uniforms.daylight=daylight
 Object.assign(shader.uniforms,{season,snow,wet,overcast})
 shader.uniforms.ground19={value:shade19}
 shader.uniforms.grainMap={value:noise};shader.uniforms.lightAtlas={value:pool}
 const fields=`varying float leafID19;varying vec3 leafLocal19;varying vec2 localUV,edgeDist;
 varying vec3 site;
 varying vec3 across,along;
 varying vec4 kind;
 `
 shader.vertexShader="attribute float flora19;varying vec3 libPos;uniform float breeze;"+fields+shader.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 mat4 basis=modelMatrix*instanceMatrix;
 vec3 size=vec3(length(basis[0].xyz),length(basis[1].xyz),length(basis[2].xyz));
 vec3 U=normal.x!=0.?vec3(0.,0.,-normal.x):vec3(1.,0.,0.);
 vec3 V=cross(normal,U);
 vec2 dims=vec2(length(size*U),length(size*V));
 site=(basis*vec4(position,1.)).xyz;
 libPos=site;leafID19=flora19;leafLocal19=position;
 across=normalize(mat3(viewMatrix)*mat3(basis)*U);
 along=normalize(mat3(viewMatrix)*mat3(basis)*V);
 edgeDist=vec2(dot(position,U),dot(position,V))*dims;
 localUV=dims;
 vec3 tint=instanceColor;
 if(site.y>2.2 && flora19>.5 && flora19<7.5){
 float gust=.6+.54*sin(.084*site.x+.146*site.z-breeze*.97);
 float flutter=.027*sin(breeze*3.67+basis[3].x*19.+basis[3].z*2.41);
 transformed.x+=(flutter*.41+gust*.041*sin(site.z*.39+breeze*1.25+site.y*.6))/max(.25,size.x);
 transformed.z+=gust*.031*cos(site.x*.44+breeze+site.y*.47)/max(.25,size.z);
 }
 kind=vec4(float(tint.b>tint.r*1.3&&tint.b>tint.g*.88&&(site.z< -900.||site.y>1.1)),float(tint.r>tint.g*2.8),float(tint.r>.43&&tint.g>.3&&tint.b>.19),float(tint.g>tint.r*.80&&tint.g>tint.b*2.0));
 if(flora19!=0.)kind=vec4(0.,0.,0.,float(flora19>.5&&flora19<7.5));
 `)
 shader.fragmentShader='uniform float breeze,season,snow,wet,overcast;varying vec3 libPos;uniform highp sampler3D canopy,park,libraryField,west;float coverAt(bool garden,vec3 p,float lod){if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 0.;if(libPos.z< -1505.||libPos.x< -190.&&libPos.z< -1340.)return textureLod(west,p,lod).r;if(libPos.z< -765.)return textureLod(libraryField,p,lod).r;return garden?textureLod(park,p,lod).r:textureLod(canopy,p,lod).r;}uniform sampler2D grainMap,lightAtlas,ground19;uniform float daylight;uniform vec3 solar;\n'+fields+cuts+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 p=edgeDist+vec2(1.53,.73)*localUV;
 vec2 gap=localUV*.5-abs(edgeDist);
 float width=mix(.009,.016,kind.z);
 float aa=clamp(max(fwidth(p.x),fwidth(p.y)),.001,.05);
 vec2 roll=1.-smoothstep(vec2(-aa*.45),vec2(width+aa*.35),gap);
 vec2 coord=p+vColor.rb;
 vec3 fine=texture2D(grainMap,coord*1.32).rgb-.5;
 float clouds=texture2D(grainMap,coord*.086).r-.5;
 float streaks=texture2D(grainMap,coord*vec2(.55,.024)).g-.5;
 float grit=fine.r*.31+clouds*.24+streaks*kind.y*.22;
 if(site.z< -1468.&&site.z> -1612.&&abs(site.x-148.5)<10.&&site.y<4.&&kind.z>.5){
   vec2 panel=vec2(site.z+site.x*.022,site.y);
   float veins=texture2D(grainMap,panel*vec2(.026,.0016)).r;
   float stain=texture2D(grainMap,panel*.004).r;
   float slope=clamp((72.-abs(site.z+1540.))/40.,0.,1.);
   float foot=site.y+2.25*slope*slope*(3.-2.*slope);
   float algae=(1.-smoothstep(.1,1.36,foot+stain*.53))*.66;
   diffuseColor.rgb*=vec3(.91,.93,.91)*(.57+.36*veins+.41*stain+.3*fine.r)*(1.-algae);
   diffuseColor.rgb*=1.-.26*smoothstep(.69,.98,veins)*smoothstep(.6,3.7,foot);
 }
 if(site.z< -1814.&&site.z> -1965.&&site.x> -184.&&site.x< -97.&&site.y>1.5&&kind.y>.5){
   vec2 masonry=vec2(site.z+site.x,site.y)*vec2(8.,3.7);
   float nearBrick=1.-smoothstep(18.,78.,length(vViewPosition));
   vec2 joint=abs(fract(masonry)-.5);
   float kiln=texture2D(grainMap,(floor(masonry)+.5)/256.).r;
   diffuseColor.rgb*=.91+.18*kiln+nearBrick*(.19*kiln-.08-.23*smoothstep(.42,.5,max(joint.x,joint.y)));
 }
 float wall=step(site.x,-63.)*step(-145.,site.x)*step(-86.,site.z)*step(site.z,6.)*kind.y;
 float wood=kind.y*step(abs(site.z),3.32)*step(abs(site.x),6.1)*step(.7,site.y)*step(site.y,5.84);
 
 vec2 fiber=vec2((site.z+site.x)*.21,site.y*.008);
 fiber.x+=.024*sin(site.y*1.2+site.z*6.3);
 float grain=texture2D(grainMap,fiber).x-.5;
 diffuseColor.rgb*=1.+wood*(.23*grain+.078*sin(fiber.x*223.+grain*2.));
 if(localUV.x>9.&&localUV.y>9.&&site.y>.029&&site.y<.038&&site.z>-101.){
   vec2 grid=site.xz;
   vec2 grad=max(fwidth(grid),vec2(.002));
   vec2 border=.5-abs(fract(grid)-.5);
   vec2 line=1.-smoothstep(vec2(0.),grad+.009,border);
   vec2 relief=line*min(vec2(1.),vec2(.021)/grad);
   float pattern=texture2D(grainMap,(floor(grid)+.5)/256.).x;
   float seam=max(relief.x,relief.y);
   float ring=max(abs(site.x)/24.,abs(site.z+23.)/18.);
   float trim=abs(abs(site.x)-(site.z< -45.?5.2:8.1));
   float inlay=1.-smoothstep(.045,.062+grad.x,trim);
   if(site.z<0.&&site.z>-45.)inlay=1.-smoothstep(.002,.005+grad.x*.03,abs(ring-1.));
   diffuseColor.rgb*=.86+.19*pattern-.32*seam;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.16,.12),inlay*.79);
   diffuseColor.rgb+=.077*relief.x*sign(.5-fract(grid.x));
 }
 if(site.z< -141.){
   if(localUV.x>100.&&abs(site.y+.02)<.003){
     vec2 turf=site.xz;
     float t=texture2D(grainMap,turf*.00054).r;
     float n=texture2D(grainMap,turf*.0034).g;
     float blade=texture2D(grainMap,turf*.073).r;
     diffuseColor.rgb=mix(vec3(.051,.145,.032),vec3(.37,.48,.095),.53*t+.47*n)*(.68+.64*blade+.055*sin(turf.x*.79+t));
     roll=vec2(0.);
   }
   if(abs(site.y-.0385)<.001&&abs(site.z+485.)<15.&&site.x< -47.&&site.x> -188.){
     vec2 grid=site.xz*vec2(2.,3.);
     grid.x+=.5*mod(floor(grid.y),2.);
     vec2 lines=1.-smoothstep(vec2(.003),vec2(.03),.5-abs(fract(grid)-.5));
     float chip=texture2D(grainMap,(floor(grid)+.5)/256.).g;
     diffuseColor.rgb*=.94+.11*chip-.24*max(lines.x,lines.y)*(1.-smoothstep(6.,32.,length(vViewPosition)));
   }
 }
 if(site.z< -980.&&site.z> -1200.&&site.x> -19.&&site.x<116.){
   if(site.y<.077&&site.y>.036){
     vec2 uv=site.xz*vec2(1.,1.75);
     vec2 lines=1.-smoothstep(vec2(.004),vec2(.018)+fwidth(uv),.5-abs(fract(uv)-.5));
     diffuseColor.rgb*=.91+.145*texture2D(grainMap,(floor(uv)+.5)/256.).r-.27*max(lines.x,lines.y)*(1.-smoothstep(11.,55.,length(vViewPosition)));
   }
   if(site.y>1.&&localUV.y>3.&&kind.y>.5){
     vec2 uv=vec2(site.x+site.z,site.y)*vec2(.85,.94);
     vec2 lines=1.-smoothstep(vec2(.002),vec2(.019)+.47*fwidth(uv),.5-abs(fract(uv)-.5));
     diffuseColor.rgb*=.975+.082*texture2D(grainMap,(floor(uv)+.5)/256.).g-.28*max(lines.x,lines.y);
   }
 }
 float seam=min(gap.x,gap.y);
 float groove=1.-smoothstep(.003,.019+aa*.38,seam);
 if(wall>.5){
  float course=texture2D(grainMap,vec2(p.x*.031,p.y*.45)).r;
  diffuseColor.rgb*=mix(vec3(.94,.75,.66),vec3(1.14,1.17,1.2),course);
  diffuseColor.rgb*=1.-groove*.31;
  diffuseColor.rgb+=vec3(.13,.065,.027)*smoothstep(.45,.52,edgeDist.y/.55+.02)*roll.y;
 }
 if(site.y<.42&&kind.w>.5){
  if(season<.5)diffuseColor.rgb*=vec3(1.02,1.28,1.08);
  else if(season<1.5)diffuseColor.rgb*=vec3(.61,1.02,1.12);
  else if(season<2.5)diffuseColor.rgb*=vec3(1.25,.93,.71);
  else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.28,.175),.73);
 }
 ${albedo19}
 diffuseColor.rgb*=1.+grit*(1.-kind.x*.67);
 diffuseColor.rgb*=1.-.13*max(roll.x,roll.y);
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 roughnessFactor=clamp(.76-.35*kind.x-.18*kind.z+.14*clouds,.26,.93);
 `).replace('#include <normal_fragment_maps>',`
 #include <normal_fragment_maps>
 vec2 shift=sign(edgeDist)*roll*(.49-.24*kind.w)+fine.gb*(.085-.05*kind.x);
 normal=normalize(normal+across*(shift.x+relief19.x)+along*(shift.y+relief19.y));
 `).replace('#include <opaque_fragment>',`
 float underside=(1.-smoothstep(2.6,5.,abs(site.z)))*(1.-smoothstep(9.9,10.6,abs(site.x)))*smoothstep(3.2,7.85,site.y)*(1.-smoothstep(7.85,8.2,site.y));
 outgoingLight*=1.-.46*underside;
 float rim=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
 outgoingLight+=vec3(.16,.25,.4)*kind.x*min(1.,length(ambientLightColor)+length(irradiance))*(.067+rim*.39);
 vec3 worldN=inverseTransformDirection(normal,viewMatrix);
 if(site.y>5.7 && site.y<6. && abs(site.x)<1.9 && abs(site.z)<2.96)outgoingLight+=diffuseColor.rgb*vec3(.22,.18,.15);
 if(site.y>8. && abs(site.x)<12.1 && abs(site.z)<5. && kind.x>.5){
   float edged=pow(max(0.,dot(worldN,normalize(solar+normalize(cameraPosition-site)))),13.);
   outgoingLight+=daylight*vec3(.23,.22,.14)*edged;
 }
 vec3 cell=(site.xzy+vec3(160.,160.,0.))/vec3(256.,256.,24.);
 bool garden=site.z< -141.;
 if(garden)cell=(site.xzy+vec3(408.,744.,0.))/vec3(512.,614.4,24.);
 vec3 hemi=worldN.xzy;
 hemi.z=max(hemi.z,-.14);
 vec3 inv=1./vec3(256.,256.,24.);
 if(garden)inv=1./vec3(512.,614.4,24.);
 if(site.z< -765.){inv=1./vec3(736.,768.,24.);cell=(site.xzy+vec3(518.,1532.,0.))*inv;}
 if(site.z< -1505.||site.x< -190.&&site.z< -1340.){inv=1./vec3(832.,896.,24.);cell=(site.xzy+vec3(628.,2230.,0.))*inv;}
 vec3 axis=normalize(hemi+vec3(0.,0.,.28))*inv;
 float nearField=coverAt(garden,cell+.53*axis,.6);
 float midField=coverAt(garden,cell+axis*1.2,2.);
 float farField=coverAt(garden,cell+axis*2.6,3.45);
 float skyCover=coverAt(garden,cell+vec3(0.,0.,5.8/24.),3.85);
 float occupancy=clamp(.43*nearField+.35*midField+.43*farField+.44*skyCover,0.,.84);
 occupancy*=(1.-smoothstep(19.,23.6,site.y))*(site.z< -765.?smoothstep(-2225.,-2201.,site.z):garden?smoothstep(-740.,-716.,site.z)*smoothstep(-405.,-380.,site.x):smoothstep(-160.,-147.,min(site.x,site.z)));
 if(site.x< -89.&&site.z< -1080.&&site.z> -1388.&&site.y>.4&&abs(worldN.y)<.4){
   vec2 f=vec2(site.x+site.z,site.y);
   if(kind.x>.5&&localUV.y>1.1){
    vec3 refl=reflect(normalize(site-cameraPosition),worldN);
    vec2 panes=floor(f/vec2(3.58,4.));
    float litRoom=texture2D(grainMap,(panes+.5)/256.).r;
    float level=fract(site.y/4.);
    float blinds=step(.62,litRoom)*step(.56,level)*(.45+.39*sin(site.y*42.));
    vec3 sky=mix(vec3(.071,.117,.116),vec3(.39,.58,.87),smoothstep(-.06,.52,refl.y));
    float scatter=.4+.6*texture2D(grainMap,vec2(f.x*.005+refl.x*.13,refl.y*.34)).g;
    vec3 room=vec3(1.,.59,.24)*smoothstep(.28,.95,litRoom)*(.23+.68*level+.14*blinds);
    outgoingLight=outgoingLight*.52+daylight*(sky*(.23+.38*rim)*scatter+blinds*.103)+room*(1.-.87*daylight);
   }
   if(kind.y>.5&&localUV.y>.48){
    vec2 row=f*vec2(3.37,10.35);row.x+=.5*mod(floor(row.y),2.);
    float mortar=smoothstep(.411,.5,max(abs(fract(row.x)-.5),abs(fract(row.y)-.5)));
    outgoingLight*=.89+.22*texture2D(grainMap,(floor(row)+.5)/256.).g;
    outgoingLight+=vec3(.058,.042,.034)*mortar*daylight*(1.-smoothstep(6.,28.,length(site-cameraPosition)));
   }
 }
 bool onLibrary=site.z< -982.&&site.z> -1201.&&site.x>12.&&site.x<116.;
 bool onGlass=onLibrary&&kind.x>.5&&abs(worldN.y)<.55&&localUV.y>1.6&&localUV.x>1.3;
 if(onGlass){
   vec3 eyeDir=normalize(site-cameraPosition);
   vec3 bounce=reflect(eyeDir,worldN);
   float angle=atan(bounce.x,bounce.z);
   float below=length(site.xz-vec2(32.,-1145.));
   bool tower=below<16.85;
   float span=tower?4.22:5.05;
   float u=tower?atan(site.z+1145.,32.-site.x)*16.:site.z+site.x;
   float v=(site.y-(tower?0.:.46))/span;
   float f=fract(v);
   float depth=1./max(.33,abs(dot(eyeDir,worldN)));
   float lu=u+(eyeDir.z*worldN.x-eyeDir.x*worldN.z)*depth*2.7;
   float ly=f+eyeDir.y*depth*.54;
   vec2 ids=vec2(floor(lu/5.4),floor(v));
   vec3 rand=texture2D(grainMap,(ids+.5)/256.).rgb;
   float shadeRoom=.45+.55*rand.x;
   float strip=1.-smoothstep(.012,.041+fwidth(ly),abs(ly-.724));
   float lamp=strip*step(.16,fract(lu*.33))*step(.26,rand.y);
   float bars=1.-smoothstep(.019,.044+fwidth(lu)*.2,abs(fract(lu/5.4)-.5));
   float shelf=step(.19,ly)*step(ly,.41)*step(.45,rand.z);
   vec3 inside=vec3(.042,.09,.103)*shadeRoom+vec3(.088,.041,.017)*shelf;
   inside*=1.-.73*bars;
   float skyline=.022+.061*sin(angle*18.)+.03*sin(angle*61.)+.026*sin(angle*93.);
   float reflectedSky=smoothstep(skyline-.048,skyline+.04,bounce.y+.095);
   float cloud=texture2D(grainMap,vec2(angle*.023,bounce.y*.028)).r;
   vec3 skyTone=mix(vec3(.055,.117,.097),mix(vec3(.21,.39,.57),vec3(.76,.82,.91),cloud*cloud),reflectedSky);
   float sheen=pow(max(0.,dot(bounce,solar)),45.);
   float roomLit=.19+.81*step(.29,rand.x);
   outgoingLight=outgoingLight*.18+daylight*(inside+skyTone*(.23+rim*.48)+vec3(.9,.52,.21)*sheen);
   outgoingLight+=vec3(1.,.66,.32)*roomLit*(.16+.72*(1.-daylight))*(.16+lamp*2.35+.13*shelf);
   float mull=abs(fract(lu*.74)-.5);
   float book=mix(.23,.88,texture2D(grainMap,vec2(floor(lu*6.),floor(v))*.00390625).r);
   float stacks=(1.-smoothstep(.27,.31,mull))*step(.11,ly)*step(ly,.35)*step(.35,rand.z);
   outgoingLight*=1.-.37*stacks;
   outgoingLight+=vec3(.19,.097,.032)*book*stacks*(1.-.58*daylight);
   outgoingLight+=vec3(1.,.57,.21)*roomLit*(1.-daylight)*(.32+lamp*.54)*smoothstep(.04,.21,f);
   outgoingLight*=.64+.36*smoothstep(.0,.09,f);
 }else if((garden||site.z< -1242.)&&kind.x>.5&&site.y>1.&&localUV.y>1.6&&localUV.x>1.3&&abs(worldN.y)<.55){
   vec3 ray=reflect(normalize(site-cameraPosition),worldN);
   float skyline=.07*sin((site.x+site.z)*.61+ray.x*4.)+.09;
   float view=smoothstep(skyline-.04,skyline+.03,ray.y);
   float pane=texture2D(grainMap,(floor(vec2((site.x+site.z)*.62,site.y*.25))+.5)/256.).r;
   outgoingLight=outgoingLight*.46+daylight*mix(vec3(.019,.054,.044),vec3(.29,.48,.67),view)*(.28+pane*.57+rim);
 }
 if(site.z< -1814.&&site.z> -1965.&&site.x> -184.&&site.x< -97.&&kind.x>.5&&abs(worldN.y)<.45&&localUV.y>1.45){
  vec3 line=normalize(site-cameraPosition);
  float u=site.z+site.x-(line.z*worldN.x-line.x*worldN.z)*1.52/max(.32,abs(dot(line,worldN)));
  bool lobby=site.x> -148.&&site.x< -145.&&site.y<15.78;
  vec2 roomUV=vec2(u*(lobby?.19:.26),(site.y-line.y*2.3)/(lobby?4.59:4.28));
  float randomRoom=texture2D(grainMap,(floor(roomUV)+.5)/256.).r;
  float slats=step(.11,fract(u*1.64));
  float blind=step(.68,randomRoom)*(.68+.28*slats)*smoothstep(.1,.8,fract(roomUV.y));
  float tube=1.-smoothstep(.007,.021+fwidth(roomUV.y),abs(fract(roomUV.y)-.71));
  float lightBar=tube*step(.23,fract(roomUV.x))*step(.4,randomRoom);
  outgoingLight+=daylight*vec3(.24,.219,.173)*blind+vec3(1.,.84,.49)*lightBar*(.71-.53*daylight);
  if(lobby)outgoingLight+=vec3(.079,.056,.034)*(.35+slats*.56)*randomRoom;
 }
 if(site.z< -1247.&&kind.x>.5&&site.y>1.&&localUV.y>1.5&&abs(worldN.y)<.55){
   vec2 windowUV=vec2(site.x+site.z,site.y)/vec2(5.2,4.2);
   vec2 room=floor(windowUV);
   float a=texture2D(grainMap,(room+.5)/256.).r;
   float on=step(.355,a);
   float curtain=step(.08,fract(windowUV.x*3.));
   float strip=1.-smoothstep(.02,.068,abs(fract(windowUV.y)-.78));
   bool hall=site.x< -490.&&site.z< -2015.;
   bool canteen=abs((site.x+201.)*.8+(site.z+1730.)*.6)<1.4&&abs(site.z+1730.)<14.;
   if(hall||canteen){
    vec3 ray=normalize(site-cameraPosition);
    float across=(hall?(site.x-site.z-1521.)*.707:(site.z+1730.)*.8-(site.x+201.)*.6)-ray.x*1.25;
    float storey=fract((site.y-ray.y*1.8)/4.);
    float band=1.-smoothstep(.012,.037+fwidth(storey),abs(storey-.816));
    float mullion=smoothstep(.04,.08,fract(across*.25));
    float inner=.5+.5*cos(across*1.61);
    float fade=1.-smoothstep(3.3,14.,site.y);
    outgoingLight+=vec3(.82,.58,.28)*(.21+.79*(1.-daylight))*(.14+fade*.76)*(mullion*(.43+.32*inner)+band*2.3);
   }else outgoingLight+=mix(vec3(1.,.63,.24),vec3(.81,.93,1.),smoothstep(.46,.86,a))*(1.-daylight)*on*(.86+3.1*strip)*curtain;
 }
 if(site.x< -489.&&site.z< -2013.&&site.y>3.9&&site.y<5.7&&abs(site.x+site.z+1553.6)<1.6&&site.y>4.78&&site.y<5.09){
  outgoingLight+=diffuseColor.rgb*vec3(1.,.6,.23)*(1.-daylight)*1.72;
 }
 if(site.z< -1508.&&site.z> -1572.&&abs(site.x-148.5)<6.3&&site.y<2.6){
   float bulbs=.5+.5*cos((site.z+1540.)*1.496);
   outgoingLight+=diffuseColor.rgb*vec3(.76,.67,.48)*(.44+bulbs*.26);
 }
 if(site.x< -487.&&site.z< -2014.&&site.y>4.&&site.y<21.&&abs(worldN.y)<.2){
  outgoingLight+=diffuseColor.rgb*vec3(.44,.46,.5)*smoothstep(.36,.68,diffuseColor.r)*daylight*smoothstep(1.,12.,site.y);
 }
 if(site.x< -230.&&site.x> -503.&&site.z> -1765.&&site.z< -1662.){
  float warm=daylight*(1.-smoothstep(.36,.86,solar.y));
  float front=clamp(-worldN.x*.8+.25,0.,1.);
  float windowLight=step(.5,kind.x)*step(1.4,localUV.y);
  float shade14=smoothstep(0.,6.,site.y)*.5+.35;
  outgoingLight+=diffuseColor.rgb*vec3(.31,.17,.065)*front*warm*shade14;
  outgoingLight+=windowLight*vec3(.22,.12,.05)*warm*step(.79,texture2D(grainMap,(floor(vec2(site.z/3.4,site.y/3.3))+.5)/256.).r);
  if(site.y<.19){
   float dapple=texture2D(grainMap,site.xz*.00145).g;
   outgoingLight*=.88+.23*dapple;
  }
 }
 if(daylight<.96&&site.y<7.){
   float pool=texture2D(lightAtlas,(site.xz+vec2(678.,2310.))/vec2(1024.,2560.)).r;
   float halo=pool*(1.-daylight)*(1.-smoothstep(.7,6.7,site.y));
   outgoingLight+=halo*vec3(1.,.49,.165)*(.094+diffuseColor.rgb*1.61);
   outgoingLight+=vec3(.43,.25,.11)*halo*wet*max(0.,worldN.y)*pow(1.-abs(normalize(site-cameraPosition).y),3.);
 }
 if(kind.w>.5&&site.y>1.&&site.y<17.){
   float edge=pow(1.-abs(dot(normalize(site-cameraPosition),worldN)),3.);
   outgoingLight+=vec3(1.,.76,.23)*edge*daylight*max(0.,dot(normalize(site-cameraPosition),solar))*.13;
 }
 if(abs(site.z+1153.)<.24&&abs(site.x+210.25)<3.76&&site.y<2.1&&kind.y>.5)outgoingLight+=vec3(.32,.009,.018)*(.3+daylight*.7);
 if(kind.x>.5&&localUV.y>1.&&site.y>1.&&site.x>275.){
  vec3 ray19=reflect(normalize(site-cameraPosition),worldN);
  float horizon19=smoothstep(-.08,.26,ray19.y);
  outgoingLight=mix(outgoingLight,vec3(.32,.56,.89)*daylight*(.31+.69*horizon19),.16+rim*.16);
  outgoingLight+=pow(max(0.,ray19.y),6.)*daylight*vec3(.112,.098,.07);
 }
 if(kind.y>.5&&site.y>1.&&localUV.y>1.){
   float fleck=texture2D(grainMap,vec2(site.x+site.z,site.y)*.123).g;
   outgoingLight*=.941+.112*fleck;
   outgoingLight+=daylight*vec3(.031,.012,.005)*exp(-site.y*.35);
 }
 float skyTop=smoothstep(.75,.96,worldN.y);
 if(snow>.5&&site.y>-.25){
   float sheet=smoothstep(.09,.37,texture2D(grainMap,site.xz*.011).r);
   outgoingLight=mix(outgoingLight,vec3(.78,.87,.99)*(.092+daylight*.78),skyTop*(.45+.46*sheet));
 }
 if(wet>.1){
   outgoingLight*=1.-wet*(.13+.17*skyTop);
   outgoingLight+=vec3(.11,.148,.18)*skyTop*wet*daylight*pow(1.-abs(dot(normalize(site-cameraPosition),worldN)),3.);
 }
 float back=pow(max(dot(normalize(site-cameraPosition),solar),0.),3.);
 if(leafID19>.5 && leafID19<7.5 && site.y>1.3){
   float sunward=clamp(dot(worldN,solar)*.5+.5,0.,1.);
   float translucency=pow(clamp(dot(normalize(site-cameraPosition),solar),0.,1.),4.);
   outgoingLight+=sunward*daylight*vec3(.17,.125,.024)*translucency*(.42+rim);
   vec3 through=vec3(1.,.85,.19)*(.085+.18*sunward+.27*back+.18*rim);
   outgoingLight+=diffuseColor.rgb*through*daylight;
   float sunGap=(1.-coverAt(garden,cell+inv*solar.xzy*2.8,2.2))*(1.-overcast*.86);
   outgoingLight+=daylight*vec3(1.,.81,.26)*diffuseColor.rgb*sunGap*sunGap*(.26+.75*back)*(.45+sunward);
   outgoingLight*=.64+.39*smoothstep(4.,10.,site.y);
   outgoingLight+=daylight*sunGap*vec3(.112,.104,.024)*rim*(.2+back)*smoothstep(2.,9.,site.y);
   outgoingLight*=.95+.084*sin(dot(site,vec3(.74,.46,.68)));
 }
 if(wood>.5){
   float buff=pow(clamp(dot(worldN,normalize(solar+normalize(cameraPosition-site))),0.,1.),39.);
   outgoingLight+=vec3(1.,.47,.2)*(.13*buff+.018+rim*.085)*daylight;
 }
 if(wall>.5){
   outgoingLight+=daylight*diffuseColor.rgb*vec3(.43,.35,.3)*(.55+.52*max(0.,worldN.x));
   outgoingLight*=1.-.14*groove;
 }
 if(site.y<.1){
   float rock=texture2D(grainMap,site.xz*.004).x;
   outgoingLight*=.88+.24*rock;
   float contact=min(abs(site.x+66.)+max(0.,abs(site.z+40.)-44.),abs(site.z)-2.8+max(0.,abs(site.x)-18.)+max(0.,2.-abs(site.x))*2.);
   outgoingLight*=.63+.37*smoothstep(0.,3.,contact);
 }
 outgoingLight+=vec3(.19,.083,.018)*daylight*pow(back,2.)*smoothstep(158.,320.,length(vViewPosition));
 if(daylight<.999){
   if(site.y<-.3)outgoingLight+=diffuseColor.rgb*vec3(.22,.175,.16)*(1.-daylight)*smoothstep(-1.4,-.56,site.y);
   vec2 q=abs(site.xz);
   float gateLight=length(vec2(max(0.,q.x-9.),q.y-4.));
   float wash=exp(-gateLight*.39)*(.35+.65*pow(abs(cos(q.x*.69)),6.))*smoothstep(0.,3.,site.y);
   float facade=smoothstep(-74.,-65.,site.x)*(1.-smoothstep(-65.,-60.,site.x))*step(site.z,4.)*step(-84.,site.z);
   wash+=facade*pow(abs(cos(site.z*.35)),8.)*exp(-abs(site.y-6.)*.14);
   float pools=0.;
   for(int i=0;i<4;i++){
    vec2 lamp=i==0?vec2(26.,-6.):i==1?vec2(26.,-42.):i==2?vec2(6.,-66.):vec2(6.,-94.);
    vec2 delta=vec2(q.x,site.z)-lamp;
    pools+=exp(-dot(delta,delta)*.039);
   }
   vec2 muse=vec2(site.x+55.,mod(site.z+8.5,17.)-8.5);
   pools+=exp(-dot(muse,muse)*.052)*step(site.z,-10.)*step(-92.,site.z);
   outgoingLight+=diffuseColor.rgb*vec3(1.,.59,.23)*(1.-daylight)*(.83*wash+.65*pools*(1.-smoothstep(.1,3.,site.y)));
 }
 outgoingLight*=mix(vec3(1.),vec3(.24,.27,.4),occupancy);
 outgoingLight+=daylight*diffuseColor.rgb*vec3(.088,.054,.026)*max(-worldN.y,0.);
 if(site.z< -145.){
  if(site.y<.04){
    float fieldAO=1.-smoothstep(.1,5.,abs(abs(site.z+480.)-23.));
    if(site.x< -211.&&site.x> -340.)outgoingLight*=1.-fieldAO*.27;
    vec3 turf=texture2D(grainMap,site.xz*.00056).rgb;
    outgoingLight*=.81+.33*turf.g;
    vec2 nearLamp=vec2(site.x-5.,mod(site.z+165.,22.)-11.);
    outgoingLight+=vec3(.28,.135,.042)*(1.-daylight)*exp(-dot(nearLamp,nearLamp)*.041);
  }
  if(!(site.x< -490.&&site.z< -2015.)&&!onGlass&&!onLibrary&&site.y>1.2&&kind.x>.5)outgoingLight+=vec3(.54,.26,.058)*(1.-daylight)*step(.61,fract(sin(dot(floor(site/vec3(4.,4.,4.)),vec3(1.7,7.1,9.2)))*631.));
  if(kind.z>.5&&localUV.y<.57&&localUV.x<.51&&site.y>1.3&&(site.z>-900.||abs(site.y-4.53)<.32))outgoingLight+=vec3(1.8,1.1,.36)*(1.-daylight);
 }
 if(site.z< -974.&&site.z> -1208.&&site.y<12.&&site.x> -45.&&site.x<37.){
   float night=(1.-daylight)*(1.-smoothstep(3.6,10.6,site.y));
   float under=exp(-.023*pow(max(0.,abs(site.z+1048.)-13.),2.)-.009*pow(abs(site.x-31.),2.));
   float pools=exp(-.048*(pow(abs(site.x-14.),2.)+pow(abs(mod(site.z+7.,20.)-10.),2.)));
   float front=exp(-.07*pow(abs(site.x-29.),2.))*(.24+.29*cos((site.z+1048.)*1.65));
   outgoingLight+=night*vec3(1.,.51,.19)*(.31*under+.25*pools+.24*max(0.,front))*(.23+diffuseColor.rgb*.94);
   if(site.x>30.&&site.y>5.51&&site.y<5.85&&abs(site.z+1048.)<15.)outgoingLight+=night*vec3(2.,1.25,.45);
 }
 if(onLibrary&&site.y>1.&&kind.y>.5){
    float v=mod(abs(site.z+1048.)-18.22+1.9,3.8)-1.9;
    float edge=exp(-pow(abs(v)*1.13,2.));
    float beam=site.z< -1125.?(.51+.48*sin(site.z*1.43)):(.23+.75*edge);
    float warm=beam*(.35+.65*exp(-abs(site.y-7.)*.13));
    outgoingLight+=vec3(1.,.26,.047)*(.125*warm*(1.-daylight)+.04*daylight);
 }
 if(site.z<-970.&&site.z> -1220.&&site.x>-48.&&site.x< -14.&&site.y<8.){
    vec2 delta=vec2(abs(site.x+30.)-9.,mod(site.z+8.,20.)-10.);
    outgoingLight+=vec3(.83,.47,.18)*(1.-daylight)*exp(-dot(delta,delta)*.062)*(.06+diffuseColor.rgb*1.45)*(1.-smoothstep(.35,7.8,site.y));
 }
 outgoingLight*=vec3(1.08,1.04,1.08);

 if(site.y<.48 && distance(site,cameraPosition)<64.){
  vec2 tile20=site.xz*1.34;
  vec3 seed20=texture2D(grainMap,(floor(tile20)+.5)/256.).xyz;
  vec2 off20=fract(tile20)-.2-.6*seed20.xy;
  if(wet>.01){
    float time20=fract(breeze*1.32+seed20.z);
    float ring20=1.-smoothstep(.002,.017+fwidth(off20.x),abs(length(off20)-.26*time20));
    outgoingLight+=vec3(.19,.26,.32)*ring20*(1.-time20)*wet;
  }
  if((season==0.||season==2.)&&seed20.z>.71){
   float leaf20=length(vec2(off20.x+off20.y*.64,off20.y*2.4));
   outgoingLight=mix(outgoingLight,(.08+.63*daylight)*(season==0.?vec3(1.,.6,.73):vec3(.84,.34,.035)),(1.-smoothstep(.022,.053,leaf20))*.74);
  }
 }
 if(leafID19>.5 && leafID19<7.5 && site.y>1.8){
  float back20=pow(max(0.,dot(normalize(site-cameraPosition),solar)),4.);
  outgoingLight+=daylight*back20*(1.-overcast)*vec3(.11,.089,.017)*(.65+.35*sin(site.x*2.+site.z+breeze*.62));
 }
 if(kind.x>.5&&site.y>2.&&daylight<.48){
  float unit20=texture2D(grainMap,(floor(vec2((site.x+site.z)*.22,site.y*.25))+.5)/256.).r;
  outgoingLight+=vec3(.68,.32,.1)*smoothstep(.56,.83,unit20)*(.48-daylight)*(1.-smoothstep(.4,.5,abs(fract(site.y*.25)-.5)));
 }
 ${bounce19}
 #include <opaque_fragment>
 `)
}
