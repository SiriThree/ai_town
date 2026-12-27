import {projects,additions} from './newcampus.js'
import {sites,expand} from './quarter.js'
import {cell} from './survey.js'
import {landmarks,doors} from './atlas.js'
import {world} from './core.js'
export const buildings=[...projects,...sites,['jing','菁菁堂',-540,-2061,60,54,4],['center','涵泽湖学生中心',63,-1436,148,56,4,55],
 ['arch','东大门',0,0,36,9,1,1],['library','图信大楼 · 主图书馆',58,-1090,86,124,7,31],
 ['dining','一餐',-194,-1736,47,55,3,14],['efood','二餐',-262,-1300,48,67,3,15],
 ['emid','东中院',-243,-1169,114,79,4,56],['elower','东下院',-132,-1168,79,74,4,34],['eupper','东上院',-427,-1168,90,76,4,57],
 ['middle','中院',-341,-1847,72,58,4,33],['upper','上院',-430,-1906,73,52,4,58],['lower','下院',-265,-1848,55,41,4,59],
 ['pao','包玉刚图书馆',-160,-1935,86,65,5,35],['edorm','东区公寓',-148,-1277,14,48,6,60],
 ['electric','电院',-160,-762,222,122,5,37],['machine','机械楼',-264,-234,108,85,8,54],['northside','北校区公寓群',820,-1030,286,273,17],['seven','七餐',316,-616,58,31,2,20],
 ['parcel','快递中心',-163,-1641,28,32,1,36]
].map(([id,name,x,z,w,d,floors,ref])=>{
 const anchor=landmarks[ref-1],entry=doors.find(p=>p[3]===id)
 const grade=anchor?(Math.hypot(anchor.x-x,anchor.z-z)<25?'A':'B'):'C';return {grade,sector:cell(x,z),outline:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>world(x+i*w/2,z+j*d/2)),id,name,x,z,w,d,floors,entry:entry?.slice(0,2),anchor,delta:anchor?Math.round(Math.hypot(anchor.x-x,anchor.z-z)):null,...world(x,z)}
})
export function review(g,p,index){
 const xy=(x,z)=>{const v=world(x,z);return [608+v.east*.224,205+v.south*.224]}
 const dot=(u,v,color,r)=>{g.fillStyle=color;g.beginPath();g.arc(u,v,r,0,7);g.fill()}
 g.fillStyle='#102b32';g.fillRect(0,0,680,490)
 for(let i=0;i<680;i+=44.8){g.fillStyle='#ffffff10';g.fillRect(i,0,1,490);g.fillRect(0,i,680,1)}
 g.textAlign='left';g.fillStyle='#f4dfb9';g.font='bold 18px system-ui';g.fillText('N ↑    闵行  /  校核底图',22,35)
 for(const pt of landmarks)dot(...xy(pt.x,pt.z),'#a1d6ce',4)
 for(const [i,b] of buildings.entries()){
  const [u,v]=xy(b.x,b.z)
  g.save();g.translate(u,v);g.rotate(-1.905);g.fillStyle=i===index?'#ffbe65':'#e9ddbe88';g.fillRect(-b.w*.112,-b.d*.112,b.w*.224,b.d*.224);g.restore()
  if(b.anchor){g.strokeStyle='#ff9063';g.beginPath();g.moveTo(u,v);g.lineTo(...xy(b.anchor.x,b.anchor.z));g.stroke()}
  if(b.entry)dot(...xy(...b.entry),'#fff',2.3)
 }
 const b=buildings[index],[u,v]=xy(b.x,b.z)
 g.strokeStyle='#ffd47c';g.lineWidth=2;g.beginPath();g.arc(u,v,19,0,7);g.stroke()
 g.fillStyle='#ffe0a8';g.fillText(b.name,Math.min(530,u+21),v-12)
 dot(...xy(p.x,p.z),'#ff6d69',6)
 g.fillStyle='#b3d6cf';g.font='16px system-ui';g.fillText('青点 参考位置　米色 建筑范围　白点 入口　红点 当前　｜　每格约 200 m',23,466)
}
