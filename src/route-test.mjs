import './verify.mjs'
import {course,length} from './network.js'
import {collision} from './core.js'
let last=-3,count=0
for(let d=0;d<length;d+=.15){
 const p=course.getPointAt(d/length)
 if(collision(p.x,p.z,.55)){
 if(d-last>1)console.log('obstacle',Math.round(d),p.x.toFixed(2),p.z.toFixed(2))
 count++;last=d
 }
}
if(count)throw new Error(count+' blocked samples')
console.log('route clear',length)
for(let [x,z] of [[-51,-475],[-286,-533],[-5,-286],[-22,-269],[-305,-478]])if(collision(x,z,.42))throw Error('bad spawn '+[x,z])
for(let z of [-475,-495])for(let x=-54;x>=-189;x-=.2)if(collision(x,z,.5))throw Error('bridge blocked '+[x,z])
for(let z of [-460,-485,-509])if(!collision(-107,z,.42))throw Error('missing water barrier')
console.log('spawns and shoreline clear')
const {park}=await import('./canopy.js')
if(!park.image.data.some(v=>v>0))throw Error('East canopy missing')
const {commute}=await import('./network.js')
for(let d=0;d<=commute.getLength();d+=.15){
 let p=commute.getPointAt(d/commute.getLength())
 if(collision(p.x,p.z,.55))throw Error('road collision '+p.x+' '+p.z)
}
console.log('commute',commute.getLength())
for(const [x,z] of [[-12,-1048],[-9,-1145],[132,-1094],[16,-1048]])if(collision(x,z,.42))throw Error('blocked spawn '+[x,z])
for(const [x,z] of [[-56,-1062],[35.8,-1048],[89,-1165],[89,-1092],[89,-1019]])if(!collision(x,z,.42))throw Error('missing barrier '+[x,z])
for(let z=-1200;z<-992;z+=.2)if(collision(132,z,.42))throw Error('rear walk '+z)
for(let x=16;x<34.3;x+=.2)if(collision(x,-1048,.42))throw Error('entry '+x)
console.log('library spawns, walk, facade and water OK')
const {lakeRide}=await import('./network.js')
for(let d=0;d<lakeRide.getLength();d+=.15){
 let p=lakeRide.getPointAt(d/lakeRide.getLength())
 if(collision(p.x,p.z,.55))throw Error('lake ride '+d+' '+p.x+' '+p.z)
}
for(let [x,z] of [[5,-1374],[48,-1302],[-10,-1224],[62,-1268]])if(collision(x,z,.42))throw Error('lake spawn '+[x,z])
for(let x=42;x<63;x+=.2)if(collision(x,-1302,.42))throw Error('pier '+x)
for(let z=-1302;z<-1224;z+=.2)if(collision(62,z,.42))throw Error('access '+z)
for(let x of [18,25,39])if(!collision(x,-1302,.42))throw Error('water '+x)
console.log('lake ride, pier and water OK',lakeRide.getLength())
const {crossing,promenadeRoute,elevation,centerX}=await import('./road.js')
for(let curve of [crossing,promenadeRoute]){
 let L=curve.getLength(),hits=0,last=-10,v=0
 for(let d=0;d<=L;d+=.12){
  let {x,z}=curve.getPointAt(d/L),y=elevation(x,z)
  if(collision(x,z,.56)||Math.abs(y-v)>.025||z<-1468&&z>-1612&&Math.abs(x-centerX(z))>5.38){
   if(d-last>1)console.log('hit',d.toFixed(1),x.toFixed(1),z.toFixed(1));hits++;last=d
  }
  v=y
 }
 console.log('route',L,'blocked',hits)
 if(hits)process.exitCode=1
}
const {valid}=await import('./navigation.js')
for(let curve of [crossing,promenadeRoute]){
 const L=curve.getLength()
 for(let d=0;d<L;d+=.12){
  const {x,z}=curve.getPointAt(d/L)
  if(!valid(x,z))throw Error('Cannot take over at '+d+' '+x+' '+z)
 }
}
for(let [x,z] of [[152.4,-1477],[-199,-1910],[-447,-1945],[151,-1420]])if(!valid(x,z))throw Error('Spawn '+x+' '+z)
for(let z=-1471;z>-1610;z-=.2){
 const x=centerX(z)
 if(!valid(x+1.78,z)||!valid(x-1.78,z)||valid(x+6,z)||valid(x-6,z))throw Error('Tunnel lateral clearance '+z)
}
console.log('Manual control and both lanes clear')
