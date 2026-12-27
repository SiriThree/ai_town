import * as T from 'three'
import {s,b,batch,take} from './core.js'
import {people} from './cast.js'
import {earn} from './passport.js'
import {book,save} from './bonds.js'
import {cats} from './nearby.js'
import {state} from './students.js'
import {name} from './commons.js'
import {skyState} from './phenology.js'
const $=id=>document.getElementById(id)
book.stamps??=[]
export const activities=[
 ['东中院取景','emid',665,'按 P 拍摄红色 SJTU 装置'],
 ['草坪百团招新','fair',940,'选择想加入的社团'],
 ['思源湖暮色','amber',1062,'按 P 记录夕照'],
 ['夜访西一区','kitten',1180,'找到橘猫，和它打个招呼'],
 ['学院开放日','machine',590,'拍下机械楼的屋顶挑檐'],
 ['电院光影展','electric',990,'记录弧廊和双圆端']
]
function tents(){
 const g=new T.Group(),colors=[0xa32a2a,0x277c74,0x305480,0xdf7537],ivory=0xffebc6
 const before=new Set(s.children)
 for(let j=0;j<4;j++){
  const x=-253+j*5,z=-513,k=colors[j]
  for(let a of [-2,2])for(let d of [-1.5,1.5])b(x+a,1.38,z+d,.077,2.76,.076,ivory)
  for(let l=0;l<11;l++)b(x,2.7+l*.079,z,4.44-l*.28,.096,3.7-l*.3,k)
  for(let n=-5;n<=5;n++)b(x+n*.394,2.54,z+1.71,.393,.31,.142,n%2?k:ivory)
  b(x,.43,z+.76,3.38,.86,.74,k);b(x,.902,z+.76,3.49,.096,.82,ivory)
  b(x,1.93,z-1.48,3.9,1.5,.12,ivory)
  name(x,2.05,z-1.393,['光影摄影社','交大骑行社','天文协会','自然观察社'][j],3,.569,0,'#193441')
  for(let l=0;l<9;l++){
   b(x-1.38+l*.35,1.014,z+.76,.269,.113,.37,l%3?k:0xecd0aa)
   b(x-1.38+l*.35,1.089,z+.73,.197,.046,.21,0xf3e6d4)
  }
  for(let d of [-1,1])for(let i=0;i<3;i++)b(x+2*d,2.53+i*.327,z+1.41,.31,.405,.34,colors[(j+i)%4])
 }
 g.add(batch(take(),true))
 for(let child of [...s.children])if(!before.has(child))g.add(child)
 const actors=[]
 for(let j=0;j<20;j++){
  const p=people[j%5],pos=p.position.clone(),rot=p.rotation.clone()
  p.position.setScalar(0);p.rotation.set(0,0,0);p.userData.motion(j,j%3===0?5:6);p.updateMatrixWorld(true)
  const list=[]
  p.traverse(o=>{if(o.isInstancedMesh)for(let k=0;k<o.count;k++){
   const m=new T.Matrix4(),c=new T.Color();o.getMatrixAt(k,m);o.getColorAt(k,c)
   list.push([m.premultiply(o.matrixWorld),c])
  }})
  p.position.copy(pos);p.rotation.copy(rot)
  const obj=batch(list,true)
  obj.position.set(-253+j%4*5+(j<4?0:Math.sin(j*5.01)*1.61),.09,j<4?-513:-510.36+Math.floor(j/4)*.947)
  obj.rotation.y=j<4?Math.PI:Math.cos(j)*.54;g.add(obj);actors.push(obj)
 }
 s.add(g);return {g,actors}
}
export function calendar(api){
 const {g,actors}=tents()
 let current=-1
 function paint(){
  $('activityList').replaceChildren()
  for(let [i,[title,,m]] of activities.entries()){
   const b=document.createElement('button')
   b.textContent=(book.stamps.includes(i)?'✓ ':'')+Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+'　'+title
   b.onclick=()=>{api.go(activities[i][1],true);api.time(m);$('activityList').hidden=true}
   $('activityList').append(b)
  }
 }
 function mark(i,msg){
  if(!book.stamps.includes(i)){book.stamps.push(i);book.log.unshift('校园印章 · '+activities[i][0]+'　'+msg);book.log.length=Math.min(book.log.length,40)}
  api.toast(msg+'　·　'+book.stamps.length+' / 6');save();current=-1
 }
 $('events').onclick=()=>{paint();$('activityList').hidden=!$('activityList').hidden;$('rooms').hidden=true}
 $('eventDo').onclick=()=>{
  if(current===1){
   earn('club');book.club=$('club').value;mark(1,'已加入'+book.club)
  }else if(current===3){api.greet();mark(3,'小猫朝你转了转头')}
  else if(current>=0)api.photo()
 }
 return {
  captured(){if([0,2,4,5].includes(current))mark(current,'照片已生成')},
  tick(cam,t,m,mode){
   const live=m>=840&&m<1060
   g.visible=live&&cam.position.distanceToSquared(new T.Vector3(-245,1,-513))<142**2
   if(g.visible)actors.forEach((p,i)=>{p.rotation.y=(i<4?Math.PI:Math.cos(i)*.54)+.19*Math.sin(t+i);p.position.y=.085+.015*Math.sin(t*3+i)})
   let index=activities.findIndex(([,id,h])=>mode===id&&Math.abs(m-h)<(id==='fair'?97:42))
   if(state.current||mode==='tour')index=-1
   if(index===current)return
   current=index;$('taskbar').hidden=index<0
   if(index<0)return
   $('club').hidden=index!==1
   $('eventDo').textContent=['拍照','加入社团','拍照','打招呼','拍照','拍照'][index]
   $('eventHint').textContent=(book.stamps.includes(index)?'✓ ':'')+activities[index][3]
  }
 }
}
