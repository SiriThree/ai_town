import {book} from './bonds.js'
export function priorities(a,day){
 const history=book.practice?.[a.id]||[],week=history.filter(r=>r.day>day-7&&r.day<day)
 const semester=Math.floor((day-1)/7)%18+1
 const pressure=Math.min(100,(semester>=16||semester===9?45:12)+(a.goal.includes('考试')?28:8)+Math.max(0,56-(a.energy??a.rest)))
 const social=Math.max(0,(a.trait==='外向'?91:66)-week.length*12)
 const target=(a.index%3)+2
 const goal=week.length<target?'本周完成 '+target+' 次小组协作':'留一段独立学习时间'
 return {pressure,social,goal,progress:week.length,target,topic:pressure>55?'复习碰头':a.goal.includes('照片')?'校园摄影':social>48?'读书分享':'课题讨论'}
}
