import {book,save,link} from './bonds.js'
import {profile} from './passport.js'
export const steps=[['study','文献调研',0],['lab','传动实验',6],['revise','整理数据',5],['lecture','课堂答辩',3]]
export function recruit(a){
 const p=profile()
 if(!p.research)return '还没立项呢，去手机「科研」看看吧。'
 if(p.research.peer)return '项目已经有搭档了。'
 if(!link(a)?.score||a.energy<25)return '先聊聊彼此的想法，等我休息好了再来吧。'
 p.research.peer=a.name;save()
 return '好，我来协助复核实验结果，进度可以在科研页查看。'
}
export function research(p,button,line,show,leave,api){
 line('本科生研究计划　 /　'+(p.credits||0)+' 学分')
 const r=p.research
 if(!r)button('立项 · 校园单车传动设计',()=>{p.research={stage:0,start:book.day,last:0};save();show('科研')})
 else{
  line('校园单车传动设计　'+r.stage+' / 4\n'+(r.peer?'搭档　'+r.peer:'可向熟悉的同学发送「一起做科研」'))
  steps.forEach(([a,title],i)=>line((i<r.stage?'✓ ':'○ ')+title))
  if(r.stage===4){
   line('项目已结题。搭档参与可获得额外经验。')
   button('提交结题报告',()=>{if(!p.research)return;p.credits=(p.credits||0)+2;p.xp+=r.peer?45:30;p.reports??=[];p.reports.unshift('D'+book.day+' · 单车设计 · '+(r.peer||'独立完成'));p.research=null;save();show('科研')})
  }else if(r.last===book.day)line('今天的进度已提交，明天继续。')
  else{
   const [action,title,id]=steps[r.stage]
   button('前往 · '+title,leave(()=>api.room(id,api.now())))
   if(p.done[action])button('提交今日进度',()=>{if(r.last!==book.day){r.stage++;r.last=book.day;save()}show('科研')})
  }
 }
 for(const s of p.reports||[])line(s)
}
