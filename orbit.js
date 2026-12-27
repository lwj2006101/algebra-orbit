'use strict'
const planet=(n=0)=>`<span class="planet world${n}" aria-hidden="true"></span>`
const activeNext=()=>state.done.includes(state.last)?lessons.find(l=>!state.done.includes(l.id)):lessons[state.last]
const mastered=()=>attempts().filter(r=>r.right>0).length
const completed=i=>chapter(i).filter(l=>state.done.includes(l.id)).length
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
function home(){return sprint.dashboard()}
function fastDrill(){
 const pool=bank.filter(q=>!state.records[q.id]?.ok)
 const q=(pool.length?pool:bank)[Math.floor(Math.random()*(pool.length||bank.length))]
 repeat3(q.id,'wrong')
}
function profile(){
 show('我的学习记录',`<div class="summary">${stats()}</div>${portable6.entry()}
 <div class="profileStars">${planet(5)}<div><h3>${mastered()} / 55 颗星星</h3>每道题第一次答对时点亮一颗星。重复答题也能巩固记忆。</div></div>
 ${collectibles()}<div class="prose"><p>累计 ${attempts().reduce((n,r)=>n+r.total,0)} 次作答 · 当前连对 ${runCount()} 题</p>
 <p>两道随堂练习全部答对，即可点亮考点。正确率按所有尝试计算，错题状态取最近一次作答。冲刺进度只看当前路线里的题，按最近一次作答统计。已学考点和答对的题目是两种进度。</p>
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
 const first=ok&&!r.right,recovered=ok&&r.missed>0&&!r.ok
 const stage=ok?sprint.goal(id+1):''
 r.total++;r.ok=ok
 if(ok)r.right++;else{r.missed++;r.lastWrong=a}
 state.records[id]=r
 portable6.logAttempt(id,a,s)
 const perfect=ok&&s.ids.length>1&&s.answers.length===s.ids.length&&s.answers.every((v,i)=>allQ[s.ids[i]].correct===v)
 const goal=stage==='冲刺目标达成'?stage:perfect?(Number.isInteger(s.lesson)?'考点已点亮':'全对通关！'):stage
 const combo=runCount()
 Nova.reply({ok,first,recovered,goal,combo})
 if(ok&&goal)document.querySelector('.srReward').textContent=goal+'，连对 '+combo+' 题'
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
  case 'fast':fastDrill();break
  case 'shortcut':if(v==='cards'){cardNum=0;drawCard()}else go(v);break
  case 'visualStep':setDiagramStep(+v,true);break
  case 'visualPlay':togglePlayback();break
  case 'quickNext':fastDrill();break
 }
})
function enterRoute(){
 const listen=location.hash==='#sound'||location.hash==='#fx'
 if(listen)history.replaceState(null,'','#home')
 render()
 if(listen)window.orbitFX?.settings()
}
window.addEventListener('hashchange',enterRoute)
enterRoute()
