export function worldClock(){
 let last=0
 return (now,stop=false)=>{
  const raw=last?Math.max(0,(now-last)*.001):0
  last=now
  return stop||raw>2?0:Math.min(.5,raw)
 }
}
export function diagnostics(renderer,go,pages){
 const $=id=>document.getElementById(id)
 const views=['emid','twin','library','dorm'],out=$('metrics')
 renderer.info.autoReset=false
 let start=0,samples=[],i=-1,previous=0,rows=[]
 $('metrics').onclick=()=>{i=-1;out.hidden=true}
 document.addEventListener('click',ev=>{if(i>=0&&ev.target!==$('bench'))$('metrics').onclick()},true)
 $('bench').onclick=()=>{
  if(i!==-1){i=-1;out.hidden=true;return}
  rows=[];i=0;out.hidden=false;go(views[i],true);start=previous=performance.now();samples=[]
 }
 return now=>{
  const {render,memory}=renderer.info
  if(i>=0){
   if(now-start>1050&&previous>start+1000)samples.push(now-previous)
   previous=now
   const fps=Math.round(1000*samples.length/(samples.reduce((s,v)=>s+v,0)||1))
   out.textContent=rows.join('\n')+'\n'+$('place').textContent+' · '+fps+' FPS · '+render.calls+' 次绘制 · '+Math.round(render.triangles/10000)+' 万三角形\n'+pages()+' 区块 · '+memory.geometries+' 几何体 · '+memory.textures+' 纹理'
   if(now-start>3500&&samples.length){
    rows.push($('place').textContent+'　'+fps+' FPS　P95 '+Math.round(samples.sort((a,b)=>a-b)[Math.floor(samples.length*.95)])+' ms')
    if(++i===views.length){out.textContent=rows.join('\n')+'\n点击关闭';i=-1}
    else{go(views[i],true);samples=[];start=now}
   }
  }
  renderer.info.reset()
 }
}
