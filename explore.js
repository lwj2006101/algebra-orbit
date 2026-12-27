// 学习记录不参与验算。两个推演只使用当前页面内存中的数。
let parameter=100, order=[0,1,2], signs=[1,1,1]
function paramBody(){
 const t=parameter
 // a=t/100，det=(t-100)(5t+400)/10000。先用整数判零，不把近似值当作 0。
 const d=(t-100)*(5*t+400),singular=d===0,det=d/10000
 const solution=t===100?[0,1,1]:t===-80?[15,10,22]:null
 const a=(t/100).toFixed(2)
 const tensor=math('A=\\begin{pmatrix}2&'+a+'&-1\\\\'+a+'&-1&1\\\\4&5&-5\\end{pmatrix}')
 let explain='三个主元，三个变量都不能自由取值。齐次组只有零解。'
 if(solution){
  const [x,y,z]=solution
  const r=[200*x+t*y-100*z,t*x-100*y+100*z,400*x+500*y-500*z].map(v=>v/100)
  explain='取第 1、3 行和第 1、3 列，二阶子式为 −6。因此行列式为 0 时，秩恰好是 2，有一个自由变量。<p>通解：'+math('X=k('+solution.join(',')+')^T')+'，k 为任意实数。</p><p>把这个方向向量代回，三行结果是 ('+r.join(', ')+')。只写非零解时，要求 k ≠ 0。</p>'
 }
 return '<p>2020 年 A 卷第五题 · 齐次方程组 AX = 0</p><div class="formula">'+tensor+'</div><label class="slide">参数 a <output>'+a+'</output><input data-puzzle="a" type="range" min="-125" max="125" value="'+t+'" aria-label="方程组参数 a"></label><div class="actions">'+[-81,-80,-79,99,100,101].map(v=>button('focusValue',(v/100).toFixed(2),null,'soft'+(t===v?' picked':''),v)).join('')+'</div><div class="calcResult" aria-live="polite" data-det="'+det+'"><b>行列式 = (a − 1)(5a + 4) = '+det+'</b><h3>'+(singular?'有非零解 · 秩 2':'仅有零解 · 秩 3')+'</h3>'+explain+'</div>'
}
function orthoBody(){
 const labels=[1,2,5],v=[[0,1,-1],[1,0,0],[0,1,1]]
 const P=order.map((key,j)=>v[key].map(x=>x*signs[j]/Math.hypot(...v[key])))
 const A=[[2,0,0],[0,3,2],[0,2,3]]
 const dot=(u,v)=>u.reduce((n,x,i)=>n+x*v[i],0)
 const gram=P.map(u=>P.map(v=>Math.round(dot(u,v)*1e10)/1e10))
 const result=P.map(u=>P.map(v=>Math.round(dot(u,A.map(row=>dot(row,v)))*1e10)/1e10))
 const ok=result.every((row,i)=>row.every((a,j)=>a===(i===j?labels[i]:0)))
 const diag=result.map((r,i)=>r[i])
 const entry=(i,j)=>{const a=v[order[j]][i]*signs[j];return !a?'0':(order[j]===1?String(a):(a<0?'-':'')+'1/\\sqrt2')}
 const formula='P=\\begin{pmatrix}'+[0,1,2].map(i=>[0,1,2].map(j=>entry(i,j)).join('&')).join('\\\\')+'\\end{pmatrix}'
 return '<p>2020 年 A 卷第六题 · 已由迹求出 a = 3。目标标准形系数依次是 1、2、5。</p><div class="formula">'+math(formula)+'</div><div class="actions">'+[0,1,2].map((_,i)=>button('sign','第 '+(i+1)+' 列变号',null,'soft',i)).join('')+button('columns','交换前两列',null,'soft',0)+button('columns','交换后两列',null,'soft',1)+button('identity','还原',null,'text')+'</div><div class="calcResult" data-gram="'+gram.flat().join(',')+'" data-diag="'+diag.join(',')+'" aria-live="polite"><b>PᵀP = E　·　PᵀAP = diag('+diag.join(', ')+')</b><h3>'+(ok?'符合指定标准形':'仍然正交，但系数顺序改变了')+'</h3>单独给任一列变号，不会改变对应的特征值。交换两列时，特征值的位置也跟着交换。检查正交性后，还要核对题目指定的平方项次序。</div>'
}
function puzzle(k){
 parameter=100;order=[0,1,2];signs=[1,1,1]
 show(k===54?'参数变一点，解会变吗？':'正交矩阵的列可以换吗？','<div class="checkwidget">'+(k===54?paramBody():orthoBody())+'</div>')
}
function updateValue(v){
 parameter=Number(v)
 const body=$('.checkwidget')
 const state=document.createElement('div')
 state.innerHTML=paramBody()
 for(const part of ['.formula','output','.calcResult','.actions'])body.querySelector(part).replaceWith(state.querySelector(part))
 body.querySelector('input').value=parameter
}
document.addEventListener('input',e=>{if(e.target.matches('[data-puzzle]'))updateValue(e.target.value)})
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b)return
 const n=Number(b.dataset.val)
 switch(b.dataset.do){
 case 'puzzle':puzzle(n);break
 case 'focusValue':updateValue(n);break
 case 'switchrows':lv=[lv[1],lv[0],lv[3],lv[2]];updateLab();break
 case 'columns':
   [order[n],order[n+1]]=[order[n+1],order[n]]
   ;[signs[n],signs[n+1]]=[signs[n+1],signs[n]]
   $('.checkwidget').innerHTML=orthoBody();break
 case 'sign':signs[n]*=-1;$('.checkwidget').innerHTML=orthoBody();break
 case 'identity':puzzle(55);break
 }
})
function examButton(k){return button('puzzle',k===54?'真题推演 · 变参数':'真题推演 · 换列','FlaskConical','soft',k)}


