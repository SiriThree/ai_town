import {book,save} from './bonds.js'
export function director({tab,line,button,api,close,go,range}){
 tab('导演',()=>{
  const list=book.frames??=[]
  line('旋转镜头后记录机位，连续两帧之间运镜 9 秒。')
  const caption=line('')
  const paint=()=>caption.textContent=list.length?list.map((e,j)=>(j+1)+'　'+e.name+'　'+e.time).join('\n'):'尚未记录机位'
  paint()
  button('＋ 记下机位',()=>{
   if(list.length>=20){api.toast('已达 20 帧');return}
   list.push({name:document.getElementById('place').textContent,time:document.getElementById('clock').textContent,h:Math.floor(api.minutes()),v:[...api.c.position.toArray(),...api.o.target.toArray()]});save();paint()
  })
  button('撤销一帧',()=>{list.pop();save();paint()})
  button('预览运镜',()=>{
   if(list.length<2){caption.textContent='请至少记录两个机位';return}
   close();api.movie(list.slice(1).map((b,i)=>[list[i].name+' → '+b.name,list[i].h,list[i].v,b.v]))
  })
  button('四栋专访',()=>{close();api.special()})
  button('保存照片',()=>{close();document.getElementById('photo').click()})
  range('时刻',0,1439,1,Math.floor(api.minutes()),api.time)
 })
}
