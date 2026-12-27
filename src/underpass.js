import * as T from 'three'
import {s,b,facadeTile as tile} from './core.js'
import {centerX,elevation} from './road.js'
import {rod} from './planting.js'
import {tree} from './east.js'
import {noise as grainMap} from './surfaces.js'
let seed=920
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export function paving(mat){
 mat.onBeforeCompile=shader=>{
  shader.uniforms.pores={value:grainMap}
  shader.vertexShader='varying vec3 street;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n street=position;')
  shader.fragmentShader='varying vec3 street;uniform sampler2D pores;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 uv=street.xz;
  float x=abs(uv.x-148.5-clamp((uv.y+1540.)/68.,-1.,1.)*2.5);
  float d=abs(uv.y+1540.);
  float stoneTone=texture2D(pores,uv*.0031).x;
  float grit=texture2D(pores,uv*.135).g;
  float tire=texture2D(pores,uv*vec2(.015,.001)).b;
  float cut=abs(fract(uv.y*.25)-.5);
  float rain=smoothstep(4.9,5.67,x);
  diffuseColor.rgb*=(.64+.31*grit+.26*stoneTone+.22*tire-.35*rain)*(1.-.43*(1.-smoothstep(0.,.006+fwidth(uv.y)*.22,cut)));
  diffuseColor.rgb*=1.-.36*smoothstep(5.22,5.84,x);
  `).replace('#include <opaque_fragment>',`
  float litStep=.5+.5*cos((uv.y+1540.)*1.496);
  float sideLamp=exp(-.45*abs(x-3.57));
  outgoingLight+=diffuseColor.rgb*(1.-smoothstep(28.,34.,d))*vec3(1.,.83,.55)*(.15+.98*sideLamp*(.41+.58*litStep));
  #include <opaque_fragment>`)
 }
}
// Painted in strips so that the edge and the artwork follow the grade of the ramp.
export function mural(side,index,z){
 const c=document.createElement('canvas');c.width=1536;c.height=320
 const g=c.getContext('2d'),ink='#243b42',cream='#ffebc5'
 const palette=[['#408b90','#e0a536','#e17245'],['#315f7a','#6cb8ba','#b85241'],['#5b735b','#d89939','#a54635']][index%3]
 const circle=(x,y,a,k)=>{g.beginPath();g.fillStyle=k;g.arc(x,y,a,0,7);g.fill()}
 g.fillStyle=cream;g.fillRect(0,0,1536,320)
 for(let j=0;j<10;j++)circle(r()*1536,r()*320,40+90*r(),palette[j%3])
 if(index%3===0){
  for(let j=0;j<1560;j+=58){
   let h=r()*162+20
   g.fillStyle=ink;g.fillRect(j,309-h,55,h)
   for(let i=0;i<h-20;i+=18)for(let k=0;k<3;k++){g.fillStyle=r()<.46?cream:palette[0];g.fillRect(j+9+k*14,319-h+i,7,8)}
  }
  g.fillStyle=palette[2];g.fillRect(641,54,193,262)
  for(let j=0;j<9;j++){g.fillStyle=ink;g.fillRect(687+j*11,59,9,246)}
 }else if(index%3===1){
  for(let i=0;i<21;i++){
   g.beginPath();g.moveTo(0,325)
   for(let j=0;j<=1540;j+=8)g.lineTo(j,133+i*9+55*Math.sin(i*.12+j*.011)+11*Math.sin(j*.025))
   g.lineTo(1540,330);g.fillStyle=[ink,cream,...palette][i%5];g.fill()
  }
  for(let i=0;i<17;i++){let u=r()*1500,v=20+r()*80;g.beginPath();g.moveTo(u,v);g.lineTo(u+17,v+9);g.lineTo(u+35,v-4);g.strokeStyle=ink;g.lineWidth=4;g.stroke()}
 }else{
  for(let i=0;i<10;i++){
   let u=i*165,v=68+r()*177
   for(let q=0;q<26;q++)circle(u+95*Math.sin(q*.242),v+95*Math.cos(q*.242),10,ink)
   for(let j=0;j<7;j++)circle(u,v,91-j*12,[ink,palette[0],cream,palette[2]][j%4])
  }
 }
 g.font='900 88px sans-serif';g.lineWidth=12;g.strokeStyle=ink;g.fillStyle=cream
 let text=['1896','思 源','SJTU','交 大','乘 风','开 拓'][index]
 g.strokeText(text,496,192);g.fillText(text,496,192)
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<16500;j++){g.globalAlpha=r()*.77;g.fillRect(r()*1536,r()*320,r()*5,1+r()*6)}
 for(let j=0;j<106;j++){g.globalAlpha=.17+r()*.29;g.fillRect(r()*1536,0,r()*13,r()*300)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const geo=new T.PlaneGeometry(1,1,48,1),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const Z=z+side*pos.getX(i)*16.2
  pos.setXYZ(i,centerX(Z)+5.765*side,elevation(148,Z)+1.52+pos.getY(i)*2.06,Z)
 }
 geo.computeVertexNormals()
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:tex,transparent:true,opacity:.71,depthWrite:false,roughness:1}))
 m.receiveShadow=true;s.add(m)
}
export function fittings(){
 for(let k of [-1,1]){
  for(let i=0;i<144;i++){
   let z=-1468.5-i,x=centerX(z),y=elevation(x,z),u=x+k*5.42
   for(let d of [-1,1])tile(u+.155*d,y+.085,z,.046,.054,1.02,.03675,0x595348)
   for(let j=0;j<8;j++){
    let Z=z+.44-j*.125
    b(centerX(Z)+k*5.42,elevation(148,Z)+.083,Z,.304,.035,.067,0x322f2b)
   }
   if(i%4===1)for(let q of [0,1]){
    b(x,y+.32+.19*q,z,.135,.084,.135,0xffedd6)
    b(x,y+.15,z,.17,.12,.17,0x992d14)
   }
   if(Math.abs(z+1540)<31){
    for(let j=0;j<4;j++)tile(x+k*(5.29-j*.163),1.63+.07*(j%2),z,.119,.119,1.09,.03675,j?0x33332f:0x875138)
    if(i%3===0){b(x+k*5.19,1.49,z,1.31,.084,.121,0x777570);b(x+k*4.64,1.88,z,.095,.88,.095,0x5b5852)}
   }
  }
  let z=-1540+k*31.25,X=centerX(z)
  for(let j=0;j<6;j++)b(X,3.68+j*.318,z+k*.25,20,.14,.33,j<2?0x28716e:0x75878b)
  for(let j=-5;j<=5;j++)b(X+1.78*j,4.59,z+k*.12,.12,2.4,.31,0x46494a)
  for(let side of [-1,1]){
   const x=X+side*5.17
   b(x,1.37,z-k*.4,1.32,.11,.2,0x3a3936)
   b(x,1.13,z-k*.38,.33,.43,.29,0x65635e)
   b(x,.87,z-k*.38,.41,.33,.81,0xb1b8af)
   b(x,.87,z-k*.82,.35,.27,.14,0x141e28)
   for(let j=0;j<9;j++){
    let Z=-1540+k*(35+4.19*j)
    tree(centerX(Z)+side*(7.56+1.7*r()),Z,6+r()*4,j%2===0,false)
    for(let h=0;h<18;h++){
     let zz=Z+r()*4-2,xx=centerX(zz)+side*(6.37+r()*.71),H=Math.max(.21,3.4-.09*j)
     b(xx,H-.5,zz,.82,1.56,.94,h%3?0x547123:0x7a8d37,.42)
     if(h%4===0)rod(xx,H,zz,xx-side*.83,H-.78*r(),zz+.19,.12,0x768c29)
    }
   }
  }
 }
}
