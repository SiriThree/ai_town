import * as T from 'three'
import {a,b, batch, R, sides, stone, red, blue, tile, gold, s, shade, glow} from './core.js'
// Articulated characters. Limb rotations use local sagittal coordinates.
const ink=0x172035,shoe=0xfff1d4,skin=0xf0ae78
function part(parent,x=0,y=0,z=0){
 const p=batch();p.castShadow=false;p.position.set(x,y,z);parent.add(p);return p
}
function joint(parent,x,y,z,name){
 const bone=new T.Bone()
 bone.position.set(x,y,z);bone.name=name;parent.add(bone)
 part(bone)
 return bone
}
function head(i){
 b(0,-.102,-.161,.06,.009,.009,0x9c564b)
 b(0,-.051,-.167,.029,.033,.022,0xe4a06e)
 if(i%3===1)for(const side of sides){
 b(.188*side,.002,.005,.042,.11,.105,0x31333c)
 b(.201*side,.002,.005,.03,.074,.073,0xc78641)
 b(.185*side,.106,.005,.025,.155,.039,0x202638)}
 let hair=[0x381f16,0x241820,0x301807,0x331b15,0x171a23][i%5]
 b(0,.01,0,.334,.345,.316,skin)
 b(0,.143,.009,.391,.166,.365,hair)
 b(0,.226,.014,.29,.046,.245,hair)
 for(let side of sides){
 b(.175*side,-.028,-.01,.057,.088,.08,skin)
 b(.16*side,.076,0,.075,.152,.315,hair)
 b(.074*side,-.024,-.162,.034,.052,.015,ink)
 b(.074*side+.007,-.012,-.171,.013,.015,.006,0xfdf2cf)
 b(.173*side,.063,-.083,.012,.021,.076,0xdea85c)
 b(.075*side,.023,-.165,.059,.013,.012,hair)
 b(.104*side,-.062,-.163,.041,.014,.012,0xe98d69)
 }
 if(i===0||i===2){
  for(let n of sides){
   for(let j of sides){
    b(.078*n,-.021+j*.049,-.18,.122,.012,.018,ink)
    b(.078*n+j*.055,-.021,-.18,.012,.10,.018,ink)
   }
   b(.154*n,-.004,-.094,.016,.017,.17,ink)
  }
  b(0,-.009,-.18,.051,.017,.015,ink)
 }
 if(i===3){b(0,.241,.105,.176,.138,.183,hair);b(.139,.13,-.168,.074,.031,.038,0xf6b45e)}
 if(i===2)for(let n of sides)b(.162*n,-.032,.065,.084,.228,.205,hair)
 b(0,-.051,-.169,.044,.032,.028,0xd89264)
 b(0,-.094,-.161,.053,.011,.008,0x9b502e)
 for(let j=-3;j<=3;j++){
 let x=j*.05
 b(x,.055,.164,.053,.18+R()*.117,.086,hair,.35)
 b(x,.121,-.164,.052,.085+R()*.101,.048,hair,.4)
 b(x,.214,.067,.05,.044+R()*.056,.16,hair,.42)
 }
 if(i===1||i===3){
 b(0,.067,.237,.123,.092,.079,0xb64121)
 b(0,-.043,.293,.144,.249,.101,hair)
 b(0,-.187,.315,.105,.092,.088,hair)
 }
 if(i===1||i===5){
  for(let side of sides){
   b(.19*side,-.02,0,.068,.133,.12,0x203248)
   b(.218*side,-.02,0,.025,.086,.086,0xb7b3ae)
   b(.184*side,.119,.004,.024,.18,.054,0x344257)
  }
  b(0,.233,.004,.386,.04,.054,0x344257)
 }
 if(i===4){b(0,.176,0,.42,.155,.41,0x213959);b(0,.114,-.22,.38,.035,.211,0x162331)}
}
function jacket(i,coat,bag){
 if(i%3===0){
  for(let k of [-1,1])b(k*.126,.426,-.166,.075,.21,.045,0xda9236)
  b(0,.521,-.159,.39,.086,.066,0xd69945)
 }
 b(0,.243,0,.414,.485,.277,coat)
 b(0,.505,0,.358,.077,.247,coat)
 b(0,.063,0,.431,.052,.287,coat,.2)
 b(0,.554,0,.182,.122,.15,skin)
 b(0,.514,.116,.314,.134,.132,coat)
 if(i===1||i===4){
  for(let u of [-1,1])rod(u*.056,.498,-.152,.291,-.167,.017,0xa33230)
  b(0,.257,-.177,.106,.071,.012,0xffecdb)
  b(-.024,.262,-.185,.026,.038,.006,0x246598)
 }
 b(0,.252,-.142,.017,.47,.013,0xe7dcc1)
 b(-.113,.346,-.15,.078,.04,.017,0xec9f4a)
 for(let n of sides){
 b(n*.14,.374,-.134,.053,.322,.048,ink)
 b(n*.14,.493,.016,.055,.085,.337,bag)
 b(n*.14,.267,.147,.058,.406,.06,ink)
 b(n*.137,.245,-.16,.061,.032,.021,0x89776b)
 }
 b(0,.292,.224,.363,.41,.193,bag)
 b(0,.489,.226,.293,.082,.154,bag)
 b(0,.551,.222,.146,.031,.05,ink)
 b(0,.105,.225,.365,.064,.197,0x61311a)
 b(0,.28,.321,.365,.021,.015,0x5c3626)
 b(0,.181,.341,.309,.149,.075,bag,.1)
 b(0,.215,.38,.294,.01,.01,0x64321a)
 b(.101,.195,.388,.017,.049,.014,0xffc660)
 b(0,.382,.326,.113,.042,.011,shoe)
 for(let n of sides){
 b(n*.187,.173,.217,.051,.144,.146,bag,.25)
 b(n*.18,.256,.296,.028,.155,.034,ink)
 }
 b(.2,.303,.216,.073,.118,.072,0x7399a0)
 b(.2,.375,.216,.053,.033,.058,0x172836)
}
function sneaker(){
 b(0,-.025,-.036,.139,.105,.258,shoe)
 b(0,-.078,-.036,.15,.038,.27,0xbb9b70)
 b(0,-.014,.084,.143,.054,.029,0x21466a)
 for(let j=0;j<3;j++)b(0,.032,-.05-j*.031,.106,.012,.013,0x98795d)
}
function rod(x,y,z,Y,Z,radius,k){
 let v=new T.Vector3(0,Y-y,Z-z)
 a.push([new T.Matrix4().compose(new T.Vector3(x,(y+Y)/2,(z+Z)/2),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()),new T.Vector3(radius,v.length()+.008,radius)),new T.Color(k)])
}
function segment(parent,w,k){
 b(0,-.5,0,w,1,w*1.07,k)
 const p=part(parent)
 return (y,z,Y,Z)=>{
 p.position.set(0,y,z);p.rotation.x=Math.atan2(z-Z,y-Y);p.scale.y=Math.hypot(Y-y,Z-z)
 }
}
export function makeBike(m,i,shirt22){
 const bike=new T.Group();s.add(bike)
 const denim=i?0x273856:0x887257,coat=shirt22??(i?0x215ab3:0xffe9c7),bag=i?0xf3dab7:0xff6507,frame=i?0x992511:0x244570
 const wheels=[-.55,.55].map(z=>{
 for(let j=0;j<44;j++){
 let a=j*Math.PI/22
 b(0,.317*Math.sin(a),.317*Math.cos(a),.053,.057,.057,0x151921)
 b(0,.285*Math.sin(a),.285*Math.cos(a),.055,.043,.043,0xb3b5b6)
 if(j%4===0)rod(0,0,0,.29*Math.sin(a),.29*Math.cos(a),.009,0x8f9298)
 }
 b(0,0,0,.155,.072,.072,ink)
 b(0,.239,0,.025,.037,.057,0xf9a332)
 return part(bike,0,.346,z)
 })
 for(let n of sides){
 rod(n*.051,.346,-.55,1.09,-.42,.035,frame)
 rod(n*.054,.346,.55,.797,0,.026,frame)
 rod(n*.054,.346,.55,.34,-.07,.027,ink)
 b(.293*n,1.1,-.421,.161,.045,.052,ink)
 }
 rod(0,.34,-.07,.82,.01,.05,frame)
 rod(0,.34,-.07,.765,-.477,.061,frame)
 rod(0,.69,0,.787,-.477,.046,frame)
 b(0,.807,.012,.224,.085,.297,ink)
 b(0,.72,.51,.16,.046,.44,ink);b(0,.71,.74,.123,.059,.039,0xff1c04)
 b(0,1.096,-.42,.66,.038,.038,0x9c9ea4)
 b(0,.873,-.551,.089,.071,.082,0xffdb91)
 part(bike)
 jacket(i,coat,bag)
 const torso=part(bike,0,.832,.016);torso.rotation.x=-.245
 head(i);const face=part(torso,0,.742,-.037);face.rotation.x=.23
 const pedals=sides.map(n=>{
 const joint=new T.Group();bike.add(joint);joint.position.x=.144*n
 const thigh=segment(joint,.154,denim),shin=segment(joint,.128,denim),crank=segment(joint,.024,ink)
 sneaker();b(0,-.121,-.07,.145,.032,.092,ink)
 const foot=part(joint)
 rod(n*.26,1.276,-.092,1.104,-.224,.148,coat)
 rod(n*.272,1.104,-.224,1.114,-.401,.117,coat)
 b(n*.294,1.105,-.421,.108,.101,.106,skin)
 b(n*.284,1.113,-.358,.122,.106,.047,0xdbbf9d)
 part(bike)
 return phase=>{
 const cy=.349+.147*Math.sin(phase),cz=-.08+.147*Math.cos(phase)
 const y=cy+.12,z=cz+.07,dy=y-.851,dz=z-.015,d=Math.hypot(dy,dz)
 const h=Math.sqrt(Math.max(0,.371**2-d*d*.25)),ky=.851+dy/2-dz*h/d,kz=.015+dz/2+dy*h/d
 thigh(.851,.015,ky,kz);shin(ky,kz,y,z);foot.position.set(0,y,z);crank(.349,-.08,cy,cz)
 }
 })
 shade(0,0,1.1,3,.72,bike)
 bike.userData.motion=distance=>{
 wheels.forEach(w=>w.rotation.x=-distance/.345)
 pedals.forEach((p,j)=>p(distance*1.9+j*Math.PI))
 torso.rotation.z=.026*Math.sin(distance*1.9)
 face.rotation.y=.12*Math.sin(distance*.62)
 }
 return bike
}
const riders=[-1,1,1].map((m,i)=>makeBike(m,i))
export function makeWalker(x,i,shirt22){
 const person=new T.Group();s.add(person)
 const shirt=shirt22??[0xe8cd9e,0x224679,0xe0e9dd,0xb83619,0x408d85][i%5],pants=[0x354755,0xc2a889,0x242a39,0x23365c,0x544237][i%5]
 jacket(i%5,shirt,[0xcc6922,0x182739,0x304d6b,0x221c20,0xddaa64][i%5])
 const torso=joint(person,0,.809,0,'spine')
 head(i);const face=joint(torso,0,.74,0,'neck')
 const limbs=sides.map(n=>{
 b(0,-.132,0,.145,.266,.17,shirt)
 const arm=joint(torso,.274*n,.46,0,'shoulder'+n)
 b(0,-.117,0,.122,.247,.139,shirt)
 b(0,-.212,0,.13,.046,.147,i%2?shoe:shirt)
 b(0,-.278,-.011,.104,.122,.11,skin)
 if(n<0)b(0,-.226,0,.141,.033,.151,ink)
 b(.042*n,-.25,-.061,.043,.082,.044,skin)
 const elbow=joint(arm,0,-.253,0,'elbow'+n)
 b(0,-.182,0,.167,.372,.184,pants)
 const thigh=joint(person,.103*n,.814,0,'hip'+n)
 b(0,-.168,0,.14,.347,.152,pants);b(0,-.316,0,.15,.044,.16,0x647482)
 const knee=joint(thigh,0,-.361,0,'knee'+n)
 sneaker();const foot=joint(knee,0,-.339,0,'ankle'+n)
 return (phase,pose)=>{
 arm.rotation.x=pose===5&&n===1?2.58:pose===6?.02:n===1&&pose===1?1.31:n===1&&pose===2?1.65:pose===3?.57-.8*Math.sin(phase):pose===4?.98:-.36*Math.sin(phase)
 elbow.rotation.x=pose===3?1.13+.14*Math.sin(phase):pose===4?.41:pose===1&&n===1?.64:pose===5&&n===1?.46:.158+.079*Math.cos(phase)
 arm.rotation.z=pose===5&&n===1?.41*Math.cos(phase):n===1&&pose===1?-.43:0
 thigh.rotation.x=pose>=5?0:.37*Math.sin(phase)+.085
 knee.rotation.x=pose>=5?0:-.12-.6*Math.max(0,Math.cos(phase))
 if(pose===3){thigh.rotation.x+=.28*Math.sin(phase);knee.rotation.x-=.64*Math.max(0,Math.cos(phase))}
 if(pose===4){thigh.rotation.x=1.55;knee.rotation.x=-1.55}
 foot.rotation.x=(pose===0?.16*Math.max(0,Math.sin(phase+.6)):0)-.8*(thigh.rotation.x+knee.rotation.x)
 }
 })
 shade(0,0,1.46,1.27,.72,person)
 person.position.x=x
 person.userData.motion=(phase,pose=0)=>{
 face.position.y=.74+.006*Math.sin(phase*2+i);face.position.x=.012*Math.sin(phase+i)
 face.rotation.x=pose===1||pose===4?-.34:0
 limbs.forEach((leg,j)=>leg(phase+j*Math.PI,pose))
 torso.position.y=.81+(pose>=5?.009:.024)*Math.abs(Math.sin(phase))
 torso.rotation.y=.114*Math.cos(phase);torso.rotation.z=pose===3?.051*Math.cos(phase):.021*Math.cos(phase)
 face.rotation.y=(pose===6?.37:.16)*Math.sin(phase+i)
 face.rotation.z=pose===5?.095*Math.cos(phase):.02*Math.cos(phase*.7)
 if(pose===6)face.rotation.x=.056*Math.cos(phase*2)
 torso.rotation.x=pose===3?-.165:pose===1?-.085:pose===4?-.11:0
 }
 return person
}
const people=[-.49,.37,.22,-.35,.71,0].map((x,i)=>makeWalker(x,i))
// Planar projections follow the moving instances without redrawing the static sun map.
const projections=[]
for(let obj of [...people,...riders]){
 obj.traverse(part=>{
 if(!part.isInstancedMesh)return
 let shadow=new T.InstancedMesh(part.geometry,new T.MeshBasicMaterial({color:0x242033,transparent:true,opacity:.53,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp,side:T.DoubleSide,forceSinglePass:true}),part.count)
 shadow.instanceMatrix=part.instanceMatrix;shadow.matrixAutoUpdate=false;shadow.frustumCulled=false;s.add(shadow)
 projections.push([part,shadow])
 })
}
export {riders,people,projections}

