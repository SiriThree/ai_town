import {lensSettings} from './optics.js'
import {term} from './term.js'
import {book} from './bonds.js'
const $=id=>document.getElementById(id)
export function launch(api){
 let start=performance.now(),previous=null
 let scene=0
 const reels=[['紫气东来',1020],['北区水岸',535,[847,56,-894,787,1,-1033]],['主图书馆',990,[-99,14,-1011,0,14,-1134]],['湖上晚霞',1064,[-326,4.25,-1996,-160,8,-1917]]]
 function preview(i){
  const [title,m]=reels[i];scene=i;start=performance.now();api.time(m)
  $('place20').textContent=title
  $('roll20').textContent='0'+(i+1)+' / 04    ·    '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
  Array.from($('pages20').children).forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 }
 reels.forEach(([n],i)=>{const b=document.createElement('button');b.setAttribute('aria-label','预览'+n);b.onclick=()=>preview(i);$('pages20').append(b)})
 function show(){
  previous=api.view();start=performance.now()
  document.body.classList.add('front19')
  $('welcome').hidden=false
  $('editionTime').textContent=term().title+'　 /　D'+String(book.day).padStart(3,'0')
  $('lens19').hidden=true
  api.go('gate',true);preview(0)
 }
 function leave(){
  $('welcome').hidden=true;document.body.classList.remove('front19')
  if(previous)api.restore(previous)
 }
 function lens(on){$('lens19').hidden=!on}
 $('begin').onclick=leave
 $('new19').onclick=()=>{leave();$('journal').click()}
 $('film19').onclick=()=>{leave();api.go('tour')}
 $('watch19').onclick=()=>{leave();api.phone('同学')}
 $('snap19').onclick=()=>{leave();lens(true)}
 $('return19').onclick=show
 $('extra19').onclick=()=>{$('extra19').textContent=document.body.classList.toggle('full19')?'收起 −':'展开 ＋'}
 for(const [k,id] of [['Phone','mobile19'],['Book','journal'],['Hall','openHall'],['Event','events']])$('quick'+k).onclick=()=>$(id).click()
 $('quickLens').onclick=()=>lens($('lens19').hidden)
 $('expose19').onclick=()=>$('photo').click()
 $('endLens').onclick=()=>lens(false)
 $('reset19').onclick=()=>{for(const el of $('lens19').querySelectorAll('input'))el.value=el.defaultValue}
 show()
 return {
  get active(){return !$('welcome').hidden},
  frame(now){
   const t=(now-start)/1000,offset=innerWidth/innerHeight<1?-2.5:-6.8
   if(scene){const v=reels[scene][2].slice();v[0]+=Math.sin(t*.165)*4;v[1]+=.57*Math.sin(t*.12);api.camera(v);return}
   api.camera([-4.85+1.85*Math.sin(t*.098),3.66+.46*Math.sin(t*.19),34.5+2.1*Math.cos(t*.112),offset,4.64,0])
  },
  fov(base){
   const on=!$('lens19').hidden
   for(let [key,id] of [['ev','ev19'],['temperature','temp19'],['focus','focus19'],['aperture','iris19']])lensSettings[key]=on?+$(id).value:key==='aperture'?1:0
   return on?+$('fov19').value:base
  }
 }
}
