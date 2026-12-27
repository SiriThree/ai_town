import * as T from 'three'
import {b, batch, R, sides, stone, red, blue, tile, gold, s, shade, glow} from './core.js'
export function gate(){
for(let m of sides){
 shade(m*7.6,6,5.5,5.5,.85)
 for(let j=0;j<11;j++)shade(m*9.35,8+j*2,2.2,5,.68)
 for(let j=0;j<10;j++)shade(m*(1+j*2),j>4?2:3,6,4,.78)
}
shade(0,0,12,15,.69)
// Staggered courses with a swept corner profile and closed hip ends.
function roof(x,y,w,d,H){
 const main=w>8,N=main?28:17,step=main?.255:.22
 for(let j=0;j<=N;j++){
 let t=j/N,L=w-d*.93*t,Z=d*(1-t),Y=y+H*(.35*t+.65*t*t),rise=(main?1.05:.6)*(1-t)
 let mid=Math.floor(L/step)
 b(x,Y-.23,0,L*1.54,.38,2*Z+.18,0x51251d)
 for(let i=-mid;i<=mid;i++){
 let X=i*step,u=Y+rise*Math.pow(Math.abs(X/L),6)
 for(let m of sides){
 if(!j){
 if(i%2===0){
   b(x+X,u-.48,m*(Z+.15),step*.76,.28,.21,0x15605c)
   b(x+X,u-.55,m*(Z+.264),step*.44,.09,.04,0xf2b752)
 }
 if(i%7===0)for(let k=0;k<4;k++){
  b(x+X,u-.84+k*.11,m*(Z-.73+k*.17),.26+.15*k,.11,.49,k%2?0x216c70:0x973121)
 }
 b(x+X,u-.26,m*Z,step,.23,.46,0xb22b18)
 b(x+X,u-.32,m*(Z+.255),.115,.12,.06,0xffbc64)
 b(x+X,u-.42,m*(Z-.38),step,.13,.92,0x71251e)
 }
 if(j===N&&m===-1)continue
 b(x+X,u-.09,m*Z,step,.34,d/N+.1,0x193b48,.3)
 b(x+X,u+.095,m*(Z+.015),step*.54,.144,d/N+.035,0x487888,.25)
 b(x+X,u+.077,m*(Z+d/N*.5),step*.65,.12,.054,0x82a7ab,.26)
 }}
 for(let m of sides){
 for(let i=-Math.floor(Z/.24);i<=Math.floor(Z/.24);i++){
 let h=Y+rise*Math.pow(Math.abs(i*.24/(Z+.01)),5)
 b(x+m*(L-.13),h-.21,i*.24,.52,.51,.24,tile,.28)
 b(x+m*L,h+.066,i*.24,.24,.13,.115,0x536f89)
 }
 for(let n of sides){
 b(x+m*L,Y+rise+.12,Z*n,.41,.32,.41,0x31475c)
 if(j<7&&j%2===0)b(x+m*L,Y+rise+.36,Z*n,.14,.23,.15,0x24364a)
 }
 }}
 let span=w-d*.93
 for(let [dy,h,z,k] of [[.18,.38,.49,0x26364a],[.41,.1,.62,0x66819a],[.54,.18,.42,0x354e68]])b(x,y+H+dy,0,span*2,h,z,k)
 for(let m of sides){
 for(let dx of [-.19,.19])for(let k=0;k<4;k++){
 b(x+m*(span-.36+.09*k),y+H+.66+k*.103,dx,.139,.144,.17,0x567395)
 }
 b(x+m*(span+.06),y+H+1.35,0,.2,.094,.25,0x55708c)
 for(let j=0;j<5;j++)b(x+m*(span-.15+j*.093),y+H+.48+j*.155,0,.6-j*.05,.21,.5,tile)
 b(x+m*(span+.07),y+H+1.22,0,.39,.26,.41,0x435d73)
 b(x+m*(span-.18),y+H+1.03,0,.24,.22,.34,tile)
 }
}

for(let m of sides){
 let x=m*8
 b(x,3.6,0,4,7.2,6,0x72251c)
 for(let j=0;j<25;j++)for(let i=0;i<=8;i++){
 let half=j%2===1
 if(!half&&i===8)continue
 let edge=half&&(i===0||i===8)
 for(let n of sides)b(x-2+i*.5+(half?(i===0?.125:i===8?-.125:0):.25),1.18+j*.211,n*3,edge?.237:.487,.199,.09,0xe44829,.5)
 }
 for(let j=0;j<4;j++)b(x,.14+j*.268,0,4.14,.26,6.22,stone,.16)
 for(let y of [1.08,6.25])b(x,y,0,4.24,.11,6.35,stone)
 b(m*14.5,2,0,9,4,4,0x9e241b)
 for(let i=0;i<3;i++){
 let X=m*(11.5+i*3)
 b(X,1.96,2.03,2.61,3.8,.16,0x501413)
 for(let n of sides){b(X+n*.57,1.76,2.14,1.126,3.46,.16,0x942014);b(X+n*.14,1.59,2.28,.1,.19,.12,gold)}
 for(let j=0;j<5;j++)b(X-1.2+j*.6,4.1,2.4,.42,.44,.5,j%2?blue:0x681714)
 }
 b(m*14.5,4.24,0,9,.53,4.5,blue)
 roof(m*14.5,4.66,5.1,2.95,1.66)
 for(let i=0;i<8;i++){
 let X=m*(2.32+i*.476)
 b(X,2.96,.64,.472,5.92,.32,0xb91109,.21)
 for(let j=0;j<5;j++)b(X,1.12+j*.95,.833,.084,.084,.087,0xec9f48)
 }
 for(let X of [2.22,4,5.78])b(m*X,2.96,.83,.103,5.92,.09,0x76130e)
 for(let X of [3.86,4.14]){b(m*X,2.53,.91,.2,.28,.11,0x632e19);b(m*X,2.48,1,.07,.22,.09,gold)}
 for(let X of [2.1,5.9]){
 b(m*X,3.43,0,.48,6.86,6,0x9c1b0f)
 for(let n of sides){
 b(m*X,3.4,n*3,.38,6,.32,0xbd2917)
 for(let j=0;j<3;j++)b(m*X,.15+j*.265,n*3,.68-j*.065,.26,.74-j*.04,stone)
 for(let j=0;j<5;j++)b(m*X,5.87+j*.101,n*3.18,.52+j*.29,.105,.45,[gold,blue,0x233956,red,gold][j])
 b(m*X,6.03,n*3.45,.28,.75,.12,blue)
 b(m*X,6.03,n*3.53,.13,.36,.048,gold)
 }}
}
// Recessed ceiling and brackets, visible from the passage.
for(let j=-4;j<=4;j++){
 let z=j*.7
 b(0,5.824,z,3.71,.05,.13,0x14535d)
 b(0,5.791,z,3.62,.027,.048,0xf0b96a)
 for(let m of sides){
  b(1.63*m,5.718,z,.45,.19,.21,blue)
  b(1.71*m,5.566,z,.28,.117,.164,0x9d2714)
  b(1.755*m,5.47,z,.18,.091,.147,gold)
 }
}
for(let j=-4;j<4;j++)for(let k=-2;k<2;k++){
 let x=(k+.5)*.74,z=(j+.5)*.7
 b(x,5.904,z,.71,.055,.554,0x124455)
 b(x,5.862,z,.59,.035,.452,0x1c766c)
 b(x,5.84,z,.51,.031,.384,0x132d49)
 for(let n=0;n<8;n++)b(x+.145*Math.cos(n*.785),5.809,z+.121*Math.sin(n*.785),.086,.048,.062,n%2?0xefbe57:0x3dbdb3)
 b(x,5.805,z,.107,.048,.111,gold)
}
for(let m of sides){
 for(let j=0;j<12;j++){
  let z=-2.76+.5*j
  b(m*1.868,2.98,z,.073,5.22,.483,0xad2514,.2)
  for(let y of [1.1,3,4.91])b(m*1.81,y,z,.067,.096,.09,0xda9132)
 }
 for(let y of [.82,2.72,4.65,5.36])b(1.798*m,y,0,.101,.107,5.92,0x762219)
 for(let j=0;j<3;j++)b(m*1.81,.116+j*.22,0,.22-j*.03,.213,5.87,stone)
 for(let i=0;i<3;i++){
  let x=m*(11.5+i*3)
  b(x,1.94,-2.02,2.64,3.86,.165,0x611b16)
  for(let n of sides){
   b(x+n*.58,1.81,-2.14,1.127,3.46,.18,0xad2316)
   b(x+n*.13,1.7,-2.28,.1,.19,.14,gold)
   for(let j=0;j<6;j++)b(x+n*.58,2.4+j*.17,-2.24,1.02,.052,.072,0x751f14)
  }
  for(let j=0;j<5;j++)b(x-1.2+j*.6,4.1,-2.4,.42,.44,.5,j%2?blue:0x681714)
 }
 for(let n of sides){
  for(let j=0;j<5;j++)b(4*m,1.04+j*.97,n<0?.444:.844,3.53,.079,.064,0x7e1d10)
  for(let i=0;i<8;i++){
   let x=m*(2.32+i*.476)
   for(let j=0;j<5;j++){
    b(x,1.12+j*.95,n<0?.437:.876,.127,.127,.057,0x9c5523)
    b(x,1.12+j*.95,n<0?.394:.914,.072,.072,.062,0xffbe52)
   }
  }
  for(let j=0;j<14;j++){
   let t=j*Math.PI/7
   b(4*m+.151*Math.sin(t),2.5+.17*Math.cos(t),n>0?1.063:.38,.061,.063,.05,0xffb746)
  }
 }
}
b(0,6.62,0,20,1.35,6,0x731812)
for(let j=-4;j<=4;j++)b(0,5.92,j*.7,11.6,.16,.21,0x491711)
for(let m of sides){
 for(let [y,h,k] of [[6.18,.1,gold],[6.52,.57,blue],[6.86,.12,gold],[7.23,.69,0x0c193a],[7.72,.36,red]])b(0,y,m*3.06,20,h,.3,k)
 for(let i=-8;i<=8;i++){
 let x=i*1.19
 b(x,6.53,m*3.24,1.04,.368,.08,0x18345c)
 for(let n of sides){
 b(x,6.53+n*.183,m*3.3,1.03,.027,.055,0xf5ba52)
 b(x+n*.47,6.53,m*3.3,.054,.29,.06,gold)
 for(let j=0;j<3;j++)b(x+n*(.14+j*.08),6.5+j*.043,m*3.31,.08,.058,.065,0x59d9c7)
 }
 b(x,6.53,m*3.29,.153,.165,.06,gold)
 for(let j=0;j<5;j++){
 let z=3.2+j*.176,y=6.94+j*.17
 b(x,y,m*z,.26+j*.203,.152,.53,[red,blue,0x326485,0x153959,red][j])
 for(let n of sides){
 b(x+n*(.08+j*.099),y+.062,m*(z+.16),.136,.205,.42,j%2?0x238880:0x9f3120)
 b(x+n*(.08+j*.099),y+.057,m*(z+.38),.089,.074,.044,gold)
 }
 b(x,y,m*(z+.29),.145,.117,.12,0x59dccc)
 }}
}
for(let m of sides)b(0,7.06,m*4.19,3.59,1.14,.25,0x9f551c)
b(0,7.85,0,20,.44,7.7,0x77190e);roof(0,8.06,11.8,4.46,2.74)

let p=document.createElement('canvas');p.width=1024;p.height=296;let g=p.getContext('2d');g.fillStyle='#122563';g.fillRect(0,0,1024,296);g.strokeStyle=g.fillStyle='#ffc352';g.lineWidth=13;g.strokeRect(14,14,996,268);g.lineWidth=3;g.strokeRect(29,29,966,238);
for(let x of [39,985])for(let y of [39,257]){g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillRect(-9,-9,18,18);g.restore()}
g.shadowColor="#6b2801";g.shadowBlur=5;g.shadowOffsetY=6;g.font='bold 206px STKaiti,KaiTi,serif';g.textAlign='center';g.fillText('交 通 大 學',512,211,922)
let tex=new T.CanvasTexture(p);tex.colorSpace=T.SRGBColorSpace;let sign=new T.Mesh(new T.PlaneGeometry(3.48,1.03),new T.MeshBasicMaterial({map:tex}));sign.position.set(0,7.06,4.32);s.add(sign)

const back=sign.clone();back.rotation.y=Math.PI;back.position.z=-4.32;s.add(back)
for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
let d=Math.abs(i)+Math.abs(j)
b(i*.19,.035,13+j*.19,.186,.011,.186,(Math.max(Math.abs(i),Math.abs(j))===6||d===5||d===2)?0x655950:0xe4c9a1)
}
for(let m of sides){
let x=m*7.6
for(let [y,w,h,d] of [[.14,2,.28,2],[.34,1.86,.14,1.86],[.7,1.56,.62,1.52],[1.03,1.69,.09,1.7],[1.15,1.83,.18,1.86],[1.69,1,.95,1.05],[2.14,.83,.88,.87],[2.72,1.06,.94,1.12]])b(x,y,6,w,h,d,stone,.08)
for(let n of sides){
 b(x+n*.33,1.79,6.45,.34,.92,.38,stone);b(x+n*.33,1.42,6.68,.44,.22,.46,stone)
 for(let j=-1;j<=1;j++)b(x+n*.33+j*.13,1.36,6.91,.12,.17,.15,stone)
 b(x+n*.245,2.78,6.59,.111,.099,.096,0x544b41)
 b(x+n*.25,2.91,6.62,.32,.11,.19,stone)
 for(let i=0;i<10;i++)b(x+n*(.46+R()*.15),2.1+i*.12,6+R()*.39,.26,.24,.31,stone,.2)
 for(let j=0;j<4;j++)b(x+n*.42,2.17+j*.16,6.48,.19,.18,.21,stone)
}
for(let n of sides){
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   let cx=x+n*(.52+.043*Math.sin(i*3)),cy=2.34+i*.219,cz=6.49-j*.31
   b(cx,cy,cz,.226,.221,.226,0xe2c7a6,.18)
   b(cx+n*.042,cy+.027,cz+.108,.122,.115,.09,stone)
 }
 b(x+.32*n,3.17,6.29,.21,.29,.2,stone)
 b(x+.318*n,3.175,6.402,.109,.168,.047,0x988268)
 for(let j=-3;j<=3;j++)b(x+j*.179,.72,6.775,.115,.125+.16*(j%2===0),.082,0xd0b699)
 for(let k=0;k<6;k++)b(x+.68*n,.71,5.53+k*.19,.286,.335,.116,0xd5bfa5)
}
b(x,2.421,6.84,.544,.084,.037,0x6e503f)
for(let i=-2;i<=2;i++)b(x+i*.188,3.18,6.24,.18,.21,.49,stone,.2)
b(x,2.48,6.66,.7,.32,.46,stone);b(x,2.63,6.87,.25,.14,.16,0x877563)
for(let i=0;i<9;i++){
 let z=8+i*2,X=m*9.35
 for(let [y,w,h,d] of [[.12,1.1,.22,2],[.28,.86,.1,2],[.4,.66,.18,2],[.96,.32,1.56,.32],[1.54,.42,.12,.42],[1.69,.35,.19,.35],[1.84,.28,.1,.28],[1.94,.15,.1,.15]])b(X,y,z,w,h,d,stone)
 for(let y of [.57,1.28])b(X,y,z+1,.25,.19,2,stone)
 for(let j=1;j<=4;j++)b(X,.9,z+j*.4,.14,.75,.14,stone)
 b(X,.91,z+1,.18,.44,.64,stone)
}
}
}