import {advanceDay} from './term.js'
import {residents,places} from './students.js'
import {book,save} from './bonds.js'
const $=id=>document.getElementById(id)
export function archives(snapshot,restore){
 const key=()=> 'sjtu.v21.save.'+$('slot').value
 const read=()=>JSON.parse(localStorage.getItem(key())||localStorage.getItem('sjtu.v20.save.'+$('slot').value)||localStorage.getItem('sjtu.v19.save.'+$('slot').value)||localStorage.getItem('sjtu.v18.save.'+$('slot').value)||localStorage.getItem('sjtu.v176.save.'+$('slot').value))
 function refresh(){
  $('summary').textContent='第 '+book.day+' 天　·　印章 '+book.stamps.length+'/6　·　'+(book.club||'未加入社团')
  try{
   const v=read()
   $('recall').disabled=!v
   $('slotInfo').textContent=v?v.label:'空白存档 · 仅保存在当前浏览器'
  }catch{$('slotInfo').textContent='无法读取本机存储';$('recall').disabled=true}
 }
 $('journal').addEventListener('click',refresh)
 $('slot').onchange=refresh
 $('checkpoint').onclick=()=>{
  try{
   if(localStorage.getItem(key())&&!confirm('覆盖此栏原有进度？'))return
   localStorage.setItem(key(),JSON.stringify({...snapshot(),schema:21,book,label:'第 '+book.day+' 天 · '+$('clock').textContent+' · '+$('place').textContent+' · '+book.name}))
   refresh();$('slotInfo').textContent='已保存　'+$('slotInfo').textContent
  }catch{$('slotInfo').textContent='保存失败，请检查浏览器存储空间'}
 }
 $('recall').onclick=()=>{
  try{
   const v=read()
   if(!v?.book?.friends||!Array.isArray(v.book.stamps)||!Number.isFinite(v.minutes))throw Error()
   for(const k of Object.keys(book))delete book[k]
   Object.assign(book,v.book)
   save();$('diary').close();restore(v)
  }catch{$('slotInfo').textContent='无法读取此存档'}
 }
 $('tomorrow').onclick=()=>{
  if(!confirm('结束今天的邀约并前往明早？手记、社团和朋友关系都会保留。'))return
  advanceDay(residents,places)
  save();$('diary').close();restore({...snapshot(),mode:'edorm',minutes:450,follow:-1,camera:null})
 }
}
