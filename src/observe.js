import {book,save,record} from './bonds.js'
import {residents,places} from './students.js'
import {clock} from './agents.js'
import {priorities} from './personality.js'
export function publishStory(e,group,to){
 const posts=book.moments??=[]
 const author=group[0],peer=group[1]
 const content=({'复习碰头':'对完笔记，终于知道哪一题卡住了。','读书分享':'今天又给书单加了一本。','课题讨论':'分了工，接下来先做个小样。','校园摄影':'今天最喜欢的是大家一起出发的那一刻。'})[e.topic]
 posts.unshift({day:e.day,time:clock(e.at),id:author.index,to,text:'和'+peer.name+'一起在'+places[to]+e.topic+'。'+content,comments:[peer.name+' · '+(peer.trait==='外向'?'下次再拉几个人一起吧！':'下次见。')]})
 posts.length=Math.min(posts.length,80)
}
export function moments(line,button,peer,now){
 const posts=book.moments||[]
 if(!posts.length)line('下午的小组活动结束后，参与者会在这里发动态。')
 for(const p of posts.slice(0,18)){
  const a=residents[p.id]
  button(a.name+'　D'+p.day+' · '+p.time+' ↗',peer(a))
  line(p.text+'\n'+p.comments.join('\n'))
  const b=button(p.liked?'已赞 ♥':'赞 ♡',()=>{if(p.liked)return;p.liked=true;b.textContent='已赞 ♥';record(a,clock(now()),'给我的'+places[p.to]+'动态点了赞',1);save()})
 }
}
export function observer({line,button,tab,api,close}){
 tab('观察',()=>{
  const rooms=new Map()
  for(const a of residents)if(a.leg&&!a.inTransit)rooms.set(a.leg.to,(rooms.get(a.leg.to)||0)+1)
  line('当前目的地人数 · 仅统计已到达的模拟居民')
  const peak=Math.max(1,...rooms.values())
  for(const [to,n] of [...rooms].sort((a,b)=>b[1]-a[1]).slice(0,9)){
   const b=button(places[to]+'　'+n+' 人',()=>{close();api.watch(residents.find(a=>a.leg?.to===to&&!a.inTransit))})
   b.style.cssText='display:block;text-align:left;width:95%;background:linear-gradient(90deg,#41786e '+100*n/peak+'%,#173243 0)'
  }
  line('近期合作关系 · 强度 / 信任 / 协作')
  for(const e of Object.values(book.network).sort((a,b)=>(b.coop||0)-(a.coop||0)).slice(0,8))line(e.names.join(' × ')+'　'+[e.score,e.trust||0,e.coop||0].join(' / '))
 })
}
