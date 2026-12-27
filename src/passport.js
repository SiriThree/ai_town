import {book,save} from './bonds.js'
const $=id=>document.getElementById(id)
export const identity=()=>book.player??={major:'电子信息',year:'大二',interest:'摄影',balance:120,xp:0,power:75,history:[],done:{},grant:book.day}
export function profile(){
 const p=identity()
 if(p.grant<book.day){
  p.balance+=25*(book.day-p.grant);p.grant=book.day;p.done={};p.power=90;save()
 }
 return p
}
export function earn(action,cost=0){
 const p=profile()
 if(p.balance<cost)return false
 p.balance-=cost
 const stats=p.skills??={知识:0,实践:0,社交:0}
 const skill=({study:'知识',lecture:'知识',revise:'知识',lab:'实践',club:'社交'})[action]
 if(skill&&!p.done[action])stats[skill]++
 const points=p.done[action]?0:({lab:18,study:12,lecture:15,meal:4,rest:2,revise:8,club:6}[action]||0)
 p.xp+=points;p.done[action]=true
 p.power=Math.min(100,Math.max(0,p.power+({lab:-14,study:-12,lecture:-10,meal:18,rest:22,revise:-8,club:-4}[action]||0)))
 p.history.unshift('D'+book.day+' · '+({lab:'机械实验',study:'主图自习',lecture:'随堂练习',meal:'食堂就餐',rest:'午休',revise:'复习',club:'社团'}[action])+(cost?'　−'+cost+' 元':'')+'　+'+points+' XP')
 p.history.length=Math.min(12,p.history.length)
 save();return true
}
export function passport(open){
 function paint(){
  const p=profile()
  $('cardName').textContent=book.name+' · '+p.major+' · '+p.year
  $('cardStat').textContent='¥ '+p.balance+'.00　 /　精力 '+p.power+'　 /　Lv.'+(1+Math.floor(p.xp/50))+' · '+p.xp+' XP'
  $('xp').value=p.xp%50
  for(const id of ['major','year','interest'])$(id).value=p[id]
  $('bills').textContent=p.history.join('\n')||'今天还没有记录'
  $('classes').replaceChildren()
  const east=p.major==='电子信息'||book.day%2===0
  for(const [label,room,m,action] of [
    ['08:00　概率论 · '+(east?'东中院':'中院'),east?3:2,480,'lecture'],
    ['11:45　午餐 · '+(east?'二餐':'一餐'),east?4:1,705,'meal'],
    ['13:00　午休 · 东区寝室',5,780,'rest'],
    ['15:00　主图 · 专注自习',0,900,'study'],
    ['20:00　寝室 · 整理笔记',5,1200,'revise']
  ]){
   const b=document.createElement('button')
   b.textContent=(p.done[action]?'✓ ':'')+label+'　↗'
   b.onclick=()=>{$('diary').close();open(room,m)}
   $('classes').append(b)
  }
 }
 $('applyMe').addEventListener('click',()=>{
  const p=profile()
  for(const id of ['major','year','interest'])p[id]=$(id).value
  save();paint()
 })
 $('journal').addEventListener('click',()=>{paint();$('diary').scrollTop=0})
}
