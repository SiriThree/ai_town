import {reel16} from './fly16.js'
import {director} from './director.js'
import {observer} from './observe.js'
import * as T from 'three'
import {s} from './core.js'
import {buildings,review} from './registry.js'
const $=id=>document.getElementById(id)
export function workspace(api){
 const pane=$('work21'),box=$('options21'),selector=$('choose21')
 const labels={electric:'电院',machine:'机动',efood:'二餐',seven:'七餐'}
 const frame=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry()),new T.LineBasicMaterial({color:0xffce66,transparent:true,opacity:.9,depthTest:false}))
 frame.visible=false;frame.renderOrder=105;s.add(frame)
 function button(title,action,parent=box){
  const b=document.createElement('button');b.textContent=title;b.onclick=action;parent.append(b);return b
 }
 const tabs=$('tabs21'),saved=JSON.parse(localStorage.getItem('campus.21.geometry')||'{}')
 function tab(t,f){return button(t,()=>{box.replaceChildren();frame.visible=false;f()},tabs)}
 function line(text){const p=document.createElement('p');p.textContent=text;box.append(p);return p}
 function range(text,from,to,step,val,act){
  const lab=document.createElement('label'),i=document.createElement('input'),out=document.createElement('output')
  lab.textContent=text;Object.assign(i,{type:'range',min:from,max:to,step,value:val})
  i.oninput=()=>{out.textContent=i.value;act(+i.value)}
  out.textContent=val;lab.append(i,out);box.append(lab)
 }
 const go=k=>{selector.value=k;api.go(k);frame.visible=false}
 for(const b of buildings)selector.add(new Option(b.name,b.id))
 const chosen=()=>buildings.find(q=>q.id===selector.value)||buildings[0]
 tab('探访',()=>{
  button('播放 · 航拍对照',()=>{close();api.movie(reel16())})
  line('按片区看建筑，点楼名看全景，点门前可直接落地步行。位置含推演。')
  for(const [title,ids] of [
   ['院系街区','media design enviro software systembio chem jing'],
   ['教学与湖畔','chen library center donghui garden sports16'],
   ['工科与农生','longbin micro agri innovation paris materials'],
   ['西区与展区','physics tdinst'],
   ['航拍中的其他建筑','clocktower ship forge arena21 tdlib medicine biology farm residence electric machine efood seven emid elower']
  ]){
   line(title)
   for(const id of ids.split(' ')){
    const row=document.createElement('div');box.append(row)
    button(buildings.find(v=>v.id===id).name,()=>go(id),row)
    button('门前',()=>{go(id);api.walk();close()},row)
   }
  }
 })
 const inspect=tab('校准',()=>{
  const a=chosen();go(a.id);const base={x:a.x,z:a.z,w:a.w,d:a.d,h:a.floors*3.9,angle:0},v={...base,...saved[a.id]}
  const update=()=>{frame.visible=true;frame.scale.set(v.w,v.h,v.d);frame.position.set(v.x,v.h/2,v.z);frame.rotation.y=v.angle*Math.PI/180}
  line(a.name+' · '+(a.anchor?a.anchor.source+'，参考点与中心相距约 '+a.delta+' 米':'暂无可靠校方锚点，位置推演')+'。轮廓草稿只叠加预览。')
  const cv=document.createElement('canvas');cv.width=680;cv.height=490;cv.style.width='100%';box.append(cv)
  review(cv.getContext('2d'),api.c.position,buildings.indexOf(a))
  for(const [k,t] of Object.entries({x:'横移',z:'纵移',w:'宽度',d:'进深',h:'高度',angle:'旋转'}))range(t,k==='angle'?-180:'xz'.includes(k)?a[k]-130:1,k==='angle'?180:'xz'.includes(k)?a[k]+130:330,.5,v[k],n=>{v[k]=n;update()})
  update()
  button('保存轮廓',()=>{saved[a.id]=v;localStorage.setItem('campus.21.geometry',JSON.stringify(saved));api.toast('已保存到浏览器')})
  button('重置',()=>{delete saved[a.id];localStorage.setItem('campus.21.geometry',JSON.stringify(saved));inspect.click()})
  button('导出 JSON',()=>{const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({...saved,[chosen().id]:v},null,2));a.download='campus21.json';a.click()})
 })
 for(const [id,title] of Object.entries(labels))button(title,()=>{go(id);box.replaceChildren()},$('spots21'))
 selector.onchange=()=>{go(selector.value);box.replaceChildren()}
 const close=()=>{frame.visible=false;pane.hidden=true}
 $('dismiss21').onclick=close
 const toggle=()=>{if(!pane.hidden)return close();pane.hidden=false;selector.value=buildings.some(a=>a.id===api.mode())?api.mode():'electric'}
 $('reveal21').onclick=toggle
 const helpers={tab,button,line,range,go,chosen,close,api}
 referenceUI(helpers);outfit(helpers);navigation(helpers);observer(helpers);director(helpers)
 return toggle
}
import {referenceUI} from './references.js'
import {outfit} from './avatar21.js'
import {navigation} from './route21.js'
