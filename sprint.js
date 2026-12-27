'use strict'
// Plan membership is defined using the human-readable bank numbers (one-based).
// Progress is derived from the last result for each item, not from dates or a new log.
const sprint=(()=>{
 const key='algebra-orbit:pace:1'
 const routes=[
  {label:'30 分钟',budget:[6,3,7,8,6],sets:[[1,3],[9],[37,39],[25,26],[33,45]]},
  {label:'90 分钟',budget:[10,12,15,25,28],sets:[[1,3,4],[8,9,11],[37,39,50],[21,25,26,29,54],[33,45,31,32,38,55]]},
  {label:'3 小时',budget:[24,32,24,50,50],sets:[[1,2,3,4,5,47],[7,8,9,10,11,12,14,48],[37,39,40,50],[17,19,21,22,25,26,27,29,30,54],[33,34,45,46,31,32,35,38,55]]}
 ]
 const titles=['行列式','矩阵与秩','正定判别','向量与方程组','特征值与二次型']
 const shortTitles=['算对行列式','认出主元','判断正定','看懂方程组','找特征值']
 const guide=[
  ['先会算二阶','横着是行，竖着是列。两条竖线之间有两行两列，就是二阶行列式。','左上乘右下，减去右上乘左下。'],
  ['用一行消掉另一行的数','看清是哪种操作，再决定要不要变号。','两行互换变号；一行乘 k，结果也乘 k；把一行的倍数加给另一行，行列式不变。上三角阵直接乘对角线。'],
  ['删一行，再删一列','删掉第 i 行、第 j 列得到余子式。','代数余子式还要乘上位置符号。行号加列号是偶数用正，奇数用负。'],
  ['左边取行，右边取列','矩阵是用括号框起来的一张数表。','看 AB 的第 i 行第 j 列，就把 A 的第 i 行和 B 的第 j 列对应相乘再加起来。内维相等才能乘，结果保留外维。'],
  ['找每行的第一个非零数','把一行的倍数加给另一行来制造零，让每行第一个非零数逐行向右错开。','第一个非零数叫主元。化成阶梯形后，有几个非零行，秩就是几。全零行不算。'],
  ['先确定有没有逆','E 是单位阵：对角线都是 1，其余是 0。逆矩阵能把原变换撤销。','n 阶方阵可逆，等价于秩为 n，也等价于行列式不为 0。乘积求逆要反过来写。'],
  ['先把未知矩阵提出来','把单独的 X 写成 EX，移项后合并同类项。','若 AX=B 且 A 可逆，就在两边左乘它的逆。若 XA=B，则要右乘。先看 A 在哪一边。'],
  ['凑出单位阵','设法把已知等式写成“目标矩阵 × 某个矩阵 = E”。','例如 A² − A = E 就能写成 A(A − E) = E，所以 A 的逆是 A − E。'],
  ['向量就是有顺序的一列数','上标 T 表示转置，可以把横写的一排数竖过来。','数乘要乘每个分量。加减时，上面对上面，下面只和下面算。'],
  ['比较独立方向和列数','把向量排成列，秩表示能挑出的最大独立列数。','秩等于列数才线性无关。n 维里的向量个数超过 n 时，一定线性相关。'],
  ['圈主元，再回原矩阵','把向量按列排好，只做行变换，化成最简形。','每行第一个非零数所在列叫主元列。回原矩阵取同编号的列；其余列在最简形中的数字就是表示系数。'],
  ['先检查是否包含原点','子空间必须包含零向量。','还要满足加法与数乘封闭。若所有向量可写成一组基的组合，组合系数就是坐标。'],
  ['先比两个秩，再数未知数','把系数排成 A，右边常数接成最后一列就是增广矩阵。秩就是阶梯形的非零行数。','两秩不同：无解。相等时，秩等于未知数个数 n：唯一解；秩小于 n：无穷多解。自由变量数是 n 减秩。'],
  ['把解代回去，观察右边','齐次指右端为零。非齐次方程的两个解各自代入，都得到同一个右端 b。','两个解作差，右端也相减成 0。非齐次通解 = 一个特解 + 对应齐次组的通解。'],
  ['不要直接除以参数','齐次组的右端全是 0。方阵齐次组要有非零解，系数行列式必须为 0，反过来也成立。','先找让主元变零的参数，再把每个特殊值代回。出现 0=非零数就无解；有自由变量时设成 t，回代写通解。'],
  ['先算内积，再算长度','同位置的两个数相乘后求和就是内积。内积为 0，说明正交。','长度是各分量的平方和开根号。每个分量都除以这个长度，非零向量就变为单位向量。'],
  ['找变换后只差一个倍数的方向','若 Av = λv 且 v 不是零向量，λ 是特征值，v 是对应的特征向量。','上三角阵的特征值直接看对角线。一般方阵解 |A − λE| = 0，再代回解 (A − λE)v = 0。'],
  ['换基不改变哪些量？','相似就是同一个变换换一套坐标来写。','相似矩阵的特征值、迹、行列式和秩相同。能找到 n 个线性无关的特征向量，才能对角化。'],
  ['交叉项分一半','二次型由平方项和两个变量相乘的项组成。对应的数表左右对称。','平方项系数放在对角线上。交叉项拆成两半，填到两个对称位置。例如 4xy 在两处各填 2。'],
  ['从左上角逐级扩大','对实对称阵，从左上角取一阶、二阶，直到整个矩阵，分别算行列式。','这些数叫顺序主子式。必须每一个都严格大于 0 才正定，等于 0 也不行。']
 ]
 const custom={
  4:['先乘对角线，再看换行次数','上三角是指主对角线的左下方全为零。先把左上到右下的数乘起来。','每交换两行一次，行列式就变一次号；交换两次就恢复原值。'],
  8:['左边取行，右边取列','下标 21 表示第 2 行、第 1 列。相乘时取左边的一行，和右边的一列。','比如 (1, 2) 配 (3, 4)，算 1×3 + 2×4 = 11。遇见负数要带着符号一起算。'],
  21:['在哪几列画圈？','每行从左往右找第一个非零数，圈起来，这些数叫主元。','按圈出的位置找列号，再回到原矩阵挑对应的列，就得到一个最大无关组。'],
  26:['有几个变量可以自由选？','每个主元管住一个变量。主元个数就是秩。','用未知数总数减去秩，得到自由变量个数。例：5 个变量、2 个主元，能自由选 3 个。'],
  33:['先认出上三角','从左上到右下是主对角线。它左下方的数全是零，就是上三角矩阵。','这种矩阵的特征值就是对角线上各个数。符号原样保留，右上角的数字不用算。'],
  45:['判断题先试特殊值','如果 Av = λv，且 v 不是零向量，就称 v 是对应于 λ 的特征向量。','遇到“任意常数”先代入 0，看定义里的每个条件还成不成立。'],
  14:['把 X 当作 EX','移项时，2X 是 2E 乘 X。把所有含 X 的项移到左边。','将等式写成 (A − 2E)X=B，再在左边乘系数矩阵的逆。注意不能把矩阵调换顺序。'],
  34:['给每个特征值套同一个式子','如果 Av = λv，那么 A²v = λ²v。E 不改变向量。','先把特征值分别代入题目中的多项式，再把得到的三个数相乘，才是所求行列式。'],
  38:['顺序看列，别按大小排','正交矩阵 P 的各列分别是长度为 1、相互垂直的特征向量。','变换 X=PY 后，P 的第几列对应哪个特征值，就把它写到第几个平方项前。'],
  47:['把一列变成全 1','先把其他各列都加到第一列。每一行的和相同，可以提出这个公共因子。','把第一列提出公因子后，其元素都写成 1。再用其他行减第一行，形成上三角。'],
  48:['先把 B 提出来','单位阵 E 乘 B 还是 B。把 AB − B 改成 (A − E)B。','在纸上把 A − E 与 A 并排做行变换。左侧化成单位阵时，右侧就是答案。'],
  50:['按三阶正定题的格式写','先算左上角第一项，再算左上角二阶行列式，最后按第一行展开三阶行列式。','展开三阶的符号依次是正、负、正。把三个结果都设为严格大于 0，取范围的交集。'],
  54:['齐次参数题的三行写法','右端为 0。求非零解，先令系数行列式为 0。按第一行展开，符号依次为正、负、正。','① 列出行列式并因式分解。② 每个根分别代回消元。③ 设自由变量，写通解；其他参数只有零解。'],
  55:['先求参数，再找对应方向','交叉项系数平分。正交变换前后，主对角线上所有数的和不变，先用它解 a。','按题给的平方项系数依次解 (A − λE)v = 0。把各列变成相互垂直的单位向量，按同一顺序组成 P。']
 }
 let pace=1,live=null,warmId=0,warmChoice=null,exampleStep=0
 try{const v=localStorage.getItem(key);if(['0','1','2'].includes(v))pace=+v}catch{}
 const current=()=>routes[pace]
 const ids=()=>current().sets.flat()
 const solved=n=>!!state.records[n-1]?.ok
 const pending=ns=>ns.filter(n=>!solved(n))
 const total=()=>ids().length
 const left=()=>pending(ids())
 const done=()=>total()-left().length
 const group=n=>current().sets.findIndex(row=>row.includes(n))
 const name=i=>(pace===0?shortTitles:titles)[i]
 const goal=n=>{
  const section=group(n)
  if(section<0||solved(n))return ''
  if(left().length===1)return '冲刺目标达成'
  if(pending(current().sets[section]).length===1)return '第'+num[section]+'关完成'
  return ''
 }
 const counts=()=>`<div class="orbitNums">${[['Flame',runCount(),'当前连对'],['Star',done()+' / '+total(),'冲刺答对'],['Target',left().filter(n=>state.records[n-1]?.missed).length,'错题待练']].map(([ic,value,title])=>`<div><span class="metricIcon">${icon(ic,21)}</span><span>${title}</span><strong>${value}</strong></div>`).join('')}</div>`
 const target=()=>left().length?'rush/'+left()[0]:'recap'
 function routeCards(){
  const stage=group(left()[0])
  return current().sets.map((list,i)=>{
   const finished=!pending(list).length
   return `<button data-do="stage" data-val="${i}" class="planetCard tone${i} ${i===stage?'activeChapter':''}" aria-label="第${num[i]}关 ${name(i)} · ${current().budget[i]} 分钟">
   <span class="capline"><span>第${num[i]}关</span>${finished?icon('CircleCheckBig',19):i===stage?'<i class="here">'+icon('Flag',14)+'从这开始</i>':''}</span>
   <span class="world">${planet(i)}</span><strong>${name(i)}</strong>
   <span class="budget">${current().budget[i]} 分钟 · ${list.length} 题</span>
   <span class="worldmeta"><span class="segments">${list.map(n=>'<i class="'+(solved(n)?'lit':'')+'"></i>').join('')}</span>${list.length-pending(list).length} / ${list.length}</span>
   </button>`
  }).join('')
 }
 function banner(){
  const next=left()[0],card=next?allQ[next-1]:null
  const title=done()?'继续冲刺':'开始冲刺'
  return `<section class="hero voyage examHero"><div class="sky"></div>
  <div class="stardust" aria-hidden="true">${[[12,9],[34,8],[44,69],[2,87],[39,30],[27,88],[51,10]].map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;animation-delay:-${i*.64}s"></i>`).join('')}</div>
  <div class="heroLeft"><div class="littleRocket">${icon('Rocket',17)}零基础 · 考前冲刺</div>
  <h1>线代考前冲刺</h1>
  <p>${!card?'已全部答对，再过一遍易错点。':done()?'下一题：'+(custom[next]||guide[card.l])[0]:['9 道基础题，先学会最常用的算法。','先练基础，再写正定、方程组和二次型大题。','37 道精选题，从基础计算到真题大题。'][pace]}</p>
  <div class="pace" role="group" aria-label="可用复习时间">${routes.map((r,i)=>`<button data-do="pace" data-val="${i}" aria-pressed="${i===pace}">${r.label}</button>`).join('')}</div>
  <div class="actions">${link(target(),next?title:'查看战报','Play','btn start')}${link('recall','考前速记','BookOpen','btn lightBtn')}</div>
  </div></section>`
 }
 function panel(){
  const errors=left().filter(n=>state.records[n-1]?.missed)
  return `<div class="sectionhead">${section('冲刺进度','ChartPie')}${button('profile','我的记录',null,'text')}</div>${counts()}
  <div class="runTrack">${progress(done()*100/total())}<p>${left().length?'本路线还剩 '+left().length+' 题。切换时长不清空记录。':'这条路线已全部答对。'}${errors.length?link('rush/'+errors[0],'先改错题'):link('report','考题依据')}</p></div>`
 }
 function warmup(){
  if(!warmId||group(warmId)<0){warmId=left()[0]||ids()[0];warmChoice=null}
  const q=allQ[warmId-1],picked=warmChoice!==null,ok=warmChoice===q.correct
  return `<div class="sectionhead">${section('先试一题','Zap')}${button('swapWarm','换一题','RefreshCw','text')}</div>
   <div class="dayLine"><div class="quickStem">${rich(q.stem)}</div>${button('hint','提示','Lightbulb','lightHint',q.l)}</div>
   <div class="miniChoices ${q.opts.some(x=>x.length>10)?'longOpts':''}">${choices(q,warmChoice,'warmAnswer')}</div>
   ${picked?`<div class="dailyAnswer ${ok?'yes':'no'}" role="status"><b>${ok?'答对了！':'看这里：'}</b>${ok?'':rec3(q).fixes[warmChoice]}<p>${rich(q.why)}</p></div>
   <div class="under">${ok?link(target(),left().length?'继续冲刺':'查看战报','Rocket','soft'):link('rush/'+warmId,'再试一次','RotateCcw','soft')}</div>`:''}`
 }
 function dashboard(){
  warmId=0;warmChoice=null
  return `<div class="homePage examStart">${banner()}<section class="solar"><div class="sectionhead">
  ${section('抢分路线','Route')}<div class="mapStatus"><span>${current().label} · <b>${done()}</b> / ${total()} 题</span>${link('library','全部课程','Library','text')}</div>
  </div><div class="worlds">${routeCards()}</div></section>
  <div class="dash7"><section class="paper daily" id="warmUp">${warmup()}</section><section class="paper dashboardStats" id="orbitStats">${panel()}</section></div>
  <div class="shortcuts">${[['walk','行变换入门','用一张表学会三种操作','Footprints'],['cards','符号翻翻卡','记住 10 个常用符号','Layers'],['report','历年考情','查看 10 场历史样本与局限','ChartColumnIncreasing']].map(([h,t,d,ic])=>`<button class="paper" data-do="shortcut" data-val="${h}"><span class="metricIcon">${icon(ic,24)}</span><span><b>${t}</b><small>${d}</small></span>${icon('ChevronRight',18)}</button>`).join('')}</div></div>`
 }
 function door(i){
  const list=current().sets[i],next=pending(list)[0]
  show('第'+num[i]+'关 · '+name(i),`<div class="tone${i}"><div class="chapterStatus">${planet(i)}<div><b>建议 ${current().budget[i]} 分钟</b><p>${list.length} 题 · ${next?'先看做法，再自己算':'已全部答对，可再练'}</p></div></div>
   <div class="gate">${list.map(k=>{
     const q=allQ[k-1]
     return `<a class="lessonrow ${solved(k)?'done':k===next?'current':''}" href="#rush/${k}">${icon(solved(k)?'CircleCheck':'Circle',17)}<span>${(custom[k]||guide[q.l])[0]}</span><small>${q.num?'真题 '+q.num:state.records[q.id]?.missed&&!solved(k)?'重练':'基础'}</small></a>`
   }).join('')}</div>
   <div class="under">${link('recall','看速记','BookOpen')}${link('rush/'+(next||list[0]),next?'从未过题开始':'再练一遍','Play','btn')}</div></div>`)
 }
 function choices(q,pick,act){
  return q.opts.map((s,j)=>{
   const cls=pick===null?'':j===q.correct?'correct':j===pick?'incorrect':''
   return `<button class="option ${cls}" data-do="${act}" data-val="${j}" ${pick===null?'':'disabled'}><b>${letters[j]}</b><span>${rich(s)}</span>${cls?icon(cls==='correct'?'CircleCheck':'CircleX',20):''}</button>`
  }).join('')
 }
 function following(k){
  const queue=ids(),pos=queue.indexOf(k)
  return [...queue.slice(pos+1),...queue.slice(0,pos)].find(n=>!solved(n))
 }
 function sample(q){
  const l=lessons[q.l]
  return `<div class="sprintSample"><p>${rich(l.example)}</p>
    <div class="stage"><div class="picture">${scene(l.id,exampleStep)}</div></div>
    <p aria-live="polite">${rich(l.steps[exampleStep])}</p>
    <div class="under"><span class="muted">第 ${exampleStep+1} / 3 步</span><div class="actions">${exampleStep>0?button('rushExample','上一步',null,'soft',exampleStep-1):''}${exampleStep<2?button('rushExample','下一步',null,'btn',exampleStep+1):button('close','我来试试','Play','btn')}</div></div></div>`
 }
 function readSample(step){
  if(!live)return
  exampleStep=step
  show('换个例子看做法',sample(allQ[live.n-1]))
 }
 function scoreDots(i,n){
  return `<div class="routeDots" aria-label="本关选题">${current().sets[i].map((k,idx)=>`<button class="${k===n?'isHere ':''}${solved(k)?'isSolved':state.records[k-1]?.missed?'isMissed':''}" title="本关第 ${idx+1} 题" aria-label="本关第 ${idx+1} 题" data-do="jumpRush" data-val="${k}">${solved(k)?icon('Check',16):idx+1}</button>`).join('')}</div>`
 }
 function rushPage(requested){
  const n=group(requested)>=0?requested:left()[0]
  if(!n){live=null;return recap()}
  live={n,pick:null}
  return `<div class="sprintPage" id="sprintPage">${task()}</div>`
 }
 function task(){
  const {n,pick}=live
  const q=allQ[n-1],g=group(n),list=current().sets[g],meta=custom[n]||guide[q.l]
  const answered=pick!==null,right=answered&&q.correct===pick,next=following(n)
  const stageDone=!pending(list).length,complete=!left().length
  const cta=right?complete?'查看战报':group(next)!==g?'下一关':'下一题':answered?'马上重做':''
  const compact=q.opts.length===4&&q.opts.every(s=>s.length<=16)&&n!==55
  const totalDone=list.length-pending(list).length
  return `<div class="rushBar">${link('home','冲刺路线','Map')}<span>${current().label} · 已过 ${done()} / ${total()} 题</span>${comboMeter()}</div>
   <div class="runHead tone${g}">${planet(g)}<div><small>第${num[g]}关 · ${name(g)}</small><h1>${meta[0]}</h1></div>${scoreDots(g,n)}</div>
   <section class="paper sprintLesson"><div class="ruleTop"><b>${icon('Lightbulb',19)}先记住</b>${button('rushExample','看例题图解','CirclePlay','text',0)}</div>
   <p>${meta[1]}${meta[2]}</p>${n===1?`<div class="timesDemo"><span>例</span>${math('\\begin{vmatrix}3&1\\\\2&4\\end{vmatrix}')}<span>=</span><b>3 × 4</b> − <b>1 × 2</b> = 10</div>`:''}</section>
   <article class="paper quiz sprintQuiz">
    <div class="sectionhead"><b>${q.num?'2020 A 卷 · '+q.num+' 改编':'动手算一题'}</b><span class="muted small">本关答对 ${totalDone} / ${list.length}</span></div>
    <div class="question">${rich(q.stem)}</div>
    <div class="options ${compact?'twoAcross':''}">${choices(q,pick,'rushPick')}</div>
    ${answered?`<div class="feedback ${right?'yes':'no'}" role="status">
     <b>${icon(right?'CircleCheck':'RotateCcw',21)}${right?complete?'冲刺目标达成！':stageDone?'第'+num[g]+'关完成！':q.opts.length===2?'判断对了！':'答对了！':'正确答案是 '+letters[q.correct]+'，再看这一步'}</b>
     ${!right?`<p class="specificMistake">${rec3(q).fixes[pick]}</p>`:''}
     <p>${rich(q.why)}</p>${[54,55].includes(n)?examButton(n):''}
    </div>`:''}
    <div class="under always">${answered?right?button('rushExample','回看例题','CirclePlay','text',0):button('rushExample','看相似例题','BookOpenText','text',0):link('recall','考前速记','BookMarked')}
     ${answered?button(right?'rushNext':'rushAgain',cta,right?'Rocket':'RotateCcw','btn'):next?button('rushNext','先跳过',null,'text'):''}</div>
   </article>
   <div class="under extraRush">${link('lesson/'+q.l,'完整讲解：'+lessons[q.l].title,'BookOpen')}${answered&&!right&&next?button('rushNext','先练下一题',null,'text'):link('home','返回路线','Map')}</div>`
 }
 function submit(n,a){
  const q=allQ[n-1]
  const sheet=drills()[n-1]={name:label3(q),ids:[n-1],answers:[a],pos:0}
  recordChoice(n-1,a,sheet)
  save(true)
  header('home')
 }
 function choose(a){
  if(!live||live.pick!==null||!$('#sprintPage'))return
  live.pick=a
  submit(live.n,a)
  $('#sprintPage').innerHTML=task()
  const node=$('.sprintQuiz .feedback')
  move3(node,false)
  const box=node.getBoundingClientRect(),cutoff=innerHeight-(innerWidth<=760?151:85)
  const shift=Math.min(box.bottom-cutoff,box.top-110)
  if(shift>0)window.scrollBy({top:shift,behavior:motionOK()?'smooth':'instant'})
 }
 function warm(a){
  if(warmChoice!==null||!$('#warmUp'))return
  warmChoice=a;submit(warmId,a)
  $('#warmUp').innerHTML=warmup()
  $('#orbitStats').innerHTML=panel()
  $('.solar .worlds').innerHTML=routeCards()
  $('.mapStatus b').textContent=done()
  $('.examHero').outerHTML=banner()
  move3($('.dailyAnswer'),false)
 }
 function again(){
  live.pick=null
  $('#sprintPage').innerHTML=task()
  move3($('.sprintQuiz .question'))
 }
 function advance(){
  if(!live)return
  const n=following(live.n)
  if(n) go('rush/'+n)
  else if(!left().length)go('recap')
  else again()
 }
 function recap(){
  const complete=left().length===0
  return `<section class="paper recapBox"><div class="prize">${planet(5)}</div><h1>${complete?'冲刺目标达成！':'冲刺战报'}</h1>
   <p>${current().label}路线 · ${done()} / ${total()} 题最近一次答对</p>${progress(done()*100/total())}
   <div class="recapRows">${current().sets.map((ns,i)=>`<a href="#rush/${pending(ns)[0]||ns[0]}">${planet(i)}<b>${name(i)}</b><span>${pending(ns).length?'剩 '+pending(ns).length+' 题':'已完成'}</span>${icon('ChevronRight',17)}</a>`).join('')}</div>
   <p>${complete?'趁还记得，合上解析，在纸上自己写一次步骤。':'先把没做对的题重做一遍，不必从头刷。'}</p>
   <div class="actions">${link('home','切换路线','Map','soft')}${link(complete?'recall':target(),complete?'考前再看一遍':'继续冲刺','BookMarked','btn')}</div>
   </section>`
 }
 function recall(){
  const data=[
   ['行列式 · 先造零','二阶算左上乘右下，减去右上乘左下。三阶以上先倍加消零，化成三角形再乘对角元。','换行变号；某行乘 k，结果乘 k；倍加不变。',1],
   ['矩阵 · 按行乘列','AB 的第 i 行第 j 列，取 A 的第 i 行与 B 的第 j 列，同位置相乘再相加。','解 AX=B，A 可逆时左乘它的逆；XA=B 则右乘。',6],
   ['正定 · 每一步都要正','实对称阵从左上角逐级算行列式，一阶到全阶都大于零才正定。','交叉项系数平分到两个对称位置，等于零的端点不要取。',19],
   ['最大无关组 · 找列号','向量按列拼矩阵，行化简为最简形。每行第一个非零元叫主元，主元个数就是秩。','选原矩阵中的主元列，别把化简后的列当答案。',10],
   ['解的个数 · 先比秩','系数秩和增广秩不同就无解。相等时再比未知数个数 n，等于 n 唯一，小于 n 无穷多。','通解 = 特解 + 齐次通解；基础解系有 n − r(A) 个向量。',12],
   ['参数方程组 · 写够三步','方阵齐次组求非零解：先令行列式等于 0 → 求出参数 → 逐个代回消元，设自由变量写通解。','非齐次不能只看行列式。参数做除数之前，要单独讨论它等于 0 的情形。',14],
   ['特征值 · 先解方程','写 |A − λE| = 0，逐个把根代入 (A − λE)v = 0。特征向量不能为 0。','特征值之和等于对角线之和，乘积等于行列式，按重数计。',16],
   ['二次型 · 按列排顺序','写出对称矩阵 → 求特征值与特征向量 → 必要时正交化 → 每列除以自身长度 → 拼成 P，写 X=PY。','标准形各平方项系数对应 P 的列顺序。最后检查 PᵀP = E。',18]
  ]
  return `<article class="memoryPage">${subhead('考前速记','先遮住下面的步骤，试着自己写出来。',link(target(),left().length?'继续冲刺':'查看战报','Rocket','btn'))}
  <div class="memoryGrid">${data.map(([title,rule,pit,id])=>`<section class="paper tone${lessons[id].c}"><div class="sectionhead"><h2>${title}</h2>${art(lessons[id].c)}</div><p>${rule}</p><p>${pit}</p>${link('lesson/'+id,'看三步图解','BookOpen')}</section>`).join('')}</div>
  <div class="under">${link('home','回冲刺路线','Map')}${link('mistakes','查漏补缺','BookX','soft')}</div></article>`
 }
 function library(){
  return `<div class="libraryPage">${subhead('完整课程','按课件顺序学习 20 个考点。时间紧，可以直接回冲刺路线。',link('home','考前冲刺','Rocket','soft'))}<div class="worlds">${planetsHTML()}</div>
   <div class="under">${link('lesson/'+(activeNext()?.id||0),'继续图解课','BookOpen','btn')}${link('paths','逐题导航','Route','soft')}</div></div>`
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-do]');if(!b||b.disabled)return
  const n=Number(b.dataset.val)
  switch(b.dataset.do){
   case 'pace':
    if(pace===n)break
    pace=n
    try{localStorage.setItem(key,String(n))}catch{}
    $('#main').innerHTML=dashboard()
    move3($('.pace [aria-pressed="true"]'),false);break
   case 'stage':door(n);break
   case 'jumpRush':go('rush/'+n);break
   case 'rushExample':readSample(n);break
   case 'rushPick':choose(n);break
   case 'rushNext':advance();break
   case 'rushAgain':again();break
   case 'warmAnswer':warm(n);break
   case 'swapWarm':{
    const rest=left().filter(x=>x!==warmId),all=ids()
    warmId=rest.find(x=>all.indexOf(x)>all.indexOf(warmId))||rest[0]||all[(all.indexOf(warmId)+1)%all.length]
    warmChoice=null
    $('#warmUp').innerHTML=warmup();move3($('#warmUp .option'),false);break
   }
  }
 })
 document.addEventListener('keydown',e=>{
  if(!$('#sprintPage')||!live||e.repeat||$('#pop').open||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
  if(e.key==='Enter'&&live.pick!==null&&!e.target.closest('button,a,input,textarea,select,summary')){
   e.preventDefault()
   if(live.pick===allQ[live.n-1].correct)advance()
   else again()
  }
 })
 return {dashboard,goal,rushPage,recall,recap,library,done,total}
})()
