import * as T from 'three'
// Stable cutouts on the six faces of each foliage voxel. Visible and depth
// programs share world coordinates so sun spots move with the real light.
export const cuts=`
vec4 leafField19(vec3 w,vec3 localP){
  vec3 smallCells=floor(w*vec3(7.,8.,7.));
  vec3 largeCells=floor(w*vec3(3.,3.25,3.));
  vec2 key=smallCells.xz+smallCells.y*vec2(37.,61.);
  vec2 broad=largeCells.xz+largeCells.y*vec2(97.,13.);
  vec3 bits=textureLod(grainMap,(key+.5)/256.,0.).rgb;
  vec2 mass=textureLod(grainMap,(broad+.5)/256.,0.).rg;
  vec3 e=abs(localP)*2.;
  float corner=smoothstep(1.37,2.87,e.x+e.y+e.z);
  float pores=mass.x*.52+bits.r*.48;
  return vec4(pores-.205-.36*corner, mass.y, bits.g, corner);
}
`
export function foliageDepth(noise){
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 depth.onBeforeCompile=s=>{
  s.uniforms.grainMap={value:noise}
  s.vertexShader='attribute float flora19;varying vec3 w19,q19;varying float f19;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    f19=flora19; q19=position; w19=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='uniform sampler2D grainMap;varying vec3 w19,q19;varying float f19;\n'+cuts+s.fragmentShader.replace('#include <alphatest_fragment>',`
    if(f19>.5 && f19<7.5 && leafField19(w19,q19).x<.054)discard;
    #include <alphatest_fragment>
  `)
 }
 return depth
}
// Joint distances in physical space. Fade unresolved frequencies before
// they can produce moire on the long teaching wings.
export const albedo19=`
 float view19=length(vViewPosition);
 float near19=1.-smoothstep(36.,110.,view19);
 vec2 relief19=vec2(0.);
 vec2 face19=vec2(site.x+site.z,site.y);
 vec2 grad19=max(fwidth(face19),vec2(.0001));
 vec4 leaf19=vec4(.5);
 if(leafID19>.5 && leafID19<7.5){
   leaf19=leafField19(site,leafLocal19);
   float resolved19=1.-smoothstep(.066,.31,max(grad19.x,grad19.y));
   if(leaf19.x<-.21*(1.-resolved19))discard;
   float patch19=(leaf19.y-.5)*.57+(leaf19.z-.5)*.51;
   diffuseColor.rgb*=vec3(.98,1.03,1.07)*(1.+patch19*resolved19+.26*leafLocal19.y);
   relief19=(leaf19.yz-.5)*.53*resolved19;
 }else if(leafID19<-.5){
   vec2 barkUV=vec2(face19.x*.053,face19.y*.007);
   float band=texture2D(grainMap,barkUV).x;
   float cork=texture2D(grainMap,barkUV*vec2(3.9,2.7)+.006*band).y;
   diffuseColor.rgb*=.64+.53*band+.36*cork;
   relief19.x=(cork-.5)*.34;
   diffuseColor.rgb*=.64+.36*smoothstep(.02,1.45,site.y);
 }else if(leafID19==0. && abs(normalize(cross(dFdx(site),dFdy(site))).y)<.42 && site.y>.15){
   if(kind.y>.5 && localUV.y>1.35 && localUV.x>.64 && wall<.5 && wood<.5){
     vec2 pitch=vec2(.29,.094);
     vec2 unit19=face19/pitch;
     unit19.x+=.5*mod(floor(unit19.y),2.);
     vec2 sub19=fract(unit19)-.5;
     vec2 edge19=(.5-abs(sub19))*pitch;
     vec2 blur19=grad19*.55;
     vec2 groove19=1.-smoothstep(vec2(.002)-blur19,vec2(.007)+blur19,edge19);
     vec3 fire19=textureLod(grainMap,(floor(unit19)+.5)/256.,0.).rgb-.5;
     float sharp19=1.-smoothstep(.018,.085,max(grad19.x,grad19.y));
     float bond19=max(groove19.x,groove19.y)*sharp19;
     diffuseColor.rgb*=1.+(.27*fire19.x+vec3(.04,.10,.12)*fire19.y)*sharp19;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.276,.196),bond19*.56);
     relief19=sign(sub19)*groove19*.42*sharp19;
   }else if(kind.z>.5&&min(localUV.x,localUV.y)>1.9&&near19>.0){
     vec2 cladding=face19/vec2(1.26,.82);
     vec2 joint19=.5-abs(fract(cladding)-.5);
     vec2 cut19=1.-smoothstep(vec2(.001),vec2(.008)+grad19*.72,joint19);
     float mineral=texture2D(grainMap,(floor(cladding)+.5)/256.).r-.5;
     diffuseColor.rgb*=1.+near19*(.077*mineral-.23*max(cut19.x,cut19.y));
     relief19=.12*sign(fract(cladding)-.5)*cut19*near19;
   }
   if(kind.x<.5){
    float stains=texture2D(grainMap,face19*vec2(.009,.0018)).r;
    diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.62+stains*.97,site.y));
    diffuseColor.rgb*=1.+(stains-.5)*.076*near19;
   }
 }
