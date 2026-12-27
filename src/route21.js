import * as T from 'three'
import {nodes} from './atlas.js'
import {places,journey} from './students.js'
import {s} from './core.js'
import {elevation} from './road.js'
import {stops} from './transit.js'
let route=null
const marks=new T.InstancedMesh(new T.BoxGeometry(.34,.048,.34),new T.MeshBasicMaterial({color:0xffbb36}),1700)
marks.frustumCulled=false;marks.visible=false;s.add(marks)
export function guide(player,mode,toast){
 if(!route)return
 if(!['walk','bike'].includes(mode)){route=null;marks.visible=false;return}
 const {samples,to}=route
 let best=Infinity,idx=0
 for(let j=0;j<samples.length;j++){
  const p=samples[j],d=(p.x-player.x)**2+(p.z-player.z)**2
  if(d<best){best=d;idx=j}
 }
 if(idx>samples.length-3&&best<25){route=null;marks.visible=false;toast('到达 · '+places[to]);return}
 document.getElementById('sub').textContent='至 '+places[to]+'　'+Math.round((samples.length-1-idx)*route.spacing+Math.sqrt(best))+' m'+(best>64?'　请回到金色路线':'')
}
export function navigation({api,tab,button,close,line}){
 tab('出行',()=>{
  line('从当前视角附近的路网节点出发，沿金色指引移动。')
  const start=api.mode()==='walk'||api.mode()==='bike'?api.player:api.c.position
  const dist=k=>Math.hypot(start.x-nodes[k][0],start.z-nodes[k][1])
  const from=Object.keys(places).filter(k=>nodes[k]).sort((a,b)=>dist(a)-dist(b))[0]
  line('起点　'+places[from])
  let ride=false
  const method=button('步行 · 切换骑行',()=>{ride=!ride;method.textContent=ride?'骑行 · 切换步行':'步行 · 切换骑行';paint()})
  const list=document.createElement('div');document.getElementById('options21').append(list)
  function paint(){
   list.replaceChildren()
   for(const to of ['electric','food2','cafe7','mech','lib','middle','eastern','food','board','gym','parcel','phd']){
    if(from===to)continue
    const curve=journey(from,to),length=curve.getLength(),count=Math.min(1699,Math.ceil(length/2.3))
    button(places[to]+' · '+Math.ceil(length/(ride?5.5:2.85)/60)+'分',()=>{
     const pts=Array.from({length:count+1},(_,i)=>curve.getPoint(i/count))
     pts.forEach(({x,z},i)=>marks.setMatrixAt(i,new T.Matrix4().makeTranslation(x,elevation(x,z)+.155,z)))
     marks.count=pts.length;marks.instanceMatrix.needsUpdate=true;marks.visible=true
     route={to,samples:pts,spacing:length/count};api.begin(ride,pts[0],pts[1]);close()
    },list)
   }
  }
  paint();button('结束指引',()=>{route=null;marks.visible=false;close()})
  line('校巴 · '+(api.shuttle()?.label||'待发车'))
  button('乘车',()=>{api.go('bus');close()})
  if(api.mode()==='bus')button('就近下车',()=>{api.walk();close()})
 })
}
