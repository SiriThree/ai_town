import {research} from './project21.js'
import {moments} from './observe.js'
import {priorities} from './personality.js'
import {term} from './term.js'
import {skyState} from './phenology.js'
import {profile,earn} from './passport.js'
import {book,save,link} from './bonds.js'
import {graph,circles} from './society.js'
import {residents,places,hm} from './students.js'
import {thought} from './thinking.js'
const $=k=>document.getElementById(k)
export function collect(canvas,caption){
 try{
  const small=document.createElement('canvas');small.width=448;small.height=Math.round(448*canvas.height/canvas.width)
  small.getContext('2d').drawImage(canvas,0,0,small.width,small.height)
  const photos=JSON.parse(localStorage.getItem('town19.album')||'[]')
  photos.unshift({caption,src:small.toDataURL('image/jpeg',.82)})
  localStorage.setItem('town19.album',JSON.stringify(photos.slice(0,12)))
 }catch{}
}
export function mobile(api){
 const phone=$('phone19'),feed=$('feed19')
 const apps=['消息','课表','地图','校园卡','相册','动态','校巴','寝室','同学','成长','天气','社团','年鉴','日历','手记','朋友圈','科研','设施']
 const glyphs=['◌','▦','⌖','▤','▧','◒','⇆','⌂','♧','✧','☼','◎','▥','◷','✎','◍','⚙','▥']
 const button=(text,fn)=>{const b=document.createElement('button');b.textContent=text;b.onclick=fn;feed.append(b);return b}
 const line=(text)=>{const p=document.createElement('p');p.textContent=text;feed.append(p)}
 const leave=fn=>()=>{phone.close();fn()}
 function show(page='主页',focus=72){
  const p=profile()
  feed.replaceChildren();feed.className=page==='主页'?'appGrid':''
  $('page19').textContent=page==='主页'?book.name+'的校园':page
  $('status19').textContent=hm(api.now())+'　 /　'+term().title
  const peer=a=>leave(()=>api.visit(a))
  if(page==='主页'){
   for(let i=0;i<apps.length;i++){
    const b=button(apps[i],()=>show(apps[i]))
    const ico=document.createElement('span');ico.textContent=glyphs[i];b.prepend(ico)
   }
   button(book.offer?.day===book.day&&!book.offer.done?book.offer.name+' 发来邀请　↗':'第 '+book.day+' 天　·　精力 '+p.power+'　·　¥ '+p.balance,()=>show('消息')).className='banner19'
  }else if(page==='消息'){
   if(book.offer?.day===book.day&&!book.offer.done)button(book.offer.name+' · 晚上去'+book.offer.place+'吗？　查看邀请',leave(()=>$('journal').click()))
   const list=residents.filter(a=>link(a)).sort((a,b)=>link(b).score-link(a).score)
   if(!list.length)line('还没有聊天记录。认识一位新同学吧。')
   for(const a of list.slice(0,20))button(a.name+'　'+link(a).events[0],peer(a))
   button('＋ 认识新同学',()=>show('同学'))
  }else if(page==='课表'){
   for(const [m,k,name] of [[480,p.major==='电子信息'||book.day%2===0?3:2,'概率论'],[705,p.major==='电子信息'||book.day%2===0?4:1,'食堂午餐'],[780,5,'午休'],[900,0,'主图自习'],[1200,5,'整理笔记']])button(hm(m)+'　'+name+'　↗',leave(()=>api.room(k,m)))
  }else if(page==='地图'){phone.close();api.map();return}
  else if(page==='校园卡'){
   line(book.name+'　'+p.major+'　'+p.year)
   line('模拟余额　¥ '+p.balance+'　·　'+p.xp+' XP')
   button('编辑名片与存档　↗',leave(()=>$('journal').click()))
   for(const h of p.history)line(h)
  }else if(page==='相册'){
   button('拍摄新照片　↗',leave(()=>$('photo').click()))
   line('在本机保留最近 12 张预览。原图请在拍摄时下载。')
   try{for(const v of JSON.parse(localStorage.getItem('town19.album')||'[]')){
    const img=document.createElement('img');if(v.src.startsWith('data:image/jpeg;'))img.src=v.src;feed.append(img);line(v.caption)
   }}catch{}
  }else if(page==='动态'){
   for(const e of circles(residents,places)){
    button((e.complete?'已结束 · ':'')+e.topic+'　'+places[e.venue||e.to],peer(residents[e.members[0]]))
    line(e.messages.join('\n'))
   }
  }else if(page==='校巴'){
   line('北线 · 模拟线路　/　'+api.bus().label)
   button('随车看风景　↗',leave(()=>api.go('bus',true)))
   for(const [id,n] of [['xuesen','学森路'],['northside','北校区'],['seven','七餐'],['machine','机械楼']])button(n+'　下车漫游',leave(()=>api.go(id,true)))
  }else if(page==='寝室'){
   line('东区 · 四人间　 /　更换床品和桌面灯光')
   for(const [i,n] of ['靛蓝','鼠尾草绿','赤陶'].entries())button((i===(book.style||0)?'✓ ':'')+n,()=>{book.style=i;save();show('寝室')})
   button('回寝室　↗',leave(()=>api.room(5,api.now())))
  }else if(page==='科研'){research(p,button,line,show,leave,api)
  }else if(page==='设施'){
   ;['主图','一餐','中院','东中院','二餐','四人寝','机械实验室','七餐'].forEach((name,id)=>{
    const total=residents.filter(a=>a.room===id).length
    button(name+'　·　'+total+' 人到达　↗',leave(()=>api.room(id,api.now())))
   })
  }else if(page==='朋友圈'){moments(line,button,peer,api.now)
  }else if(page==='年鉴'){
   const history=book.chronicle||[]
   line('第 '+book.day+' 天　 /　'+history.length+' 天已归档')
   for(const e of history.slice(focus===72?0:focus, (focus===72?0:focus)+15))line(e.title+' · '+e.count+' 场活动\n'+[e.story,...e.own].join('\n'))
   const offset=focus===72?0:focus
   if(offset+15<history.length)button('更早的记录',()=>show(page,offset+15))
   if(offset)button('回到最新',()=>show(page))
  }else if(page==='日历'){
   for(let i=0;i<14;i++)line((i?'D'+(book.day+i):'今天')+'　'+term(book.day+i).title)
   button('世界时钟与离线演化 ↗',leave(()=>$('journal').click()))
  }else if(page==='手记'){
   const field=document.createElement('textarea')
   field.placeholder='今天在交大……';field.maxLength=300;field.rows=5;field.style.cssText='width:94%;padding:10px;border-radius:12px'
   const notes=book.notes??={};field.value=notes[book.day]||'';feed.append(field)
   button('保存今天的手记',()=>{notes[book.day]=field.value;if(save())show(page);else line('保存失败，请检查存储空间')})
   for(const [d,n] of Object.entries(notes).reverse().slice(0,30))if(n)line('D'+d+'　'+n)
  }else if(page==='成长'){
   const skills=p.skills||{知识:0,实践:0,社交:0}
   line('Lv. '+(1+Math.floor(p.xp/50))+'　'+p.major+'　·　精力 '+p.power)
   line(Object.entries(skills).map(([key,value])=>key+'　'+value).join('　 /　'))
   for(const [key,title,id] of [['lecture','随堂练习',3],['study','主图专注',0],['lab','机械实验',6],['rest','回寝休息',5]])button((p.done[key]?'✓ ':'○ ')+title+'　↗',leave(()=>api.room(id,api.now())))
   const count=['lecture','study','lab'].filter(k=>p.done[k]).length
   line('每日挑战　'+count+' / 3　完成学习、课堂和实验')
   if(count===3&&!p.done.reward)button('领取 15 元校园补贴',()=>{if(!p.done.reward){p.done.reward=true;p.balance+=15;save()}show(page)})
  }else if(page==='天气'){
   const wet=[2,5].includes(skyState.weather)
   line('春夏秋冬'[skyState.season]+'　·　'+$('weather').selectedOptions[0].textContent)
   line(wet?'雨雪天，户外活动会转入室内。':'适合到湖边散步。')
   button(wet?'去主图避雨雪':'去北区湖畔',leave(()=>api.go(wet?'library':'northside',true)))
  }else if(page==='社团'){
   for(const n of ['光影摄影社','机械设计社','读书会']){
    button((p.club===n?'已加入　':'加入　')+n,()=>{p.club=n;book.club=n;save();show(page)})
   }
   if(p.club){
    const e=circles(residents,places).find(e=>e.topic===({'光影摄影社':'校园摄影','机械设计社':'课题讨论','读书会':'读书分享'})[p.club])
    if(e){line(e.messages.join('\n'));button('寻找召集人　↗',peer(residents[e.members[0]]))}
    if(!p.done.club)button('社团签到　＋6 XP',()=>{earn('club');show(page)})
    else line('今天已签到')
   }
  }else if(page==='同学'){
   const a=residents[focus],mind=priorities(a,book.day)
   line(mind.goal+'　'+mind.progress+'/'+mind.target+'\n压力 '+mind.pressure+'　社交意愿 '+mind.social+'　'+(a.reason||a.goal))
   button(a.name+'　'+a.course+' · '+a.year+'　跟随 ↗',peer(a))
   line((a.status||'休息')+'　·　'+(a.mood||a.trait)+'\n'+(thought(a)?.reflection||a.goal))
   for(const e of (book.practice?.[a.id]||[]).slice(0,2))line('D'+e.day+'　与'+e.peer+'在'+places[e.to]+e.topic)
   const network=document.createElement('div')
   const original=$('graph19')
   original.id='dormant19';network.id='graph19';feed.append(network)
   graph(residents,focus,b=>b===a?peer(a)():show('同学',b.index))
   network.removeAttribute('id');network.className='web19';original.id='graph19'
   const query=document.createElement('input');query.placeholder='搜索全校 · 显示前60 / '+residents.length+' 人';feed.append(query)
   const results=document.createElement('section');feed.append(results)
   query.oninput=()=>{
    results.replaceChildren()
    for(const b of residents.filter(b=>(b.name+b.course+b.year).includes(query.value.trim())).slice(0,60)){
     const el=document.createElement('button');el.textContent=b.name+'　'+b.course+'　'+(b.status||'休息');el.onclick=()=>{show('同学',b.index);feed.scrollTop=0};results.append(el)
    }
   };query.oninput()
  }
  feed.scrollTop=0
  if(!phone.open)phone.showModal()
 }
 $('home19').onclick=()=>show();$('close19').onclick=()=>phone.close();$('mobile19').onclick=()=>show()
 return show
}
