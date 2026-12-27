import * as T from 'three'
import {s,b,block,publish,facadeTile as tile,lit} from './core.js'
import {lamp,tree,ribbon,sign,halls} from './east.js'
import {path} from './network.js'
import {crossing,westPoints,elevation,centerX} from './road.js'
const snow=0xfff2d6,rock=0xb9afa0,steel=0x344551,S=[-1,1]
export function cutRamp(z,right){
 let x=centerX(z)
 b((right+x-6)/2,-1.02,z,x-6-right,2,1.005,0x78933b)
 b((410+x+6)/2,-1.02,z,410-x-6,2,1.005,0x78933b)
}
// A continuous ribbon follows the surveyed alignment. Offset strips share the same grade.
function slab(l,h,a,k){
 let pos=[],idx=[]
 for(let i=0;i<=288;i++){
  let z=-1468-i*.5,x=centerX(z),y=elevation(x,z)
  for(let d of [l,h])pos.push(x+d,y+a,z)
  if(i)idx.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
 let mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:k,roughness:.86}))
 paving(mesh.material);mesh.receiveShadow=true;s.add(mesh)
}
import {paving,mural,fittings} from './underpass.js'
function boxJoin(){
 for(let [x,z] of [[151,-1468],[146,-1612]]){
  b(x,.021,z,11.7,.036,1.3,0x676568)
  for(let k=0;k<6;k++)b(x-4.66+k*1.84,.065,z,.87,.018,.58,snow)
 }
}
export function link(){
 slab(-6,6,.04,0x85817b);slab(-5.96,-3.88,.054,0x938e82);slab(3.88,5.96,.054,0x938e82)
 for(let k of S)slab(k*3.87-.07,k*3.87+.07,.069,snow)
 for(let i=0;i<144;i++){
  let z=-1468.5-i,x=centerX(z),y=elevation(x,z)
  if(i%4===0)b(x,y+.068,z,.097,.015,1.15,0xf6e8bd)
  if(i%4===1){
   b(x,y+.44,z,.127,.79,.127,0xc93221);b(x,y+.67,z,.14,.14,.14,snow);b(x,y+.11,z,.29,.1,.29,steel)
   block(x,z,.16,.16,.85)
  }
  for(let k of S){
   let X=x+k*6.1,H=.18+Math.min(1,Math.min(i,143-i)/28)*2.91-y*.48
   if(Math.abs(z+1540)<33)H=5.6
   tile(X,y+H/2-.19,z,.52,H+.48,1.014,.03675,0xbebbad)
   b(X,y+H+.026,z,.61,.113,1.055,steel)
   b(X-k*.25,y+.14,z,.29,.25,1.025,0x574e44)
   block(X,z,.57,1.03,6)
   if(i%4===0)b(X-k*.25,y+H*.46,z,.04,H*.95,.029,0x766e65)
  }
 }
 fittings()
 for(let k of S)for(let j=0;j<6;j++)mural(k,(j+(k>0?2:0))%6,-1495-j*18)
 for(let j=-7;j<=7;j++){
  let z=-1540+j*4.2,x=centerX(z)
  b(x,2.34,z,12.5,.46,.42,steel)
  for(let k of S){
   b(x+3.57*k,2.09,z,.48,.21,1.73,steel)
   lit(x+3.57*k,1.964,z,.35,.067,1.52,0xffdf9b,2.6)
  }
 }
 for(let k of S){
  let z=-1540+k*31.25,x=centerX(z)
  b(x,2.83,z,14.4,1.42,1.4,rock);b(x,3.41,z,14.7,.18,1.65,snow)
  for(let d of S){
   b(x+6.6*d,.39,z,1.33,5.6,1.28,rock)
   for(let j=0;j<9;j++)b(x+6.38*d,-1.65+j*.42,z+k*.69,.45,.4,.09,j%2?0xfbbb21:0x343134)
  }
  const board=document.createElement('canvas');board.width=1024;board.height=110
  const g=board.getContext('2d');g.fillStyle='#1f5651';g.fillRect(0,0,1024,110);g.fillStyle='#ffeed1';g.font='600 52px sans-serif'
  g.fillText(k===1?'二号通道     ↑   西区  ·  包玉刚图书馆':'二号通道     ↑   东区  ·  主图书馆',51,74,920)
  const t=new T.CanvasTexture(board);t.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(9.7,1.04),new T.MeshBasicMaterial({map:t}))
  m.position.set(x,2.79,z+k*.72);m.rotation.y=k>0?0:Math.PI;s.add(m)
 }
 b(-414.5,1.2,-1540,367,3.1,62,rock)
 block(-414.5,-1540,367,62,4)
 block(-37,-1540,356,62,4)
 // Separate deck and embankments, leaving the underpass void open.
 b(-100,3.2,-1540,996,1.35,62,0x575960)
 for(let k of S){
  let start=k===1?156:141,end=k===1?398:-215
  b((start+end)/2,1.2,-1540,Math.abs(end-start),3.1,62,rock)
  b(-100,4.35,-1540+k*30.4,996,1.02,.6,rock)
  b(-100,4.32,-1540+k*.7,996,.94,.57,rock)
  for(let x=-594;x<306;x+=8){
   for(let j=1;j<=4;j++)b(x,3.91,-1540+k*j*6.1,4,.04,.17,snow)
   b(x,5.72,-1540+k*30.4,.18,2.8,.18,steel)
   b(x,5.87,-1540+k*30.4,7.99,2.04,.16,0x608183)
  }
 }
 sign(141,-1451,'二号通道 ↑','S4   /   WEST CAMPUS')
 sign(137,-1662,'包玉刚图书馆 ↖','PAO LIBRARY')
 sign(-101,-1742,'思源湖 ↗','SIYUAN LAKE',Math.PI/2)
 boxJoin()
 let route=path([[146.2,-1611.95],...westPoints.slice(23,-2),[-207,-1886]])
 ribbon(route,15,.016,0xbcb399);ribbon(route,10,.046,0x64656a)
 for(let k of S)ribbon(route,.116,.059,snow,4.55*k)
 const L=route.getLength()
 for(let d=5;d<L-7;d+=5){
  let p=route.getPointAt(d/L),v=route.getTangentAt(d/L)
  tile(p.x,.065,p.z,.128,.013,2.27,Math.atan2(v.x,v.z),0xffdc86)
  if(d%10===0&&!(p.x<-49&&p.x>-86)&&p.z>-1812){
   for(let k of S){
    let x=p.x+v.z*k*9,z=p.z-v.x*k*9
    tree(x,z,7+3*Math.sin(d*.74)**2,true,d%70===0)
    block(x,z,.45,.45,6)
    if(d%30===0)lamp(x-v.z*k*2,z+v.x*k*2)
   }
  }
 }
 for(let z=-1464;z>-1613;z-=8)if(Math.abs(z+1540)>36)for(let k of S)tree(centerX(z)+k*9,z,7.8+1.6*Math.sin(z),true,z%3===0)
 for(let k of S){
  let z=-1750+k*7.3
  block(-66,z,24,.47,1.23)
  b(-66,.48,z,23,.83,.34,rock);b(-66,1.13,z,24,.148,.34,steel)
  for(let j=0;j<9;j++)b(-77+j*2.75,.59,z,.55,1.16,.56,snow)
 }
 for(let x of [13,46,79,111])for(let z of [-1636,-1705])halls(x,z,13,49,5,1)
 for(let x of [8,84])halls(x,-1814,18,87,4,2)
 for(let z of [-1696,-1810])halls(-30,z,28,63,4,0)
 halls(-112,-1687,20,41,4,2)
 for(let j=0;j<40;j++)for(let k of S)if(Math.abs(-1590-j*9+1750)>15)tree(-66+k*15,-1590-j*9,8+3*Math.cos(j),false,j%6===0)
 for(let j=0;j<135;j++){
  let x=166+35*Math.sin(j*1.37)**2,z=-1605-j*2.38
  tree(x,z,8+6*Math.cos(.47*j)**2,false,j%7===0)
 }
 for(let j=0;j<114;j++){
   let x=-91-j%6*9,z=-1777-j*.86
   tree(x,z,8+10*Math.sin(2.39*j)**2,false,j%8===0)
 }
 for(let j=0;j<166;j++){
  let d=11+j*1.5,p=route.getPointAt(d/L),v=route.getTangentAt(d/L)
  for(let k of S){
   let x=p.x+k*v.z*11,z=p.z-k*v.x*11
   b(x,.41,z,1.68,.79,1.72,j%22<17?0x6d902b:0x914324,.33)
   if(j%2===1)b(x,.863,z,.46,.235,.41,j%6===1?0xffbb44:0xffe082)
  }
 }
 publish('思源北路与二号通道',0)
}
