export const references=[
 [55,'电院','双圆端、弧形浅色外廊，背面多条红砖长翼','electric'],
 [66,'木兰船建大楼','深色缓坡大屋面，白色厚门框与红墙','ship'],
 [70,'新工程馆','水平金属带、双高体量与底部通廊','forge'],
 [73,'机械与动力工程学院','内凹玻璃、白色密梁、红色端墙、前置低厅','machine'],
 [77,'交大密西根学院（片中名）','中庭、绿化屋面、竖向窗间墙','longbin'],
 [79,'行政楼','钟面、红色多重收分屋顶、白檐口','clocktower'],
 [90,'主图书馆','橙色塔体、环形冠部、三个庭院方向的翼楼','library'],
 [96,'霍英东体育中心','透明穹顶与浅色环形基座','arena21'],
 [107,'标本园邻近运动区（推演）','蓝绿条状顶棚与运动场相邻','sports16'],
 [110,'菁菁堂与胡法光体育场','取景以菁菁堂斜向入口为主，场地轮廓待核','jing'],
 [112,'园林植物标本园','多层灌木、栈道、连续林带','garden'],
 [119,'涵泽湖及学生中心','临水平台，齿状白色体块与深窗','center'],
 [125,'学生创新中心','跨院玻璃连桥、穿孔端墙','innovation'],
 [131,'李政道图书馆','白墙方洞和大台阶','tdlib'],
 [142,'东中院','红砖、黑色连廊和白色竖向构件','emid'],
 [149,'东下院、陈瑞球楼、图信大楼','沿河组团与主图之间的相对位置','elower'],
 [157,'生命科学技术学院','弧形围合、四翼楼、跨院连桥','biology'],
 [175,'文选医学大楼','玻璃中段、水平挑檐和红墙，前庭绿化','medicine'],
 [181,'农生片区（航拍判读）','实验田、温室、横向长楼','agri'],
 [189,'理科实验楼群','红砖山花、后排竖向塔冠','physics'],
 [190,'化学化工学院','翼楼、玻璃中庭与实验楼间距','chem'],
 [192,'软件学院','院落、楼梯间与连续窗间墙','software'],
 [197,'设计学院','陶板肌理、双玻璃梯厅及拱形屋顶','design'],
 [202,'系统生物医学研究院','楼翼、深窗与庭院','systembio'],
 [205,'巴黎卓越工程师学院、环境科学与工程学院','红色基座上浅色横带','paris'],
 [210,'媒体与传播学院、马克思主义学院、凯原法学院','合并为一组街区体量','media'],
 [223,'东区教学组团（远景判读）','沿街院落和进深','elower'],
 [229,'东区鸟瞰','多个内院与临河道路','emid'],
 [null,'东晖园','粉墙黛瓦、临水山墙、门楼与院落','donghui','https://global.sjtu.edu.cn/announcement/view/1582'],
 [null,'陈瑞球楼','突出式浅色窗套、沿河长边与连廊','chen','https://museum.sjtu.edu.cn/info/1037/1644.htm'],
 [null,'微电子大楼','L 形浅色楼体、矩形门廊','micro','https://map.sjtu.edu.cn/'],
 [null,'李政道研究所','两排长楼夹玻璃穹顶，与图书馆分开','tdinst','https://map.sjtu.edu.cn/'],
 [null,'第二餐饮大楼','校方指向东中院附近、东区大转盘旁。立面待复核','efood',90],
 [null,'第七餐饮大楼','文选医学大楼旁，近农生，采用全景玻璃。开间推演','seven',86]
]
export function referenceUI({tab,button,line,go}){
 tab('考据',()=>{
  line('方块交大　/　时间为附近取景，部分楼名据画面推断。↗ 查看模型。图信大楼与主图共用建筑，研究所为概念展区。卫星与学校地图使用不同底图。')
  function link(t,u){const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.textContent=t;a.style.cssText='color:#f6ce90;margin:4px';document.getElementById('options21').append(a)}
  link('交大校园地图','https://map.sjtu.edu.cn/')
  link('卫星影像','https://www.arcgis.com/home/webmap/viewer.html?center=121.436,31.025&level=16')
  link('东晖园实景','https://global.sjtu.edu.cn/announcement/view/1582')
  link('龙宾楼实景','https://gc.sjtu.edu.cn/cn/about/building-introduction/')
  link('陈瑞球楼实景','https://museum.sjtu.edu.cn/info/1037/1644.htm')
  link('理科楼群设计','https://jjc.sjtu.edu.cn/info/1042/1289.htm')
  link('生命药学楼鸟瞰','https://life.sjtu.edu.cn/Data/List/lyjz')
  link('设计楼实景','https://jjc.sjtu.edu.cn/info/1042/8841.htm')
  link('交大秋景与行道树','https://news.sjtu.edu.cn/zhxw/20180405/43432.html')
  link('校园生态林','https://news.sjtu.edu.cn/jdyw/20241106/203724.html')
  link('李图实景','https://news.sjtu.edu.cn/mtjj/20180405/59473.html')
  link('文选医学大楼','https://museum.sjtu.edu.cn/info/1037/1646.htm')
  for(const [sec,n,desc,k,idx] of references){
   const ready=document.getElementById('choose21').querySelector('option[value="'+k+'"]')
   if(ready)button('↗ '+n,()=>go(k));else line('◇ '+n)
   const extra={149:[['chen','陈瑞球楼'],['library','图信大楼 · 主图']],205:[['enviro','环境学院'],['materials','延伸 · 材料学院']],181:[['farm','温室']]}
   for(const [id,title] of extra[sec]||[])button('↗ '+title,()=>go(id))
   link(sec?Math.floor(sec/60)+'分'+sec%60+'秒':'校方资料',sec?'https://www.bilibili.com/video/BV1wM4m1m7UF/?t='+sec:typeof idx==='string'?idx:'https://jfjt.sjtu.edu.cn/CampusServs_View.aspx?id='+idx)
   line(desc)
  }
 })
}