`
export const bounce19=`
 if(leafID19>.5&&leafID19<7.5){
   float bright19=smoothstep(.2,.8,leaf19.z);
   float edge19=leaf19.w*bright19;
   float vein19=back*(.16+edge19*.39)*daylight*(1.-overcast);
   outgoingLight=outgoingLight*(.88+.19*leaf19.y)+vein19*(diffuseColor.rgb+vec3(.16,.115,.02));
 }else if(leafID19==0.&&kind.x>.5&&site.y>1.15&&abs(worldN.y)<.4&&min(localUV.x,localUV.y)>.67){
   vec3 r19=reflect(normalize(site-cameraPosition),worldN);
   float glint=pow(max(0.,dot(r19,solar)),114.);
   float salt=texture2D(grainMap,(floor(vec2(face19.x*.58,site.y*.27))+.5)/256.).g;
   float canopyLine=.06+.17*texture2D(grainMap,vec2(r19.x+r19.z,.05*site.y)*.092).r;
   vec3 sky19=mix(vec3(.058,.087,.073),vec3(.39,.59,.77),smoothstep(canopyLine-.085,canopyLine+.09,r19.y));
   float strength19=(.09+.19*rim)*(.69+.49*salt)*daylight;
   outgoingLight=mix(outgoingLight,sky19,strength19);
   outgoingLight+=glint*daylight*(1.-overcast)*vec3(1.,.76,.48);
 }else if(site.y<.4&&worldN.y>.7&&daylight>.04){
   vec4 root19=texture2D(ground19,(site.xz+vec2(720.,2416.))/vec2(1792.,2688.));
   float density19=min(1.,root19.g+root19.r*(season>2.5?.17:1.));
   outgoingLight*=1.-.38*root19.b-.155*density19;
   if(season==2.&&root19.a>.02&&view19<46.){
    vec2 litterUV=site.xz*5.75;
    vec3 flake=textureLod(grainMap,(floor(litterUV)+.5)/256.,0.).rgb;
    vec2 q=fract(litterUV)-.25-.5*flake.xy;
    float spot=length(vec2(q.x+(flake.b-.5)*3.*q.y,q.y*2.3));
    float amt=(1.-smoothstep(.10,.238,spot))*step(flake.b,.57*root19.a)*(1.-smoothstep(17.,44.,view19));
    outgoingLight=mix(outgoingLight,vec3(1.25,.44+.37*flake.r,.051)*(.1+.66*length(outgoingLight)),amt*.82);
   }
   float shade19=1.-smoothstep(.035,.56,length(reflectedLight.directDiffuse)/max(.01,length(diffuseColor.rgb)));
   // Simulate a small moving penumbra only beneath crowns that lie
   // sunward of an already shaded receiver. The main shape is in the depth map.
   if(shade19>.01&&solar.y>.16&&overcast<.6&&view19<59.){
    vec2 sun19=site.xz+solar.xz*(6.8/solar.y);
    vec2 probe19=texture2D(ground19,(sun19+vec2(720.,2416.))/vec2(1792.,2688.)).rg;
    float foliage19=min(1.,probe19.g+probe19.r*(season>2.5?.09:1.));
    vec2 flicker19=site.xz+vec2(.056*sin(breeze*1.28+site.z),.041*cos(breeze*.93+site.x));
    float fleck19=texture2D(grainMap,flicker19*.023).g*.61+texture2D(grainMap,flicker19*.011).r*.39;
    float leaks19=smoothstep(.595,.79,fleck19)*foliage19*shade19*daylight*(1.-overcast);
    outgoingLight+=leaks19*(1.-smoothstep(32.,59.,view19))*diffuseColor.rgb*vec3(.88,.685,.41);
   }
   outgoingLight*=mix(vec3(1.018,1.,.97),vec3(.88,.957,1.05),shade19*daylight*(1.-overcast));
 }
`