// Bake repeated outfits into poses. A single transformation per group moves the crowd.
export function promenade(){
 const walks=[]
 for(const [i,[x,z,len,n,side]] of [
 [-160,-702,16,3,1],[-175,-699,13,2],[-148,-699,7,2],[316,-388,20,3,1],[335,-385,14,2],[754,-1030,42,2],[794,-1010,16,2,1],[316,-588,17,3,1],[243,-1413,16,3,1],[271,-1993,19,3,1],[-341,-756,15,2,1],[151,-282,14,2,1],[428,-981,61,2],[-210,-1146,9,2,1],
 [-199,-1916,15,3],[-177,-1919,13,2],[-188,-1922,8,2,1],[-420,-1932,16,2,1],[-32,-1753,15,2,1],[63,-1746,24,3,1],[143,-1673,16,2],[51,-1233,48,4,1],[77,-1215,55,4,1],[63,-1276,25,2],[57,-1302,11,2,1],[62,-1407,63,5,1],[97,-1242,15,2,1],
 [-58,-54,25,2],[-60.5,-32,18,1],[-59,-23,11,2],[-52,-65,10,2],[-54,-76,6,3],
 [18,-27,15,2],[-17,-26,11,2],[7,-18,14,2],[-21,-16,10,1],[-6,-32,7,1],
 [2.8,-69,19,2],[-3.7,-77,16,1],[6.6,17,8,1],[-4,15,7,2],[36,-29,3,2],
 [-53,-87,5,1],[19,-40,5,2],[-24,-33,6,2],
 [-98,-477,42,2,1],[-125,-473,56,1,1],[-65,-496,25,2,1],[-145,-494,30,2,1],[-244,-478,34,2,1],[-296,-481,23,1,1],
 [-1,-166,46,2],[-9,-296,34,2],[-1,-392,57,1],[-4,-590,67,2],[-7,-490,24,2],[-226,-520,16,2],[-265,-443,18,3],[4,-1046,16,2,1],[14,-1051,14,1,1],[24,-1049,11,2],[24,-1017,18,2],[10,-1070,14,1],[-14,-1094,37,2],[-16,-1027,36,1],[6,-1145,8,2,1],[25,-1093,17,1],[-38,-1063,24,2],[77,-1055,20,2,1]
 ].entries()){
 const group=new T.Group();s.add(group)
 const members=[]
 for(let j=0;j<n;j++){
 const p=people[(i+j)%5];members.push(p)
 p.position.set((j-(n-1)/2)*.88,0,.47*j);p.rotation.y=j%2?-.18:.15
 p.userData.motion(i+j*2);p.updateMatrixWorld(true)
 p.traverse(piece=>{
 if(!piece.isInstancedMesh)return
 for(let k=0;k<piece.count;k++){
 const m=new T.Matrix4(),col=new T.Color()
 piece.getMatrixAt(k,m);piece.getColorAt(k,col);a.push([m.premultiply(piece.matrixWorld),col])
 }
 })
 }
 const obj=batch();obj.castShadow=false;group.add(obj)
 const shadow=new T.InstancedMesh(obj.geometry,projections[0][1].material,obj.count)
 shadow.instanceMatrix=obj.instanceMatrix;shadow.matrixAutoUpdate=false;shadow.frustumCulled=false;s.add(shadow);projections.push([obj,shadow])
 walks.push((t,cam,on)=>{
 if(!on||cam&&Math.hypot(x-cam.x,z-cam.z)>len+160){group.visible=shadow.visible=false;return 0}
 group.visible=true;shadow.visible=true

 const ang=t*(.94+.1*(i%5))/len+4.4*i
 const m=new T.Matrix4()
 let slot=0
 for(const [j,p] of members.entries()){
  p.position.set((j-(n-1)/2)*.88,0,.47*j);p.rotation.y=j%2?-.18:.15
  const chatting=n>1&&Math.abs(Math.sin(ang))<.18
  if(chatting)p.rotation.y=(j-(n-1)/2)*1.23
  p.userData.motion(chatting?t*3:-len*Math.cos(ang)*4.55+i+j*2,chatting?(j===0&&Math.sin(t)>.33?5:6):0)
  p.updateMatrixWorld(true)
  p.traverse(piece=>{
   if(!piece.isInstancedMesh)return
   for(let k=0;k<piece.count;k++){
    piece.getMatrixAt(k,m)
    obj.setMatrixAt(slot++,m.premultiply(piece.matrixWorld))
   }
  })
 }
 obj.instanceMatrix.needsUpdate=true
 group.position.set(x+.53*Math.sin(ang),.052+.023*Math.sin(t*9+i),z+len*Math.cos(ang))
 if(side)group.position.set(x+len*Math.cos(ang),group.position.y,z-.53*Math.sin(ang))
 group.rotation.y=(side?Math.PI/2:0)+Math.atan2(-.53*Math.cos(ang),len*Math.sin(ang))
 return n
 })
 }
 return (t,cam,on=true)=>walks.reduce((count,f)=>count+f(t,cam,on),0)
}
