import {applyDecision,thought} from './thinking.js'
import {book} from './bonds.js'
import {term} from './term.js'
import {agenda} from './agents.js'
import {skyState} from './phenology.js'
const traits=['好奇','外向','慢热','有条理','随性','专注']
const goals=['完成小组展示','约朋友打球','准备期末考试','拍一组校园照片','坚持每天运动','写完实验报告']
export const profile=id=>({trait:traits[(id*5+Math.floor(id/8))%6],goal:goals[id%6],rest:53+(31*id)%45,appetite:42+(id*13)%55})
export const wetNow=()=>[2,5].includes(skyState.weather)
export function plan(a,journey){
 const rain=wetNow(),g=a.group
 // Students coordinate the afternoon errand and exercise block with their roommate.
 const key=book.day+':'+Number(rain)+':'+(thought(a)?.day||0)+(thought(a)?.to||'')
 if(a.planKey===key)return
 a.planKey=key
 const pairEnergy=(profile(2*g).rest+profile(2*g+1).rest)/2
 const hungry=profile(2*g).appetite>69
 const exercise=rain?'gym':pairEnergy<66?'gym':a.sport
 const errand=rain||hungry?'market':g%2?'parcel':'market'
 a.day=a.base.map((h,i)=>{
  const to=a.east?h.to:i===6?errand:i===7?exercise:h.to
  const from=a.east?h.from:i===7?errand:i===8?exercise:h.from
  const curve=i?journey(from,to):null
  let label=a.east?h.label:i===6?(to==='parcel'?'取快递':hungry?'买点心':'买水果'):i===7&&exercise==='gym'?(rain?'室内避雨雪':pairEnergy<66?'拉伸放松':'体育课'):h.label
  let ride=h.ride&&!rain
  const rush=i===2&&h.m>468
  let speed=ride?4.16:rush?1.94:1.24+.056*(g%5)
  return {...h,from,to,label,curve,length:curve?.getLength()||0,ride,speed,rush}
 })
 applyDecision(a,journey)
 const calendar=term()
 if(calendar.dow>=5){
  a.day[2].label=calendar.dow===5?'周末读书会':'自由研习'
  a.day[2].m+=74
  a.day[7].label=rain?'室内交流':'社团活动'
 }
 if(calendar.week>=17)a.day[2].label='期末复习'
 agenda(a,journey)
}
export function assess(a,m){
 const i=a.step,h=a.leg
 const meal=i<1?0:i<3?435:i<8?706:1083
 a.hunger=Math.round(Math.min(100,Math.max(7,(m-meal)*.24+a.appetite*.19)))
 a.energy=Math.round(Math.min(100,Math.max(15,a.rest-Math.max(0,m-435)*.066+(i>=4?17:0)-(a.running?12:0))))
 a.mood=h.rush&&a.inTransit?'有点着急':a.hunger>80?'肚子饿了':a.energy<39?'有些疲惫':a.running||a.playing?'兴致很高':a.trait==='外向'?'想找人聊聊':'心情平静'
 a.reason=i===10?"记得今晚和你的约定":!a.east&&i===7&&wetNow()?'场地湿滑，改去南体馆':h.rush&&a.inTransit?'早课快开始了，加快脚步':i===6&&h.label==='买点心'?'晚餐还早，先买些吃的':h.label==='拉伸放松'?'体力不足，今天减少运动量':wetNow()&&a.base[i]?.ride?'雨雪天放下自行车，改为步行':i===5?a.goal:i===0?'明天还有课，早点休息':'按约定去'+h.label
}
