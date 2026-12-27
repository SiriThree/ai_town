import {projects,additions} from './newcampus.js'
import {sites,expand} from './quarter.js'
import {understory19} from './foliage19.js'
import {crowns,tagLeaf} from './botany.js'
import {east} from './east.js'
import * as T from 'three'
import {bake,a,s,b,lit,shade,glow,R,stone,block,publish,take,batch,vehicles,facadeTile} from './core.js'
import {gate} from './gate.js'
import {museum} from './museum.js'
const cream=0xe1cfb3,iron=0x273336
function field(x0,x1,z0,z1,color,h=0){
 b((x0+x1)/2,h-1.2,(z0+z1)/2,x1-x0,2.4,z1-z0,color)
}
const leaves=[]
let twigSeed=98
function rand(){twigSeed=(Math.imul(twigSeed,1664525)+1013904223)>>>0;return twigSeed/4294967296}
function limb(start,end,r,tone){
 const d=end.clone().sub(start)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())
 a.push([new T.Matrix4().compose(start.clone().lerp(end,.5),q,new T.Vector3(r,d.length()+.084,r*.91)),new T.Color(tone),0,1])
}
function tree(x,z,h=9,autumn=false,willow=false){
 block(x,z,.62,.62,h*.75)
 const species=willow?7:autumn?3:Math.sin(x*29+z)<-.5?4:1
 crowns.push([x,z,h,species])
 const c=autumn?[0x864514,0xde8810,0xffc51b,0xffef60]:[0x163821,0x386215,0x78a41f,0xc1d93a]
 let size=h/9*(.88+rand()*.25)
 if(!autumn&&rand()<.43)c.splice(0,4,0x0d3526,0x23552a,0x568f26,0x9dbe2c)
 if(!autumn&&rand()<.18)c.splice(0,4,0x284313,0x728515,0xa8b616,0xecda36)
 for(let i=0;i<5;i++){
  let t=i*1.256
  b(x+.21*Math.cos(t),.43,z+.21*Math.sin(t),.28,.82+rand()*.45,.26,0x543424)
 }
 if(z<53)shade(x,z,h*1.06,h*1.06,.56)
 const V=(...q)=>new T.Vector3(...q),seed=Math.sin(x*28.13+z*2.08),yaw0=seed*3
 const shape=willow?1.14:.97+seed*.2
 const foot=V(x,0,z),bend=V(x+.15*seed,h*.25,z-.06),fork=V(x+.38*seed,h*.39,z+.21*seed)
 limb(foot,bend,.51,0x533828);limb(bend,fork,.43,0x65442c)
 limb(fork,V(x,h*.87,z),.29,0x593724)
 for(let t=0;t<6;t++){
  const angle=yaw0+t*1.047
  limb(V(x+.66*Math.cos(angle),.06,z+.66*Math.sin(angle)),foot.clone().lerp(bend,.37),.19,0x543323)
 }
 for(let j=0;j<9;j++){
  const yaw=j*2.4+yaw0,rad=(2.46+rand()*1.82-j*.25)*size*shape,u=x+Math.cos(yaw)*rad,v=z+Math.sin(yaw)*rad,y=h*(.545+j*.052+R()*.153+.057*Math.cos(yaw*2))
  const point=V(u,y,v),knee=fork.clone().lerp(point,.54)
  knee.y-=.34*size
  limb(fork,knee,.235,0x5a3621);limb(knee,point,.151,0x64432c)
  const spur=point.clone().add(V(-Math.sin(yaw)*1.46,-.67,Math.cos(yaw)*1.46))
  limb(knee,spur,.115,0x705132)
  b(spur.x,spur.y+.28,spur.z,1.15*size,.97*size,size,c[1]);tagLeaf(species,.58)
  const spread=.87+.19*Math.cos(yaw*5)
  const branchColor=Math.round(Math.sin(yaw*8)*.52)
  b(u,y,v,2.06*size,2.15*size,2.1*size,c[0],.35);tagLeaf(species,.26)
  const count=z>53?10:19
  for(let i=0;i<count;i++){
   let az=i*2.399+u,r=1.31*size*spread,dy=2*(i+.5)/count-1,side=Math.sqrt(1-dy*dy)
   let A=u+Math.cos(az)*r*side,B=y+dy*r,C=v+Math.sin(az)*r*side,L=(.73+rand()*.53)*size
   let level=Math.min(3,Math.max(0,Math.floor(1.19+dy*1.22+j*.073+branchColor*.42+rand()*.69)))
   b(A,B,C,L,L*1.08,L*.97,c[level],.42*rand());tagLeaf(species,.24+level*.35)
  }
  let start=a.length
  for(let k=0;k<(z>53?11:32);k++){
   let phi=rand()*6.283,Y=rand()-.45,d=Math.sqrt(Math.max(0,.28-Y*Y))*(1+rand()*.22)
   let X=d*Math.cos(phi)*spread,Z=d*Math.sin(phi)*spread,L=(.22+rand()*.48)*size
   b(u+3*X*size,y+Y*size*2.89,v+3*Z*size,L,L*(.9+rand()*.85),L,c[Math.max(0,Math.min(3,Math.floor((Y+.52)*3+j*.059)))],.48);tagLeaf(species,.96+Y*.85)
  }
  if(Math.abs(x)<68&&z<32)for(let t=0;t<21;t++){
   let angle=t*2.4+y,vertical=t/10-1,extent=Math.sqrt(1-vertical*vertical)
   let r=1.95*size*extent*spread+.15*Math.sin(29*t),q=size*(.19+.24*Math.abs(Math.cos(angle)))
   b(u+Math.cos(angle)*r,y+vertical*1.86*size,v+Math.sin(angle)*r,q,q*1.4,q,c[vertical>.42?3:vertical>-.27?2:1]);tagLeaf(species,1+vertical*.47)
  }
  leaves.push(...a.splice(start))
  if(willow)for(let k=0;k<19;k++){
    let a=yaw+R()*2-1,d=1.1+R(),len=2.1+R()*(y-2.35)
    for(let n=0;n<6;n++){
     let r=d+.38*Math.sin(n*.53)
     b(u+Math.cos(a)*r,y-len*(n+.5)/6,v+Math.sin(a)*r,.18+rand()*.19,len/6+.13,.18+rand()*.16,n<3?0xb1c72b:0x839816,.58);tagLeaf(7,.94-n*.077)
    }
  }
 }
}
function planter(x,z,r=1.18){
 block(x,z,r*2,r*2,1.35);shade(x,z,5,5,.8)
 for(let i=0;i<16;i++){
  let a=i*Math.PI/8
  for(let [h,w,k] of [[.2,.8,0xa69786],[.56,.92,cream],[.88,1,stone]])facadeTile(x+Math.sin(a)*r*w,h,z+Math.cos(a)*r*w,r*.405,.32,.31,a,k)
 }
 b(x,1,z,r*1.4,.35,r*1.4,0x608523)
 for(let i=0;i<68;i++){let a=R()*6.28,t=R()*.97*r;b(x+Math.sin(a)*t,1.22+R()*.24-t*.155,z+Math.cos(a)*t,.26,.26,.26,[0xe44027,0xffbc29,0xfa6852,0x739d15][i%4],.44)}
}
function railing(x,z,count,axis=false){
 const add=(a,y,w,h,d)=>axis?b(x+a,y,z,w,h,d,stone):b(x,y,z+a,d,h,w,stone)
 block(x+(axis?count:0),z+(axis?0:count),axis?count*2:.32,axis?.32:count*2,1.34)
 for(let i=0;i<count;i++){
  for(let [y,h,d] of [[.12,.24,.55],[.36,.15,.25],[1.02,.16,.23]])add(2*i+1,y,2,h,d)
  for(let j=1;j<5;j++)add(2*i+.4*j,.68,.115,.61,.128)
 }
 for(let i=0;i<=count;i++){add(i*2,.62,.29,1.24,.29);add(i*2,1.21,.4,.14,.4);add(i*2,1.36,.21,.16,.21)}
}
function lamp(x,z){
 block(x,z,.5,.5,5)
 b(x,2.42,z,.14,4.84,.14,iron);b(x,.44,z,.34,.87,.34,iron)
 lit(x,4.95,z,.5,.76,.5,0xffdf9c,2.5)
 for(let u of [-.25,.25])for(let v of [-.25,.25])b(x+u,4.95,z+v,.048,.78,.048,iron)
 for(let [y,w] of [[4.56,.66],[5.36,.78],[5.47,.53],[5.59,.24]])b(x,y,z,w,.13,w,iron)
 glow(x,4.95,z+.33,2.65,.36)
}
function building(x,z,w,d,n,k){
 let H=n*3.88
 b(x,H/2,z,w,H,d,k);b(x,H+.25,z,w+.9,.54,d+.9,0xc5bcab)
 for(let j=0;j<n;j++){
   for(let m of [-1,1]){
    b(x,j*3.88+.46,z+m*d*.5,w,.34,.59,stone)
    for(let i=-w/2+2;i<w/2-1;i+=3.6)b(x+i,2.18+j*3.88,z+m*d*.5,2.38,2,.28,0x254151,.46)
    for(let i=-d/2+2;i<d/2-1;i+=3.6)b(x+m*w/2,j*3.88+2.18,z+i,.31,2,2.42,0x314855,.5)
   }
 }
 for(let i=-1;i<2;i++)b(x+i*w*.28,H+1.1,z,5,1.58,4,0xa49c8d)
 block(x,z,w,d,H)
}
function car(bus=false){
 let k=bus?0xf2edd2:[0x354552,0xeee4d0,0x923a2b,0x1f2839][Math.floor(R()*4)],w=bus?10:4
 b(0,.72,0,w,.91,2,k)
 b(0,bus?1.89:1.4,0,bus?w:2.7,bus?1.44:.74,1.94,0x1b3e51)
 b(0,bus?2.68:1.82,0,bus?w:2.72,.17,2,k)
 if(bus){
 for(let i=-4;i<5;i++)b(i,1.91,0,.077,1.51,2,iron)
 b(0,.76,0,w,.25,2.05,0x1477a2)
 }
 for(let m of [-1,1]){
 b(w*m*.327,.394,0,.72,.72,2.08,iron)
 b(w*m*.327,.394,0,.35,.35,2.11,0x989d9a)
 b(w/2,.77,m*.71,.08,.26,.34,0xfff5bb)
 }
 let obj=batch();obj.castShadow=false;shade(0,0,w*1.72,3.83,.92,obj);return obj
}
export function bounds(z){
 if(z>=-3)return [-52,-30]
 if(z>=-45)return [-50-3*Math.sin((-z-3)*.0748),-30]
 if(z>=-100)return [-46+Math.min(1,(-z-45)/45)*18,-9]
 return [-26,-10]
}
export function district(){
 gate();publish('东门',0)
 for(let m of [-1,1]){
  block(m*10.95,0,18.24,6.6,7.5)
  block(m*9.35,17,.65,18,1.9);block(m*7.6,6,2,2,3)
  block(m*36,0,33,.8,3.5)
  b(m*36,1.46,0,33,2.92,.68,0xac452e);b(m*36,3,0,33,.32,1.05,0x344955)
  for(let j=0;j<12;j++)b(m*(20+j*2.85),1.52,0,.51,3.09,.94,0xc04627)
 }
 field(-470,470,-480,360,0x335539,-2.8)
 field(-320,320,0,285,0x719133,-.09)
 
 field(-320,-39,-146,-100,0x739238,-.1)
 field(-15,320,-146,-100,0x739238,-.1)
 block(-27,-129,24,34,1)
 railing(-39,-112.3,12,true);railing(-14.8,-146,17)
 for(let j=0;j<40;j++){
  b(-37+j*3,.038,-106,1.5,.017,.11,0xe7c280)
 }
 for(let n of [-1,1]){
  b(0,.04,-106+n*5.4,333,.019,.13,0xefe2cb)
  for(let j=0;j<25;j++)b(-148+j*6,.026,42+n*10.1,5.84,.018,.12,0xede2cd)
 }
 for(let j=0;j<12;j++){
  const x=-39-j*8
  lamp(x,-98)
  for(let k=0;k<32;k++)b(x+rand()*8,.29+rand()*.33,-98+rand(),.64,.69,.7,k%7?0x6c912e:0xeabe27,.48)
 }
 for(let z=-100;z<0;z++){
  const [x1,x2]=bounds(z+.5)
  field(-320,x1,z,z+1,0x93a345,-.045)
  field(x2,320,z,z+1,0x789739,-.045)
  field(x1-1,x1,z,z+1,0x857d67,.16);field(x2,x2+1,z,z+1,0x93846c,.12)
  for(let i=0;i<5;i++){
   const y=-1.09+i*.261,stone=i===4?0xbca990:i===0?0x736954:0x978471
   const step=i%2?.248:0
   b(x1+.07,y,z+.5,.29,.253,.988,stone,.18)
   if(z<=-45||z<-29||z>-21)b(x2-.08,y,z+.5+step,.26,.255,.988,stone,.22)
  }
  for(let m of [x1,x2])b(m,.134,z+.5,.53,.162,.99,0xcbbb9e,.14)
  block((x1+x2)/2,z+.5,x2-x1,1,1)
  if(z<-9&&z>-84){
   field(-69,x1-1,z,z+1,0xcbb9a8,.016)
   for(let j=0;j<4;j++)b(x1-1-R()*1.3,.24+R()*.32,z+R(),.64,.68,.6,j?0x79922c:0xfa806f,.42)
  }
 }
 field(-50,50,.1,31,0xc0aa92,.012)
 field(-30,30,-45,.1,0xb9a493,.011)
 field(-9,9,-100,-45,0xc6b6a4,.024)
 
 field(-178,178,-112,-100,0x686762,.025)
 for(let x=-165;x<165;x+=3)for(let i=0;i<4;i++)
  b(x+1.5,.029,-110.5+i*3,2.986,.009,2.986,0x767168,.23)
 for(let z=-94;z<-80;z++)for(let x=-66;x<Math.floor(bounds(z)[0])-1;x++)
  b(x+.5,.02,z+.5,.982,.024,.983,cream,.21)
 
 field(-246,246,31,53,0x515763,.02)
 for(let n of [-1,1]){
  for(let x=-200;x<200;x+=7)b(x,.027,42+n*5.5,3,.012,.16,0xfff6da)
  b(0,.027,42+n*.16,460,.012,.1,0xffc64c)
  for(let i=0;i<7;i++)b(i-3,.033,42+5.5*n,.55,.013,10.45,stone)
  for(let i=0;i<6;i++)b(n*3.4,.036,-106+i-2.5,5,.012,.49,stone)
  for(let i=0;i<4;i++)tree(n*(11+R()),-116-7*i,9+R()*4,i%4===0)
  for(let z of [-14,-25,-36])planter(n*12,z)
  railing(6*n,-99,27)
  for(let z of [-6,-42,-66,-94])lamp((z<-45?6:26)*n,z)
  for(let z of [8,23])lamp(9.35*n,z)
 }
 railing(-29.6,-44,20);railing(-29.6,-44.5,12,true);railing(6,-44.5,12,true)
 for(let z=-85;z<=-18;z+=17)lamp(-55,z)
 for(let z=-96;z<-51;z+=8)tree(11+R()*4,z,7+R()*3,z%3===0)
 for(let x of [-55,-51])tree(x,-5,11,false,true)
 for(let i=0;i<19;i++){
  const t=i/18
  b(-51.3+21.3*t,-.61,-.046,1.19,1.35,.56,0x918471,.21)
  b(-51.3+21.3*t,.133,-.05,1.172,.13,.75,0xdecbb0,.22)
 }
 for(let z=-91;z<-44;z+=14) b(-8,.52,z,.9,.73,1.16,0x92a11f,.21)
 function lily(x,z,r,y,pink){
  for(let j=-2;j<=2;j++){
   const width=Math.sqrt(1-j*j*.155)
   b(x,y,z+j*.36*r,r*1.91*width,.038,r*.383,j>0?0x67962e:0x87af36,.34)
  }
  if(pink){
   b(x,-.94,z,.042,.52,.042,0x577133)
   for(let i=0;i<8;i++){
    const t=i*.7854
    facadeTile(x+.125*Math.sin(t),-.773,z+.125*Math.cos(t),.099,.136,.148,t,0xe65882)
    facadeTile(x+.084*Math.sin(t),-.69,z+.084*Math.cos(t),.08,.137,.086,t,0xffb8cc)
   }
   b(x,-.665,z,.095,.135,.095,0xffbe42)
  }
 }
 for(let i=0;i<205;i++){
  let z=-96+R()*48,x=-10-R()*3
  lily(x,z,.16+R()*.21,-1.155+R()*.04,i%13===0)
 }
 for(let i=0;i<180;i++){
  let z=-43+R()*35,x=-30.8-R()*5
  lily(x,z,.17+R()*.23,-1.16+R()*.035,i%10===0)
 }
 for(let i=0;i<84;i++){
  const x=-35.1-4.5*rand(),z=-42+rand()*10
  if((x+38)**2+(z+36.7)**2<13)lily(x,z,.18+rand()*.22,-1.146+rand()*.044,i%8===0)
 }
 for(let i=0;i<720;i++){
   let z=-84+rand()*72,x=bounds(z)[0]-1.49-rand()*1.27
   let y=.86+rand()*.71+.28*Math.cos(z*.8)
   b(x,y-.38,z,.24,.84,.23,0x547227,.37)
   if(Math.sin(z*.67)>.05)b(x,y,z,.21,.23,.24,i%4?0xe54d74:0xffacbd,.27)
 }
 for(let z=-80;z<-10;z++){
  let [left]=bounds(z+.5)
  for(let x=-66;x<Math.floor(left)-1;x++)b(x+.5,.023,z+.5,.981,.018,.981,cream,.19)
  for(let k=0;k<6;k++){
   let u=left-1.4-R()*1.35,v=z+R(),h=.59+R()*.61
   b(u,h*.47,v,.56,h,.61,0x679326,.44)
   if(z%11< -4)b(u,h,v,.31,.32,.36,k%3?0xf95685:0xffb1b9,.34)
  }
 }
 for(let z of [-80,-65,-51,-36,-13]){
  const x=bounds(z)[0]-3.7
  block(x,z,.85,3.1,1.13)
  for(let m of [-1,1])b(x,.3,z+m*1.15,.58,.6,.18,iron)
  for(let i=0;i<5;i++){b(x+i*.15-.3,.59,z,.136,.09,3,0xa96937,.22);b(x+.37,.69+i*.117,z,.09,.107,3,0x985932,.25)}
 }
 for(let z of [-85,-74,-61,-49])tree(bounds(z)[0]-6,z,5+R()*2,z===-74)
 for(let n=0;n<190;n++){
   let u=-8+Math.sin(n*4)*.5,v=-96+n*.248
   b(u,.62,v,.43,.26,.41,n%5===0?0xe7b73a:0x8ead19,.36)
 }
 for(let j=0;j<7;j++){
   let y=-1.13+j*.178
   b(-32.3+.34*j,y,-25,.56,.21,8.5,0x998570)
 }
 for(let z=-95;z<-48;z+=1.4){
  b(-8,.28,z,1.78,.56,1.4,0x59842b,.3)
  for(let k=0;k<4;k++)b(-7.13-R(),.57,z+R(),.44,.29,.42,k?0x92b136:0xfc7646,.36)
 }
 railing(-29,-99.6,10,true)
 for(let j=0;j<15;j++)tree(25+R()*7,-51-R()*45,5+R()*4,j%5===1)
 for(let z of [-46,-13])for(let j=0;j<8;j++)tree(31+j*5,z+R()*2,7+R()*4,j%4===2)
 for(let x=-148;x<-65;x+=6.4){
   field(x,x+6.4,-99,-85,0x786e60,.019)
   b(x,.032,-88,.11,.015,5,cream)
   if(R()>.25){
    b(x+2,.59,-88,1.97,1.04,4.1,cream,.24);b(x+2,1.31,-88,1.88,.61,2.88,0x345061)
    b(x+2,1.64,-88,1.8,.07,2.76,0xe9e0ca)
    block(x+2,-88,2,4.2,1.72)
   }
 }
 publish('水岸',0)
 museum()
 for(let m of [-1,1]){
  for(let i=0;i<6;i++)tree(m*(17+i*6),6+R()*3,8+R()*3,i%3===0)
  for(let i=0;i<5;i++)tree(m*(17+i*6),28,8+R()*2,i%2===0)
  for(let x=14;x<42;x+=24){b(m*x,.27,17,3,.53,13,0x939077);block(m*x,17,3,13,1)
  for(let j=0;j<250;j++)b(m*x+R()*2.7-1.35,.58+R()*.37,11+R()*12,.37,.29,.39,j%3?0x8eaf1d:0xff8835,.39)}
 }
 tree(-11,19,10,true);tree(-13,28,8,true)
 // Statue and stone screen in the tree garden
 field(30,64,-40,-17,0xc7b594,.024)
 field(26,50,-34,-24,0xbdad9d,.026)
 block(45,-29,3.7,3.7,6);block(50,-29,.68,10,3)
 b(50,1.7,-29,.65,3.4,10,cream)
 for(let i=0;i<14;i++)b(49.63,1.7,-33+i*.62,.09,2.2,.037,0x897352)
 for(let i=0;i<3;i++)b(45,.28+i*.56,-29,4-i,.55,4-i,0x877165)
 for(let i=0;i<14;i++)b(45,1.81+.23*i,-29,.72+Math.abs(i-8)*.045,.25,1.28-i*.03,0x674323,.29)
 b(45,5.34,-29,.62,.68,.66,0x795630)
 for(let i=0;i<2;i++)b(44.65,4,-29+(i?1:-1)*.53,.42,1.38,.38,0x64482b)
 for(let i=0;i<56;i++){
  let x=32+R()*53,z=-R()*92-5;if(x<65&&z>-42&&z<-14)continue
  tree(x,z,7+R()*6,i%5===0)
 }
 for(let j=0;j<18;j++)tree(-59-j*6,10,7+R()*4,j%3===0)
 for(let j=0;j<11;j++)tree(-145+j*10,-97,5+R()*1.3,j%6===0)
 for(let j=0;j<15;j++)tree(-47-j*6,-116,7+rand()*3,j%6===0)
 for(let j=0;j<12;j++)tree(-104+j*7,64,8+rand()*3,j%8===0)
 for(let j=0;j<18;j++)tree(-145+j*7,15,7+rand()*3,j%8===0)
 for(let i=0;i<1000;i++){
  let x=13+rand()*19,z=-99+rand()*53
  b(x,.12+rand()*.41,z,.79,.64,.76,i%13?0x638224:0xa3a719,.52)
 }
 for(let i=0;i<14;i++){
  const x=-39-i*8
  b(x,.18,-94,5.3,.43,1.4,0x586928)
  for(let j=0;j<40;j++)b(x+rand()*5.3-2.65,.54+rand()*.45,-94+rand(),.45,.61,.48,j%11?0x789324:0xf6723a,.41)
 }
 for(let x=-43;x>-94;x-=4.6){
  tree(x,-119-rand()*4,6.6+rand()*2.3,rand()<.15)
  tree(x,-125-rand()*3,8+rand()*4,rand()<.14)
 }
 for(let i=0;i<6;i++)tree(-12,-120-i*6,6+rand()*2,i===3)
 for(let i=0;i<26;i++)tree(-172+i*6,57,7+rand()*6,i%6===0)
 for(let i=0;i<26;i++)tree(-175+i*6,70,9+rand()*4,i%10===0)
 publish('树列与纪念园',1)
 for(let j=0;j<8;j++){
  let x=-175+j*52
  building(x,114+R()*18,33+rand()*9,27,3+j%4,j%2?0xbaa58e:0xcdc1ab)
  
 }
 building(120,-43,62,73,3,0xc5baa9)
 for(let j=0;j<28;j++)tree(-55-j*4.8,26+rand()*3,7+rand()*3,j%8===0)
 for(let j=0;j<23;j++)tree(-163+rand()*8,-93+j*5,8+rand()*7,j%9===0)
 for(let j=0;j<35;j++)tree(-132+j*6,77+rand()*5,7+rand()*5,j%11===0)
 for(let i=0;i<44;i++)tree(-164+i*7.6,58+R()*6,9+R()*7,i%5===1)
 // Distant tree belts and breaks between neighbouring blocks
 for(let i=0;i<15;i++){
  const x=-232+(i%8)*47,z=165+Math.floor(i/8)*44
  building(x,z,29+rand()*11,24,3+i%5,i%2?0xbcb6a3:0xa99278)
  if(i>=4&&i<8)building(-196,-100+i*39,33,27,4+i%3,0xd5c7ab)
 }
 for(let j=0;j<1250;j++){
  let x=-226+R()*437,z=j<180?55+R()*34:-224+R()*414
  if(z<-111||z<28&&(x< -152||x>153))continue
  if(z<54&&z>-115&&x<90&&x>-155||z>28&&z<55||z<-100&&z>-112||Math.abs(x)<9)continue
  let h=5+R()*9
  b(x,h*.27,z,.56,h*.54,.56,0x624634)
  for(let n=0;n<18;n++)b(x+R()*6-3,h*(.58+R()*.4),z+R()*6-3,2.2,2+R(),2.4,j%7?[0x31592e,0x629231,0x92ac2a][n%3]:0xf2b82f,.43)
 }
 publish('背景',0)
 for(let leaf of leaves)a.push(leaf);publish('树梢',2)
 // Broad slabs with anti-aliased procedural joints.
 b(0,.023,-22.5,59.96,.019,44.97,0xdcc7ae)
 b(0,.023,15.5,99.95,.019,30.99,0xdfc9ac)
 b(0,.028,-72.5,11.98,.014,54.95,cream)
 publish('铺装',2)
 for(let j=0;j<7;j++)vehicles.push(car(j===0))
 east()
 library();hanze();link();siyuan();commons();village();academy();faculty();expand();additions();flushLeaves()
 understory19(crowns);bake()
}

import {faculty} from './faculty.js'
import {village} from './village.js'
import {commons} from './commons.js'
import {link} from './crossing.js'
import {siyuan} from './siyuan.js'
import {hanze} from './hanze.js'
import {library} from './library.js'
import {academy} from './academy.js'
import {flushLeaves} from './east.js'
