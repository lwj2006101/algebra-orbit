'use strict'
function lessonPage(id){
 const l=lessons[id],ch=chapter(l.c),c=chapters[l.c],n=ch.indexOf(l)+1
 const oldLesson=state.last
 state.last=id
 save()
 if(oldLesson!==id)step7=0
 const progressNote=completed(l.c)+' / '+ch.length+' 考点'
 const sources=`<div class="source"><b>对应学习资料</b><p>${c[2]} · ${c[0]}<br>总复习第 ${c[3]} 页<br>练习册答案第 ${c[4]} 页</p>${paper.filter(q=>q.l===id).map(q=>`<div class="under">${button('start','练 2020 年卷 · '+q.num,'NotebookPen','text','exam'+q.id)}</div>`).join('')}</div>`
 return `<div class="classroom tone${l.c}">
 <div class="crumb">${link('library','完整课程')}${icon('ChevronRight',15)}${button('chapter','第'+num[l.c]+'章 · '+c[0],null,'text',l.c)}${icon('ChevronRight',15)}考点 ${n} / ${ch.length}</div>
 <div class="learnpage"><aside class="paper lessonmenu">
 <div class="lessonPlanet">${planet(l.c)}<div><small>第${num[l.c]}章</small><h3>${c[0]}</h3></div></div>
 <div class="sectionhead"><b>本章路线</b><small id="planetCount">${progressNote}</small></div>
 ${ch.map(x=>lessonRow(x,x.id===id)).join('')}<div class="shelf">
 ${button('formulas','公式速查','BookOpen','text')}${button('cards','符号卡','Layers','text')}</div>${sources}
 </aside>
 <article class="lesson"><div class="lessonheading"><h1>${l.title}</h1><span class="muted">${icon('Clock3',16)}约 ${l.min} 分钟</span></div>
 <div class="tabs lessonTabs">${['三步图解','动手实验','随堂练习'].map((t,i)=>button('tab',t,['BookOpen','FlaskConical','NotebookPen'][i],i===tab?'active':'',i)).join('')}</div>
 ${tab===0?guidedLesson(l):tab===1?labPanel(l.lab)+([14,18].includes(id)?'<div class="under">'+examButton(id===14?54:55)+'</div>':'')+'<div class="under">'+button('tab','回看图解','BookOpen','soft',0)+button('tab','做两道随堂题','NotebookPen','btn',2)+'</div>':
 '<div id="inlinequiz">'+inlineCard(id)+'</div>'}
 </article></div></div>`
}
function guidedLesson(l){
 const steps=scenes[l.id]
 const jump=/\/step[123]/.test(location.hash)
 if(jump)step7=+location.hash.split('/')[2].slice(4)-1
 return `<section class="paper guideScene">
 <div class="sceneTop"><div class="essence">${icon('Lightbulb',21)}<strong>${steps[0]}</strong></div>
 <div class="prompt">${rich(l.example)}</div></div>
 <div class="stage"><div id="picture" class="picture">${scene(l.id,step7)}</div></div>
 <div class="progressStrip">${steps.slice(1).map((t,k)=>button('visualStep','<span>'+(k+1)+'</span>'+t,null,'storyDot'+(k===step7?' active':''),k)).join('')}</div>
 <div id="voiceover" aria-live="polite">${rich(l.steps[step7])}</div>
 <div class="stageActions"><button data-do="visualPlay" id="player" class="text">${icon('CirclePlay',19)}自动演示</button><div class="actions" id="direct">${demoButtons()}</div></div></section>
 ${l.id===1||l.id===4?`<div class="enterWalk">${link('walk','倍加、换行、倍乘有什么区别？','Footprints')}</div>`:''}
 <details class="paper classic" ${jump?'open':''}><summary>${icon('BookOpenText',21)}完整讲解与公式${icon('ChevronDown',18)}</summary>
 <div class="prose"><h2>先弄懂它的意思</h2><p>${rich(l.intro)}</p><div class="formula">${math(l.formula)}</div>
 <h2>跟着算一遍</h2><p>${rich(l.example)}</p><div class="steps">${l.steps.map((s,i)=>`<div><span>${i+1}</span><p>${rich(s)}</p></div>`).join('')}</div></div></details>
 <div class="tip callout"><b>${icon('Lightbulb',19)}容易出错的地方</b>${rich(l.tip)}</div>`
}
function demoButtons(){
 return `<button class="soft" data-do="visualStep" data-val="${step7-1}" ${!step7?'disabled':''}>上一步</button>${step7<2?button('visualStep','下一步',null,'btn',step7+1):button('tab','做 2 题通关','NotebookPen','btn',2)}`
}
function stopPlayback(){
 clearInterval(play7);play7=null
 if($('#player'))$('#player').innerHTML=icon('CirclePlay',19)+'自动演示'
}
function setDiagramStep(next,manual=false){
 if(!$('#picture')||next<0||next>2)return
 if(manual){
  stopPlayback()
  if(next!==step7)window.orbitFX?.play('step')
 }
 step7=next
 const l=lessons[activeLesson]
 const panel=$('#picture'),out=$('#voiceover')
 const active=document.activeElement
 const moved=$('#direct').contains(active)
 panel.innerHTML=scene(l.id,next)
 out.innerHTML=rich(l.steps[next])
 document.querySelectorAll('.storyDot').forEach((b,j)=>{
  b.classList.toggle('active',j===next)
  b.classList.toggle('past',j<next)
  b.setAttribute('aria-pressed',String(j===next))
 })
 $('#direct').innerHTML=demoButtons()
 if(moved)move3($('#direct .btn'),false)
 if(next===2)stopPlayback()
}
function togglePlayback(){
 if(play7)return stopPlayback()
 if(step7===2)setDiagramStep(0)
 $('#player').innerHTML=icon('CircleX',18)+'暂停演示'
 play7=setInterval(()=>{if(document.hidden||$('#pop').open||!$('#picture'))stopPlayback();else setDiagramStep(step7+1)},4200)
}
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey||$('#pop').open||e.target.matches('input,textarea,select'))return
 if($('#picture')&&['ArrowRight','ArrowLeft'].includes(e.key)){
   e.preventDefault();setDiagramStep(step7+(e.key==='ArrowRight'?1:-1),true)
 }
 const isNum=/^[1-4]$/.test(e.key)
 if(isNum&&$('.quiz .option:not(:disabled)')){
   const b=document.querySelectorAll('.quiz .option')[+e.key-1]
   if(b){e.preventDefault();b.click()}
 }
})

