'use strict'
const motionPref = matchMedia('(prefers-reduced-motion: reduce)')
let smallMotion=false
try{smallMotion=localStorage.getItem('algebra-orbit:motion')==='lite'}catch{}
function motionOK(){return !smallMotion&&!motionPref.matches}
function comboMeter(){
 const count=runCount()
 const badge=count===0?0:(count-1)%3+1
 return `<span class="comboMeter ${count?'burning':''}" aria-label="连对 ${count} 题">
  ${icon('Flame',18)}<b>${count}</b> 连对<span class="charge">${[1,2,3].map(i=>`<i class="${i<=badge?'filled':''}"></i>`).join('')}</span></span>`
}
const Nova=(()=>{
 const shades=['#ffca38','#ff923b','#9b88ff','#ff75ac','#46d9c3','#5b87ff']
 let active=null,frame=0,drop=0,sequence=0
 const rad=Math.PI*2
 const between=(a,b)=>a+(b-a)*Math.random()
 const bound=x=>Math.min(1,Math.max(0,x))
 const beat={correct:89,combo:151,win:245,mission:112,retry:106}
 function stop(){
   sequence++
   cancelAnimationFrame(frame);clearTimeout(drop)
   if(active)active.remove()
   active=null
 }
 function settings(){
  return `<div class="fxMotion"><span>${icon('Star',18)}答题特效</span><button type="button" role="switch" data-motion aria-label="答题特效" aria-checked="${motionOK()}" class="fxSwitch" ${motionPref.matches?'disabled':''}></button></div>
   ${motionPref.matches?'<p class="reduceInfo">已跟随系统减少动态效果。</p>':''}`
 }
 function sparkle(ctx,x,y,r,spin,color,opacity){
  ctx.save()
  ctx.translate(x,y);ctx.rotate(spin)
  ctx.globalAlpha=opacity;ctx.fillStyle=color
  ctx.beginPath()
  for(let j=0;j<10;j++){
    const u=j*Math.PI/5-Math.PI/2,m=j%2===0?r:r*.48
    ctx.lineTo(Math.cos(u)*m,Math.sin(u)*m)
  }
  ctx.closePath();ctx.fill()
  ctx.restore()
 }
 function paint(canvas,kind,from,to,start){
  const c=canvas.getContext('2d')
  if(!c)return
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,1.6,Math.sqrt(2600000/(w*h)))
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);c.scale(d,d)
  const win=kind==='win',combo=kind==='combo',big=win||combo
  const gravity=win?800:530,particles=[]
  const mobile=w<540
  function spray(x,y,number,offset,speed,angle,spread,mode){
   for(let k=0;k<number;k++){
    const v=between(.46,1.07)*speed,phi=angle+between(-spread,spread)
    particles.push({x,y,vx:Math.cos(phi)*v,vy:Math.sin(phi)*v,
      time:offset+between(0,63),life:between(.5,1)*(win?1170:combo?870:620),
      r:between(3.2,7.6)*(mobile?.8:1),spin:between(0,rad),omega:between(-10,10),
      shape:k%5===0?'star':mode,color:shades[k%shades.length]})
   }
  }
  if(!from.preview)spray(from.x,from.y,big?24:15,0,240,-Math.PI/2,2.65,'spark')
  if(win){
   const amount=mobile?44:76
   spray(-4,h*.53,amount,93,Math.min(900,h*.99),-1.08,.49,'confetti')
   spray(w+4,h*.53,amount,182,Math.min(900,h*.99),-Math.PI+1.08,.49,'confetti')
   spray(to.x,to.y,42,245,330,-Math.PI/2,Math.PI,'spark')
  }else if(combo){
   for(const side of [-1,1])spray(to.x+side*59,to.y,22,151,315,side<0?-2.6:-.54,.96,'spark')
  }else if(kind!=='retry'){
   spray(to.x,to.y,13,beat[kind],200,-Math.PI/2,Math.PI,'spark')
  }
  // Pulses use the same onsets as the glass ping, combo accent and trophy transient.
  const rings=win?[93,182,245,303]:combo?[0,79,151,185]:[0,beat[kind]]
  const duration=win?1610:combo?1160:810
  function draw(now){
   if(!canvas.isConnected||!motionOK()||document.hidden)return
   const t=now-start;c.clearRect(0,0,w,h)
   if(t>duration)return
   for(let j=0;j<rings.length;j++){
    const u=(t-rings[j])/(big?490:365)
    if(u<0||u>=1)continue
    const at=j===0&&!from.preview?from:to
    c.globalAlpha=Math.pow(1-u,2)*.84
    c.lineWidth=1+(1-u)*3.5;c.strokeStyle=big?['#ffca38','#ff834b','#ffdb48','#966fff'][j]:'#26c6a9'
    c.beginPath();c.arc(at.x,at.y,12+(1-(1-u)**3)*(big?120:66),0,rad);c.stroke()
   }
   for(const p of particles){
    const dt=t-p.time,u=dt/p.life
    if(u<0||u>1)continue
    const s=dt/1000,v=(1-Math.exp(-1.9*s))/1.9
    const x=p.x+v*p.vx,y=p.y+v*p.vy+s*s*gravity*.52
    const opacity=bound((1-u)*2.1)
    if(p.shape==='star'){sparkle(c,x,y,1.55*p.r,p.spin+p.omega*s,p.color,opacity);continue}
    c.save();c.globalAlpha=opacity;c.fillStyle=p.color;c.translate(x,y)
    if(p.shape==='confetti'){
     c.rotate(p.spin+p.omega*s);c.scale(1,Math.cos(16*s+p.spin))
     c.fillRect(-p.r*.61,-p.r,1.22*p.r,2.2*p.r)
    }else{
     c.rotate(Math.atan2(p.vy+gravity*s,p.vx))
     c.beginPath();c.ellipse(0,0,p.r*1.4*(1-u)+1,p.r*.35,0,0,rad);c.fill()
    }
    c.restore()
   }
   if(!from.preview){
    // Shuttle the earned star to the score badge without moving the answer layout.
    for(let j=8;j>=0;j--){
     const u=(t-15-j*12)/400
     if(u<0||u>=1)continue
     const f=1-(1-u)**2
     const x=from.x+(to.x-from.x)*f+Math.sin(Math.PI*f)*(mobile?45:88)
     const y=from.y+(to.y-from.y)*f-Math.sin(Math.PI*f)*55
     sparkle(c,x,y,j?7-j*.62:15,5*f,j?'#ffad4e':'#ffc437',j?.48-j*.045:1)
    }
   }
   c.globalAlpha=1
   frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
 }
 function reveal(kind,meta,preview,start){
  const win=kind==='win',combo=kind==='combo',miss=kind==='retry',mission=kind==='mission'
  const animated=motionOK()
  const host=preview?$('#pop'):document.body
  if(!host||document.hidden||preview&&!$('#pop').open)return
  const el=preview?host.querySelector('[data-hear="'+kind+'"]'):mission?$('#mission'):$('.quiz .option.'+(miss?'incorrect':'correct'))||$('.miniChoices .option.'+(miss?'incorrect':'correct'))
  const b=el?.getBoundingClientRect()
  let from={x:b?b.left+b.width*.5:innerWidth*.5,y:b?Math.min(innerHeight-60,Math.max(50,b.top+b.height*.5)):innerHeight*.56,preview}
  if(el&&animated&&!preview){
   el.classList.remove('revealOption')
   el.classList.add('revealOption')
   const gauge=$('.comboMeter.burning')
   if(gauge&&!miss)gauge.animate([{transform:'scale(1)'},{transform:'scale(1.13)',offset:.38},{transform:'scale(1)'}],{duration:340,easing:'ease-out'})
  }
  if(miss&&!preview)return
  const count=meta.combo||0
  const title=meta.goal||(win?'目标达成':mission?'实验挑战成功':miss?'再试一次':count>=2?count+' 连对！':'答对了！')
  const sub=win?(count>1?'连对 '+count+' 题 · ':'')+(meta.first?'再添一颗星':'漂亮！'):
    mission?'掌握新技巧':miss?'看看错在哪':combo?'连对加速':meta.first?'收集星星 +1':meta.recovered?'错题已攻克':'继续保持'
  const img=win?planet(5):icon(mission?'Target':miss?'RotateCcw':count>=2?'Flame':'Star',win?56:34)
  const fx=document.createElement('div')
  fx.className='orbitAward fx-'+kind+(animated?'':' fxStill')+(preview?' fxPreview':'')+(count>=6?' novaHot':'')+(meta.goal==='冲刺目标达成'?' novaFinal':'')
  fx.setAttribute('aria-hidden','true')
  const boost=win&&count>=3?`<span class="novaBoost">${icon('Flame',19)}${count} 连对</span>`:''
  fx.innerHTML=`<canvas></canvas><div class="novaCore"><span class="novaSeal">${img}</span><span class="novaWords"><strong>${title}</strong><small>${boost?(meta.first?'新星入袋 +1':'这一关拿下了'):sub}</small></span>${boost}</div>`
  active=fx;host.append(fx)
  const core=fx.querySelector('.novaCore')
  const center={x:innerWidth/2,y:preview?Math.max(58,innerHeight*.24):win?Math.min(155,innerHeight*.20):combo?92:66}
  core.style.top=center.y+'px'
  if(animated&&!miss)paint(fx.querySelector('canvas'),kind,from,center,start)
  drop=setTimeout(()=>{fx.remove();if(active===fx)active=null},animated?(win?1750:combo?1400:1080):870)
 }
 function play(kind,meta={},preview=false){
   stop()
   const ticket=sequence
   let initiated=false
   const launch=(epoch=performance.now())=>{
    if(initiated||sequence!==ticket)return
    initiated=true
    requestAnimationFrame(()=>{if(ticket===sequence)reveal(kind,meta,preview,epoch)})
   }
   // AudioContext can be suspended or absent. Never withhold visual feedback.
   if(window.orbitFX?.play(kind,preview,launch))setTimeout(()=>launch(),120)
   else launch()
 }
 function reply(info){
  const kind=!info.ok?'retry':info.goal?'win':info.combo>=3&&info.combo%3===0?'combo':'correct'
  play(kind,info)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-motion]')
  if(!b||b.disabled)return
  smallMotion=!smallMotion
  try{localStorage.setItem('algebra-orbit:motion',smallMotion?'lite':'full')}catch{}
  b.setAttribute('aria-checked',String(motionOK()))
  stop()
 })
 return {stop,settings,reply,play}
})()
