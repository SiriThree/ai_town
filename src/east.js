import {paths18,nearLane} from './links18.js'
import {grove} from './botany.js'
import {branch,lace,shoreGarden,rug} from './planting.js'
import * as T from 'three'
import {s,b,a,block,publish,facadeTile as tile,stone} from './core.js'
import {banks,ring,course,length,path,bridges} from './network.js'
let seed=452
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const twigs=[]
const ink=0x223846,curb=0xc7bfab,road=0x62616a
function line(x,z,X,Z,w,y,h,k){
 const dx=X-x,dz=Z-z
 tile((X+x)/2,y,(Z+z)/2,w,h,Math.hypot(dx,dz)+.023,Math.atan2(dx,dz),k)
}
// Smooth continuous road ribbons use shared edges at each bend.
export function ribbon(curve,width,y,k,offset=0){
 const n=Math.ceil(curve.getLength()/1.8),vertices=[],idx=[]
 for(let i=0;i<=n;i++){
  const p=curve.getPointAt(i/n),d=curve.getTangentAt(i/n)
  for(let q of [offset-width*.5,offset+width*.5])vertices.push(p.x+d.z*q,y,p.z-d.x*q)
  if(i)idx.push(i*2-2,i*2,i*2+1,i*2-2,i*2+1,i*2-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(idx);g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:k,roughness:.89,side:T.DoubleSide}))
 m.receiveShadow=true;s.add(m)
}
const obstacle=new Set()
const key=(x,z)=>Math.round(x/2)+1000*Math.round(z/2)
function reserve(x,z,r){
 for(let i=-r;i<=r;i+=1.75)for(let j=-r;j<=r;j+=1.75)obstacle.add(key(x+i,z+j))
}
function avenue(curve,width,h){
 const L=curve.getLength()
 ribbon(curve,width+5,h-.013,0xbab097)
 ribbon(curve,width,h,road)
 for(let i=0;i<L-6;i+=6){
  let p=curve.getPointAt(i/L),dir=curve.getTangentAt(i/L)
  for(let m of sides){
   let X=p.x+dir.z*m*(width/2+.2),Z=p.z-dir.x*m*(width/2+.2)
   line(X,Z,X+dir.x*5.93,Z+dir.z*5.93,.21,h+.015,.024,curb)
  }
 }
 for(let sign of [-1,1]){
  ribbon(curve,.16,h+.004,0xf9e7bc,sign*(width/2-.36))
  ribbon(curve,.25,h+.006,0xe1c8ac,sign*width*.5)
 }
 for(let d=0;d<L-4;d+=6){
  const p=curve.getPointAt(d/L),q=curve.getPointAt((d+2.7)/L)
  line(p.x,p.z,q.x,q.z,.124,h+.01,.01,0xf8d780);reserve(p.x,p.z,width*.5+5)
 }
}
import {register} from './lanterns.js'
export function lamp(x,z){
 register(x,z)
 b(x,2.45,z,.127,4.9,.127,ink)
 b(x,.37,z,.31,.74,.31,ink)
 b(x,4.88,z,.61,.16,.61,ink)
 b(x,4.53,z,.39,.53,.39,0xffe3a1)
 b(x,4.27,z,.49,.09,.49,ink)
}
export function sign(x,z,label,sub,angle=0){
 const c=document.createElement('canvas');c.width=768;c.height=252
 const g=c.getContext('2d');g.fillStyle='#153849';g.fillRect(0,0,768,252)
 g.fillStyle='#e5bc76';g.fillRect(0,0,16,252);g.fillStyle='#fff4de'
 g.font='600 79px sans-serif';g.fillText(label,54,117)
 g.font='36px sans-serif';g.fillStyle='#f6d59a';g.fillText(sub,59,196)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const m=new T.Mesh(new T.PlaneGeometry(3.7,1.21),new T.MeshBasicMaterial({map:tex}))
 m.position.set(x+Math.sin(angle)*.084,2.1,z+Math.cos(angle)*.084);m.rotation.y=angle;s.add(m)
 tile(x,2.1,z,3.75,1.26,.14,angle,ink)
 for(let i of [-1,1])b(x+i*1.45*Math.cos(angle),.79,z-i*1.45*Math.sin(angle),.115,1.59,.115,ink)
 block(x,z,Math.abs(Math.cos(angle))*3.6+.15,Math.abs(Math.sin(angle))*3.6+.15,2.8)
}
const sides=[-1,1]
function bridge(z,start,end,w){
 const L=end-start,cx=(start+end)/2
 b(cx,-.31,z,L,.67,w,0xada18c)
 for(let i=start;i<end;i+=1.5)b(i+.75,.028,z,1.493,.021,w-.12,0xbdb5a6,.14)
 for(let d of sides){
  const edge=z+d*w*.5
  block(cx,edge,L,.26,1.32)
  b(cx,.143,edge,L,.23,.49,curb)
  b(cx,1.15,edge,L,.127,.205,0xe5d9bf)
  b(cx,.5,edge,L,.065,.101,ink)
  b(cx,-.22,edge,L,.36,.33,0x6d503f)
  const n=Math.round(L/2.8)
  for(let i=0;i<=n;i++){
   let x=start+L*i/n
   b(x,.645,edge,.29,1.29,.31,stone)
   b(x,.27,edge,.43,.36,.46,0xae9e89)
   b(x,1.2,edge,.38,.12,.39,0xd1bd9b)
   b(x,1.425,edge,.18,.134,.19,stone)
   b(x,.822,edge+d*.163,.128,.43,.027,0xa09079)
   if(i<n){
     b(x+L/n*.5,1.044,edge,L/n,.083,.17,0xae9579)
     for(let j=1;j<7;j++)b(x+j*L/n/7,.63,edge,.129,.106,.134,0xd0b38b)
   }
   b(x,1.32,edge,.31,.095,.34,0xf8ebcd)
   if(i%4===0){
    b(x,-.85,z,.81,1.59,w+.46,0x887861)
    b(x,-.61,edge,2.49,.34,.68,0xada694)
    b(x,-.85,edge,1.62,.22,.59,0x888272)
    b(x,1.52,edge,.217,.323,.22,0xffe3a1)
    b(x,1.73,edge,.34,.084,.34,ink)
   }
   if(i<n)for(let j=1;j<7;j++)b(x+j*L/n/7,.681,edge,.087,.87,.094,0x4b5652)
  }
 }
}
export function halls(x,z,width,span,stories,variant=0){
 const floor=4.05,height=floor*stories,brick=[0xad583a,0xa65942,0xd5ccb5,0xa4432c][variant%4]
 const granite=0xe4d8bf
 reserve(x,z,Math.max(width,span)/2+2)
 block(x,z,width+.8,span+.8,height+1)
 b(x,height/2,z,width,height,span,brick)
 b(x,.59,z,width+.65,1.18,span+.65,0x877c70)
 for(let turn=0;turn<4;turn++){
  let theta=turn*Math.PI*.5,front=(turn%2?width:span)/2,W=turn%2?span:width
  const add=(u,y,v,w,h,d,col)=>tile(x+u*Math.cos(theta)+(front+v)*Math.sin(theta),y,z-u*Math.sin(theta)+(front+v)*Math.cos(theta),w,h,d,theta,col)
  const bays=Math.max(3,Math.round((W-3)/3.65)),step=(W-3)/bays
  for(let i=0;i<bays;i++){
   let u=-W/2+1.5+(i+.5)*step
   for(let f=0;f<stories;f++){
    const y=f*floor+2.32
    add(u,y,.018,step*.79,2.4,.17,ink)
    add(u,y,.122,step*.73,2.24,.06,rnd()<.19?0x567880:0x315569)
    add(u,y+.51,.176,step*.75,.062,.084,0x968875)
    for(let m of sides){
     add(u+m*step*.375,y,.163,.075,2.37,.19,0xd0c7b3)
     add(u+m*step*.178,y,.17,.038,2.29,.092,0x938d80)
    }
    if(i%5===1||i%5===2)add(u,y+.98,.185,step*.715,.19,.069,0x9ba6a3)
    add(u,y,.17,.084,2.29,.11,0xb9bcb7)
    add(u,y-1.22,.17,step*.86,.13,.55,granite)
    if(variant===2||i%4===0)add(u,y+1.28,.21,step*.92,.16,.86,granite)
   }
   if(i%6===0){
    add(u-step*.5+.31,height/2,.29,.09,height,.125,0x62584b)
    for(let f=0;f<stories;f++)add(u-step*.5+.31,f*floor+.6,.29,.14,.089,.174,granite)
   }
   if(i%3===0)add(u-step*.5,height/2,.21,.4,height,.48,granite)
  }
  for(let f=1;f<=stories;f++)add(0,f*floor-.05,.064,W+.21,.19,.39,granite)
  add(0,height+.38,0,W+.92,.62,.46,brick)
  add(0,height+.77,0,W+1.08,.13,.68,granite)
  if(turn===0||turn===1){
   add(0,1.76,.36,6.35,3.53,.32,ink)
   for(let i=-2;i<=2;i++)add(i*1.21,1.7,.56,1.096,3.23,.11,0x476a77)
   add(0,3.73,1.73,9,.4,3.84,granite)
   add(0,3.97,1.8,9.34,.14,4.12,ink)
   for(let j=-6;j<=6;j++)add(j*.675,3.49,1.79,.083,.14,3.64,0x74533f)
   for(let j=-2;j<=2;j++)add(j*1.21+.39,1.42,.656,.055,.59,.074,0xeeba6e)
   for(let d of sides)add(d*3.91,1.79,3,.46,3.58,.46,curb)
   for(let j=0;j<3;j++)add(0,.31-j*.113,2+j*.33,9+j*.67,.61-j*.226,4+j*.65,curb)
  }
 }
 b(x,height+.09,z,width,.16,span,0xb0aba1)
 for(let j=-width*.5+2;j<width*.5-1;j+=3.5)b(x+j,height+.176,z,.045,.019,span-.6,0x77716c)
 for(let j=-span*.5+2;j<span*.5-1;j+=3.5)b(x,height+.176,z+j,width-.6,.018,.043,0x878179)
 if(width>35){
  for(let m of sides){
   b(x,height+.38,z+m*span*.28,width*.76,.23,.3,0x928778)
   for(let j=-width*.36;j<width*.37;j+=4)b(x+j,height+.265,z+m*span*.28,.23,.21,.6,0x665e59)
   for(let j=0;j<5;j++){
    let X=x+(j-2)*2.3,Z=z+m*2.03
    b(X,height+.5,Z,1.8,.65,1.64,0x857e73)
    b(X,height+.875,Z,1.92,.12,1.78,0xd6c9b2)
    for(let k=-3;k<=3;k++)b(X+k*.19,height+.956,Z,.124,.057,1.21,0x404545)
   }
  }
 }
 for(let k of sides){
  b(x+width*.28*k,height+.95,z,5,1.71,6,curb)
  b(x+width*.28*k,height+1.89,z,5.3,.19,6.3,granite)
  for(let i=0;i<5;i++)b(x+width*.28*k,height+.53+.23*i,z+3.04,3.7,.128,.12,ink)
 }
}
export function tree(x,z,h=9,rich=false,gold=false){
 if(nearLane(x,z,.6)||Math.abs(x+306)<23&&Math.abs(z+1079)<9||Math.abs(x-277)<11&&Math.abs(z+2099)<13)return
 if(x< -165&&Math.abs(z-1)<3||Math.abs(x+264)<5&&z> -185&&z< -110||Math.abs(x+286)<6&&z> -109&&z<6)return
 if(x< -173&&x> -406&&z< -11&&z> -82||x< -206&&x> -325&&z> -277&&z< -179||x> -554&&x< -431&&z< -561&&z> -630||x>125&&x<190&&z> -2050&&z< -1980)return
 if(Math.abs(x+170)<46&&z> -1029&&z< -963||Math.abs(x+173)<42&&z> -933&&z< -873)return
 if(Math.abs(x+160)<11&&z> -718&&z< -636||Math.abs(x+262)<13&&z< -1214&&z> -1261)return
 if(x< -353&&z< -302&&z> -459&&!rich)return
 if(x>-350&&x<130&&z>-695)block(x,z,.48,.48,h*.56)
 grove(x,z,h,rich,gold,twigs)
}
export function east(){
 for(let d=0;d<length;d+=2){
  let p=course.getPointAt(d/length);reserve(p.x,p.z,3.2)
 }
 b(-105,-3.08,-496,1240,2.2,822,0x566a30)
 for(let i=146;i<821;i++){
  const z=-i-.5,[l,r]=banks(z)
  b((l-620)*.5,-1.02,z,l+620,2,1.01,0x7a9a3c)
  b((r+410)*.5,-1.02,z,410-r,2,1.01,0x7a9a3c)
  const cross=bridges.some(v=>Math.abs(v-z)<4.4)||Math.abs(z+269)<8||Math.abs(z+671)<8
  if(!cross)block((l+r)*.5,z,r-l,1,1)
  for(let m of sides){
   let x=m===1?r:l
   b(x+m*.29,-.68,z,.86,1.3,1.025,0x90836b,.21)
   if(cross)continue
   b(x+m*.4,.026,z,.86,.136,1.023,0xd1bea1,.17)
   for(let j=0;j<4;j++){
    let h=.23+rnd()*.72
    b(x+m*(.86+rnd()*1.35),h*.37,z+rnd()-.5,.41,h*.78,.43,j===0&&i%19<8?0x69922e:0x52752b,.49)
   }
   if(i%2===0&&i%23<15){
    const X=x-m*(1+rnd()*2.6)
    b(X,-1.146,z,.64,.074,.54,0x899532,.32)
    if(i%6===0)b(X,-.985,z,.22,.262,.22,0xff9cb1)
   }
  }
 }
 const spine=path([[0,-111],[0,-131],[-4,-195],[-5,-267],[-5,-485],[-5,-821]])
 avenue(spine,12,.022)
 avenue(ring,11,.031)
 const walk=path([[-50,-136],[-48,-195],[-49,-290],[-68,-339],[-124,-385],[-176,-431],[-191,-481],[-181,-527],[-139,-594],[-94,-642]])
 ribbon(walk,4,.008,0xdec197)
 for(let z of bridges){
  bridge(z,-188,-47,8.5)
  b(-25,.013,z,40,.037,8.5,0xd2bfa1)
  b(-200,.013,z,27,.037,8.5,0xd2bfa1)
 }
 // Keep a clear tread between water collision rows.
 for(let z of [-269,-671]){
  b(-35,-.3,z,68,.62,16,road)
  for(let d of sides){
   b(-31,.37,z+d*7.95,38,.64,.28,curb)
   b(-31,.86,z+d*7.95,38,.16,.29,stone)
   block(-31,z+d*7.95,38,.31,1)
  }
 }
 
 const lawn=path([[-183,-485],[-211,-485],[-284,-478],[-365,-478],[-470,-478]])
 ribbon(lawn,12,.023,0xc5a882)
 for(let side of sides)ribbon(lawn,.24,.03,stone,5.4*side)
 b(-27,.008,-485,45,.042,34,0xd5c2ae)
 b(-201,.009,-485,36,.041,32,0xd6c0a3)
 for(let x of [-5,-197,-345])for(let m of sides){
   for(let j=0;j<11;j++)b(x-5+j,.041,-485+m*18,.48,.018,4,0xf5e8cf)
 }
 for(let x of [-5])for(let z of [-269,-671])for(let m of sides)for(let j=0;j<11;j++)b(x-5+j,.048,z+m*11,.49,.018,4.5,stone)
 sign(4,-166,'宣怀大道 ↑','XUANHUAI AVENUE')
 sign(4,-436,'← 东区双桥','TWIN BRIDGES')
 sign(-189,-464,'大草坪 ↑','CAMPUS LAWN',Math.PI/2)
 sign(-33,-468,'← 紫气东来门','EAST GATE',-Math.PI/2)
 sign(-338,-508,'大草坪','CAMPUS LAWN',Math.PI/2)
 for(let z=-154;z>-713;z-=22)if(Math.abs(z+485)>22&&Math.abs(z+269)>12&&Math.abs(z+671)>13)lamp(5,z)
 for(let x=-215;x>-337;x-=21)for(let m of sides)lamp(x,-482+m*12)
 publish('双桥与环路',0)
 // The riverfront group is based on aerial massing, not surveyed elevations.
 halls(-111,-156,103,19,5)
 halls(-111,-207,104,19,5,1)
 halls(-154,-182,20,32,5)
 halls(-111,-240,91,12,4,2)
 halls(54,-176,45,17,4,2)
 halls(62,-227,61,22,4,1)
 halls(99,-183,17,67,5,0)
 halls(52,-321,47,17,4,3)
 halls(120,-285,47,32,4,1)
 halls(181,-413,32,91,5,2)
 halls(137,-705,83,22,5,2)

 halls(-327,-641,70,22,5,0)

 publish('东区楼群',0)
 // Rows of plane trees and park lamps follow the actual splines.
 for(let i=0;i<ring.getLength();i+=9.2){
  const p=ring.getPointAt(i/ring.getLength()),v=ring.getTangentAt(i/ring.getLength())
  for(let m of sides){
   const x=p.x+v.z*10*m,z=p.z-v.x*10*m
   if(Math.abs(x+5)<15||Math.abs(z+480)<14||x<-12&&x>-60&&z>-680||Math.abs(z+269)<14&&x>-65)continue
   tree(x,z,7+rnd()*4,i%41<13,rnd()<.19)
  }
 }
 for(let i=148;i<773;i+=8.3){
  let z=-i
  if(Math.abs(z+485)<24||Math.abs(z+269)<13||Math.abs(z+671)<13)continue
  for(let x of [6,-14])tree(x,z,9+rnd()*4,true,rnd()<.24)
 }
 for(let i=0;i<walk.getLength();i+=10){
  const p=walk.getPointAt(i/walk.getLength())
  if(Math.abs(p.z+485)>27&&Math.abs(p.z+269)>14)tree(p.x-4,p.z,6.9+rnd()*4,true,rnd()<.23)
 }
 for(let j=0;j<1250;j++){
  let x=-490+710*rnd(),z=-780+rnd()*625
  if(x< -34&&x> -286&&z< -694)continue
  const [l,r]=banks(z)
  if((x>l-6&&x<r+8)||obstacle.has(key(x,z))||Math.abs(x+5)<18||Math.abs(z+482)<17||Math.abs(z+691)<8)continue
  if(x<-180&&x>-331&&z<-336&&z>-616&&rnd()<.93)continue
  if(x<-45&&x>-180&&z>-280)continue
  tree(x,z,6+rnd()*10,false,rnd()<.115)
 }
 // Rich planting at the bridgeheads, narrow-frond willows on the outer bends.
 for(let z of [-564,-541,-514,-454,-424,-397,-371,-347,-316,-591,-612]){
  let x=banks(z)[0]-3.45
  tree(x,z,10.5,true,false)
  for(let j=0;j<34;j++){
   let a=2.4*j,r=3.3+1.27*Math.cos(j*8),y=6.9+2*Math.sin(j),len=y*(.39+.44*Math.sin(j*7)**2)
   for(let k=0;k<4;k++)b(x+(r+.23*k)*Math.cos(a),y-(k+.5)*len/4,z+(r+.23*k)*Math.sin(a),.18,len/4+.04,.188,k===3?0x7d9824:0xabbd38,.36)
  }
 }
 for(let m of sides){
  for(let j=0;j<11;j++){
   let x=-216-j*11,z=-480+m*(23+3*Math.cos(j*2.7))
   tree(x,z,8+rnd()*5,true,j%4===1)
   for(let q=0;q<44;q++){
    const t=q*2.4,r=1+.23*Math.sqrt(q)
    b(x+r*Math.cos(t),.31+.34*rnd(),z+r*Math.sin(t),.63,.72,.68,q%6?0x6a982e:0xf58f4c,.41)
   }
  }
  for(let j=0;j<7;j++){
   const z=-485+m*(23+j*9)
   if(-40+j*4.7>banks(z)[1]+2&&-40+j*4.7<-12)tree(-40+j*4.7,z,7+rnd()*4,true,j%3===0)
  }
 }
 for(let j=0;j<19;j++){
   let x=22+rnd()*13,z=-246-j*12.7
   tree(x,z,10+rnd()*3,true,j%6===0)
 }
 for(let j=0;j<440;j++){
  let x=30+rnd()*203,z=-350-rnd()*310
  if(obstacle.has(key(x,z))||Math.abs(x-170)<15)continue
  tree(x,z,7+rnd()*10,false,rnd()<.1)
 }
 for(let j=0;j<210;j++){
  let x=-460+rnd()*117,z=-706+rnd()*370
  if(obstacle.has(key(x,z))||Math.abs(z+480)<17||Math.abs(x+347)<17)continue
  tree(x,z,9+rnd()*9,false,rnd()<.17)
 }
 for(let k=0;k<5;k++){
  let x=-227-k*19,z=-480+(k%2?1:-1)*(41+k*3)
  b(x,.039,z,3.48,.034,2.2,k%2?0x9c392b:0x1c7073)
  for(let i=0;i<14;i++)b(x-1.6+i*.24,.058,z,.063,.014,2.19,stone)
  for(let j=0;j<5;j++)b(x,.058,z-.92+j*.46,3.46,.017,.092,stone)
  b(x+.92,.22,z+.37,.61,.32,.43,0xb78340)
  for(let j=0;j<3;j++)b(x+.76+j*.17,.42,z+.37,.135,.104,.14,0xc64421)
  for(let m of sides){
   const X=x-.54+m*.51
   b(X,.244,z,.42,.45,.29,m<0?0x274572:0xc57536)
   b(X,.605,z,.29,.308,.28,0xe9b47f)
   b(X,.75,z,.327,.157,.32,0x332521)
   b(X,.646,z-.147,.337,.215,.084,0x372222)
   b(X,.829,z,.254,.063,.243,0x463029)
   if(m===1)b(X,.679,z-.264,.137,.27,.133,0x392722)
   b(X,.432,z-.148,.34,.116,.072,m<0?0x4c7495:0xebbc73)
   b(X,.293,z-.195,.32,.27,.108,m<0?0x526483:0xc45338)
   b(X,.302,z-.254,.235,.091,.023,0xd9b078)
   for(let n of sides)b(X+n*.124,.315,z-.187,.026,.301,.07,0x493126)
   b(X,.63,z-.122,.325,.206,.096,0x372222)
   for(let n of sides){
    b(X+n*.256,.267,z+.046,.111,.36,.152,0xf2c18c)
    b(X+n*.115,.158,z+.36,.183,.175,.495,0x304565)
    b(X+n*.115,.147,z+.67,.18,.147,.238,stone)
   }
  }
 }
 for(let j=0;j<3800;j++){
  const x=-318+rnd()*122,z=-548+rnd()*135
  if(rug(x,z)||Math.abs(z+482)<16)continue
  b(x,.021,z,.095+rnd()*.14,.062,.124,j%19?0x93b345:0xffce46,.36)
 }
 for(let x=-219;x>-324;x-=25)for(let m of sides){
  let z=-482+18*m
  for(let j=0;j<5;j++)b(x,.51,z+.14*j,2.6,.104,.121,0xac6636,.16)
  for(let j=0;j<3;j++)b(x,.73+.146*j,z+.29+.38*m,2.6,.122,.092,0xab6432)
  for(let t of sides)b(x+t,.27,z+.29,.17,.54,.69,ink)
  block(x,z+.29,2.6,.78,1.16)
 }
 // Courtyard walks, connecting plazas and sheltered cycle stands
 for(let z of [-183,-224]){
  b(-97,.011,z,100,.037,4.1,curb)
  for(let x of [-68,-82,-97,-123,-136]){
   tree(x,z+5,7,true,x===-82||x===-136)
   b(x,.196,z+5,3.2,.42,3.2,0x887868)
   for(let n=0;n<48;n++)b(x+2.97*rnd()-1.49,.58,z+5+2.97*rnd()-1.49,.38,.31,.37,n%4?0x658929:0xe68625,.21)
   lamp(x+3,z-2.8)
  }
  for(let x of [-111,-55])b(x,.016,z,4.5,.036,24,curb)
 }
 for(let z of [-181,-226]){
  b(-55,.015,z,8,.036,24,curb)
  for(let side of sides)for(let k=0;k<4;k++)b(-55+side*2.7,1.53,z+k*3-4.5,.122,3.1,.135,ink)
  for(let i=0;i<14;i++)b(-55,3.1,z-5.2+i*.81,6.45,.18,.796,i%2?0x315e6b:0x4d848c)
  for(let k=0;k<12;k++){
   let Z=z-4.85+.82*k
   for(let x of [-56.15,-54.85]){
    for(let j=0;j<14;j++)b(x+.32*Math.cos(j*.449),.365+.32*Math.sin(j*.449),Z,.144,.145,.077,ink)
   }
   b(-55.5,.57,Z,1.28,.083,.099,k%3===0?0xe98619:0x1290ad)
   b(-55.9,.768,Z,.097,.655,.092,ink);b(-55.9,1.092,Z,.085,.07,.6,ink)
   b(-55.22,.72,Z,.08,.6,.078,ink);b(-55.22,1.043,Z,.34,.097,.176,ink)
  }
  block(-55,z,3,11,1.25)
 }
 for(let z=-155;z>-699;z+=-1.27){
  if(Math.abs(z+485)<20||Math.abs(z+269)<16||Math.abs(z+671)<15)continue
  for(let j=0;j<6;j++){
   let x=5.4+rnd()*2
   b(x,.29+rnd()*.43,z+.98*rnd(),.63,.73,.71,j%3?0x799728:0x527629,.42)
   if(z%12< -6)b(x,.86+rnd()*.16,z+.5,.2,.23,.23,j%3?0xff7633:0xdfb749,.3)
  }
 }
 for(let i=0;i<270;i++){
  let x=-279+rnd()*101,z=-262+rnd()*126
  if(x>-258&&x<-215&&z>-250&&z<-209)continue
  if(x<-217&&z<-223||x>-199&&z>-192)continue
  tree(x,z,7+rnd()*8,false,i%8===1)
 }
 for(let k=0;k<37;k++){
  let x=-294+11.3*k
  if(Math.abs(x+5)<18||x<-17&&x>-39)continue
  tree(x,-696-rnd()*12,9+rnd()*6,false,k%6===2)
 }
 for(let k=0;k<35;k++){
  const x=-190-150*rnd(),z=-493+140*rnd()
  if(Math.abs(z+485)<37||Math.abs(x+275)<12)continue
  if(x<-296&&z>-390||x<-300&&z<-402)continue
  if(x>-212)tree(x,z,8+rnd()*5,true,k%6===1)
 }
 for(let j=0;j<5;j++)halls(57+j*18,-593+j*31,16,26,4+j%2,j%4)
 for(let j=0;j<700;j++){
  const z=-611+232*rnd(),x=banks(z)[0]+1.7+5*rnd()
  if(Math.abs(z+485)<20||Math.sin(z*.09)<-.3)continue
  b(x,-1.152,z,.42,.042,.55,0x9baf3c,.36)
  if(j%8===0)b(x,-1.031,z,.24,.178,.23,0xff91a5)
 }
 for(let [x,z,h] of [[-267,-537,12.2],[-270,-526,10.8],[-254,-539,12],[-282,-546,14],[-231,-547,9.6],[-224,-538,8.2],[-224,-549,12],[-249,-551,9.8],[-288,-509,11.5],[-227,-425,9.6],[-248,-419,11.4],[-267,-407,12.3],[-304,-447,9]]){
   tree(x,z,h,true,z===-539)
   for(let j=0;j<120;j++){
    const t=j*2.4,r=.4+.2*Math.sqrt(j),H=.17+.2*Math.sin(t*3)*Math.sin(t*3)
    b(x+Math.cos(t)*r,H*.36,z+Math.sin(t)*r,.14,H,.125,j%11?0x628727:0xdba43c,.34)
   }
 }
 publish('东区林带',1)
 for(let leaf of twigs)a.push(leaf)
 publish('树梢',2)
 twigs.length=0
 for(let z of [-531,-441,-555,-418])tree(banks(z)[1]+3,z,10,true)
 publish('对岸柳树',1)
 for(let leaf of twigs)a.push(leaf)
 publish('树梢',2)
 shoreGarden()
 twigs.length=0
}

export function flushLeaves(){for(let v of twigs)a.push(v);twigs.length=0;publish('树梢',2)}
