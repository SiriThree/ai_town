export function desk(send,session,clear){
 const $=id=>document.getElementById(id)
 const root=$('office23'),body=$('work23'),msg=$('feedback23')
 let data,cid,tab='公告',dirty=false
 function el(tag,parent,text,css){
  const n=document.createElement(tag)
  if(text!=null)n.textContent=text
  if(css)n.className=css
  parent.append(n);return n
 }
 function btn(p,label,fn,css){
  const b=el('button',p,label,css);b.type='button';b.onclick=fn;return b
 }
 const line=(p=body)=>el('div',p,null,'flex23')
 const title=t=>el('h3',body,t),hint=t=>el('p',body,t)
 function field(p,label,max=100,type='text'){
  const i=el('input',p);i.placeholder=label;i.setAttribute('aria-label',label);i.maxLength=max;i.type=type;i.autocomplete='off';return i
 }
 function op(action,args={}){msg.textContent='';send({t:'office',action,cid,...args})}
 const confirmOp=(a,b)=>()=>{if(confirm('确认'+a+'？'))b()}
 const stamp=n=>new Date(n).toLocaleString('zh-CN',{hour12:false})
 function draw(){
  const {club:c,clubs,root:admin,id,room}=data,lead=c?.role==='leader'
  cid=c?.id
  body.replaceChildren();$('tabs23').replaceChildren();$('org23').replaceChildren()
  $('who23').textContent='编号 '+id+'　'+(admin?'管理员 / ':'')+(lead?'负责人':c?.role?'学生':'未加入')+'　当前房间 '+room
  const sel=$('org23')
  for(const v of clubs)sel.add(new Option(v.name,v.id,false,v.id===cid))
  sel.hidden=!clubs.length;sel.onchange=()=>{cid=Number(sel.value);op('view')}
  for(const name of ['公告','活动请假','社团成员','账号',...(admin?['审计日志']:[])])btn($('tabs23'),name,()=>{tab=name;msg.textContent='';draw()},name===tab?'selected23':'')
  if(tab==='账号'){
   title('修改游戏口令');hint('新口令需包含英文字母和数字，长度为 8 至 100 位。修改后需要重新登录。')
   const l=line(),old=field(l,'原口令',100,'password'),next=field(l,'新口令',100,'password')
   btn(l,'确认修改',async()=>{
    try{const r=await fetch('/api/password',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({handle:session(),password:old.value,next:next.value})})
    const out=await r.json();msg.textContent=out.error||'口令已修改，请重新登录'}catch{msg.textContent='服务暂不可用'}
   },'prime23')
   if(!admin){
    title('首次设置管理员');hint('限服务器本机。管理员首次设置后，授权码即失效。')
    const l=line(),code=field(l,'主机授权码',32,'password');btn(l,'验证授权码',()=>op('claim',{code:code.value.trim()}))
   }
   return
  }
  if(admin&&tab==='审计日志'){
   title('最近 100 条操作记录')
   const table=el('table',body),row=el('tr',table)
   for(const h of ['时间','账号','来源 IP','操作','对象','结果'])el('th',row,h)
   for(const a of data.audit){const r=el('tr',table);for(const v of [stamp(a.stamp),a.actor??'访客',a.ip,a.action,a.object,a.result])el('td',r,v)}
   return
  }
  if(tab==='社团成员'&&admin){
   const row=line(),name=field(row,'社团名称',24)
   btn(row,'创建社团',()=>op('create',{body:name.value}),'prime23')
   if(c){btn(row,'重命名',()=>op('rename',{body:name.value}));btn(row,'归档',confirmOp('归档该社团并关闭其房间',()=>op('archive')))}
  }
  if(!c){title('你还没有加入社团');hint('将上方的玩家编号告知社团负责人。加入后刷新，即可查看公告和活动。管理员可在「社团成员」创建社团。');return}
  const name='社团_'+cid,l=line()
  el('strong',l,c.name)
  if(c.role&&name!==room)btn(l,'进入社团房间',()=>location.assign('/?online=1&room='+encodeURIComponent(name)),'prime23')
  if(room.startsWith('社团_'))btn(l,'回到思源大厅',()=>location.assign('/?online=1&room=思源'))
  if(tab==='社团成员'){
   if(lead||admin){
    const l=line(),uid=field(l,'填入同学的玩家编号',10)
    btn(l,'添加成员',()=>op('member',{id:Number(uid.value)}))
   }
   for(const v of data.members){
    const r=line();el('span',r,v.name+'　#'+v.uid+'　'+(v.role==='leader'?'负责人':'学生'))
    if(admin)btn(r,v.role==='leader'?'转为学生':'任命负责人',()=>op(v.role==='leader'?'member':'leader',{id:v.uid}))
    if(admin||lead&&v.role!=='leader')btn(r,'移除',confirmOp('移除该成员',()=>op('remove',{id:v.uid})))
   }
   return
  }
  if(!c.role){hint('管理员需先加入本社团，才能查看社团内部信息。');return}
  if(tab==='公告'){
   if(lead){const r=line(),txt=field(r,'发布活动、集合地点或通知',160);btn(r,'发布公告',()=>op('publish',{body:txt.value}),'prime23')}
   if(!data.notices.length)hint('暂时没有公告。')
   for(const n of data.notices){
    const card=el('article',body)
    el('small',card,n.name+'　'+stamp(n.stamp)+(n.active?'':'　已撤回'))
    el('p',card,n.body)
    if(lead&&n.active){
     const r=line(card)
     btn(r,'编辑',()=>{r.replaceChildren();const txt=field(r,'公告正文',160);txt.value=n.body;btn(r,'保存',()=>op('edit',{id:n.id,body:txt.value}))})
     btn(r,'撤回公告',confirmOp('撤回公告',()=>op('withdraw',{id:n.id})))
    }
   }
  }else{
   hint('报名后可请假，获批后缺席不扣分。负责人不能审批自己的申请。')
   if(!data.events.length)hint('目前没有已报名且未到场的活动。')
   for(const v of data.events){
    const r=line();el('b',r,v.place+'　'+v.time)
    const txt=field(r,'简短事由，请勿填写敏感信息',90)
    btn(r,'提交请假',()=>op('apply',{event:v.key,body:txt.value}),'prime23')
   }
   title(lead?'社团申请记录':'我的申请')
   for(const v of data.leaves){
    const card=el('article',body),r=line(card)
    el('span',r,v.name+' #'+v.uid+'　'+v.place+'　'+v.status)
    if(v.status==='待审'){
     if(v.uid===id)btn(r,'撤回申请',()=>op('cancel',{id:v.id}))
     else if(lead)for(const a of ['approve','reject'])btn(r,a==='approve'?'批准':'驳回',()=>op(a,{id:v.id}))
    }
    el('p',card,v.reason);el('small',card,'申请 #'+v.id+'　'+stamp(v.stamp)+(v.reviewer?'　处理人 #'+v.reviewer:''))
   }
  }
 }
 $('open23').onclick=()=>{clear();root.hidden=false;msg.textContent='';op('view')}
 $('refresh23').onclick=()=>op('view')
 $('close23').onclick=()=>{root.hidden=true;body.replaceChildren();data=null}
 root.oninput=()=>dirty=true
 return m=>{
  if(m.t==='changed'){
   $('open23').textContent='社团事务 •'
   if(!root.hidden){if(!dirty)op('view');else msg.textContent='有更新，请刷新'}
  }
  if(root.hidden)return
  if(m.t==='officeError')msg.textContent=m.error
  if(m.t==='office'){data=m;dirty=false;$('open23').textContent='社团事务';msg.textContent=m.ok?'操作已保存':'';draw()}
 }
}
