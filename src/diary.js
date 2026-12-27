import * as T from 'three'
import {book,link,save} from './bonds.js'
import {residents} from './students.js'
const $=id=>document.getElementById(id)
export function diary(life,walker){
 const cloth=[],col=new T.Color()
 walker.traverse(o=>{
  if(o.isInstancedMesh)for(let i=0;i<o.count;i++){
   o.getColorAt(i,col)
   if(col.equals(new T.Color(0xe8cd9e)))cloth.push([o,i])
  }
 })
 function paint(){for(const [o,i] of cloth){o.setColorAt(i,col.set(book.coat));o.instanceColor.needsUpdate=true}}
 paint()
 $('journal').onclick=()=>{
  const d=$('diary')
  $('nick').value=book.name;$('coat').value=book.coat
  $('notes').replaceChildren()
  $('directory').replaceChildren()
  for(let a of [...residents].sort((a,b)=>(link(b)?.score||0)-(link(a)?.score||0))){
   const b=document.createElement('button')
   b.textContent=a.name+(link(a)?' · '+link(a).score:'')
   b.onclick=()=>{d.close();life.visit(a)}
   $('directory').append(b)
  }
  for(let text of book.log.length?book.log:['去认识一位同学吧。你们的交谈和同行会记在这里。']){
   const p=document.createElement('div');p.textContent=text;$('notes').append(p)
  }
  d.showModal()
 }
 $('startEast').onclick=()=>{$('diary').close();life.visit(residents[72])}
 $('applyMe').onclick=()=>{
  book.name=$('nick').value.trim()||'小交';book.coat=$('coat').value;paint()
  $('stored').textContent=save()?'已在本机保存':'浏览器禁用了存储，仅本次有效'
 }
 $('doneDiary').onclick=()=>$('diary').close()
 return paint
}
