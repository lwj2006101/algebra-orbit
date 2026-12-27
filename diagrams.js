'use strict'
// Each picture reuses the worked example in lessons.js. Coordinates in the small planes
// are math coordinates (y points up); matrices are always stored by row.
const scenes=[
 ['二阶行列式是一个数，先算主对角线，再减另一条。','主对角线','副对角线','两数相减'],
 ['把左下方变成零，就能直接乘对角线。','第一列消零','第二列消零','乘对角线'],
 ['展开时，只保留非零元素。删行、删列，再处理正负号。','锁定元素','删行删列','带上符号'],
 ['一行配一列，对应相乘后再求和。','第一行 × 第一列','换到第二列','算完第二行'],
 ['秩就是消元后还剩几份独立信息。','消去重复信息','整理成阶梯形','数主元'],
 ['把单位矩阵放到右边，两侧一起做相同的行变换。','拼上单位阵','一起消元','取右半边'],
 ['矩阵没有普通的除法。先提取系数，再从正确的一侧乘逆。','合并同类项','求系数的逆','代入算结果'],
 ['想找到逆矩阵，先把等式凑成两个矩阵相乘等于单位阵。','移到另一边','提取公因子','识别逆矩阵'],
 ['伸缩两支向量后首尾相连，看它们能不能走到目标。','认识两支向量','分别伸缩','首尾相接'],
 ['两列线性相关时，至少有一种非全零的组合可以回到原点。','写成两列','共线时相关','不共线时无关'],
 ['用行变换找到主元，再回原矩阵选出对应的列。','把向量排成列','找出主元列','读出系数'],
 ['基是描述一个空间所需的一组独立方向，坐标就是沿这些方向的步数。','写成倍数','验证封闭','读出坐标'],
 ['先看两条约束能否同时满足，再数自由变量。','寻找矛盾','看两个秩','改动右端'],
 ['选一个特解作为起点，加上任意齐次解就能得到所有解。','选自由变量','拆成三部分','检验两个方向'],
 ['字母做除数前，先检查它什么时候等于零。','消元找分界','唯一解或无解','写出通解'],
 ['从第二支向量里减去沿第一支的投影，就能得到垂直方向。','找到投影','减去投影','都缩成单位长'],
 ['找到只被拉伸、不被扭转的方向。倍数就是特征值。','解特征方程','特征值为 1','特征值为 3'],
 ['能不能对角化，取决于能否找齐独立的特征向量。','重根出现两次','只剩一个方向','比较两个矩阵'],
 ['把坐标轴转到特征向量的方向，交叉项就会消失。','交叉项平分','把方向单位化','换坐标轴'],
 ['从左上角开始，依次检查每个顺序主子式是不是严格大于零。','写成对称矩阵','检查主子式','为什么不取等号']
]
let step7=0,play7=null
const guideColors=['#7152ee','#079c8b','#f18434','#df537c']
function tiles(rows,groups=[],kind='',boundary=0){
 const n=rows[0].length,cells=rows.flat()
 return `<span class="tiles ${kind}" style="--cols:${n}" aria-label="${rows.map(r=>r.join('，')).join('；')}">${cells.map((v,i)=>{
 const tint=groups.findIndex(g=>g.includes(i))
 return `<span class="tile ${tint>=0?'t'+tint:''} ${boundary&&i%n===boundary?'bar':''}" style="--delay:${i*17}ms">${v}</span>`
 }).join('')}</span>`
}
function miniPlane(shapes,unit=28,ox=184,oy=106){
 const P=(x,y)=>[ox+x*unit,oy-y*unit],coord=pair=>P(...pair).join(',')
 let grids=''
 for(let i=-12;i<=12;i++)grids+=`<path d="M${ox+i*unit} 0v212 M0 ${oy-i*unit}h368" stroke="${i?'#e2e5f6':'#a7afcb'}" stroke-width="${i?1:1.6}"/>`
 const objects=shapes.map(([type,A,B,n=0,t='',dx=7,dy=-9])=>{
  const color=guideColors[n], [x,y]=P(...A)
  if(type==='poly')return `<polygon points="${B.map(coord).join(' ')}" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-dasharray="4 3"/>`
  if(type==='label')return `<text x="${x}" y="${y}" fill="${color}">${t}</text>`
  const [u,v]=P(...B),angle=Math.atan2(v-y,u-x)*180/Math.PI
  return `<g fill="${color}">${type==='point'?'':`<path class="trace" d="M${x} ${y} L${u} ${v}" stroke="${color}" fill="none" stroke-width="${type==='line'?3:3.6}" stroke-linecap="round" stroke-dasharray="${type==='dash'?'6 6':'none'}"/>`}${type==='arrow'?`<path d="M0 0L-12 -6L-9 0L-12 6Z" transform="translate(${u} ${v}) rotate(${angle})"/>`:type==='point'?`<circle cx="${u}" cy="${v}" r="6" stroke="white" stroke-width="2"/>`:''}${t?`<text x="${u+dx}" y="${v+dy}">${t}</text>`:''}</g>`
 }).join('')
 return `<svg class="miniPlane" viewBox="0 0 368 212" role="img" aria-label="当前步骤的坐标示意图">${grids}${objects}</svg>`
}
const dart=(x,y,n,t='',dx=7,dy=-9,start=[0,0])=>['arrow',start,[x,y],n,t,dx,dy]
const dot7=(x,y,n,t='',dx=7,dy=-9)=>['point',[0,0],[x,y],n,t,dx,dy]
const line7=(a,b,c=0,dashed=false)=>[dashed?'dash':'line',a,b,c]
function miniEllipse(s){
 return `<svg class="miniPlane" viewBox="0 0 368 212" role="img" aria-label="交叉项消失之前与之后的椭圆">
 <path d="M20 106H348 M184 8V204" stroke="#c3c7df" stroke-width="1.6" stroke-dasharray="5 5"/>
 <g transform="rotate(${s===1?45:0} 184 106)"><ellipse cx="184" cy="106" rx="112" ry="64.663" fill="#ece6ff" stroke="#8566f6" stroke-width="3"/>
 <path d="M64 106H304" stroke="#7152ee" stroke-width="3"/><path d="M184 33V179" stroke="#079c8b" stroke-width="3"/>
 </g><text x="${s===1?244:193}" y="${s===1?49:30}" fill="#079c8b">${s===1?'λ = 3':'y₂'}</text><text x="${s===1?270:310}" y="${s===1?193:96}" fill="#7152ee">${s===1?'λ = 1':'y₁'}</text></svg>`
}
function scene(id,s){
 const arr=(...xs)=>xs[s]
 const tip=(a,b='')=>`<div class="mathCaption"><strong>${rich(a)}</strong>${b?`<small>${rich(b)}</small>`:''}</div>`
 const join=(...a)=>a.map((x,i)=>i%2?`<em class="connector">${x}</em>`:x).join('')
 const mat=(a,g=[],k='')=>tiles(a,g,k)
 const det=(a,g=[])=>tiles(a,g,'det')
 const before=(a,b)=>join(a,'→',b)
 const I=[[1,0],[0,1]],M=[[2,1],[1,2]]
 let visual='',result=''
 switch(id){
 case 0:
  visual=`<div class="crossMat">${det([[3,1],[2,4]],arr([[0,3]],[[],[1,2]],[[0,3],[1,2]]))}
   <svg viewBox="0 0 100 100" aria-hidden="true">${s===1?'':'<path d="M26 26L74 74" stroke="#805fff"/>'}${s===0?'':'<path d="M74 26L26 74" stroke="#13a990"/>'}</svg></div>`
  result=arr(tip('3 × 4 = 12','紫色这一对先相乘'),tip('1 × 2 = 2','绿色这一对再相乘'),tip('12 − 2 = 10','主对角线的积减去副对角线的积'));break
 case 1:{
  const A=[[1,2,1],[2,5,3],[1,3,5]],B=[[1,2,1],[0,1,1],[0,1,4]],C=[[1,2,1],[0,1,1],[0,0,3]]
  visual=arr(before(det(A,[[0],[3,6]]),det(B,[[],[3,6]])),before(det(B,[[4],[7]]),det(C,[[],[3,6,7]])),det(C,[[0,4,8],[3,6,7]]))
  result=arr(tip('R₂ − 2R₁，R₃ − R₁','紫色是基准，绿色位置变成 0'),tip('R₃ − R₂','用第二行消掉最后一个数'),tip('1 × 1 × 3 = 3','倍加不改变行列式的值'));break}
 case 2:
  visual=s===0?det([[0,2,0],[1,3,4],[2,1,5]],[[1],[0,2]]):s===1?before(mat([[0,2,0],[1,3,4],[2,1,5]],[[],[3,5,6,8],[],[0,1,2,4,7]],'strike'),det([[1,4],[2,5]],[[],[0,1,2,3]])):join('<b class="bigMath">−2</b>','×',det([[1,4],[2,5]],[[0,3]]))
  result=arr(tip('第 1 行 · 第 2 列','只需要计算非零元素 2'),tip('1 × 5 − 4 × 2 = −3','划掉第 1 行和第 2 列'),tip('−2 × (−3) = 6','位置和 1 + 2 是奇数，带负号'));break
 case 3:
  visual=join(mat([[1,2],[3,4]],[[s===2?2:0,s===2?3:1]]),'×',mat([[2,1],[0,3]],[[],s===0?[0,2]:s===1?[1,3]:[0,1,2,3]]),'=',mat([[2,s?7:'?'],s===2?[6,15]:['?','?']],[[],[],arr([0],[1],[2,3])]))
  result=arr(tip('1 × 2 + 2 × 0 = 2'),tip('1 × 1 + 2 × 3 = 7'),tip('第二行得到 6 和 15','这里相乘有顺序，不能随意互换'));break
 case 4:{
  const A=[[1,2,3],[2,4,6],[1,1,2]],B=[[1,2,3],[0,0,0],[0,-1,-1]],C=[[1,2,3],[0,1,1],[0,0,0]]
  visual=arr(before(mat(A,[[0,1,2],[3,4,5]]),mat(B,[[],[3,4,5]])),before(mat(B,[[6,7,8]]),mat(C,[[3,4,5]])),mat(C,[[0,4],[],[6,7,8]]))
  result=arr(tip('第二行全为 0','它原本只是第一行的两倍'),tip('把零行放到底部','新第二行乘以 −1'),tip('两个主元，秩为 2','每一行的第一个非零数是主元'));break}
 case 5:
  visual=tiles(arr([[1,2,1,0],[1,3,0,1]],[[1,2,1,0],[0,1,-1,1]],[[1,0,3,-2],[0,1,-1,1]]),s===1?[[4,5],[6,7]]:[[0,1,4,5],[2,3,6,7]],'',2)
  result=arr(tip('左边是 A，右边是 E'),tip('R₂ 减去 R₁','左右两块同时变'),tip('再从 R₁ 减去 2R₂','左边变成 E，右边就是逆矩阵'));break
 case 6:
  visual=arr(join(mat([[3,0],[0,2]],[[0,3]]),'−',mat(I,[[],[0,3]])),before(mat([[2,0],[0,1]],[[0]]),mat([['½',0],[0,1]],[[],[0]])),before(mat([[4,2],[1,3]],[[0,1]]),mat([[2,1],[1,3]],[[],[0,1]])))
  result=arr(tip('(A − E)X = B'),tip('对角线元素各自取倒数','本题是可逆对角阵'),tip('$X = (A-E)^{-1}B$','从左乘，第一行减半'));break
 case 7:
  visual=`<div class="eq7">${math(arr('A^2-3A+2E=O','A(3E-A)=2E','A\\\\cdot\\\\color{#7251e8}{\\\\frac{3E-A}{2}}=E').replaceAll('\\\\','\\'))}</div>`
  result=arr(tip('3A − A² = 2E','把常数项留在右边'),tip('两边同时除以 2','右边要凑成单位阵'),tip('$A^{-1}=(3E-A)/2$','紫色部分能撤销 A 的变换'));break
 case 8:
  visual=miniPlane(arr([dart(1,1,0,'u'),dart(1,-1,1,'v',6,18),dot7(4,2,2,'目标')],[dart(3,3,0,'3u'),dart(1,-1,1,'v'),dot7(4,2,2,'目标')],[dart(3,3,0,'3u'),dart(4,2,1,'v',5,-10,[3,3]),dart(4,2,2,'b',6,23)]),32,93,122)
  result=arr(tip('u 和 v 是两个方向'),tip('s = 3，t = 1'),tip('3u + v = (4, 2)ᵀ'));break
 case 9:
  visual=s===0?det([[1,2],[2,'t']],[[0,2],[1,3]]):miniPlane(s===1?[dart(2,4,1,'v'),dart(1,2,0,'u',-25)]:[dart(1,2,0,'u'),dart(2,1,1,'v')],31,124,165)
  result=arr(tip('D = t − 4'),tip('t = 4，v = 2u','两支向量落在同一条直线上'),tip('举例：t = 1','只要 t ≠ 4，两列就无关'));break
 case 10:
  visual=arr(mat([[1,1,3],[1,2,5]],[[0,3],[1,4],[2,5]]),mat([[1,0,1],[0,1,2]],[[0,4]]),mat([[1,0,1],[0,1,2]],[[0,3],[1,4],[2,5]]))
  result=arr(tip('三支向量，三列'),tip('主元列：1 和 2','回原矩阵选择这两列'),tip('α₃ = α₁ + 2α₂','读橙色列的两个系数'));break
 case 11:
  visual=miniPlane([line7([-8,-4],[8,4],0),...(s===0?[dot7(0,0,2,'原点',-48,20)]:s===1?[dart(2,1,0,'u'),dart(4,2,1,'2u')]:[dart(6,3,1,'3u'),dart(2,1,0,'u',-7,25)])],23,146,129)
  result=arr(tip('x = 2y','所有点都落在过原点的直线上'),tip('两倍的向量仍在线上'),tip('(6, 3)ᵀ = 3(2, 1)ᵀ','这组基下的坐标是 3'));break
 case 12:
  visual=s===1?tiles([[1,1,2],[0,0,1]],[[],[],[],[3,4,5]],'',2):miniPlane([line7([-4,6],[7,-5]),line7([-4,s===0?6.5:6],[7,s===0?-4.5:-5],1,s===2)],30,142,141)
  result=arr(tip('同方向，两条线','x + y = 2，2x + 2y = 5'),tip('0 = 1 是矛盾','系数秩 1，增广秩 2，无解'),tip('把 5 改成 4，两线重合','两个秩都等于 1，解有无穷多'));break
 case 13:
  visual=s===0?tiles([[1,2,-1,3]],[[0],[1,2]],'',3):join(mat([[3],[0],[0]],s===1?[[0,1,2]]:[]),'+ s',mat([[-2],[1],[0]],[[],[0,1,2]]),'+ t',mat([[1],[0],[1]],[[],[],[0,1,2]]))
  result=arr(tip('y = s，z = t','则 x = 3 − 2s + t'),tip('起点 + 两个方向','绿色与橙色是基础解系'),tip('−2 + 2 = 0，1 − 1 = 0','两个方向代入方程左侧都得零'));break
 case 14:
  visual=s===0?tiles([[1,1,1],[0,'a−1','b−2']],[[4],[5]],'wideCells',2):s===1?miniPlane([line7([-3,4],[5,-4]),line7([-3,4.5],[5,-3.5],1)]):miniPlane([line7([-3,4],[5,-4]),line7([-3,4],[5,-4],1,true),dot7(0,1,2),dot7(1,0,2)])
  result=arr(tip('(a − 1)y = b − 2'),tip('图中 a = 1，b = 3','左边为 0，右边为 1，无解'),tip('a = 1，b = 2','约束重合，令 y = t'));break
 case 15:{
  const k=Math.SQRT1_2
  visual=miniPlane(arr([dart(1,1,0,'u'),dart(1,0,1,'v',10,15),line7([1,0],[.5,.5],2,true),dot7(.5,.5,2,'投影',-39,3)],[dart(1,1,0,'u'),dart(.5,-.5,1,'w',6,17),line7([.5,.5],[1,0],2,true)],[dart(k,k,0,'û'),dart(k,-k,1,'ŵ',8,17)]),76,139,107)
  result=arr(tip('投影是 u 的一半'),tip('w = v − u / 2','现在 u 与 w 垂直'),tip('两支箭头都长 1','方向不变，只把长度调成 1'));break}
 case 16:
  visual=s===0?det([['2−λ',1],[1,'2−λ']],[[0,3]]):miniPlane(s===1?[dart(1,-1,0,'Av = v',12,12)]:[dart(3,3,1,'Av'),dart(1,1,0,'v',-22,-5)],30,144,113)
  result=arr(tip('(2 − λ)² − 1 = 0'),tip('λ = 1','向量 (1, −1)ᵀ 不变'),tip('λ = 3','向量 (1, 1)ᵀ 的长度变为 3 倍'));break
 case 17:
  visual=s===2?join(mat([[2,1],[0,2]],[[],[],[],[1]]),'≠',mat([[2,0],[0,2]],[[],[1]])):s===1?miniPlane([line7([-5,0],[5,0]),dart(3,0,1,'v'),dart(-3,0,1,'−v',-21,-10)]):mat([[2,1],[0,2]],[[0,3]])
  result=arr(tip('2 是二重根'),tip('y 必须为 0','所有特征向量都沿横轴'),tip('左边不能，右边可以','重数相同，独立方向数量不同'));break
 case 18:
  visual=s===0?mat(M,[[],[1,2]]):miniEllipse(s)
  result=arr(tip('2x₁x₂ 分成 1 + 1'),tip('两条主轴相互垂直','取单位向量，按列排成 P'),tip('y₁² + 3y₂²','换到新坐标后，交叉项消失'));break
 case 19:
  visual=s<2?det([[2,2],[2,'c']],s===0?[[],[1,2]]:[[0],[1,2,3]]):`<svg class="miniPlane" viewBox="0 0 368 212" role="img" aria-label="当 y 等于 1，c 等于 2 时，抛物线在 x 等于负 1 处触及横轴"><path d="M15 170H350M235 10V192" stroke="#a5acc6" stroke-width="2"/><path d="M35 10Q165 330 295 10" fill="none" stroke="#7152ee" stroke-width="3"/><circle cx="165" cy="170" r="6" fill="#ef8a25"/><text fill="#744dbb" x="122" y="194">(−1, 0)</text></svg>`
  result=arr(tip('4xy 平分为 2 和 2'),tip('2 > 0 且 2c − 4 > 0'),tip('c = 2，取 y = 1','x = −1 时函数值为 0，不正定'));break
 }
 return `<div class="figureArea">${visual}</div>${result}`
}

