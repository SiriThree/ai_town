const {monitorEventLoopDelay}=require('node:perf_hooks')
const delay=monitorEventLoopDelay({resolution:10});delay.enable()
let prev=process.cpuUsage(),time=performance.now()
setInterval(()=>{
 const now=performance.now(),u=process.cpuUsage(),cpu=(u.user+u.system-prev.user-prev.system)/(now-time)/10
 process.send?.({rss:Math.round(process.memoryUsage.rss()/1048576),cpu:+cpu.toFixed(1),loopP99:+(delay.percentile(99)/1e6).toFixed(1)})
 prev=u;time=now;delay.reset()
},1000).unref()
