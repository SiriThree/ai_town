import {foodFront} from './signature.js'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {s,b,block,publish} from './core.js'
import {tree,lamp} from './east.js'
import {name} from './commons.js'
import {breeze} from './surfaces.js'
const pale=0xf2e6d1,glass=0x436478,copper=0xb06443,iron=0x32424b
export const towers=Array.from({length:10},(_,i)=>[i<5?704:936,-1150+60*(i%5),14+i%4])
export function north(){
 b(936,-1.06,-1020,410,2,617,0x7f994a)
 for(const [x,z,f] of towers){
  const h=3.16*f
  b(x,h/2,z,54,h,21,pale);block(x,z,55,22,h)
  for(const d of [-1,1]){
   b(x+d*25,h/2,z,4.6,h+.6,22,copper)
   for(let j=0;j<f;j++){
    const y=1.61+3.16*j
    b(x,y,z+10.58*d,45,2.31,.29,glass)
    b(x,y-1.19,z+11*d,46,.35,1.51,pale)
    b(x,y-.37,z+11.66*d,45,.09,.13,iron)
    for(let k=-5;k<=5;k++)b(x+4*k,y,z+d*11,.51,2.93,1.55,k%3?0xe9decb:copper)
    for(let k=-1;k<=1;k++)b(x+27*d,y,z+k*6,.16,1.98,3.35,glass)
   }
  }
  b(x,h+1.5,z,15,3,12,0xbeb098);b(x,h+.3,z,55,.6,22,pale)
  for(let j=-2;j<=2;j++)b(x+10*j,h+1.16,z+8,8,.45,3.1,0x243f59)
  b(x,3.46,z+13,14,.51,6,copper)
  for(let k=-2;k<=2;k++)b(x+k*2,1.6,z+11.93,1.92,3.2,.5,glass)
 }
 for(let i=0;i<73;i++){
  const z=-1156+i*3.5,w=Math.round(44+16*Math.sin(i*.079)+8*Math.cos(i*.21))
  for(const d of [-1,1]){
   const x=820+d*(w+1)
   b(x,.087,z,2.2,.31,3.6,0x93866b)
   if(Math.abs(z+1010)>4)block(820+d*(w/2+1.9),z,w-3.8,3.5,1)
   if(i%2===0)tree(x+5*d,z,7+3*Math.sin(i),i%10===0,i%6===0)
   if(i%4===0)lamp(x+2*d,z)
   for(let j=0;j<6;j++)b(x-d*(.88+.17*j),.23,z+j*.49-1.36,.2,.53+.35*Math.sin(i*j),.18,j%2?0x7f893b:0x8eab4a)
  }
 }
 for(let k=-1;k<=1;k+=2){
  b(820+66*k,.04,-1029,8,.085,255,0xcbbfa9)
  b(820,.045,-1010+k*3.2,142,.085,.19,iron)
  for(let j=-14;j<=14;j++){
   b(820+j*4.8,.61,-1010+3.2*k,.17,1.2,.17,iron)
   b(820+j*4.8,1.18,-1010+3.2*k,4.88,.142,.15,0x925732)
  }
 }
 for(let i=-172;i<=172;i++)b(820+i*.41,.063,-1010,.392,.115,6.42,i%3?0xbf8555:0xac7448)
 for(let j=0;j<2;j++)block(820,-1010+(j?3.18:-3.18),140,.2,1.25)
 b(820,.027,-875,319,.075,12,0x787877)
 b(548,.027,-875,272,.075,12,0x797974)
 b(820,.021,-891,7,.06,38,0xbaa790)
 for(let i=0;i<21;i++)tree(459+11*i,-886,8+i%4,false,i%3===0)
 for(const d of [-1,1])for(let i=0;i<27;i++)tree(820+d*151,-1174+11*i,10+2*Math.sin(i),false,i%4===0)
 b(820,6,-1190,91,12,29,glass);block(820,-1190,91,29,12)
 for(let i=0;i<4;i++)b(820,4*i,-1190,93,.6,31,pale)
 for(let i=-10;i<=10;i++)b(820+i*4.28,6,-1174,.43,12,1,copper)
 b(820,5,-1172,43,2,1,iron);name(820,5,-1171.45,'生活服务中心',11,1.38,0,'#fff4da')
 publish('北校区',0)
 const bank=[]
 for(let d of [1,-1])for(let j=0;j<=72;j++){
  const i=d===1?j:72-j
  bank.push(new T.Vector2(d*(45+16*Math.sin(i*.079)+8*Math.cos(i*.21)),126-i*3.5))
 }
 const lake=new Reflector(new T.ShapeGeometry(new T.Shape(bank)),{textureWidth:720,textureHeight:440,multisample:0,color:0x6597aa})
 lake.rotation.x=-Math.PI/2;lake.position.set(820,.006,-1030)
 lake.material.uniforms.wind=breeze
 lake.material.fragmentShader='uniform float wind;\n'+lake.material.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );','vec4 uv2=vUv;uv2.x+=.009*sin(uv2.y*4.+wind);uv2.y+=.006*sin(uv2.x*8.+wind*1.5);vec4 base=texture2DProj(tDiffuse,uv2);')
 s.add(lake)
}
export function seven(){
 b(316,.014,-616,108,.12,81,0xb4aa90)
 foodFront(true)
 for(let d of [-1,1])for(let i=-3;i<=3;i++)tree(316+d*35,-615+i*9,9+i,true,i===1)
 b(372,.021,-585,118,.075,9,0x8e8a81)
 for(let j=0;j<8;j++)lamp(340+j*11,-579)
 publish('七餐',0)
}
