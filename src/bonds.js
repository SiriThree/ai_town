const key='sjtu.life.v021'
let data={name:'小交',coat:'#c44b35',friends:{},log:[]}
const shared22=typeof location!=="undefined"&&new URLSearchParams(location.search).has("online")
try{const v=!shared22&&typeof window!=="undefined"&&JSON.parse(localStorage.getItem(key)||localStorage.getItem('sjtu.life.v020')||localStorage.getItem('sjtu.life.v019')||localStorage.getItem('sjtu.life.v0188')||localStorage.getItem('sjtu.life.v018')||localStorage.getItem('sjtu.life.v0176.main'));if(v?.friends&&Array.isArray(v.log))data=v}catch{}
export const book=data
export function save(){
 if(shared22||typeof window==="undefined")return false;try{localStorage.setItem(key,JSON.stringify(book));return true}catch{return false}
}
export function record(a,clock,event,points=1){
 const r=book.friends[a.id]??={name:a.name,score:0,events:[]}
 const text=clock+' · '+event
 if(r.events[0]!==text){
  r.score=Math.min(100,r.score+points)
  r.events.unshift(text);r.events.length=Math.min(6,r.events.length)
  book.log.unshift(a.name+'　'+text);book.log.length=Math.min(40,book.log.length)
  save()
 }
 return r
}
export function link(a){return book.friends[a.id]}
export function reply(a,topic,clock,places){
 const prev=link(a)?.events[0]
 const next=a.day[a.step+1]
 const words=[
 prev?book.name+'，又碰到你了！我还记得上次的事，'+prev+'。':book.name+'，你好！我叫'+a.name+'，住在'+places[a.home]+'。今天想'+a.goal+'。',
 '我现在'+a.status+'。'+(next?'接下来要去'+places[next.to]+next.label+'。':'今天就准备休息了。'),
 a.energy<40?'今天有点累，想早点回宿舍。':a.hunger>72?'有点饿，我们去吃点东西吧。':'我'+a.mood+'。'+a.reason+'。',
 '我和'+a.peerName+'是室友。'+(a.paired?'我们正一起走呢。':'今天约好一起去'+places[a.day[7].to]+'。')
 ]
 record(a,clock,['互相打了招呼','聊了今天的安排','问起心情','聊到室友'][topic])
 return words[topic]
}
export function pairUp(list,t){
 for(let i=0;i<list.length;i+=2){
  const a=list[i],b=list[i+1]
  const together=a.step===b.step&&a.inTransit&&b.inTransit&&Math.hypot(a.x-b.x,a.z-b.z)<2.5
  for(const p of [a,b]){
   p.paired=together
   if(together){
    p.yaw+=(p.index%2?1:-1)*.21*Math.max(0,Math.sin(t*.8+i))
    if(!p.encounters?.some(e=>e.step===p.step)){
     p.encounters??=[]
     p.encounters.unshift({step:p.step,peer:p.peerName,activity:p.leg.label})
    }
   }
  }
 }
}
