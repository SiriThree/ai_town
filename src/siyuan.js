import {seats} from './phenology.js'
import {tagLeaf} from './botany.js'
import {portico,lakePlanting,gardenStone} from './details.js'
import * as T from 'three'
import {b as box,s,publish,block,facadeTile as tile} from './core.js'
import {tree,halls,lamp,ribbon} from './east.js'
import {willow,spire} from './hanze.js'
import {rod} from './planting.js'
import {ox,oz,shore,promenadeRoute as trail} from './road.js'
import {path} from './network.js'
const B=(x,y,z,...args)=>box(x+ox,y,z+oz,...args)
const TIL=(x,y,z,...args)=>tile(x+ox,y,z+oz,...args)
const obs=(x,z,...args)=>block(x+ox,z+oz,...args)
const S=[-1,1],brick=0xb25742,sand=0xe7d4b6,clay=0x843930,glass=0x426078,iron=0x363e47
let seed=125
const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function letters(x,y,z,txt,w,h,color){
 const cv=document.createElement('canvas');cv.width=180;cv.height=180*txt.length
 const g=cv.getContext('2d');g.fillStyle=color;g.textAlign='center';g.font='bold 157px "Kaiti SC",serif'
 for(let j=0;j<txt.length;j++)g.fillText(txt[j],90,180*j+145)
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 let plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}))
 plane.rotation.y=-Math.PI/2;plane.position.set(x+ox,y,z+oz);s.add(plane)
}
const profile=shore.getSpacedPoints(740)
function terrain(){
 // Scanline decomposition keeps the actual curved footprint and collision boundary in sync.
 for(let i=1580;i<2320;i++){
  let z=-i-.5,cuts=[-760]
  for(let j=1;j<profile.length;j++){
   let a=profile[j-1],d=profile[j]
   if((a.z>z)!==(d.z>z))cuts.push(a.x+(d.x-a.x)*(z-a.z)/(d.z-a.z))
  }
  if(i<2080)cuts.push(-78,-56)
  cuts.push(380);cuts.sort((a,b)=>a-b)
  for(let j=1;j<cuts.length;j++){
   let l=cuts[j-1],h=cuts[j],x=(h+l)/2
   if(j%2){
    if(i<1612&&x>0){
     box((l+140)/2,-1.02,z,140-l,2,1.01,0x80973a)
     box((154+h)/2,-1.02,z,h-154,2,1.01,0x80973a)
    }else box(x,-1.02,z,h-l,2,1.01,0x80973a)
   }else if(l===-78){
    if(Math.abs(z+1750)>7)block(x,z,h-l,1,.6)
    if(Math.abs(z+1750)>7)for(let X of [l,h])box(X,-.51,z,.81,1.12,1.03,0x988773,.25)
   }else{
    if(Math.abs(z-oz-40)<17){
     let d=z-oz-40,rad=Math.sqrt(Math.max(0,15*15-d*d))
     let left=ox-62-rad*.78,right=ox-62+rad*.78
     if(l<left)block((l+left)/2,z,left-l,1,.8)
     if(h>right)block((h+right)/2,z,h-right,1,.8)
     if(rad>0)box(ox-62,-.95,z,rad*1.56,1.91,1.03,0x759533)
    }else block(x,z,h-l,1,.8)
   }
  }
 }
 ribbon(trail,4.4,.025,0xa97b56)
 for(let k of S)ribbon(trail,.17,.052,0xe1bb83,k*2.03)
 let length=trail.getLength()
 for(let j=0;j<length/.53;j++){
  let p=trail.getPointAt(j*.53/length),v=trail.getTangentAt(j*.53/length)
  tile(p.x,.041,p.z,4,.018,.49,Math.atan2(v.x,v.z),j%5?0xbb8d63:0xb78359)
 }
 for(let j=0;j<740;j++){
  const p=profile[j],v=shore.getTangentAt(j/740),a=Math.atan2(v.x,v.z)
  tile(p.x,-.75,p.z,1.22,1.34,1.12,a,0x8e8271)
  tile(p.x,-.049,p.z,1.26,.16,1.04,a,0xd1bd9d)
  if(j%30<19){
   if(j%3===0)for(let m=0;m<3;m++){
    const d=1.24+.31*m,X=p.x-d*v.z+.19*m*v.x,Z=p.z+d*v.x+.19*m*v.z,H=.58+.12*Math.cos(m+j)
    box(X,H*.5,Z,.037,H,.037,0x668539)
    for(let k=0;k<9;k++){
     box(X+.125*Math.sin(k*2.4),H+.042*k,Z+.125*Math.cos(k*2.4),.136,.147,.128,0x8f90dd)
     tagLeaf(8,.69+.078*k)
    }
   }
   for(let k=0;k<5;k++){
    let d=1+r()*1.34,x=p.x-d*v.z,z=p.z+d*v.x
    box(x,.21,z,.65,.36+r()*.45,.67,k%3?0x729328:0x99b139,.42)
    if(r()<.2)box(x,.56,z,.21,.19,.23,j%4?0xffd05a:0xf48f89)
   }
   if(j%60<13)for(let k=0;k<14;k++){
    let d=.5+r()*2,H=.5+r()*1.24,x=p.x+v.z*d+r()*.51,z=p.z-v.x*d+r()*.51
    box(x,-1.22+H/2,z,.081,H,.082,k%2?0x708a28:0x959638,.28)
    if(k%6===0)box(x,H-1.15,z,.109,.35,.095,0xc89953)
   }
  }
 }
 for(let i=0;i<66;i++){
  let p=trail.getPointAt(i/66),v=trail.getTangentAt(i/66),x=p.x-7*v.z,z=p.z+7*v.x
  if(x>ox+48&&x<ox+95&&z>oz-7||x<ox-84&&z>oz-20&&z<oz+38)continue
  if(i%5===0)willow(x,z-(i===55?5.25:0),7+r()*3)
  else if(i%4===0)spire(x,z,10+6*r(),i%8===0)
  else tree(x,z,7+7*r(),true,i%9===0)
  if(i%3===0){
   lamp(p.x-v.z*2.95,p.z+v.x*2.95)
   let a=Math.atan2(v.x,v.z)
   seats.push([p.x-3.22*v.z+v.x*2.5,p.z+3.22*v.x+v.z*2.5,a-Math.PI/2])
   tile(p.x-3.22*v.z+v.x*2.5,.53,p.z+3.22*v.x+v.z*2.5,.78,.14,2.4,a,0x9a5735)
   for(let k of S)tile(p.x-3.22*v.z+v.x*(2.5+k*.87),.26,p.z+3.22*v.x+v.z*(2.5+k*.87),.73,.53,.15,a,iron)
  }
 }
 publish('思源湖环岸',1)
}
function pao(){
 // Pao Library. Recessed glass lobby, cantilevered reading room, drum and lower east link.
 function band(x,y,z,n,p=3.85,H=2.66){
  for(let i=0;i<n;i++){
   let Z=z+(i-(n-1)*.5)*p
   B(x,y,Z,.35,H,p-.18,glass)
   for(let j=-2;j<=2;j++)B(x-.217,y,Z+j*(p-.24)/4,.126,H,.065,iron)
   B(x-.224,y+.78,Z,.126,.108,p-.19,iron)
   B(x-.09,y,Z+p/2,.51,H+.44,.36,brick)
   B(x-.126,y-H/2,Z,.41,.125,p-.07,sand)
  }
 }
 for(let i=0;i<41;i++){
  const z=13+i*1.46
  B(104.42,18.91,z,.56,5.91,.083,clay)
  for(let j=0;j<4;j++)B(104.36,20.42+j*.28,z,.51,.085,1.48,sand)
 }
 for(let k=0;k<19;k++)B(109.37,3.08+k*.53,65.9,1.29,.028,4.61,clay)
 B(143,13,43,33,26,81,brick);obs(143,43,33,81)
 B(144,27,48,19,3,39,clay)
 B(143,29.4,54,12,3,17,brick)
 for(let k=0;k<4;k++)B(143+k*1.6,32,54,.12,5+r()*4,.12,iron)
 for(let j=0;j<5;j++)band(126.4,3.8+j*4.54,43,20)
 for(let [z,w,x] of [[15,23,111],[73,18,110]]){
  B((x+127)/2,12.6,z,127-x,25.2,w,brick);obs((x+127)/2,z,127-x,w)
  for(let j=0;j<5;j++)for(let k=-2;k<=2;k++)B(x-.1,3.9+j*4.5,z+k*2.48,.41,1.65,.96,glass)
 }
 B(116.3,18.85,42,22.8,5.8,61,brick);band(104.73,18.86,42,15,4,2.97)
 B(119.4,24.66,43,14,2.4,66,brick)
 B(111.96,25.85,43,1.36,.25,66,0xd28260)
 for(let z=14;z<=72;z+=5.8)B(114.7,22.8,z,.8,3.1,.8,0xce7961)
 for(let z of [30,44,58]){
  for(let k=0;k<6;k++)TIL(110,8.84,z,1.58,15.1,.44,k*Math.PI/6,0xc06b52)
  B(110,1.79,z,1.9,1.17,1.9,clay);obs(110,z,1.5,1.5)
 }
 B(124.2,8.62,45,1.22,14.5,37,glass)
 for(let k=0;k<=22;k++)B(123.5,8.63,26.5+1.68*k,.21,14.55,.135,iron)
 for(let j=0;j<7;j++)B(123.46,1.6+2.32*j,45,.26,.13,37,iron)
 for(let k=0;k<15;k++)B(115,15.86,25.4+k*2.69,20,.19,.16,clay)

 B(116, .76,45,21,1.56,38,sand);obs(111,43,21,36)
 B(109.7,9.5,65.9,1.1,12,4.37,0xc1745a)
 letters(109.06,9.64,65.9,'包玉刚图书馆',1.47,9.32,'#ffdfa3')
 for(let j=0;j<30;j++){
  let a=-2.15+j*.112,u=Math.cos(a),v=Math.sin(a)
  let at=(rad,y,w,h,d,k)=>TIL(123-u*rad,y,13+v*rad,w,h,d,a,k)
  at(11,11.7,8.8,23.4,1.88,brick)
  for(let y of [5,10,15,20]){
   at(15.44,y,.26,2.41,1.77,glass)
   at(15.64,y,.16,2.49,.084,iron)
   at(15.64,y+.57,.16,.092,1.82,iron)
  }
  at(15.53,23.36,.64,.25,1.91,sand)
 }
 for(let z of [95,123]){
  let x=z===95?105:101
  B(x,8.7,z,19,14,29,brick);obs(x,z,19,29)
  for(let j=0;j<3;j++)band(x-9.62,4.6+j*4.38,z,8,3.45,2.05)
  B(x,15.84,z,19.6,.51,29.4,clay)
  for(let k of S)B(x-6,1,z+k*11,.97,2,.97,brick)
 }
 B(85,.026,42,47,.075,60,0xd7bc9c)
 for(let i=0;i<22;i++)B(85,.059,13+i*2.75,45,.009,.052,0xab8c72)
 for(let k of S)for(let i=0;i<5;i++){
  let x=73+6.55*i,z=43+24*k
  B(x,.46,z,5.75,.87,6,clay)
  B(x,1.41,z,5.5,1.24,5.76,0x648324,.32)
  if(i%2===0)tree(x+ox,z+oz,6.4+r()*2,true,false)
 }
 // Monument in the forecourt.
 for(let k=0;k<4;k++)B(84,.14+.22*k,51,6-k,.26,6-k,0xaa8571)
 B(84,2.29,51,2.21,3.14,2.12,0x98604c);obs(84,51,5,5)
 letters(82.875,2.32,51,'饮水思源',.61,2.59,'#ffdd82')
 for(let k=0;k<32;k++){
  let a=k*Math.PI/16
  B(84,5+1.32*Math.sin(a),51+1.32*Math.cos(a),.31,.29,.29,0x4c4142)
 }
 for(let i=0;i<20;i++){
  let a=i*Math.PI/10
  B(84,5+1.52*Math.sin(a),51+1.52*Math.cos(a),.32,.183,.183,0x564540)
 }
 for(let [y,w,h] of [[4.32,1.12,.13],[4.49,.69,.2],[4.78,.42,.43],[5.08,.79,.18],[5.29,1.49,.24],[5.48,1.62,.12]])B(84,y,51,.38,h,w,0x6d5335)
 for(let j=0;j<3;j++)B(84,5.61+j*.091,51,.32,.12,.92-j*.22,0x946d45)
 for(let j=0;j<5;j++){
  let z=40+j*2.34
  B(122.91,3.29,z,.45,3.52,2.31,0x263a50)
  B(122.62,3.28,z,.16,3.27,1.98,0x618290)
  B(122.48,3.25,z,.108,1,.076,sand)
 }
 B(120.43,5.34,44.65,5.67,.38,14.22,clay)
 for(let j=0;j<15;j++)B(120.52,5.09,38.16+j*.93,5.4,.11,.11,iron)
 for(let j=0;j<14;j++)B(113+j*.87,15.817,44, .75,.11,34.5,0xdabb97)
 for(let j=0;j<9;j++){
  let z=13.8+j*1.36
  B(113,24.55,z,.15,.89,.36,iron)
 }
 for(let j=0;j<41;j++){
  const z=3+j*2.6
  B(161,7.62,z,14,15,2.6,brick,.22)
 }
 for(let j=0;j<26;j++)tree(ox+116+r()*7,oz-106+j*3.84,8+r()*11,false,j%7===0)
 for(let j=0;j<125;j++){
   let x=ox-110+r()*228,z=oz-106-r()*57
   tree(x,z,8+r()*11,false,j%12===0)
 }

 // Semicircular gallery on the west bank.
 for(let j=0;j<32;j++){
  let a=-1.44+j*.059,x=60+25*Math.cos(a),z=-53+25*Math.sin(a)
  TIL(x,3.2,z,12,6.4,2,a,0xe8e2d5)
  TIL(x,6.54,z,14,.45,2,a,sand)
  TIL(x-6.06*Math.cos(a),3.3,z-6.06*Math.sin(a),.3,4.57,1.36,a,glass)
 }
 publish('包玉刚图书馆',0)
}
function south(){
 // Lakeside stone and circular paving, kept separate from the bronze memorial.
 for(let j=0;j<66;j++){
  let t=j*Math.PI/33
  TIL(-25,.064,-63,15.5,.043,.78,t,sand)
  for(let d of [3.71,5.45,7.54])TIL(-25+d*Math.cos(t),.094,-63+d*Math.sin(t),.42,.027,.81,-t,0x76746d)
 }
 gardenStone()
 letters(-26.292,1.7,-63,'思源湖',.5,1.71,'#af241b');obs(-25,-63,2.54,2.54)
 for(let i=0;i<149;i++){
  let t=i*2.4,d=1.2+1.91*r(),x=-25+d*Math.cos(t),z=-63+d*Math.sin(t)
  B(x,.19,z,.29,.24+r()*.22,.29,0x7c9e24,.39)
  if(i%2)B(x,.4,z,.12,.12,.12,i%4===1?0xe74173:0xffb999)
 }
 // Light bridge to the island and a compact six-sided pavilion.
 B(-62,-.39,59,3.3,.87,20,sand)
 for(let k of S)for(let i=0;i<10;i++){
  B(-62+k*1.5,.55,51+i*1.75,.14,1.05,.14,0x865130)
  B(-62+k*1.5,.99,51+i*1.75,.14,.13,1.8,0x784435)
 }
 for(let i=0;i<6;i++){
  let a=i*Math.PI/3
  B(-62+3.13*Math.cos(a),1.94,40+3.13*Math.sin(a),.33,3.91,.33,0x9f3e21)
  for(let j=0;j<12;j++){
   let q=j/12,D=4.8-4.32*q
   TIL(-62+D*.51*Math.cos(a),3.86+2.6*q*q,40+D*.51*Math.sin(a),D,.28,D*1.07,-a,0x364254)
  }
  if(i!==1&&i!==3&&i!==4)tree(ox-62+8*Math.cos(a),oz+40+10*Math.sin(a),7+r()*4,true,i===4)
 }
 B(-62,6.21,40,.49,1.62,.49,0xb98e4b)
 for(let i=0;i<335;i++){
  let x=r()*372-193,z=r()*396-185
  if(z>64&&x<68||x< -108&&z> -144)continue
  if(x> -145&&x<165&&z> -106&&z<145||x> -130&&z>142||x>167||x<-108&&z>-20&&z<50)continue
  tree(ox+x,oz+z,7+r()*15,false,i%11===0)
 }
 for(let j=0;j<13;j++)spire(ox+98+j*2,oz-8-j*2,14+j%4,false)
 for(let i=0;i<1250;i++){
  let [x,z]=[[-55,24],[34,55],[6,-75],[-66,-39],[-75,54]][i%5]
  let q=i*2.4,d=10*r(),w=.32+r()*.67,X=x+d*Math.sin(q),Z=z+.63*d*Math.cos(q)
  TIL(X,-1.125+r()*.05,Z,w,.07,w*.84,q,i%3?0x609343:0x95b643)
  if(i%17===0)for(let j=0;j<7;j++)B(X+.15*Math.sin(j),-.97+r()*.22,Z+.15*Math.cos(j),.146,.18,.137,j%2?0xe990ab:0xffdbca)
 }
 publish('仰思坪与燕云亭',1)
}
let jets,mist,birds=[]
function fauna(){
 // Parabolic droplet trajectories. Each nozzle has its own phase.
 jets=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xcbeefa,transparent:true,opacity:.41,depthWrite:false}),2600)
 jets.frustumCulled=false;s.add(jets)
 const cloud=new T.BufferGeometry()
 cloud.setAttribute('position',new T.BufferAttribute(new Float32Array(1650*3),3))
 mist=new T.Points(cloud,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(380./max(1.,-p.z),1.5,16.);}`,
  fragmentShader:`void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.72,.86,1.,.16*(1.-smoothstep(.01,.5,d)));}`
 }))
 mist.frustumCulled=false;s.add(mist)
 for(let i=0;i<7;i++){
  const group=new T.Group()
  for(let [x,y,z,w,h,d,k] of [[0,0,0,.54,.29,.31,0xf3ebd9],[.2,.19,0,.23,.25,.22,0x315849],[.35,.18,0,.135,.07,.144,0xfaa52b],[-.26,.102,0,.21,.114,.17,0x494641]]){
   let m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:k}));m.position.set(x,y,z);group.add(m)
  }
  s.add(group);birds.push(group)
 }
}
const m=new T.Matrix4()
let active=true
export function animateLake(t,minutes,p){
 if(!jets)return
 const visible=p.z<-1680&&p.x< -60
 if(visible!==active){active=visible;birds.forEach(v=>v.visible=visible)}
 mist.visible=jets.visible=visible&&minutes>=390&&minutes<1270
 if(!visible)return
 birds.forEach((o,i)=>{
  let a=t*.09-i*.094
  o.position.set(ox-31+9*Math.sin(a)-i*.65,-1.07+.045*Math.sin(2.5*t+i),oz-13+7*Math.cos(a)+i*.27);o.rotation.y=a
 })
 if(!jets.visible)return
 const drop=mist.geometry.attributes.position
 for(let i=0;i<drop.count;i++){
  const q=(i*.618033+t*(.32+.15*Math.sin(i)))%1,a=i*2.4,d=.13+q*(1.5+1.12*Math.sin(i*.765)),h=7.85+1.61*Math.sin(i)+.35*Math.sin(t)
  drop.setXYZ(i,ox+4+d*Math.cos(a)+q*.81,-1.17+h*(1-q*q),oz-12+d*Math.sin(a)+1.42*q)
 }
 drop.needsUpdate=true
 for(let i=0;i<2600;i++){
  const f=i<1390,q=(i*.61803+t*(f?.36:.54))%1,a=f?i*2.4:(i%6)*Math.PI/3+.032*Math.sin(i),h=(f?9.9:4.1)*(.9+.09*Math.sin(i)+.065*Math.sin(t*1.22)),d=f?.14+.18*Math.sin(i*.31)+q*q*(1.72+1.57*Math.cos(i*.42)):q*8.9+.15*Math.sin(i),w=.032+.089*(1-q)
  m.makeScale(w,.083+Math.abs(q-.5)*.39,w).setPosition(ox+4+d*Math.cos(a),-1.19+h*4*q*(1-q),oz-12+d*Math.sin(a)+.94*q*q)
  jets.setMatrixAt(i,m)
 }
 jets.instanceMatrix.needsUpdate=true
}
export function siyuan(){terrain();pao();south();portico();lakePlanting();fauna()}
