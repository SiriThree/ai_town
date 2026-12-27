import * as T from 'three'
export const seats=[]
export const skyState={season:2,weather:0,revision:0}
export const season={value:2},weather={value:0}
export const overcast={value:0},rain={value:0},snow={value:0},wet={value:0}
export function setSky(s,w){
 if(s!==season.value)skyState.revision++
 season.value=skyState.season=s;weather.value=skyState.weather=w
 overcast.value=[0,.77,.91,.7,.36,.86][w]
 rain.value=+(w===2);snow.value=+(w===5);wet.value=w===2?.89:w===4?1:0
}
// Camphor, plane, ginkgo, cherry, maple, redwood, willow, hydrangea, litter.
const hues=[
 [0x669239,0x96b945,0x97bc4c,0xffb5c7,0xb44632,0x7db249,0x97bb46,0xf8bddb,0xffd1e0],
 [0x367344,0x55842c,0x6f982d,0x4f882b,0x408642,0x347353,0x89ae35,0x9890ee,0x627f2d],
 [0x496832,0xb67c39,0xf5bd27,0xc66328,0xb7341d,0xaf4a20,0xafac35,0xad7f39,0xe8891c],
 [0x355b49,0x76513b,0x745637,0x674834,0x6f4832,0x8e5c3e,0x796848,0x654e3b,0x8d6246]
].map(row=>row.map(k=>new T.Color(k)))
const con=new T.Color(),unit=new T.Matrix4()
export function tintPage(page){
 const mesh=page.mesh,k=skyState.season
 if(!mesh||page.last===skyState.revision)return
 page.last=skyState.revision
 let touched=false
 for(let i=0;i<page.list.length;i++){
  const [m,c,tag]=page.list[i]
  if(!tag)continue
  touched=true
  const type=tag%10-1,light=Math.floor(tag/10)/100
  con.copy(hues[k][type]).multiplyScalar(light)
  const seed=m.elements[12]*7+m.elements[14]*3
  const warm=Math.sin(seed)
  if(type===7&&k===1)con.lerp(new T.Color(warm>0?0xf181b9:0x78bfff),.45)
  if(k===0&&type===3)con.lerp(white,.31+.22*warm)
  if(k===2){
   const mass=Math.sin(m.elements[12]*.64+m.elements[14]*.41)
   con.g*=1+.14*warm+.089*mass;con.b*=.93
   if(type===1)con.lerp(olive19,.36+.24*mass)
   if(type===2)con.g*=1+.087*mass
  }
  if(k===0&&type===8)con.lerp(white,.34)
  if(k===3&&type!==0||type===8&&k===1){
   const thin=type===5?.22:type===8?.47:.001
   unit.copy(m);unit.scale(sc.setScalar(thin));mesh.setMatrixAt(i,unit)
  }else mesh.setMatrixAt(i,m)
  mesh.setColorAt(i,con)
 }
 if(touched){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
}
const olive19=new T.Color(0x8d8937)
const white=new T.Color(0xffeee5),sc=new T.Vector3()
