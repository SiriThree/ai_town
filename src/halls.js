// Compact explorable interiors. World units are metres, positive Z points to the entrance.
import * as T from 'three'
import {book} from './bonds.js'
import {people} from './cast.js'
import {skyState} from './phenology.js'
export const halls=['主图 · 阅览区','一餐 · 一楼','中院 · 教室','东中院 · 研讨课','二餐 · 餐厅','东区 · 四人寝室','机动 · 数字设计实验室','七餐 · 玻璃花房']
export const meals=['川味小炒','陕西面食','养生锅','糖水粥铺']
export function buildHall(id,m,guest=null){
 const lib=id===0,dorm=id===5,food=id===7||id===1||id===4,cls=id===6||id===2||id===3,night=m>=1110||m<375
 const scene=new T.Scene(),solids=[],fixtures=[],walls=[],actors=[],seats=[],texts=[]
 const amber=0xe3ad70,walnut=0x73422c,oak=0xae7043,ivory=0xf2ebd9,steel=0x384143,teal=0x28595c
 let seed=128
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const V=(...v)=>new T.Vector3(...v),M=()=>new T.Matrix4()
 const pick=ls=>ls[Math.floor(rand()*ls.length)]
 const stop=(x,z,w,d)=>walls.push([x,z,w*.5+.23,d*.5+.23])
 function b(x,y,z,w,h,d,k,angle=0,lit=false){
  const mat=M().makeRotationY(angle).scale(V(w,h,d)).setPosition(x,y,z)
  ;(lit?fixtures:solids).push([mat,new T.Color(k).multiplyScalar(lit?1.63:.95+.06*rand())])
 }
 function label(str,x,y,z,w,h,fg='#fff3ce',bg='#133838',size=.6){
  const cv=document.createElement('canvas');cv.width=Math.floor(152*w/h);cv.height=152
  const ctx=cv.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,cv.width,152)
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='600 '+Math.floor(152*size)+'px "PingFang SC",sans-serif';ctx.fillText(str,cv.width/2,80,cv.width*.93)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
  panel.position.set(x,y,z);scene.add(panel);texts.push(panel)
 }
 const sky=night?0x203454:0xb2dbfa
 scene.background=new T.Color(sky)
 const grey=[1,.62,.39,.49,.82,.64][skyState.weather]
 const sun=new T.DirectionalLight(night?0x90bfff:0xffe0b2,night?.69:3.26*grey)
 sun.position.set(-15,6.7,lib?-6:4);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-16,right:16,top:10,bottom:-10,near:.5,far:52})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.013;sun.shadow.bias=-.00014
 scene.add(sun,new T.HemisphereLight(0xfff5e7,0xf5d5ba,night?.83:1.28))
 for(let z of [-6,0,6]){
  let light=new T.PointLight(0xffe0aa,night?41:17,13,1.6)
  light.position.set(0,4,z);scene.add(light)
 }
 const H=lib?5.85:4.76
 for(let j=-10;j<10;j++)for(let i=-8;i<8;i++)b(i+.5,-.043,j+.5,.993,.086,.993,pick(lib?[0xb9ab95,0xbcaf9c,0xbdb5a7]:[0xd9d6c9,0xccc9c3,0xd1cfc6]))
 b(0,-.13,0,16,.19,20,0x918878)
 b(0,H+.1,0,16,.2,20,lib?0x766654:ivory)
 b(0,H/2,-10,16,H,.22,ivory);b(0,H/2,10,16,H,.22,0xe2dbca)
 if(lib){
  b(8,H/2,-2,.2,H,16,ivory);b(8,H/2,9.5,.2,H,1,ivory)
  b(9,0,8,2,.12,4,oak)
  for(let i=0;i<32;i++){
   const z=5.8-i*.40625,y=.1+.2*i
   b(9,y,z,2.1,.2,.41,oak)
   b(9,y+.11,z+.17,2.1,.026,.06,amber)
   b(10,y+.66,z,.071,1.13,.071,steel)
   b(10,y+1.24,z,.12,.1,.46,walnut)
  }
  b(9,6.29,-8.48,2.11,.22,3.2,oak)
  b(0,6.29,0,16,.22,20,oak);b(0,12,0,16,.27,20,ivory)
  b(0,9.2,-10,16,5.6,.21,teal);b(0,9.2,10,16,5.6,.21,ivory)
  b(8,9.2,1.71,.2,5.6,16.6,ivory)
  b(-8,9.2,0,.2,5.6,20,ivory)
  for(let j=-9;j<10;j++){
   b(10.19,6,j,.17,12,.12,steel)
   b(-7.8,9.46,j,.13,3.61,.86,0x829da5)
  }
  for(let j=-2;j<=2;j++)for(let d of [-1,1]){
   b(3.6*d,7.18,3*j,4.7,.12,1.31,walnut)
   b(3.6*d,6.82,3*j,4,.77,.21,oak)
   b(3.6*d,7.42,3*j,4.62,.49,.11,teal)
   for(let k=-1;k<=1;k++){
    b(3.6*d+1.32*k,6.66,3*j+1,.56,.54,.52,teal)
    b(3.6*d+1.32*k,7.27,3*j+.33,.39,.05,.26,ivory)
   }
   b(3.6*d,11.3,3*j,3,.12,.39,0xffedc9,0,true)
  }
  label('二层　 /　 安静自习区',0,9.6,-9.79,6,1,'#f4dfba','#225256')
  label('2F  ↑',7.69,3.27,5.8,.69,.33)
 }else if(id===7){
  for(let i=-9;i<=9;i++){b(8,H/2,i,.16,H,.12,steel);b(7.99,H-.43,i,.34,.24,1,amber)}
  for(let i=-6;i<=6;i+=3)plant(7,i)
 }else b(8,H/2,0,.2,H,20,ivory)
 for(let i=-2;i<=2;i++){
  b(i*3.5,H-.16,0,.22,.36,20,ivory)
  for(let j=-2;j<=2;j++){
   const z=j*4
   b(i*3.5,H-.4,z,1.93,.13,.49,steel)
   b(i*3.5,H-.48,z,1.88,.07,.45,0xfff4d9,0,true)
   for(let n=0;n<6;n++)b(i*3.5-.43,H-.04,z+1.3+n*.06,.72,.09,.03,steel)
  }
 }
 for(let z=-10;z<=10;z+=2)b(0,H-.18,z,16,.36,.16,ivory)
 // Wall of windows with recessed sills and the campus beyond.
 b(-8,.42,0,.32,.84,20,ivory);b(-8,H-.39,0,.4,.78,20,ivory)
 for(let z=-10;z<=10;z+=2){
  b(-7.96,H/2,z,.15,H,.09,steel)
  b(-7.98,3.32,z,.155,.07,2,steel)
  b(-7.83,.85,z,.68,.125,2,amber)
  if((z+10)%6===0)b(-7.8,H/2,z,.61,H,.48,ivory)
  else b(-7.85,1.66,z,.09,.2,.04,amber)
 }
 for(let j=-12;j<12;j++){
  const z=j*2.1
  b(-32,2,z,8,15,2.14,0xaf5037)
  for(let l=-2;l<3;l++)b(-27.92,l*3.2+1,z,.24,1.96,1.69,night&&rand()<.48?0xffbf62:0x5983a0,0,true)
  const h=rand()*1.24+.53
  b(-14,-1,z,.4,6,.41,walnut)
  for(let i=0;i<46;i++){
   const w=rand()*.98+.24
   b(-14+rand()*2,h+rand()*3-1.7,z+rand()*3-1.5,w,w,w,pick([[0xfcb7ca,0xc1db6f],[0x507a28,0x9eba4a],[0xd07a19,0xf8b625],[0x374d40,0x668074]][skyState.season]))
  }
 }
 function figure(x,z,yaw,i,pose=4,mobile=false){
  const actor=people[i%5],base=M().makeRotationY(yaw).setPosition(x,pose===4?-.245:0,z)
  const pos=actor.position.clone(),rot=actor.rotation.clone()
  actor.position.setScalar(0);actor.rotation.set(0,0,0);actor.userData.motion(i*.45,pose);actor.updateMatrixWorld(true)
  const arr=[]
  actor.traverse(o=>{
   if(!o.isInstancedMesh)return
   for(let k=0;k<o.count;k++){
    if(o.count>20&&o.position.y>.79&&o.position.y<.85&&k>6)continue
    const mat=M(),col=new T.Color();o.getMatrixAt(k,mat);o.getColorAt(k,col)
    mat.premultiply(o.matrixWorld)
    if(!mobile)mat.premultiply(base)
    arr.push([mat,col])
   }
  })
  actor.position.copy(pos);actor.rotation.copy(rot)
  if(!mobile)solids.push(...arr)
  else{const obj=make(arr,false);obj.position.set(x,0,z);obj.rotation.y=yaw;actors.push(obj);return obj}
 }
 function make(arr,lit){
  const obj=new T.InstancedMesh(new T.BoxGeometry(),lit?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.63}),arr.length)
  arr.forEach(([mat,c],i)=>{obj.setColorAt(i,c);obj.setMatrixAt(i,mat)})
  obj.castShadow=obj.receiveShadow=!lit;scene.add(obj);return obj
 }
 function chair(x,z,dir,occupied,i){
  const colour=food?pick([0xb6502b,0x376f65,0xf5b84e]):lib?walnut:oak
  for(let a of [-1,1])for(let j of [-1,1])b(x+a*.215,.215,z+.21*j,.044,.43,.043,steel)
  b(x,.45,z,.53,.073,.49,colour)
  b(x,.68,z+.24*dir,.51,.44,.061,colour)
  if(occupied)figure(x,z,dir===1?0:Math.PI,i)
  else if(dir===1)seats.push([x,z])
 }
 function meal(x,z,flavor=0){
  b(x,.855,z,.59,.045,.34,0x82969a)
  for(let k of [-1,0,1]){b(x+.176*k,.905,z,.16,.081,.2,ivory);b(x+.176*k,.955,z,.127,.03,.144,[0x669739,0xbb5422,0xfff4de][k+1])}
  b(x+.28,.91,z,.018,.015,.36,walnut)
 }
 function books(x,z){
  for(let n=0;n<3;n++)b(x,.853+n*.035,z,.312,.03,.205,[0x994132,0xd1c8b5,teal][n],n*.14)
 }
 let serial=0
 for(let row=0;row<(dorm?0:cls?6:food?3:4);row++)for(let side of [-1,1]){
  const x=side*(lib?2.79:3.58),z=(cls?-5.45:food?-3.28:-5.05)+row*(cls?2.05:food?4.26:3.62),w=lib?3.74:4.95,d=cls?.61:1.21
  stop(x,z,w,d+1.85)
  b(x,.774,z,w,.1,d,cls?0xe0ba81:food?ivory:amber)
  b(x,.695,z,w-.08,.087,d-.05,walnut)
  for(let a of [-1,1])for(let l of [-1,1])b(x+a*(w/2-.16),.34,z+l*(d/2-.08),.071,.69,.072,steel)
  if(cls)b(x,.521,z-.23,w-.09,.317,.05,oak)
  if(lib){
   b(x,1.01,z,w,.46,.085,teal)
   for(let k of [-1,1])b(x+k*1.23,1.235,z,.046,.871,.047,steel)
   b(x,1.65,z,3.27,.09,.18,teal);b(x,1.594,z,3.18,.032,.15,0xffedaf,0,true)
   for(let k=-1;k<=1;k++)b(x+k*1.1,.96,z+.049,.166,.1,.04,ivory)
  }
  for(let dir of cls?[1]:[1,-1])for(let j=0;j<(lib?3:4);j++){
   const X=x+(j-(lib?1:1.5))*1.14,Z=z+dir*(d*.5+.36),n=serial++
   const reserved=guest&&row===1&&dir===1&&side===1&&j<=1
   const busy=rand()<(food?(m>=660&&m<780||m>=1030&&m<1150?.78:.31):cls?.64:.59)&&!reserved&&!(dir===1&&row===2&&j===1)
   if(id===6){
    b(X,.99,z,.072,.34,.075,steel)
    b(X,1.25,z,.9,.51,.059,0x172732)
    b(X,1.25,z+.032,.84,.454,.01,0x143d57)
    for(const [cx,r,teeth] of [[-.16,.059,8],[.07,.167,24]]){
     for(let k=0;k<teeth;k++){
      const a=2*Math.PI*k/teeth
      b(X+cx+r*Math.cos(a),1.27+r*Math.sin(a),z+.043,.046,.044,.009,cx>0?0x6bdbc7:0xfdb757)
     }
     b(X+cx,1.27,z+.043,.04,.04,.011,ivory)
    }
    b(X,1.064,z+.043,.67,.012,.01,0x599699)
    b(X,.85,z+.21,.51,.028,.14,steel)
   }
   chair(X,Z,dir,busy,n)
   if(!busy)continue
   const zz=z+dir*d*.29
   if(id===6)continue
   if(food){meal(X,zz);continue}
   books(X+.37,zz)
   b(X,.838,zz,.441,.021,.296,ivory)
   if(lib&&j%2===0){
    b(X,.989,zz-dir*.129,.456,.31,.03,steel)
    b(X,.989,zz-dir*.107,.415,.27,.012,0x8ec3cc,0,true)
   }
   if(n%3===0)b(X-.28,.95,zz,.081,.256,.081,teal)
  }
 }
 function plant(x,z){
  b(x,.29,z,.55,.58,.55,0xc6b197)
  for(let j=0;j<19;j++)b(x+rand()*.65-.32,.47+rand()*.78,z+rand()*.67-.33,.16,.24+rand()*.65,.18,pick([0x405b26,0x608235,0x829f37]))
 }
 plant(-6.98,-8.6);plant(6.95,7.8)
 let teacher,screen
 if(dorm){
  label('好好学习　天天向上',0,3.76,-9.44,4.35,.57,'#ffefcf','#8c342c')
  for(let d of [-1,1])for(let z of [-4.83,2.52]){
   const x=d*4.25
   stop(x,z,3.7,5.94)
   for(let u of [-1,1])for(let v of [-1,1])b(x+u*1.34,1.68,z+v*2.51,.12,3.36,.12,steel)
   b(x,2.32,z,2.79,.17,5.24,oak);b(x,2.52,z,2.63,.28,4.99,ivory)
   b(x,2.73,z-1.91,2,.19,.78,0xf7ecdd)
   b(x,2.74,z+.69,2.58,.19,3.16,[0x507c97,0x65886b,0xc7815d][book.style||0])
   b(x-d*1.35,3.21,z-.44,.076,.11,4.14,steel)
   for(let u=0;u<7;u++)b(x-d*1.44,.29+u*.317,z+1.95,.16,.085,.97,steel)
   b(x,.79,z,2.72,.11,2.32,oak);b(x+d*.89,1.28,z,.09,.78,1.25,steel)
   b(x+d*.83,1.28,z,.018,.671,1.11,0x8acddd,0,true)
   for(let u=0;u<8;u++)b(x+.1*u,1.14,z-.92,.094,.46+u%3*.066,.34,pick([teal,oak,amber,walnut]))
   b(x,1.14,z+.82,.064,.72,.065,steel);b(x-d*.18,1.52,z+.82,.45,.065,.12,steel)
   b(x-d*.36,1.46,z+.82,.24,.073,.18,[0xffe8aa,0xe5f7df,0xffbd88][book.style||0],0,true)
   b(x-d*.24,.851,z,.38,.062,.79,steel)
   b(x,1.12,z-1.86,2.59,2.23,1.09,0xd0a177);b(x-d*1.31,1,z-1.86,.06,.23,.08,steel)
   b(x-d*1.57,.45,z,.71,.1,.71,teal);b(x-d*1.57,.23,z,.12,.46,.12,steel)
   seats.push([x-d*1.57,z])
  }
  b(0,1.96,-9.63,6.7,2.3,.1,night?0x35415b:0x95cdea)
  for(let j=-3;j<=3;j++)b(j,1.97,-9.55,.07,2.35,.14,ivory)
  plant(-2,-8.5);plant(2,-8.5)
 }else if(lib){
  function shelf(x,z,w,turn){
   const B=(u,y,v,a,h,d,k)=>turn?b(x-v,y,z+u,d,h,a,k):b(x+u,y,z+v,a,h,d,k)
   stop(x,z,turn?.75:w,turn?w:.75)
   B(0,1.6,-.26,w,3.2,.13,0x492d23)
   for(let k of [-1,1])B(k*w*.5,1.64,0,.093,3.28,.7,walnut)
   for(let i=0;i<=7;i++){
    const y=.15+i*.432
    B(0,y,0,w,.077,.72,walnut)
    if(i===7)break
    for(let t=-w/2+.099;t<w/2-.052;){
     const a=.037+rand()*.059,h=.22+rand()*.14
     B(t,y+.04+h*.5,.067,a,h,.289,pick([0x375460,0xb17543,0xb5442b,0x577877,0xdfcfb2,0x342c30,0x854132]))
     B(t,y+.095,.216,a*.89,.019,.011,ivory)
     t+=a+.009
    }
   }
  }
  for(let i=-2;i<=2;i++){shelf(i*2.72,-9.28,2.68,false);shelf(7.34,i*3.51,3.44,true)}
  b(-7,.776,0,1.29,.105,16,amber);stop(-7,0,1.78,16)
  for(let j=-6;j<=6;j+=2){b(-6.14,.45,j,.52,.84,.48,walnut);books(-6.88,j)}
  label('A　 综合阅览区     /     READING ROOM',0,4.08,-9.85,7.5,.92,'#dbc093','#45332a',.45)
  for(let i of [-1,1]){
   b(i*1.1,.528,8.36,.32,1.056,.93,steel);b(i*1.1,1.066,8.36,.29,.055,.85,ivory)
   b(i*1.1,1.102,8.58,.16,.013,.18,0x64faba,0,true);stop(i*1.1,8.36,.32,.93)
  }
 }else if(food){
  if(id===7)label('第 七 餐 饮 大 楼',0,4.03,-7.12,6.58,.82,'#ffe7be','#207769')
  if(id===4)label('第 二 餐 饮 大 楼',0,4.03,-7.12,6.58,.82,'#ffe7be','#207769')
  stop(0,-8.9,15,2.3)
  for(let i=0;i<4;i++){
   const x=(i-1.5)*3.6,k=['#87342a','#205653','#9e4e21','#374c61'][i]
   b(x,.52,-8.25,3.58,1.04,1,teal)
   b(x,1.05,-8.25,3.61,.1,1.15,ivory)
   b(x,2.86,-8.6,3.6,1.39,2.5,walnut)
   label('0'+(i+1)+'　'+meals[i],x,3.05,-7.32,3.57,.79,'#fff1cc',k)
   label(['麻婆豆腐　 回锅肉','油泼面　 肉夹馍','菌菇锅　 飘香鸡锅','绿豆汤　 八宝粥'][i],x,2.41,-7.31,3.55,.44,'#ffe5b8','#251e18')
   b(x,2.17,-8,3.48,.04,.22,0xffebb6,0,true)
   figure(x,-9.28,Math.PI,i,6);b(x,1.796,-9.28,.49,.276,.49,ivory);b(x,1.084,-9.097,.5,.54,.082,ivory)
   for(let j=-2;j<=2;j++){b(x+j*.61,1.13,-8.16,.54,.096,.58,0x999b96);b(x+j*.61,1.203,-8.16,.45,.07,.47,pick([0xd77524,0x658131,0xefa64b]))}
   b(x+1.61,1.62,-8.12,.08,1.08,.077,steel)
  }
  for(let i=0;i<3;i++)figure(-1.8+i*.17,-7.24+.74*i,0,i,6,true)
 }else{
  b(0,.099,-8,12,.196,3.57,oak);stop(0,-8,12,3.5)
  b(0,2.1,-9.78,11.6,2.59,.16,steel)
  b(0,2.1,-9.64,11.46,2.45,.14,0x1b453b)
  for(let i of [-1,1]){
   label(id===6?'CAD   /   DESIGN':'P(A ∩ B) = P(A) P(B | A)',i*3.78,2.55,-9.55,3.51,.61,'#c5ddd0','#1b4138',.45)
   for(let k=0;k<28;k++)b(i*3.8+(k-14)*.08,1.56+Math.sin(k*.23)*.28,-9.53,.085,.04,.03,ivory)
  }
  b(0,2.58,-9.48,4.16,2.35,.07,0x24323c)
  label(id===6?'机械设计　/　齿轮传动':'概率论　/　条件概率',0,2.88,-9.39,4.06,1.28,'#123a43','#f2eee3',.39)
  label(id===6?'i = Z₂ / Z₁':'P(A | B) = P(A ∩ B) / P(B)',0,1.94,-9.39,4.06,.67,'#986235','#f2eee3',.41)
  label('饮 水 思 源　　 爱 国 荣 校',0,4.06,-9.78,7,.5,'#a52d25','#efe2cc')
  b(-2,.75,-7.21,1.64,1.1,.74,walnut);b(-2,1.31,-7.21,1.79,.11,.87,amber)
  b(0,H-.67,-2,.46,.19,.57,ivory);b(0,H-.31,-2,.05,.61,.05,steel)
  if(id===3){
   for(let i=-1;i<=1;i++)b(i*4.68,3.88,-6.5,4.5,.1,4.5,0xb7d7da)
   label('东中院　·　小组研讨',0,3.86,-9.42,5.6,.62,'#f8e7ca','#893733')
  }
  teacher=figure(1.8,-8,Math.PI,3,5,true);teacher.position.y=.2
 }
 // Wall panelling, service rails, and door to the corridor.
 for(let j=-9;j<=9;j++){
  if(lib&&j>=6||id===7)continue
  b(7.859,.62,j,.12,1.24,.987,cls?0xae784b:food?teal:walnut)
  b(7.764,1.27,j,.21,.085,1.01,amber)
  if(!lib&&j%3===0){
   b(7.816,2.52,j,.15,1.65,1.96,walnut)
   b(7.712,2.52,j,.075,1.47,1.78,ivory)
   for(let k=0;k<7;k++)b(7.639,2.2+rand()*.23,j-.63+k*.2,.078,.44+rand()*.62,.17,pick([teal,amber,oak]))
  }
 }
 for(let j of [-1,1]){
  b(j*.661,1.41,9.79,1.31,2.82,.15,walnut)
  b(j*.661,1.78,9.68,1.017,1.66,.07,0x406475)
  b(j*.19,1.21,9.57,.041,.49,.071,amber)
 }
 if(food){
  for(let j of [-1,1]){
   const x=j*6.84
   for(let z of [-3.72,3.46]){
    b(x,H*.5,z,.78,H,.81,0xd4c3a3);stop(x,z,.79,.81)
    for(let i=-4;i<=4;i++)b(x+i*.084,1.24,z+.431,.047,2.48,.04,walnut)
    b(x,2.58,z,.88,.16,.96,teal)
    b(x,2.47,z,.856,.044,.93,0xffcf72,0,true)
   }
  }
  for(let j=-8;j<=8;j++)b(j*.82,H-.62,-6.93,.21,.41,4.8,walnut)
  for(let x of [-4.72,4.72])for(let z of [-3,1,5]){
   b(x,H-.81,z,.029,1.36,.029,steel)
   for(let k=0;k<3;k++)b(x,H-1.57+k*.112,z,.75-.17*k,.12,.75-.17*k,teal)
   b(x,H-1.65,z,.58,.066,.58,0xffe3ac,0,true)
  }
 }
 if(lib)for(let j of [-1,1]){
  const x=j*3.35
  for(let k of [-1,1])b(x+k*.55,H-1.4,-2,.018,2.81,.022,steel)
  label(j<0?'A1　理工':'A2　生医',x,H-2.74,-2,1.62,.48,'#ffe3b8','#235051',.55)
 }
 let student=null
 if(guest&&!dorm){
   const w=lib?1.65:1.87,z=(cls?-3.4:food?.98:-1.43)+(cls?.665:.965)
   const reserved=seats.findIndex(([u,v])=>Math.abs(u-w)<.05&&Math.abs(v-z)<.05)
   if(reserved>=0)seats.splice(reserved,1)
   seats.sort((p,q)=>Math.hypot(p[0]-w-1.14,p[1]-z)-Math.hypot(q[0]-w-1.14,q[1]-z))
   const i=guest.index%5,coat=new T.Color([0xe8cd9e,0x224679,0xe0e9dd,0xb83619,0x408d85][i])
   const stand=figure(0,6.2,0,i,6,true),sit=figure(w,z,0,i,4,true)
   sit.position.y=-.245;sit.visible=false
   const c=new T.Color()
   for(const mesh of [stand,sit])for(let k=0;k<mesh.count;k++){
    mesh.getColorAt(k,c)
    if(c.equals(coat))mesh.setColorAt(k,guest.fabric)
   }
   if(food)meal(w,z-.57);else books(w,z-(lib?.59:.68))
   const move=(t)=>{
    const d=t*1.59,L=6.2-z
    stand.position.set(Math.min(w,Math.max(0,d-L)),.029*Math.abs(Math.sin(t*6)),Math.max(z,6.2-d))
    stand.rotation.y=-Math.min(1,Math.max(0,(d-L+.21)*2))*1.57
    stand.rotation.z=.028*Math.sin(t*6)
    sit.visible=d>=L+w;stand.visible=!sit.visible
    sit.rotation.y=.095*Math.sin(.86*t)
    return sit.visible
   }
   student={move,x:w,z}
 }
 const tray=solids.length
 meal(0,0)
 const dish=make(solids.splice(tray),false);dish.visible=false
 make(solids,false);make(fixtures,true)
 return {student,scene,seats,dish,walls,actors,teacher,night,dispose(){
  scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();o.dispose?.();o.shadow?.dispose()})
 }}
}
