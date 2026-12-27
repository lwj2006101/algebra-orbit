// Plot coordinates remain exact. Overlaid vectors are distinguished by stroke or a shared handle.
function vec(x,y){return '('+fmt(x)+', '+fmt(y)+')'}
function reading5(rank,aug,n=2){
 return '<div class="read5"><span>系数秩 <b>'+rank+'</b></span>'+(aug===undefined?'':'<span>增广秩 <b>'+aug+'</b></span>')+'<span>零空间维数 <b>'+(n-rank)+'</b></span></div>'
}
function det5(a,b,c,d){
 const det=a*d-b*c,zero=!a&&!b&&!c&&!d
 const same=a===c&&b===d,r=det?2:zero?0:1
 const polygon='<polygon points="'+[[0,0],[a,b],[a+c,b+d],[c,d]].map(p=>xy(...p).join(',')).join(' ')+'" fill="'+violet+'" fill-opacity=".15" stroke="#a89afa" stroke-dasharray="5 3" stroke-width="2"/>'
 const sticks=arrow(a,b,violet,'u',0,0,a<c?-21:13,same?6:3.6)+arrow(c,d,teal,'v',0,0,a<c?13:-21,3.4,same)
 const handles=[[a,b],[c,d]].map(([x,y],i)=>{
   const [u,v]=xy(x,y)
   const size=same?(i?6:13):6
   return '<g class="drag5" data-handle="'+i*2+'"><circle cx="'+u+'" cy="'+v+'" r="'+(same?(i?8:20):13)+'" fill="transparent"/><circle class="tip5" cx="'+u+'" cy="'+v+'" r="'+size+'" fill="'+[violet,teal][i]+'" stroke="#fff" stroke-width="2"/></g>'
 }).join('')
 const status=det===0?zero?'两列都是零向量，整张表全为 0。':(!a&&!b||!c&&!d)?'一列为零，只剩一个独立方向。':'两个非零向量共线，只张成一条直线。':det>0?'从 u 转向 v，沿较小夹角逆时针转，行列式为正。':'从 u 转向 v，沿较小夹角顺时针转，行列式为负。'
 const note=r===2?'两列独立，Ax = 0 只有零解。':r===1?'Ax = 0 有一个自由变量。':'Ax = 0 对任意二维向量都成立。'
 const msg=same?'<p class="glue5">两个端点重合。拖紫色外圈调 u，拖绿色内点调 v，也可以分别移动滑杆。</p>':''
 const fm='<div class="math5">'+math('\\begin{vmatrix}'+a+'&'+c+'\\\\'+b+'&'+d+'\\end{vmatrix}')+'<span>'+math('='+a+'\\times('+d+')')+'</span><span>'+math('-('+b+')\\times('+c+')='+det)+'</span></div>'
 return [grid(polygon+sticks+handles),'行列式 = '+det+'　面积 = '+Math.abs(det),
 fm+reading5(r)+'<p>'+status+note+'</p>'+msg]
}
function combo5(a,b){
 const x=a+b,y=a-b,z=a===0&&b===0
 const target='<circle cx="330" cy="90" r="9" fill="none" stroke="'+orange+'" stroke-width="3"/><circle cx="330" cy="90" r="3" fill="'+orange+'"/>'
 let parts=''
 if(a)parts+=arrow(a,a,violet,'',0,0,9,b===0?7:4)
 if(b)parts+=arrow(x,y,teal,'',a,a,9,a===0?7:4)
 const sum=z?'<circle cx="210" cy="150" r="6" fill="'+orange+'" stroke="#fff" stroke-width="2"/>':arrow(x,y,orange,'',0,0,9,3.3,!a||!b)
 const text=z?'两个系数都为 0，只剩原点，没有方向。':!b?'t = 0，第二段没有长度。橙色合向量与紫色第一段完全重合。':!a?'s = 0，第一段没有长度。橙色合向量与绿色第二段完全重合。':(a<0||b<0?'负系数会把对应箭头反向。':'')+'从原点沿紫色走，再接上绿色；橙色直接连到终点。'
 const info='<div class="label5"><span>紫：s × (1, 1) = '+vec(a,a)+'</span><span>绿：t × (1, −1) = '+vec(b,-b)+'</span></div>'
 return [grid(target+parts+sum),'合向量 b = '+vec(x,y),info+'<p>'+text+'</p><p>'+(x===4&&y===2?'命中目标！系数分别为 3 和 1。':'试着让合向量指向橙色靶心 (4, 2)。')+'</p>']
}
function lines5(a,b){
 // The slider step is 0.01. Compare exact scaled integers, never divide by a zero pivot.
 const whole=Math.round(a*100), delta=whole-100,numerator=(b-2)*100
 const singular=delta===0,coincident=singular&&numerator===0
 const line=(h,k,col,dash)=>'<path data-line="true" d="M'+xy(h+6*k,-6).join(' ')+' L'+xy(h-6*k,6).join(' ')+'" stroke="'+col+'" stroke-width="3.3" '+(dash?'stroke-dasharray="8 6"':'')+'/>'
 let title,tip,point=''
 if(singular){
   title=coincident?'重合 · 无穷多解':'平行 · 无解'
   tip=coincident?'得到 0 = 0，只剩一条约束。通解是 (1 − t, t)，t 为任意实数。':'得到 0 = '+(b-2)+'，产生矛盾。对应齐次组仍有一个自由变量，但原方程组无解。'
 }else{
   const x=(delta-numerator)/delta,y=numerator/delta
   const inView=Math.abs(x)<=7&&Math.abs(y)<=5
   if(inView){
    const [X,Y]=xy(x,y)
    point='<circle class="meet5" cx="'+X+'" cy="'+Y+'" r="6" stroke="white" stroke-width="2" fill="'+orange+'"/>'
   }
   const rounded=(numerator*100)%delta!==0
   title='相交 · 唯一解 '+(rounded?'≈ ':'')+vec(x,y)
   tip=(inView?'':'交点在画面外。看起来很接近平行，实际仍相交。')+'因为 a − 1 ≠ 0，可直接求 y，再代回求 x。'
 }
 const svg=grid(line(1,1,violet,false)+line(b/2,(whole+100)/200,teal,coincident)+point)
 const legend='<div class="legend"><b>紫色　x + y = 1</b><b>绿色　2x + '+fmt((whole+100)/100)+'y = '+b+'</b></div>'
 return [svg,title,legend+reading5(singular?1:2,singular&&!coincident?2:singular?1:2)+'<p>消元后：'+fmt(delta/100)+'y = '+(b-2)+'。'+tip+'</p>']
}
function eigenNote5(){
 return '<details class="limits5"><summary>如果有重根，还能这样看吗？</summary><p>上图只演示特征值为 1、3 的实对称阵，没有重根。遇到重根，必须另算特征空间维数，不能只数根。</p>'+
 '<p>看两个二阶矩阵，它们的特征值 2 都重复两次：</p><p>'+math('A=2E')+' 时，A − 2E 是零矩阵，秩为 0，有两个独立特征向量，任意非零方向都可以。</p>'+
 '<p>'+math('B=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}')+' 时，B − 2E 的秩为 1，只有一个独立方向，不能对角化。</p>'+
 link('lesson/17','回看相似与对角化','BookOpen')+'</details>'
}