const traceData=[["#23", "2019–20 下", "六 p7 /14", "五 p6 /12", "三(2) p4", "—", "48 学时；以卷首第二学期、2020 年 6 月 2 日为准。三(1) 仅求秩及列表示，未计最大无关组。", "线性代数期末 · 2019–20 下 · A 卷"], ["#22", "2017–18 上", "七 p8–9 /12", "六 p7 /12", "四(1) p5", "五(1) p6", "48 学时评分标准；极大和最大无关组按同一考点。含参齐次组需找非零解。", "线性代数期末 · 2017–18 上 · A 卷（评分材料）"], ["#09", "2015–16 上", "六 ¶115 /14", "五 ¶106 /12", "二(5) ¶51", "四(1) ¶90", "32 学时答案卷；题干与分值见正文，¶ 按段落从 1 起，不含表格。", "线性代数期末 · 2015–16 上 · A 卷（评分材料）"], ["#21", "2011–12 上", "六 p7 /12", "五 p6 /12", "二(5) p2", "—", "同文件 p8 起是答案部分，不重复计。", "线性代数期末 · 2011–12 上 · A 卷"], ["#20", "2010–11 下", "七 p6 /12", "四 p4 /12", "一(3) p2、六 p5", "五 p5", "两处明确要求正定性，按卷仅记一次。", "线性代数期末 · 2010–11 下 · A 卷"], ["#11", "2009–10 上", "六 p8 /10", "—", "二(7) p3", "—", "三(4) p5 已知解求两组通解，不是按参数分类。四 p6 求基与维数，非明确求原组最大无关组。", "线性代数期末 · 2009–10 上 · A 卷"], ["#18", "2008–09 上", "五 p8 /12", "四 p7 /10", "二(6) p4", "三(3) p6", "另有以向量组等秩和表示条件反求参数，不另计为含参方程组。", "线性代数期末 · 2008–09 上 · A 卷"], ["#08", "2007–08 上", "七 p9 /10", "六 p8 /10", "一(6) p2", "四 p6", "2008 年 1 月 14 日；题干与评分标准匹配。", "线性代数期末 · 2007–08 上 · A 卷"], ["#12", "2006–07 下", "五 p8 /12", "四 p7 /10", "—", "三(3) p6", "2007 年 7 月 11 日；另考正交向量。", "线性代数期末 · 2006–07 下 · A 卷"], ["#04", "2006–07 上", "七 p8 /10", "六 p7 /10", "—", "四 p5", "2007 年 1 月 14 日；第 5 题为奇异矩阵与特征值。", "线性代数期末 · 2006–07 上 · A 卷"]];

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do="trace"]');if(!b)return
 const [id,year,quad,sys,pd,base,note,name]=traceData[Number(b.dataset.val)]
 show(year+' · 核对来源','<div class="prose"><p>压缩包原件 '+id+'：'+name+'</p><p>正交变换：'+quad+'<br>含参方程组：'+sys+'<br>正定判别：'+pd+'<br>最大无关组：'+base+'</p><p>'+note+'</p><p class="small">p 为 PDF 顺序页码（含封面）；¶ 为 Word 正文段落序号（含空段、不含表格）；斜杠后是分值。样本出现频次不等于本次考试概率。</p></div>')
})
