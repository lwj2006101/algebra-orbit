'use strict'
// Render from a small in-memory PCM bank. No media requests or autoplay on load.
window.orbitFX = (() => {
  const storageKey = 'algebra-orbit:sound:1'
  let pref = {volume: 45, muted: false, focus: false}
  try {
    const old = JSON.parse(localStorage.getItem(storageKey))
    if (old && Number.isInteger(old.volume) && old.volume >= 1 && old.volume <= 100)
      pref = {volume:old.volume, muted:old.muted===true, focus:old.focus===true}
  } catch {}

  // Each layer is [sample, offset in ms, playback rate, gain, optional final rate].
  // Feedback sounds form a family but use different envelopes, not just different volumes.
  const cues = {
    touch:   [['tap',0,.88,.34], ['brush',0,.69,.088]],
    action:  [['tap',0,1.04,.44], ['drop',41,.80,.24]],
    open:    [['drop',0,.54,.36,.83], ['glass',73,.63,.29]],
    step:    [['brush',0,.62,.16], ['tap',15,1.19,.36]],
    flip:    [['brush',0,.54,.26], ['tap',46,.81,.27]],
    change:  [['tap',0,.81,.45], ['drop',54,.75,.40]],
    correct: [['drop',0,.72,.72], ['glass',89,.60,.63], ['spark',104,.52,.10]],
    combo:   [['drop',0,.72,.65], ['glass',79,.59,.58], ['glass',151,.76,.48], ['spark',185,.57,.18]],
    retry:   [['tap',0,.94,.62,.72], ['tap',106,.71,.45,.56]],
    mission: [['tap',0,1.21,.58], ['drop',66,.97,.61], ['spark',112,.61,.29]],
    win:     [['drop',0,.65,.65], ['glass',93,.51,.60], ['glass',182,.66,.51], ['prize',245,.74,.40], ['spark',303,.58,.18]]
  }
  const rewards = new Set(['correct','combo','retry','mission','win'])
  const cache = new Map()
  let ctx,master,playing=null,request=0,lastUI=-Infinity,holdUntil=0,lastMission=-Infinity
  let hintTimer
  const level = () => pref.muted ? 0 : Math.pow(pref.volume / 100, 1.22) * .84
  const speaker = () => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4 5.8 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.8l5.2 4Z"/>${pref.muted?'<path d="m16 9 6 6m-6 0 6-6"/>':'<path d="M15 8a5.5 5.5 0 0 1 0 8"/>'+(pref.volume>35?'<path d="M18.5 4.5a10.5 10.5 0 0 1 0 15"/>':'')}</svg>`
  const soundIcon = () => `<span class="fxSymbol">${speaker()}${!pref.muted&&pref.focus?'<i></i>':''}</span>`
  const actionLabel = () => pref.muted?'开启音效':'静音'
  function toolbar(){
    return `<div class="soundGroup"><button type="button" data-fx="toggle" class="soundQuick" aria-keyshortcuts="M" aria-label="${actionLabel()}" title="${actionLabel()} (M)">${soundIcon()}</button><button type="button" data-fx="settings" title="声音与特效设置" class="soundSettings" aria-label="声音与特效设置" aria-haspopup="dialog">${icon('ChevronDown',15)}</button></div>`
  }
  function message(msg){
    const el=document.getElementById('soundStatus')
    if(el)el.textContent=msg
  }
  function unavailable(){
    message('当前浏览器未能播放音效，可继续正常学习。')
  }
  function wake(){
    if(pref.muted||document.hidden)return
    try{
      if(!ctx || ctx.state==='closed'){
        const Engine=window.AudioContext||window.webkitAudioContext
        if(!Engine||typeof orbitSamples==='undefined'){unavailable();return}
        ctx=new Engine({latencyHint:'interactive'})
        master=ctx.createGain()
        master.gain.value=level()
        master.connect(ctx.destination)
        cache.clear()
      }
      if(ctx.state!=='running')return ctx.resume().catch(unavailable)
    } catch { unavailable() }
  }
  function sample(name){
    if(cache.has(name))return cache.get(name)
    const raw=atob(orbitSamples[name])
    const b=ctx.createBuffer(1,raw.length/2,24000)
    const out=b.getChannelData(0)
    for(let i=0;i<out.length;i++){
      const lo=raw.charCodeAt(i*2),hi=raw.charCodeAt(i*2+1)
      out[i]=(((lo|hi<<8)<<16)>>16)/32768
    }
    cache.set(name,b)
    return b
  }
  function silence(){
    request++
    if(!playing)return
    const group=playing
    playing=null
    try{
      const t=ctx.currentTime
      group.bus.gain.cancelScheduledValues(t)
      group.bus.gain.setTargetAtTime(0,t,.004)
      for(const src of group.nodes)src.stop(t+.022)
    }catch{}
  }
  function renderCue(name,onset){
    if(!ctx||ctx.state!=='running'||pref.muted||document.hidden)return
    try{
      silence()
      const t=ctx.currentTime+.003
      const bus=ctx.createGain()
      bus.connect(master)
      const group={bus,nodes:new Set()}
      playing=group
      for(const [key,ms,rate,gain,endRate] of cues[name]){
        const src=ctx.createBufferSource(), amp=ctx.createGain()
        src.buffer=sample(key)
        const begin=t+ms/1000
        src.playbackRate.setValueAtTime(rate,begin)
        if(endRate)src.playbackRate.linearRampToValueAtTime(endRate,begin+.115)
        amp.gain.value=gain
        src.connect(amp);amp.connect(bus)
        group.nodes.add(src)
        src.onended=()=>{
          src.disconnect();amp.disconnect()
          group.nodes.delete(src)
          if(!group.nodes.size){
            bus.disconnect()
            if(playing===group)playing=null
          }
        }
        src.start(begin)
      }
      if(onset)onset(performance.now()+1000*(.003+Math.min(.06,ctx.outputLatency||ctx.baseLatency||0)))
    } catch {silence();unavailable()}
  }
  function play(name,preview=false,onset=null){
    if(!cues[name]||pref.muted||document.hidden)return
    const now=performance.now(),important=rewards.has(name)
    if(!preview){
      if(!important&&(pref.focus||now<holdUntil||now-lastUI<78))return
      if(name==='mission'){
        if(now-lastMission<950)return
        lastMission=now
      }
      if(!important)lastUI=now
    }
    if(important||preview)holdUntil=now+(name==='win'?660:name==='combo'?360:247)
    const call=++request,started=wake()
    if(!ctx)return
    if(ctx.state==='running')renderCue(name,onset)
    else if(started)started.then(()=>{
      if(call!==request||performance.now()-now>410)return
      if(ctx.state==='running')renderCue(name,onset)
      else unavailable()
    })
    return true
  }

  function sync(){
    const q=document.querySelector('.soundQuick')
    if(q){
      q.innerHTML=soundIcon()
      q.setAttribute('aria-label',actionLabel())
      q.title=actionLabel()+' (M)'
    }
    const shell=document.querySelector('.soundSheet')
    if(!shell)return
    const knob=shell.querySelector('[data-fx="master"]')
    knob.setAttribute('aria-checked',String(!pref.muted))
    const percent=pref.muted?0:pref.volume
    const input=shell.querySelector('#fxVolume')
    input.value=percent
    input.style.setProperty('--amount',percent+'%')
    input.setAttribute('aria-valuetext',percent+'%')
    shell.querySelector('output').textContent=percent+'%'
    shell.querySelector('.sheetSpeaker').innerHTML=speaker()
    shell.querySelector('.fxSubtitle').textContent=pref.muted?'所有音效已关闭':pref.focus?'只保留答题结果和挑战奖励':'轻触、翻卡、答题和挑战奖励'
    for(const b of shell.querySelectorAll('[data-mode]')){
      b.setAttribute('aria-pressed',String(pref.focus===(b.dataset.mode==='focus')))
    }

    if(pref.muted)message('已静音，仍可以预览动画。')
    else message('设置在此浏览器中自动保存。')
  }
  function persist(){
    sync()
    try{localStorage.setItem(storageKey,JSON.stringify(pref))}
    catch{message('此浏览器未允许保存，设置仅本次生效。')}
    if(master){
      try{master.gain.setTargetAtTime(level(),ctx.currentTime,.009)}catch{}
    }
    if(pref.muted){
      clearTimeout(hintTimer)
      silence()
    }
  }
  function flip(){
    pref.muted=!pref.muted
    persist()
    if(!pref.muted)play('change',true)
    if(!document.getElementById('pop').open)notify(pref.muted?'音效已静音':'音效已开启 · '+pref.volume+'%')
  }
  function settings(){
    show('声音与特效',`<div class="soundSheet">
      <div class="soundHead"><span class="sheetSpeaker"></span>
        <div><b>学习音效</b><p class="fxSubtitle"></p></div>
        <button type="button" data-fx="master" class="fxSwitch" role="switch" aria-label="学习音效" aria-checked="false"></button>
      </div>
      <label class="fxVolume" for="fxVolume"><span>音量</span><output for="fxVolume"></output></label>
      <input type="range" min="0" max="100" step="1" id="fxVolume">
      <h3>播放模式</h3>
      <div class="fxModes"><button data-mode="all">${icon('Orbit',18)}完整</button><button data-mode="focus">${icon('BookOpen',18)}专注</button></div>
      ${Nova.settings()}
      <h3>预览答题反馈</h3>
      <div class="fxHear">${[['correct','答对','CircleCheck'],['retry','答错','RotateCcw'],['combo','连对','Flame'],['win','通关','Trophy']].map(([k,t,i])=>`<button data-hear="${k}">${icon(i,22)}${t}</button>`).join('')}</div>
      <div class="fxBottom"><span id="soundStatus" role="status"></span><span><kbd>M</kbd> 静音</span></div>
    </div>`)
    sync()
  }
  // Delegate controls to the document: the app rebuilds its header on each answer.
  document.addEventListener('input',e=>{
    if(e.target.id!=='fxVolume')return
    const value=Number(e.target.value)
    pref.muted=value===0
    if(value>0)pref.volume=value
    persist()
  })
  document.addEventListener('change',e=>{
    if(e.target.id!=='fxVolume')return
    clearTimeout(hintTimer)
    if(!pref.muted){wake();hintTimer=setTimeout(()=>play('change',true),60)}
  })
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return
    if(e.target.isContentEditable||e.target.matches('textarea,select,input:not([type="range"])'))return
    if(e.key?.toLowerCase()==='m'){e.preventDefault();flip()}
  })
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-fx],[data-hear],[data-mode]')
    if(!b||b.disabled)return
    clearTimeout(hintTimer)
    if(b.dataset.fx==='settings')return settings()
    if(b.dataset.fx)return flip()
    if(b.dataset.mode){
      const changed=pref.focus!==(b.dataset.mode==='focus')
      pref.focus=b.dataset.mode==='focus'
      if(changed){
        silence()
        persist()
        if(!pref.focus)play('touch',true)
      }
    }else if(b.dataset.hear){
      Nova.play(b.dataset.hear,{combo:b.dataset.hear==='combo'?3:0,first:true},true)
      if(!pref.muted&&ctx)message('正在试听：'+b.textContent.trim())
    }
  })
  // Delay navigation sounds until the target handler has run. A correct answer,
  // achievement, or lab win takes priority over the generic button sound.
  const ui={
    chapter:'open',fast:'action',start:'action',tab:'touch',op3:'step',
    flip:'flip',card:'flip',cards:'flip',visualPlay:'touch',swapWarm:'flip',pace:'touch',stage:'open',rushExample:'flip',rushAgain:'step',rushNext:'step',jumpRush:'step',
    quickNext:'step',redo3:'step',return3:'step',next:'step',restart:'step',
    step:'step',swap:'step',switchrows:'step',columns:'step',cell:'touch',
    preset:'touch',focusValue:'touch',sign:'touch',resetLab:'touch',shortcut:'open',
    filter:'touch',wrongView:'touch',formulas:'touch',hint:'touch',pick:'open'
  }
  window.addEventListener('click',e=>{
    const el=e.target.closest('a[href^="#"],button[data-do]')
    if(!el||el.disabled||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    if(el.tagName==='A'){
      if(el.hash!==location.hash)play(el.classList.contains('start')?'open':'touch')
    }else{
      const name=ui[el.dataset.do]
      if(name)play(name)
    }
  })
  // A gesture on a lab slider can trigger its first success while dragging.
  document.addEventListener('pointerdown',e=>{
    if(e.target.closest('.lab input,.lab [data-handle],#fxVolume'))wake()
  },true)
  function pause(){clearTimeout(hintTimer);silence();holdUntil=0}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  window.addEventListener('pagehide',pause)
  return {toolbar,play,settings}
})()
