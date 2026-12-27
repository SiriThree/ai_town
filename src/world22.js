import {book} from './bonds.js'
import {residents,places,dayActors} from './students.js'
import {advanceDay,term} from './term.js'
import {resolveEvents,circles} from './society.js'
import {setSky} from './phenology.js'
import {traversable} from './terrain22.js'
import blocks from './barriers22.json' with {type:'json'}
const grid=new Map(),cell=x=>Math.floor(x/16)
for(const b of blocks){
 const [x,z,w,d]=b
 for(let i=cell(x-w-1);i<=cell(x+w+1);i++)for(let j=cell(z-d-1);j<=cell(z+d+1);j++){
  const k=i*1000+j
  if(!grid.has(k))grid.set(k,[])
  grid.get(k).push(b)
 }
}
const collision=(x,z,r)=>grid.get(cell(x)*1000+cell(z))?.some(([a,b,w,d])=>Math.abs(x-a)<w+r&&Math.abs(z-b)<d+r)
export function clear(p,x,z){
 const n=Math.max(1,Math.ceil(Math.hypot(x-p.x,z-p.z)/.2))
 for(let i=1;i<=n;i++)if(!traversable(p.x+(x-p.x)*i/n,p.z+(z-p.z)*i/n,collision))return false
 return true
}
export function simulation(db){
 db.exec('CREATE TABLE IF NOT EXISTS campus(id INTEGER PRIMARY KEY, stamp INTEGER, minute REAL, data TEXT)')
 const old=db.prepare('SELECT * FROM campus WHERE id=1').get()
 if(old)Object.assign(book,JSON.parse(old.data))
 let stamp=old?.stamp??Date.now(),minute=old?.minute??460,info,actors
 const rate=3,write=db.prepare('INSERT OR REPLACE INTO campus VALUES(1,?,?,?)')
 function tick(){
  const now=Math.max(Date.now(),stamp)
  minute+=(now-stamp)*rate/60000;stamp=now
  while(minute>=1440){advanceDay(residents,places);minute-=1440}
  const day=book.day,season=(2+Math.floor((day-1)/32))%4,weather=[0,1,0,3,0,2,0,1][(Math.floor(minute/360)+day*3)%8]
  setSky(season,weather)
  const t=((day-1)*1440+minute)*60/rate
  circles(residents,places);resolveEvents(residents,places,minute)
  actors=dayActors(minute,t,true).map(a=>[a.index,+a.x.toFixed(2),+a.z.toFixed(2),a.yaw,a.R.ride?1:0,a.skin,a.phase,a.velocity,a.lean,a.scale,a.status])
  const u=t%40
  info={t:'world',day,minute,rate,stamp,season,weather,total:residents.length,outside:actors.length,title:term().title,
   guide:{id:0,name:'小思',color:2,x:-2.6,z:5+Math.abs(u-20)*.54,yaw:u<20?0:Math.PI,bike:false}}
 }
 tick()
 return {info:()=>info,tick,save(){write.run(stamp,minute,JSON.stringify(book))},near(p){return {...info,actors:actors.filter(a=>Math.hypot(a[1]-p.x,a[2]-p.z)<195)}}}
}
