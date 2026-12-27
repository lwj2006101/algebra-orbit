'use strict'
const planet=(n=0)=>`<span class="planet world${n}" aria-hidden="true"></span>`
const activeNext=()=>state.done.includes(state.last)?lessons.find(l=>!state.done.includes(l.id)):lessons[state.last]
const mastered=()=>attempts().filter(r=>r.right>0).length
const completed=i=>chapter(i).filter(l=>state.done.includes(l.id)).length
const dayStars=()=>{
 const ids=new Set()
 for(const [,id,a,time] of state.log6||[])if(new Date(time).toDateString()===new Date().toDateString()&&allQ[id]?.correct===a)ids.add(id)
 return ids
}
function runCount(){
 let run=0
 for(const [,id,ans] of [...(state.log6||[])].reverse()){
  if(allQ[id]?.correct!==ans)break
  run++
 }
 return run
}
const smallStar=()=>icon('Star',16)
function header(key){
 const wrong=mistakes().length
 $('#header').innerHTML=`
 <div class="wrap headerin">
 <a class="brand" href="#home"><img src="./planet.svg" width="45" height="44" alt="">线代星球</a>
 <nav aria-label="主导航">${views.map(([url,name,i])=>`<a href="#${url}" ${url===key?'aria-current="page"':''}>${icon(i,19)}${name}${url==='mistakes'&&wrong?'<sup>'+wrong+'</sup>':''}</a>`).join('')}</nav>
 <div class="tools">${button('formulas','公式速查','BookOpen','tool')}${window.orbitFX?.toolbar()||''}
 <button class="avatar" data-do="profile" aria-label="我的进度与备份" title="我的进度与备份">${art(5)}</button></div></div>`
}
function planetsHTML(){
 return chapters.map(([name],i)=>{
 const ch=chapter(i),earned=completed(i),all=ch.length,cur=activeNext()?.c===i
 return `<button data-do="chapter" data-val="${i}" class="planetCard tone${i} ${cur?'activeChapter':''}" aria-label="第${num[i]}章 ${name} 已学 ${earned}/${all}">
   <span class="capline"><span>第${num[i]}章</span>${earned===all?icon('CircleCheckBig',19):cur?'<i class="here">'+icon('Flag',14)+(state.done.length||state.last?'学习中':'起点')+'</i>':''}</span>
   <span class="world">${planet(i)}</span>
   <strong>${name}</strong>
   <span class="worldmeta"><span class="segments">${ch.map(l=>`<i class="${state.done.includes(l.id)?'lit':''}"></i>`).join('')}</span>${earned} / ${all}</span>
 </button>`
 }).join('')
}
function chapterDoor(i){
 const ch=chapter(i),next=ch.find(l=>!state.done.includes(l.id))
 show('第'+num[i]+'章　'+chapters[i][0],`<section class="tone${i}">
  <div class="chapterStatus">${planet(i)}<div><b>已点亮 ${completed(i)} / ${ch.length} 个考点</b><p>${chapters[i][1]}</p></div></div>
  <div class="gate">${ch.map(l=>lessonRow(l,l.id===next?.id)).join('')}</div>
  <div class="under">${button('start','本章练习','NotebookPen','soft',i)}${link('lesson/'+(next||ch[0]).id,next?'开始学习':'再学一遍','Play','btn')}</div></section>`)
}
function quickCounts(){
 return `<div class="orbitNums">${[['Flame',streak(),'连续学习','天'],['Star',mastered(),'收集星星','颗'],['Target',accuracy(),'答题正确率','']].map(([ic,value,title,u])=>`<div><span class="metricIcon">${icon(ic,21)}</span><span>${title}</span><strong>${value}<small>${u}</small></strong></div>`).join('')}</div>`
}
function dashboardStats(){
 const today=dayStars().size
 return `<div class="sectionhead">${section('学习进度','ChartPie')}${button('profile','查看详情',null,'text')}</div>
 ${quickCounts()}
 <div class="dailyGoal"><span><b>今日目标</b>　答对 3 道不同的题</span><span>${Math.min(3,today)} / 3</span>${progress(Math.min(100,today*100/3))}</div>`
}
let dailyId=-1,pickedAnswer=null
function rotateDaily(){
 const used=dayStars()
 const ids=bank.map(q=>q.id).filter(i=>i!==dailyId&&!used.has(i))
 const available=ids.length?ids:bank.map(q=>q.id).filter(i=>i!==dailyId)
 const suggested=available.filter(i=>lessons[allQ[i].l].c<=(activeNext()?.c||0))
 const pool=suggested.length?suggested:available
 const fresh=pool.filter(i=>!state.records[i]?.right)
 const list=fresh.length?fresh:pool
 dailyId=!attempts().length&&dailyId<0?0:list[Math.floor(Math.random()*list.length)]
 pickedAnswer=null
}
function daily(){
 if(dailyId<0)rotateDaily()
 const q=allQ[dailyId],answered=pickedAnswer!==null,right=q.correct===pickedAnswer
 return `<div class="sectionhead">${section('每日一练','Zap')}${button('rotateDaily','换一题','RefreshCw','text')}</div>
 <div class="dayLine"><div class="quickStem">${rich(q.stem)}</div>${button('hint','提示','Lightbulb','lightHint',q.l)}</div>
 <div class="miniChoices ${q.opts.some(s=>s.length>10)?'longOpts':''}">${q.opts.map((s,i)=>`<button class="option ${answered?(i===q.correct?'correct':i===pickedAnswer?'incorrect':''):''}" data-do="dailyReply" data-val="${i}" ${answered?'disabled':''}><b>${letters[i]}</b><span>${rich(s)}</span></button>`).join('')}</div>
 ${answered?`<div class="dailyAnswer ${right?'yes':'no'}" role="status"><b>${right?'答对了！':'正确答案是 '+letters[q.correct]+'，已加入错题本。'}</b>${right?'':rec3(q).fixes[pickedAnswer]}<p>${rich(q.why)}</p></div>
 <div class="under">${right?link('lesson/'+q.l,'对应考点','BookOpen'):link('repair/'+(q.id+1)+'/'+pickedAnswer+'/quick','回看易错步骤','BookOpen')}${button('rotateDaily','再来一题','Zap','soft')}</div>`:''}`
}
function dailyReply(a){
 if(pickedAnswer!==null)return
 const q=allQ[dailyId]
 pickedAnswer=a
 const sheet=drills()[dailyId]={name:label3(q),ids:[dailyId],answers:[a],pos:0}
 recordChoice(q.id,a,sheet)
 save(true)
 $('#daily').innerHTML=daily()
 $('#orbitStats').innerHTML=dashboardStats()
 header('home')
 move3($('.dailyAnswer'))
}
function home(){
 const next=activeNext(), started=state.last!==0||!!state.done.length||attempts().length
 const label=next?(started?'继续学习':'开始学习'):'回顾考点'
 return `<div class="homePage">
 <section class="hero voyage"><div class="sky"></div>
 <div class="stardust" aria-hidden="true">${[[5,23],[34,8],[43,67],[2,87],[39,30],[26,88],[51,10],[46,42]].map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;animation-delay:-${i*.64}s"></i>`).join('')}</div>
 <div class="heroLeft"><div class="littleRocket">${icon('Rocket',17)}${!next?'全部考点已点亮':started?'第'+num[next.c]+'章 · '+chapters[next.c][0]:'零基础入门 · 期末复习'}</div>
 <h1>线性代数通关计划</h1><p>${started&&next?'下一站：'+next.title+'　·　约 '+next.min+' 分钟':'5 个章节 · 20 个图解考点 · 55 道精选练习'}</p>
 <div class="actions">${link('lesson/'+(next?.id||0),label,'Play','btn start')}${button('fast','快速刷题','Zap','btn lightBtn')}</div>
 </div></section>
 <section class="solar"><div class="sectionhead">${section('学习地图','Map')}
 <div class="mapStatus"><span><b>${state.done.length}</b> / 20 考点</span>${progress(state.done.length*5)}</div></div>
 <div class="worlds">${planetsHTML()}</div></section>
 <div class="dash7"><section class="paper daily" id="daily">${daily()}</section>
 <section class="paper dashboardStats" id="orbitStats">${dashboardStats()}</section></div>
 <div class="shortcuts">${[['walk','行变换入门','从同一张数表看懂三种操作','Footprints'],['cards','符号翻翻卡','把 10 个常用符号记牢','Layers'],['report','历年考情','对照 10 场试卷规划复习','ChartColumnIncreasing']].map(([h,t,d,ic])=>`<button class="paper" data-do="shortcut" data-val="${h}"><span class="metricIcon">${icon(ic,24)}</span><span><b>${t}</b><small>${d}</small></span>${icon('ChevronRight',18)}</button>`).join('')}</div></div>`
}
function fastDrill(){
 const pool=bank.filter(q=>!state.records[q.id]?.ok)
 const q=(pool.length?pool:bank)[Math.floor(Math.random()*(pool.length||bank.length))]
 repeat3(q.id,'wrong')
}
function profile(){
 show('我的学习记录',`<div class="summary">${stats()}</div>${portable6.entry()}
 <div class="profileStars">${planet(5)}<div><h3>${mastered()} / 55 颗星星</h3>每道题第一次答对时点亮一颗星。重复答题也能巩固记忆。</div></div>
 ${collectibles()}<div class="prose"><p>已练 ${state.days.length} 天 · 累计 ${attempts().reduce((n,r)=>n+r.total,0)} 次作答 · 当前连对 ${runCount()} 题</p>
 <p>两道随堂练习全部答对，即可点亮考点。正确率按所有尝试计算，错题状态取最近一次作答。每日目标按本地日历日内答对的不同题目统计。</p>
 <p>记录仅保存在当前浏览器。换设备或从离线版迁移，请先导出 JSON 备份。</p></div>
 <div class="under">${link('mistakes','查看错题本','BookX','soft')}${button('askReset','清空记录','Trash2','text danger')}</div>`)
}
function labPage(k){
 return `<div class="labView">${subhead('互动实验室','动手改变一个数，看看图形和答案如何一起变化。',link('walk','行变换入门','Footprints','soft'))}
 <div class="labLayout"><div class="labmenu">${labs.map(([t,desc,l],i)=>`<a class="paper theme${lessons[l].c} ${k===i?'active':''}" href="#labs/${i}">${art(lessons[l].c)}${t}</a>`).join('')}</div>
 <div>${labPanel(k)}<div class="under">${link('lesson/'+labs[k][2],'对应图解：'+lessons[labs[k][2]].title,'BookOpen')}${[4,5].includes(k)?examButton(k+50):button('return3','练一道题','NotebookPen','soft',(labs[k][2]*2)+',wrong')}</div></div></div></div>`
}
function recordChoice(id,a,s){
 const q=allQ[id],ok=q.correct===a,r=state.records[id]||{total:0,missed:0,right:0}
 const first=ok&&!r.right
 r.total++;r.ok=ok
 if(ok)r.right++;else{r.missed++;r.lastWrong=a}
 state.records[id]=r
 portable6.logAttempt(id,a,s)
 const combo=runCount()
 window.orbitFX?.play(!ok?'retry':combo>0&&combo%3===0?'combo':'correct')
 if(ok)requestAnimationFrame(()=>celebrate(first,runCount()))
}
function celebrate(first,run){
 const big=!!$('.finish')
 if(first||run>=2)notify((first?'★  +1 颗星星':'答对了！')+(run>=2?'   ·   连对 '+run+' 题':''))
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const el=$('.feedback.yes')||$('.dailyAnswer.yes')||$('.finish')||$('#main')
 const b=el.getBoundingClientRect()
 const box=$('#bloom')
 box.style.left=(b.left+b.width/2)+'px';box.style.top=Math.max(65,Math.min(innerHeight*.72,b.top+10))+'px'
 box.innerHTML=Array.from({length:big?30:16},(_,i)=>`<i style="--tx:${Math.random()*310-155}px;--ty:${-Math.random()*110-64}px;--spin:${Math.random()*330}deg;--wait:${Math.random()*.12}s;background:${['#f9b833','#7762fa','#fa7291','#2ac9b2'][i%4]}"></i>`).join('')
 clearTimeout(celebrate.t);celebrate.t=setTimeout(()=>box.replaceChildren(),1250)
}
function showChapterStatus(i){
 const html=$('#planetCount')
 if(html)html.textContent=completed(i)+' / '+chapter(i).length+' 考点'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const v=b.dataset.val
 switch(b.dataset.do){
  case 'chapter':chapterDoor(+v);break
  case 'rotateDaily':rotateDaily();$('#daily').innerHTML=daily();move3($('#daily .option'));break
  case 'dailyReply':dailyReply(+v);break
  case 'fast':fastDrill();break
  case 'shortcut':if(v==='cards'){cardNum=0;drawCard()}else go(v);break
  case 'visualStep':setDiagramStep(+v,true);break
  case 'visualPlay':togglePlayback();break
  case 'quickNext':fastDrill();break
 }
})
function enterRoute(){
 const listen=location.hash==='#sound'
 if(listen)history.replaceState(null,'','#home')
 render()
 if(listen)window.orbitFX?.settings()
}
window.addEventListener('hashchange',enterRoute)
enterRoute()