const labs=[
 ['行列式与面积','拖动两支向量，观察平行四边形的面积和方向。',0,[2,1,-1,2]],
 ['矩阵乘法','选中结果中的一个格子，追踪它用了哪一行、哪一列。',3,[0,0,2]],
 ['消元放映机','一步步把增广矩阵化简，找出方程组的解。',4,[0]],
 ['向量的线性组合','把两支箭头首尾相接，试着让终点落在目标上。',8,[1,1]],
 ['方程组与直线','改变参数看两条线是否相交。a 每次移动 0.01，先看消元结果，再看交点。',14,[3,4]],
 ['特征方向与二次型','转动单位向量，观察这个正定矩阵在哪些方向上只改变长度。',18,[18]]
]
let labID=-1, lv=[]
const violet='#7353f6', teal='#009f91', orange='#f58a2f'
const fmt=x=>Number(x.toFixed(2))+''
let scale=30;const cx=210,cy=150
const xy=(x,y)=>[cx+x*scale,cy-y*scale]
function grid(content){
 let svg=''
 for(let i=-Math.floor(cx/scale);i<=Math.floor(cx/scale);i++){
   const x=cx+scale*i,y=cy-scale*i
   svg+='<path d="M'+x+' 0V300 M0 '+y+'H420" stroke="'+(!i?'#9ca6c1':'#e4e7f2')+'" stroke-width="'+(!i?1.4:1)+'"/>'
   if(i&&!(i%2))svg+='<text x="'+x+'" y="166">'+i+'</text>'+(Math.abs(i)<=Math.floor((cy-9)/scale)?'<text x="195" y="'+(y+4)+'">'+i+'</text>':'')
 }
 return '<svg class="plane" viewBox="0 0 420 300" aria-label="'+labs[labID][0]+'坐标图" role="img"><g text-anchor="middle" font-size="12" fill="#78809c">'+svg+'<text x="405" y="143">x</text><text x="220" y="16">y</text></g>'+content+'</svg>'
}
function arrow(x,y,color,label='',sx=0,sy=0,dx=9,width=3.4,dashed=false){
 const [b,d]=xy(x,y),[a,c]=xy(sx,sy)
 const t=Math.atan2(d-c,b-a)*180/Math.PI
 return '<g class="vector5" fill="'+color+'"><path d="M'+a+' '+c+'L'+b+' '+d+'" stroke="'+color+'" stroke-linecap="round" stroke-width="'+width+'" '+(dashed?'stroke-dasharray="5 5"':'')+'/>'+((x===sx&&y===sy)?'':'<path transform="translate('+b+' '+d+') rotate('+t+')" d="M0 0L-12 -5L-10 0L-12 5Z"/>')+'<text x="'+(b+dx)+'" y="'+(d-9)+'" font-size="16" font-weight="bold">'+label+'</text></g>'
}
function drawLab(){
 scale=labID===0?22:30
 const a=lv[0], b=lv[1], c=lv[2], d=lv[3]
 if(labID===0)return det5(a,b,c,d)
 if(labID===1){
  const A=[[1,c],[3,4]],B=[[2,1],[0,3]],C=A.map(row=>[2*row[0],row[0]+3*row[1]])
  const table=(mat,k)=>'<div class="mat">'+mat.flatMap((row,i)=>row.map((val,j)=>{
   let cls=k===0&&i===a?'purple':k===1&&j===b?'mint':k===2&&i===a&&j===b?'picked':''
   return k===2?'<button aria-label="结果第'+(i+1)+'行第'+(j+1)+'列" data-do="cell" data-val="'+i+','+j+'" aria-pressed="'+(cls==='picked')+'" class="cell '+cls+'">'+val+'</button>':'<span class="cell '+cls+'">'+val+'</span>'
  })).join('')+'</div>'
  return ['<div class="matrixScene">'+table(A,0)+' × '+table(B,1)+' = '+table(C,2)+'</div>','第 '+(a+1)+' 行 × 第 '+(b+1)+' 列',
  '<p class="equation">'+A[a][0]+' × '+B[0][b]+' + ('+A[a][1]+') × '+B[1][b]+' = <b>'+C[a][b]+'</b></p>紫色行里的两个数和绿色列里的两个数一一配对。']
 }
 if(labID===2){
  const steps=[
   [[1,1,3,2,3,8],'写成增广矩阵','方程是 x + y = 3 和 2x + 3y = 8。竖线右侧是等号右边的数。'],
   [[1,1,3,0,1,2],'第二行减第一行的 2 倍','三个位置一起变：2 − 2 = 0，3 − 2 = 1，8 − 6 = 2。第二行告诉我们 y = 2。'],
   [[1,0,1,0,1,2],'第一行减新的第二行','第一行最后一个数变为 3 − 2 = 1。现在左边是单位阵，得到 x = 1，y = 2。'],
   [[1,0,1,0,1,2],'检验：唯一解 (1, 2)','代回检查，1 + 2 = 3，2 × 1 + 3 × 2 = 8。两个秩都等于 2，与未知数个数相同。']
  ],[vals,title,note]=steps[a]
  return ['<div class="elim"><div class="mat">'+vals.map((n,i)=>'<span class="cell '+((a===1&&i>=3||a===2&&i<3)?'purple':a===3&&i%3===2?'mint':'')+'">'+n+'</span>').join('')+'</div><div class="stepdots">'+steps.map((_,i)=>'<i class="'+(i===a?'on':'')+'"></i>').join('')+'</div></div>',(a+1)+' / 4　'+title,note]
 }
 if(labID===3)return combo5(a,b)
 if(labID===4)return lines5(a,b)
 let t=a*Math.PI/180,x=Math.cos(t),y=Math.sin(t),u=2*x+y,v=x+2*y,val=x*u+y*v
 const eigen=a===45||a===135
 return [grid('<ellipse cx="210" cy="150" rx="60" ry="'+60*Math.sqrt(3)+'" fill="'+violet+'" fill-opacity=".07" stroke="#b9aef9" stroke-width="2" transform="rotate(-45 210 150)"/><circle cx="210" cy="150" r="30" fill="none" stroke="#c3c9dc" stroke-dasharray="3 2"/>'+arrow(u,v,teal,'Av',0,0,u<x?-34:11,eigen?7:4)+arrow(x,y,violet,'v',0,0,u<x?11:-22,3.3,eigen)),
 '二次型 vᵀAv '+(eigen?'= '+fmt(val):'≈ '+val.toFixed(4)),
 math('A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}')+'<p>紫色 v 是单位向量，绿色是 Av。45° 时同向但相差 3 倍；135° 时完全重合。椭圆表示二次型取值为 12 的点。</p>'+(eigen?'找到了特征方向！对应的特征值是 '+fmt(val)+'。':'数值接近 1 或 3，并不表示方向完全相同。试试 45° 和 135°。')+eigenNote5()]
}
function controls(k){
 let ranges=[
 [['u 的横坐标',-3,3],['u 的纵坐标',-3,3],['v 的横坐标',-3,3],['v 的纵坐标',-3,3]],
 [['A 第一行第二列',-3,5]],[],[['系数 s',-2,3],['系数 t',-1,2]],
 [['参数 a',0,4],['参数 b',0,6]],[['角度 θ',0,180]]
 ][k]
 return ranges.map(([str,min,max],idx)=>{
 let i=k===1?2:idx
 return '<label class="slide">'+str+'<output data-output="'+i+'">'+lv[i]+'</output><input aria-label="'+str+'" type="range" step="'+(k===4&&i===0?'0.01':'1')+'" data-index="'+i+'" min="'+min+'" max="'+max+'" value="'+lv[i]+'"></label>'
 }).join('')+'<div class="actions">'+[
  '<button class="soft" data-do="preset" data-val="1,1,2,2">试试共线</button><button class="soft" data-do="swap">交换两列</button><button class="soft" data-do="switchrows">交换两行</button>',
  '',
  '<button class="soft" id="prevstep" data-do="step" data-val="-1">上一步</button><button class="btn" id="nextstep" data-do="step" data-val="1">下一步</button>',
  '<button class="soft" data-do="preset" data-val="3,1">显示目标解</button>',
  '<button class="soft" data-do="preset" data-val="1,3">平行</button><button class="soft" data-do="preset" data-val="1,2">重合</button><button class="soft" data-do="preset" data-val="1.01,3">近乎平行</button>',
  '<button class="soft" data-do="preset" data-val="45">45°</button><button class="soft" data-do="preset" data-val="135">135°</button>'
 ][k]+'</div>'
}
const miniMissions=[
 ['让行列式等于 6，试试拖动端点。','把 u 调成 (2, 0)，再把 v 的纵坐标调成 3。',([a,b,c,d])=>a*d-b*c===6],
 ['点选乘积的右上格，把结果调到 10。','选第 1 行第 2 列，再把 A 中的可变数改为 3。',([i,j,x])=>i===0&&j===1&&x===3],
 ['逐步消元，最后把答案代回去。','先消去第一列下方的 2，再消去第二列上方的 1。',([i])=>i===3],
 ['让橙色箭头命中 (4, 2)。','要同时满足 s + t = 4 和 s − t = 2。',([s,t])=>s+t===4&&s-t===2],
 ['让两条直线重合，找到无穷多解。','调成 a = 1、b = 2，看看第二个方程是不是第一个的两倍。',([a,b])=>a===1&&b===2],
 ['让两支箭头同向，绿色长度是紫色的 3 倍。','调到 45°，v 的两个坐标刚好相等。',([a])=>a===45]
]
function mission(){
 const [label,hint,valid]=miniMissions[labID],ok=valid(lv)
 const node=$('#mission')
 if(!node||node.dataset.done===String(ok))return
 const animate=node.dataset.done==='false'&&ok
 if(animate)window.orbitFX?.play('mission')
 node.dataset.done=String(ok)
 node.innerHTML=ok?'<b>'+icon('CircleCheck',18)+'挑战成功！</b>'+(labID===5?link('train','去练习'):link('labs/'+(labID+1),'下一个实验')):'<span>'+icon('Target',18)+'<b>小挑战</b> '+label+'</span>'+button('missionHint','提示','Lightbulb','text')
 if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{transform:'scale(.975)'},{transform:'scale(1)'}],{duration:250})
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-do="missionHint"]'))show('实验提示','<p>'+miniMissions[labID][1]+'</p><div class="under">'+button('close','我来试试',null,'btn')+'</div>')
})
function updateLab(){
 mission()
 const [viz,title,body]=drawLab()
 const focused=document.activeElement?.closest('[data-do="cell"]')?.dataset.val
 const expanded=$('.limits5')?.open
 $('#chart').innerHTML=viz
 $('#readout').innerHTML='<h3>'+title+'</h3><div>'+body+'</div>'
 if(expanded&&$('.limits5'))$('.limits5').open=true
 if(labID===1&&focused)document.querySelector('[data-do="cell"][data-val="'+focused+'"]')?.focus({preventScroll:true})
 if($('.plane'))$('.plane').setAttribute('aria-label',labs[labID][0]+'。'+title+'。'+(labID===0?'u = '+vec(lv[0],lv[1])+'，v = '+vec(lv[2],lv[3]):labID===5?'角度 '+lv[0]+' 度':''))
 document.querySelectorAll('[data-index]').forEach(el=>{
  el.value=lv[+el.dataset.index]
  document.querySelector('[data-output="'+el.dataset.index+'"]').textContent=el.value+(labID===5?'°':'')
 })
 if(labID===2){$('#prevstep').disabled=lv[0]===0;$('#nextstep').disabled=lv[0]===3}
}
function labPanel(k){
 labID=k;lv=[...labs[k][3]]
 return '<section class="paper lab"><div class="sectionhead"><h2>'+labs[k][0]+'</h2>'+button('resetLab','重置','RotateCcw','text')+'</div><p class="muted">'+labs[k][1]+'</p><div id=mission aria-live=polite></div><div class="playground"><div class="chart" id="chart"></div><div class="labside"><div id="readout" aria-live="polite"></div>'+controls(k)+'</div></div>'+([0,4].includes(k)?'<details class="limits5"><summary>零空间维数是什么？</summary>零空间是所有满足 Ax = 0 的向量组成的空间。这里有两个变量，零空间维数 = 2 − 系数矩阵的秩。对于 Ax = b，只有系数秩和增广秩相等才有解；有解时，这个维数才表示能自由选取的变量个数。</details>':'')+'</section>'
}
document.addEventListener('input',e=>{
 if(e.target.matches('input[data-index]')){lv[+e.target.dataset.index]=+e.target.value;updateLab()}
})
let holding=null
document.addEventListener('pointerdown',e=>{
 const h=e.target.closest('[data-handle]');if(!h)return
 holding=+h.dataset.handle
 $('#chart').setPointerCapture(e.pointerId)
})
document.addEventListener('pointermove',e=>{
 if(holding===null||!$('.plane'))return
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform($('.plane').getScreenCTM().inverse())
 lv[holding]=Math.max(-3,Math.min(3,Math.round((pt.x-cx)/scale)))
 lv[holding+1]=Math.max(-3,Math.min(3,Math.round((cy-pt.y)/scale)))
 updateLab()
})
for(const evt of ['pointerup','pointercancel','lostpointercapture']) document.addEventListener(evt,()=>holding=null)

