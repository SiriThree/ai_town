import {writeFileSync} from 'node:fs'
await import('./verify.mjs')
const {buildings:b}=await import('./registry.js'),{references:r}=await import('./references.js')
const dir='../../outputs/SJTU-v21.19-'
const t=a=>'| '+a.join(' | ')+' |\n',table=(a,rows)=>t(a)+t(a.map(()=>'---'))+rows.map(t).join('')
const rows=b.map(o=>[o.name,o.id,o.x,o.z,o.w,o.d,o.floors,Math.round(o.east),Math.round(o.south),o.anchor?.id??'待定',o.delta??'—',o.anchor?.source??'布局推演'])
const cols=['建筑','模型 ID','X','Z','宽','深','层数','向东','向南','参考点','偏差 m','依据']
const entries=r.map(([s,n,d,k,i])=>{
 const o=b.find(v=>v.id===k)
 const time=s?'['+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+'](https://www.bilibili.com/video/BV1wM4m1m7UF/?t='+s+')':typeof i==='string'?'[延伸]('+i+')':'[校方](https://jfjt.sjtu.edu.cn/CampusServs_View.aspx?id='+i+')'
 return [time,n,d,({149:'东下院、陈瑞球楼、图信大楼（主图）',205:'巴黎卓越工程师学院、环境科学与工程学院',181:'农业与生物学院、温室'})[s]||o?.name||'待关联',({149:'MH34、44、31',205:'MH48、63',181:'MH45、53'})[s]||o?.anchor?.id||'推演']
})
writeFileSync(dir+'atlas.csv','\uFEFF'+[cols,...rows].map(a=>a.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'))
const {walks}=await import('./commons16.js')
const anchors=b.filter(v=>v.anchor)
const snap=x=>Math.round(x)
const routeRows=walks.map(([n,pts,v,ride])=>[n,ride?'骑行':'步行',pts[0].join(' / '),pts.at(-1).join(' / ')])
writeFileSync(dir+'atlas.md',`# 闵行校园 · 航拍与空间复核　V0.21.19

启动页选择「光影漫游」，沿 11 个机位从清晨看到暮色。进度 0 分 27 秒到学森路树下，0 分 36 秒到主图，1 分 12 秒到逆光银杏。沿用当前季节和天气，晴天秋季最接近演示效果。行道树参考[校方秋景指南](https://news.sjtu.edu.cn/zhxw/20180405/43432.html)。[视频主图片段](https://www.bilibili.com/video/BV1wM4m1m7UF/?t=90)用于比对天空、建筑与树冠的明暗关系。树冠与光影由模型实时计算。

选择「楼间漫游」看 13 组反向和低空机位。每镜九秒，支持暂停和上一镜、下一镜。路线以原有空间为基准，支路名称用于场景辨识。

[生科院鸟瞰](https://life.sjtu.edu.cn/Data/List/lyjz)可见平行翼楼、环形外缘和跨院连桥。[设计大楼照片](https://jjc.sjtu.edu.cn/info/1042/8841.htm)用于校核玻璃楼梯间、陶板、车位与拱形屋盖。[李图实景](https://news.sjtu.edu.cn/mtjj/20180405/59473.html)用于校核侧墙细孔、窄窗与深挑檐。林下空间参考[校园生态林](https://news.sjtu.edu.cn/jdyw/20241106/203724.html)的景观思路。参考片约 2 分 44 秒和 2 分 55 秒以建筑和树带的前后遮挡为主。楼背开窗、设备布置、树种数量、车棚及新增支路是场景推演。

在启动页选择「航拍对照」。左侧先显示游戏时间，后面的分秒对应原片。用左右按钮或拖动进度条切换场景，Esc 退出。按 G → 探访可看全景或走到门前，G → 考据可打开原片时间点与照片。M → 校核可看模型中心与参考点的差距。

## 这次校准了什么

依据[交大校园地图](https://map.sjtu.edu.cn/)公开的闵行二维图层，将东门坐标投影与[卫星影像](https://www.arcgis.com/home/webmap/viewer.html?center=121.436,31.025&level=16)对照。用东门轴线定场景方向，按图层轮廓人工估读组团中心。重点修正东三门与学院区、东川路沿线、纬六路及理科楼群。模型保留可步行空间及部分旧路网，实际入口、比例和朝向可能与现场有偏差。

- [龙宾楼](https://gc.sjtu.edu.cn/cn/about/building-introduction/)重做回字形院落与砖柱。新工程馆和龙宾楼移至东三门附近，机动位置连同实验室入口、机位和路线一起更新。
- [东晖园](https://global.sjtu.edu.cn/announcement/view/1582)对照白墙、灰瓦、门楼及河岸。片中 2 分 17 秒画面的对应关系仍需复核。
- [陈瑞球楼](https://museum.sjtu.edu.cn/info/1037/1644.htm)细化玻璃楼梯间、红砖墙与浅色窗套。图信大楼和主图共用实体，原重复模型已移除。
- [理科楼群](https://jjc.sjtu.edu.cn/info/1042/1289.htm)参考建设资料与效果图，调整塔楼、坡顶和五栋地上体量。按[巴黎卓越工程师学院位置说明](https://speit.sjtu.edu.cn/about/contact_us)校核其与创新中心的关系。
- 霍英东体育中心按校图核名。运动场的蓝绿顶棚来自画面判读。研究所另设概念展区，未按真实校区定位。西区配楼、绿化、摊点、人流均有程序化创作。
- ${b.length} 份建筑及片区记录中，${anchors.length} 份关联参考点。未定位的为${b.filter(v=>!v.anchor).map(v=>v.name).join('、')}。场景可看不代表室内全部开放。

- [李政道图书馆实景](https://news.sjtu.edu.cn/mtjj/20180405/59473.html)和[建设资料](https://jjc.sjtu.edu.cn/info/1042/1284.htm)用于推敲橙色基座、斜阶和浅色窗洞。[文选医学大楼](https://museum.sjtu.edu.cn/info/1037/1646.htm)以正面照片校核两翼与玻璃中段。
- 新增六组学院场景，媒体、马院、凯原合为一组。参考点和院落尺寸为人工估计。视频是方块模型，时间取附近片段，不能用来测量楼间距。延伸场景不与具体帧绑定。

## 原片抽查及延伸探访

${table(['原片位置','建筑或片区','观察重点','关联场景','参考点'],entries)}

## 模型坐标与差距

单位约为米，以东大门为原点。X、Z 为场景轴。向东和向南为旋转换算的相对坐标。宽深和层数是建模参数。偏差是模型中心至参考点的直线距离，参考点可能是入口、组团中心或人工估读点，不能据此推断测绘精度。MH37–40 为卫星判读，MH41–66 为校方地图人工估读。

${table(cols,rows)}

## 楼间活动

下表为 ${walks.length} 条双向活动线路。坐标为场景 X / Z。活动随作息和天气变化，仅在相机附近模拟人群。路边摊与公告栏为布景，未接入交易系统。

${table(['位置','活动','端点一','端点二'],routeRows)}
`)
