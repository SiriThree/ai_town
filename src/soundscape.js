import * as T from 'three'
import {skyState} from './phenology.js'
// Nonmusical procedural ambience. One listener, smoothed stereo field and pooled loops.
export function landscape(button){
 let cue=0
 let ctx,master,noise,on=false,last=-1,next=0,prev=0,room=-1,step=0
 const beds=[],dir=new T.Vector3(),ear=new T.Vector3()
 function voices(){
  ctx=new AudioContext()
  master=ctx.createGain();master.gain.value=.45;master.connect(ctx.destination)
  noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
  const data=noise.getChannelData(0)
  for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
  for(let [freq,type] of [[370,'lowpass'],[2300,'bandpass'],[1150,'lowpass'],[520,'bandpass'],[162,'lowpass']]){
   const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),g=ctx.createGain()
   src.buffer=noise;src.loop=true;src.playbackRate.value=.9+Math.random()*.22
   f.type=type;f.frequency.value=freq;f.Q.value=type==='bandpass'?1.8:.6;g.gain.value=0
   src.connect(f).connect(pan).connect(g).connect(master);src.start()
   beds.push({g,pan})
  }
 }
 function fx(hz,end,len,level,side,grain=false,delay=0){
  const t=ctx.currentTime+delay,src=grain?ctx.createBufferSource():ctx.createOscillator()
  const g=ctx.createGain(),pan=ctx.createStereoPanner(),f=ctx.createBiquadFilter()
  if(grain){src.buffer=noise;f.frequency.value=hz}else{
   src.frequency.setValueAtTime(hz,t);src.frequency.exponentialRampToValueAtTime(end,t+len);f.frequency.value=9000
  }
  pan.pan.value=side;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(level,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len)
  src.connect(f).connect(g).connect(pan).connect(master);src.start(t);src.stop(t+len+.02)
 }
 button.onclick=async()=>{
  try{
   if(!ctx)voices()
   if(on)await ctx.suspend();else await ctx.resume()
   on=ctx.state==='running';button.setAttribute('aria-pressed',on);button.textContent=on?'声音开':'声音关'
  }catch{button.textContent='音频不可用'}
 }
 document.addEventListener('visibilitychange',()=>{if(on)document.hidden?ctx.suspend():ctx.resume()})
 return (cam,m,indoors,moving,bike,paused=false)=>{
  if(!on||ctx.state!=='running')return
  const t=ctx.currentTime
  if(t-last<.08)return
  last=t;room=indoors
  const outside=room<0,wet=skyState.weather===2,day=m>350&&m<1130
  const p=cam.position;cam.getWorldDirection(dir);ear.crossVectors(dir,cam.up).normalize()
  const near=(x,z,r)=>Math.max(0,1-p.distanceTo(new T.Vector3(x,1,z))/r)
  const pan=(x,z)=>T.MathUtils.clamp(new T.Vector3(x-p.x,0,z-p.z).normalize().dot(ear),-.97,.97)
  const pond=near(-270,-1960,180),lake=near(29,-1324,130),food=Math.max(near(-262,-1263,68),near(-209,-1732,66),near(-250,-515,36))
  const amps=[outside?.16+.038*Math.cos(t*.74):.018,wet?(outside?.153:.033):0,outside?(pond+lake)*.23:0,(room===1||room===4||room===7)?.113:outside?food*.087:.009,room>=0?.12:.024]
  beds.forEach(({g,pan:pos},i)=>{
   g.gain.setTargetAtTime(paused?0:amps[i],t,.23)
   pos.pan.setTargetAtTime(i===2?(pond>lake?pan(-270,-1960):pan(29,-1324)):0,t,.27)
  })
  if(paused)return
  if(outside&&t>cue){
   const arcade=near(-160,-709,50),mech=near(-264,-196,47)
   if(arcade||mech)for(let k=0;k<4;k++)fx(720-90*k,0,.085,.062*Math.max(arcade,mech)/(k+1),pan(arcade?-160:-264,arcade?-709:-196),true,k*.153)
   const road=near(428,-585,65)+near(428,-875,58)+near(428,-1210,65)
   const crowd=near(316,-590,55)+near(-262,-1252,45)+near(271,-2018,90)+near(-341,-781,90)+near(151,-307,88)+near(243,-1438,90)
   if(road)fx(155,0,1.7,.22*road,pan(428,p.z),true)
   if(crowd)for(let j=0;j<4;j++)fx(500+120*j,0,.31,crowd*.063,Math.sin(j*2),true,.17*j)
   cue=t+2.5+Math.random()*2
  }
  if(room===6&&t>cue){for(let i=0;i<4;i++)fx(3800,0,.047,.052,.45,true,i*.132);cue=t+1+Math.random()*2}
  if(moving&&t>step){fx(bike?1350:480,0,.151,bike?.057:.185,prev%2?.2:-.2,true);prev++;step=t+(bike?.24:.41)}
  if(t<next)return
  const side=Math.random()*1.8-.9
  if(!outside){
   fx((room===1||room===4||room===7)?3500:1800,0,(room===1||room===4||room===7)?.112:.49,.086,side,true)
   if((room===1||room===4||room===7))fx(1760,1740,.088,.022,side)
  }else if(wet)fx(3240,0,.06,.053,side,true)
  else if(day){const f=2250+Math.random()*1340;fx(f,f*.63,.127,.027,side);fx(f*.76,f*1.14,.156,.013,side,false,.159)}
  else fx(5270,0,.146,.023,side,true)
  next=t+(wet&&outside?.18:1.25+Math.random()*4)
 }
}
