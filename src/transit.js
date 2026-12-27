import {b,batch,take} from './core.js'
export const stops=[[-1210,'学森路'],[-875,'北区路口'],[-585,'七餐'],[-350,'机械楼']]
export function shuttle(){
 const navy=0x1f4754,ivory=0xf9ecd4
 b(0,.83,0,2.44,1,8.15,0xa22723)
 b(0,1.84,0,2.42,1.13,8.11,navy)
 b(0,2.56,0,2.46,.34,8.16,ivory);b(0,2.84,.12,1.66,.28,4.1,0x868c8d)
 for(let d of [-1,1]){
  for(let i=-3;i<=3;i++)b(d*1.223,1.85,i*1.26,.07,1.18,.091,ivory)
  b(d*1.233,.99,0,.041,.17,8.12,ivory)
  for(let j of [-1,1]){
   b(d*1.17,.43,j*2.62,.33,.85,.86,0x191f25);b(d*1.35,.43,j*2.62,.064,.46,.47,0x929398)
   b(d*.86,.81,j*4.1,.49,.24,.08,j===1?0xffe398:0xff4932)
  }
 }
 for(let d of [-1,1]){
  for(let j=-3;j<=3;j++){
   b(1.242*d,1.79,j*1.12,.036,.39,.31,0x59676a)
   b(1.246*d,2.02,j*1.12,.04,.21,.21,0x71543b)
  }
  for(let i=0;i<4;i++)b(1.256*d,.56,1.2-i*.68,.024,.084,.45,ivory)
  b(1.26*d,1.47,2.42,.036,1.89,.94,navy)
  b(1.286*d,1.52,2.42,.03,1.79,.07,ivory)
  b(d*1.29,2.02,3.91,.33,.23,.14,navy)
  b(0,2.27,4.079*d,1.26,.23,.052,0xefaf44)
 }
 for(let row=-3;row<=3;row++)for(let d of [-1,1]){
 b(.74*d,1.23,row*.86,.54,.63,.45,navy);b(.74*d,1.74,row*.86,.33,.36,.32,0xf1b889)
 }
 const body=batch(take(),true)
 return (t,cam,follow)=>{
  let q=(t%240)/30,j=Math.floor(q),i=j<4?j:7-j,next=j===3||j===7?i:i+(j<4?1:-1)
  let a=Math.min(1,Math.max(0,(q-j-.16)/.84)),f=a*a*(3-2*a)
  const z=stops[i][0]*(1-f)+stops[next][0]*f
  let turn=(j===3||j===7)?Math.PI*f:0,heading=(j<4?0:Math.PI)+turn
  const x=428-2.77*Math.cos(heading),Z=z+(j<4?1:-1)*Math.sin(turn)*5
  body.position.set(x,.061+.018*Math.abs(Math.sin(t*6))*Math.sin(a*Math.PI),Z);body.rotation.x=.022*Math.sin(2*Math.PI*a);body.rotation.y=heading
  body.visible=follow||Math.hypot(cam.position.x-x,cam.position.z-Z)<165
  if(follow){
   cam.position.set(x-8*Math.cos(heading)-12*Math.sin(heading),4.23,Z-12*Math.cos(heading)+8*Math.sin(heading))
   cam.lookAt(x,1.4,Z)
  }
  return {i,next,z:Z,x,label:a===0?'停靠 · '+stops[i][1]:i===next?'终点调头':'下一站 · '+stops[next][1]}
 }
}
