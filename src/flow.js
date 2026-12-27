import {elevation} from './road.js'
import {skyState,seats} from './phenology.js'
import {residents,visible,dayActors,state} from './students.js'
import * as T from 'three'
import {s,collision} from './core.js'
import {riders,people,projections} from './cast.js'
import {approach} from './food.js'
import {path} from './network.js'
export const shifts=[468,710,1030,1115]
const routes=[]
// Directed origin/destination pairs. Each profile is the simultaneous population at four peaks.
function line(points,profile,width=1,ride=false,queue=0){
 const curve=path(points),length=curve.getLength()
 routes.push({curve,length,profile,width,ride,queue})
}
const avenue=[[-430,-1808],[-380,-1785],[-341,-1781],[-265,-1781],[-223,-1781]]
for(let [i,[x,z]] of [[-265,-1817],[-341,-1824],[-430,-1873]].entries()){
 const street=avenue.slice([3,2,0][i])
 const pts=[[x,z-13],[x,street[0][1]-9],...street,[-223,-1773],[-223,-1752],approach(i===0?-4.78:i===1?4.87:6.13,15),approach(i===0?-4.78:i===1?4.87:6.13,8),approach(i===0?-4.78:i===1?4.87:6.13,1.6)]
 line(pts,[6,36+i*10,11,4],1.68,false,9)
 line([approach(-5.94-.52*i,1.6),approach(-5.62-.53*i,8),approach(-2.11-i*1.23,18),...pts.slice(0,-3).reverse()],[29+i*10,9,5,3],1.18)
 routes.at(-1).exit=true
 line([[x-1.55,z-21],[x-1.55,z],[x-1.55,street[0][1]-4]],[7,6,5,2],.47)
}
for(let i of [-1,1]){
 let pts=avenue.map(([x,z])=>[x,z+i*2.92])
 line(i===1?pts:pts.reverse(),[14,10,9,5],.49,true)
}
line([[-432,-1895],[-434,-1908],[-434,-1935],[-434,-1945],[-461,-1945],[-488,-1945],[-495,-1954],[-495,-2000],[-496,-2015],[-507,-2028],[-521,-2041]],[5,7,27,49],1.42)
line([[-521,-2040],[-510,-2026],[-498,-2010],[-495,-1962],[-490,-1946],[-454,-1945],[-414,-1945],[-401,-1947]],[5,6,15,8],1.4)
line([[-462,-1945],[-448,-1956],[-439,-1972],[-421,-1976],[-412,-1961],[-419,-1945]],[3,5,16,6],1.54)
line([[-415,-1986],[-418,-1970],[-418,-1956],[-408,-1945]],[2,2,10,3],1)
const journeys=['去一餐','前往下院','穿过下院','去一餐','前往中院','穿过中院','去一餐','前往上院','穿过上院','思源西路','思源西路','去菁菁堂','去仰思坪','草坪散步','草坪散步']
routes.forEach((R,i)=>R.label=journeys[i])
const extra=[]
function local(label,points,p,ride=false){
 const curve=path(points)
 extra.push({label,curve,length:curve.getLength(),ride,queue:0,width:ride?.69:1.47,profile:p})
}
for(let i of [-1,1]){
 const walk=(k,pts,p,b)=>local(k,i>0?pts:pts.reverse(),p,b)
 walk('宿舍林荫道',[[-472,-1706+i],[-330,-1706+i],[-264,-1706+i],[-226,-1706+i]],[19,15,18,12])
 walk('去南体',[[-407,-1663+i],[-330,-1663+i],[-285,-1663+i],[-226,-1663+i]],[6,7,15,8],true)
 walk('西21舍外',[[-297+i,-1663],[-297+i,-1680],[-297+i,-1706],[-297+i,-1760],[-297+i,-1781]],[13,9,8,6])
 walk('子衿街',[[-223,-1660],[-223,-1651],[-215,-1650],[-164,-1650]],[3,6,8,4])
 walk('穿过涵洞',[[-223+i,-1649],[-223+i,-1495],[-229,-1492],[-280,-1492]],[4,3,13,6],true)
}
import {walks} from './commons16.js'
for(const [title,pts,n,ride=false] of walks){
 for(let d of [1,-1]){
  local(title,d===1?pts:pts.slice().reverse(),d===1?[n,Math.ceil(.6*n),n,6]:[6,n,6,n],ride)
  const R=extra.at(-1)
  R.zone=new T.Box3().setFromPoints(R.curve.getPoints(18)).expandByScalar(190)
 }
}
export {routes,extra}
function demand(minute,p){
 const times=[330,415,468,502,594,673,710,754,817,963,1030,1115,1160,1300,1370]
 const [a,b,c,d]=p,values=[0,.12*a,a,.21*a,.12*b,.17*b,b,.52*b,.19*a,.3*c,c,d,.29*d,.18*d,0]
 let i=times.findIndex(t=>minute<t)
 return i<=0?0:Math.round(T.MathUtils.lerp(values[i-1],values[i],(minute-times[i-1])/(times[i]-times[i-1])))
}
export function sample(R,d,side){
 let u=Math.min(1,d/R.length),v=R.curve.getTangentAt(u),p=R.curve.getPointAt(u)
 const lane=side*R.width*(R.queue?T.MathUtils.smoothstep(R.length-d,7,23):R.exit?T.MathUtils.smoothstep(d,5,17):1)
 return [p.x+lane*v.z,p.z-lane*v.x,Math.atan2(-v.x,-v.z)]
}
const jackets=[0xe8cd9e,0x224679,0xe0e9dd,0xb83619,0x408d85].map(k=>new T.Color(k))
const fabrics=[0x416199,0xf3d28f,0x35594c,0xe2dad1,0xff824e,0x785e89,0x51798f,0x272e49,0x9f2e31,0xefeae0,0x82afa8,0x52602e,0xeea7ac].map(k=>new T.Color(k))
function frames(actor,bike,idx,pose=0){
 actor.position.set(0,0,0);actor.rotation.set(0,0,0)
 return Array.from({length:16},(_,j)=>{
  actor.userData.motion(j*Math.PI/8/(bike?1.9:1),pose);actor.updateMatrixWorld(true)
  let parts=[]
  actor.traverse(o=>{
   if(!o.isInstancedMesh)return
   for(let k=0;k<o.count;k++){
    const m=new T.Matrix4(),col=new T.Color()
    o.getMatrixAt(k,m);o.getColorAt(k,col);parts.push([m.premultiply(o.matrixWorld),col,!bike&&col.equals(jackets[idx]),!bike&&o.count>20&&o.parent.name==="spine"&&k>6])
   }
  })
  return parts
 })
}
export function flow(){
 const cast=[...people.slice(0,5),...riders.slice(0,2)].map((a,i)=>frames(a,i>=5,i))
 const poses=[cast,...[1,2,3,4,5,6].map(p=>people.slice(0,5).map((a,i)=>frames(a,false,i,p)))]
 const max=76000,mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.81}),max)
 mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);s.add(mesh)
 const shade=new T.InstancedMesh(mesh.geometry,projections[0][1].material,max)
 shade.instanceMatrix=mesh.instanceMatrix;shade.matrixAutoUpdate=false;shade.frustumCulled=false;s.add(shade)
 const base=new T.Matrix4(),tmp=new T.Matrix4(),col=new T.Color()
 let rand=54
 const r=()=>((rand=Math.imul(1664525,rand)+1013904223>>>0)/4294967296)
 // Different stride lengths, preferred lanes and reaction times. Each group gets its own phase.
 let id=0,previous=null
 const clamp=T.MathUtils.clamp
 for(const R of [...routes,...extra]){
  const n=Math.max(...R.profile)
  R.agents=[]
  for(let j=0;j<n;j++){
   const peer=(!R.queue&&!R.ride&&R.width>=1&&j%5===1)?R.agents[j-1]:null
   const seed=(j*.61803398875+r()*.012)%1
   const speed=peer?peer.speed:R.ride?3.76+1.5*r():1.08+.57*r()
   const d=peer?peer.d+.23:R.queue?((j*13)%n+.13)*R.length/n:seed*R.length
   const a={R,ox:0,oz:0,id:id++,j,d,speed,velocity:speed,scale:.91+r()*.16,skin:R.ride?5+j%2:Math.floor(r()*5),
    phase:r()*6.28,pace:.91+r()*.17,lean:0,lat:0,home:peer?.66:r()*1.58-.61,
    tint:new T.Color().setRGB(.63+r()*.54,.67+r()*.53,.64+r()*.54),
    peer,rest:0,next:16+38*r(),wait:0,service:2.17+r()*1.62}
   if(peer){peer.peer=a;peer.home=-.12}
   if(R.queue){
    if(j<5){a.d=R.length-.14-j*1.04;a.velocity=0}
    else a.d=((j-5)*.61803398875+.017)%1*(R.length-6.5)
   }
   a.fabric=fabrics[Math.floor(r()*fabrics.length)]
   a.lat=a.home
   R.agents.push(a)
  }
 }
 // Local separation, anticipatory braking and lane changes at intersections.
 function position(a){
  const [x,z,yaw]=sample(a.R,a.d,a.lat)
  a.x=x;a.z=z;a.yaw=yaw;a.dx=-Math.sin(yaw);a.dz=-Math.cos(yaw)
 }
 function advance(live,dt,t){
  const cells=new Map()
  for(const a of live){
   position(a)
   const cell=Math.floor(a.x/5)*10000+Math.floor(a.z/5)
   a.cell=cell
   if(!cells.has(cell))cells.set(cell,[])
   cells.get(cell).push(a)
  }
  for(const a of live){
   const R=a.R,left=R.length-a.d,queue=R.queue&&left<14
   let limit=a.speed*(1+.048*Math.sin(t*1.25+a.id)),goal=a.home+.092*Math.sin(t*.91+a.id)
   let turn=0,closest=10
   if(a.peer&&a.peer.j<R.count){
    const gap=a.peer.d-a.d
    if(Math.abs(gap)<4){limit+=clamp(gap*.38,-.44,.33);turn=.12*Math.sin(t*1.9+a.j)}
   }
   if(!R.queue&&!R.ride&&!a.peer&&R.width>1&&left>8&&a.d>8){
    if(t>a.next){a.rest=t+1.25+r()*3.2;a.next=t+28+42*r()}
    if(a.rest>t){limit=0;turn=.46*Math.sin(t*1.65+a.id)}
   }
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    const crowd=cells.get(a.cell+u*10000+v)
    if(!crowd)continue
    for(const b of crowd){
     if(a===b)continue
     const x=b.x-a.x,z=b.z-a.z,front=x*a.dx+z*a.dz,side=x*a.dz-z*a.dx
     const aligned=a.dx*b.dx+a.dz*b.dz
     if(front<-.22||front>(R.ride?4.78:2.7)||Math.abs(side)>1.38)continue
     const gap=R.ride||b.R.ride?1.42:.76
     if(queue&&b.R===R&&b.d>a.d)closest=Math.min(closest,b.d-a.d)
     if(Math.abs(side)>gap*.89)continue
     if(!queue&&b!==a.peer){
      let sign=aligned<-.28?1:(side>.04?-1:1)
      goal+=sign*(1-Math.abs(side)/gap)*(.81-Math.min(front,2.7)*.17)
     }
     if(front>0&&Math.abs(side)<gap*.72){
      if(aligned>.72)limit=Math.min(limit,Math.max(.035,(front-gap)*1.9+b.velocity*.72))
      else if(front<gap*1.45&&a.id>b.id)limit*=.42
     }
    }
   }
   if(queue){
    goal=0
    limit=Math.min(a.speed,Math.max(0,(closest-.88)*2.38))
    if(left<.24){a.wait+=dt;limit=a.wait<a.service?0:1.18;if(!limit)a.velocity=0}
    if(limit<.13)turn=.18*Math.sin(t*1.85+a.id)
   }
   a.target=limit;a.turn=turn;a.goal=clamp(goal,-1,1)
  }
  // Preserve order at single-file doors even after a frame stall or a shift change.
  for(const R of routes)if(R.queue){
   const line=R.agents.slice(0,R.count).filter(a=>a.d>R.length-19).sort((a,b)=>b.d-a.d)
   let maxD=R.length
   for(const a of line){
    a.queueLimit=maxD
    if(a.d>maxD)a.d=maxD
    maxD=a.d-.91
   }
  }
  for(const a of live){
   const step=dt*(a.R.ride?4.78:2.84)
   a.velocity+=clamp(a.target-a.velocity,-step*1.6,step)
   a.lat+=clamp((a.goal-a.lat)*2.65,-.63,.63)*dt
   a.lean+=(a.turn-a.lean)*Math.min(1,4*dt)
   if(a.queueLimit!==undefined){a.velocity=Math.min(a.velocity,Math.max(0,(a.queueLimit-a.d)/dt));a.queueLimit=undefined}
   a.d+=dt*a.velocity
   a.phase+=dt*a.velocity*(a.R.ride?1.9:4.65)*a.pace
   if(a.d>=a.R.length-1e-6){a.d=0;a.ox=a.oz=0;a.wait=0;a.lat=a.home;a.velocity=a.speed}
  }
 }
 // Ease away from shoulders at merges, without moving queued agents out of line.
 function separate(live,dt){
  if(!dt)return
  const areas=new Map()
  for(const a of live){
   position(a)
   a.pushX=a.pushZ=0
   const ix=Math.floor(a.x),iz=Math.floor(a.z)
   for(let x=ix-1;x<=ix+1;x++)for(let z=iz-1;z<=iz+1;z++){
    const others=areas.get(x*10000+z)
    if(!others)continue
    for(const b of others){
     const X=a.x+a.ox-b.x-b.ox,Z=a.z+a.oz-b.z-b.oz,D=Math.hypot(X,Z)
     const width=a.R.ride||b.R.ride?.94:.72
     if(D>width)continue
     const f=(width-D)*.55/Math.max(.001,D)
     a.pushX+=X*f;a.pushZ+=Z*f;b.pushX-=X*f;b.pushZ-=Z*f
    }
   }
   const cell=ix*10000+iz
   if(!areas.has(cell))areas.set(cell,[])
   areas.get(cell).push(a)
  }
  for(const a of live){
   const R=a.R
   let k=R.queue&&R.length-a.d<11?0:R.exit&&a.d<7?.27:.57
   const x=a.ox*(1-dt*1.58)+a.pushX*Math.min(1,dt*11)
   const z=a.oz*(1-dt*1.58)+a.pushZ*Math.min(1,dt*11)
   const mag=Math.min(1,k/Math.max(.001,Math.hypot(x,z)))
   a.ox=x*mag;a.oz=z*mag
   if(collision(a.x+a.ox,a.z+a.oz,.306)){a.ox=0;a.oz=0}
   a.x+=a.ox;a.z+=a.oz
  }
 }
 return (cam,t,m,project,light,enabled,direction=null,eco=false)=>{
  let n=0,total=0
  const live=[]
  const dt=previous===null?0:clamp(t-previous,0,.1);previous=t
  visible.length=0
  const near=cam.z< -1300&&cam.x<80
  if(enabled)for(const R of [...routes,...extra]){
   if(R.zone?!R.zone.containsPoint(cam):!near)continue
   R.count=Math.round(demand(m,R.profile)*([2,5].includes(skyState.weather)?R.ride?.35:.72:1))
   if(state.current?.R===R)R.count=Math.max(R.count,state.current.j+1)
   total+=R.count
   for(let j=0;j<R.count;j++)live.push(R.agents[j])
  }
  if(dt&&live.length){advance(live,dt,t);separate(live,dt)}
  if(!dt)for(const a of live){position(a);a.x+=a.ox;a.z+=a.oz}
  for(const p of residents)p.near19=Math.abs(p.x-cam.x)<215&&Math.abs(p.z-cam.z)<215
  const locals=state.shared??dayActors(m,t,enabled&&(cam.z< -860||cam.x>185)).filter(a=>!a.east?near||a===state.current:Math.hypot(cam.x-a.x,cam.z-a.z)<192||a===state.current)
  total+=locals.length
  live.unshift(...locals)
  if(live.length>245)live.sort((a,b)=>((a.x-cam.x)**2+(a.z-cam.z)**2)-((b.x-cam.x)**2+(b.z-cam.z)**2))
  for(const a of live){

    const {x,z,yaw,R}=a,dist=(cam.x-x)**2+(cam.z-z)**2
    if(dist>(eco?96:183)**2||dist<.88)continue
    if(direction&&dist>64&&(x-cam.x)*direction.x+(z-cam.z)*direction.z< -5)continue
    const gate=R.queue&&R.length-a.d<.4
    const y=elevation(x,z)+(a.playing?.149:a.running?.159:gate?.104:.107)
    base.makeRotationY(yaw+a.lean).scale(tmpV.setScalar(a.scale)).setPosition(x,y,z)
    const id=a.index??a.id, storm=[2,5].includes(skyState.weather)
    const sports=a.running||a.playing, umbrella=!R.ride&&!sports&&storm&&id%5!==1&&!a.status?.startsWith("避雨雪")
    const phone=!sports&&!R.ride&&!umbrella&&id%6===2
    const idle=a.velocity<.17&&!R.ride
    const pose=!R.ride&&!umbrella&&a.greetUntil>t?5:umbrella?2:phone?1:sports||a.leg?.rush&&a.inTransit&&!R.ride?3:idle?(a.waving||((t+id)%14<1.4)?5:6):0
    const frame=poses[pose][a.skin][idle?Math.floor(t*(pose===5?15:4))%16:Math.floor(a.phase*8/Math.PI)%16]
    if(n+frame.length+56>max)continue
    visible.push(a)
    const exercise=sports
    const block=(x,y,z,w,h,d,tint,angle=0)=>{
      tmp.makeRotationY(angle).scale(tmpV.set(w,h,d)).setPosition(x,y,z).premultiply(base)
      mesh.setMatrixAt(n,tmp);mesh.setColorAt(n++,col.setHex(tint))
    }
    if(R.ride&&light<.62){
     block(0,.89,-.66,.129,.113,.133,0xfffbd2)
     block(0,.7,.76,.128,.081,.105,0xe3291b)
    }
    if(!R.ride&&dist<42**2){
     const trim=[0xfff2cf,0x244369,0xb13532,0x264535][id%4]
     if(id%3===0)for(let side of [-1,1])block(side*.081,1.34,-.146,.14,.064,.043,trim)
     if(id%3===1){block(.076,1.13,-.166,.04,.26,.035,trim);block(.076,1.016,-.195,.116,.129,.022,0xffefcd)}
     if(id%3===2){block(.187,1.565,0,.073,.14,.14,trim);block(-.187,1.565,0,.073,.14,.14,trim);block(0,1.796,0,.37,.032,.07,trim)}
    }
    if(umbrella){
      const tint=[0xf08743,0x5d7695,0xbb3f3d,0x2c524e,0xe1bf74,0x364268,0x93b7b8][id%7]
      block(.275,1.72,-.53,.034,1.04,.034,0x393434)
      for(let k=0;k<4;k++){
       const radius=.72-k*.15
       for(let j=0;j<7;j++){
        const dx=(j-3)*radius/3.5
        block(.275+dx,1.936+k*.075,-.47,radius/3.45,.083,2*Math.sqrt(radius*radius-dx*dx),tint)
       }
      }
    }
    if(phone){block(.19,1.25,-.54,.112,.207,.032,0x191c23);block(.19,1.25,-.521,.09,.169,.01,0xa3cde9)}
    if(!R.ride&&!sports&&dist<65**2){
     if(skyState.season===3){
      const wool=[0xb22c22,0xe6aa46,0x1b354f,0xe4ddd1][id%4]
      block(0,1.406,0,.444,.148,.414,wool);block(-.124,1.197,-.18,.132,.377,.093,wool)
      block(0,1.765,0,.417,.135,.426,wool);block(0,1.853,0,.29,.099,.323,wool)
     }else if(id%4===0){block(0,1.612,.234,.131,.183,.184,0x352322);block(0,1.481,.299,.117,.195,.123,0x241919)}
    }
    if(a.playing&&a.index%2===0){
     const u=(t*(1.5+a.index%4*.12)+a.index*.23)%1
     const yBall=.31+4*u*(1-u)*.71
     mesh.setMatrixAt(n,tmp.makeScale(.26,.26,.26).setPosition(x+Math.sign(a.dx||1)*.42,yBall,z+.34));mesh.setColorAt(n++,col.setHex(0xe8631c))
     mesh.setMatrixAt(n,tmp.makeScale(.267,.029,.267).setPosition(x+Math.sign(a.dx||1)*.42,yBall,z+.34));mesh.setColorAt(n++,col.setHex(0x4b2119))
    }
    for(let [mat,color,shirt,pack] of frame){
     if((exercise||dist>(eco?26:54)**2)&&pack)continue
     mesh.setMatrixAt(n,tmp.multiplyMatrices(base,mat));mesh.setColorAt(n++,col.copy(shirt?a.fabric:color).multiply(a.tint))
    }
  }
  if(enabled&&near&&m>420&&m<1120&&![2,5].includes(skyState.weather)){
   for(let j=0;j<seats.length;j++){
    const [x,z,angle]=seats[j]
    if(j%4===1||Math.hypot(cam.x-x,cam.z-z)>86||n+180>max)continue
    base.makeRotationY(angle).setPosition(x,-.135,z)
    for(let [mat,color,shirt,pack] of poses[4][j%5][0]){
      if(pack)continue
      mesh.setMatrixAt(n,tmp.multiplyMatrices(base,mat));mesh.setColorAt(n++,shirt?fabrics[j%13]:color)
    }
    for(let k of [-1,1]){
     tmp.makeRotationX(-.42).scale(tmpV.set(.215,.043,.307)).setPosition(.11*k,1.045+.018*Math.sin(t+j),-.427).premultiply(base)
     mesh.setMatrixAt(n,tmp);mesh.setColorAt(n++,col.setHex(k>0?0xffedcb:0xd4d7b9))
    }
   }
  }
  mesh.visible=n>0;shade.visible=light>.02&&n>0;shade.count=mesh.count=n
  shade.matrix.copy(project);shade.matrix.elements[13]=.161;shade.matrixWorldNeedsUpdate=true
  if(n)for(let [attr,stride] of [[mesh.instanceMatrix,16],[mesh.instanceColor,3]]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,n*stride);attr.needsUpdate=true
  }
  return total
 }
}
const tmpV=new T.Vector3()
