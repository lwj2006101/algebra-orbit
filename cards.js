const deck=[
 ['a_{ij}','矩阵中的一个数','第 i 行、第 j 列的元素。记住：先横排，后竖列。','在 $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ 中，$a_{21}=3$。'],
 ['A^T','转置','把原来的行变成列。参数没变，只是摆放的位置变了。','$(1,2)^T=\\begin{pmatrix}1\\\\2\\end{pmatrix}$。'],
 ['|A|','行列式','方阵对应的一个数，不是逐项取绝对值。它能帮你判断矩阵可不可逆。','$|A|\\ne0$ 意味着方阵 A 可逆。'],
 ['E\\enspace\\text{或}\\enspace I','单位矩阵','从左上到右下都是 1，其他位置全是 0。它在矩阵乘法中相当于数字 1。','$E_2=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$，$AE=A$。'],
 ['A^{-1}','逆矩阵','能把可逆矩阵的操作撤销的矩阵。并不是把每一项都取倒数。','$A^{-1}A=AA^{-1}=E$。'],
 ['r(A)','矩阵的秩','课件也写作 R(A)。行化简成阶梯形之后，数一数非零行有几行。','非零行有两行时，$r(A)=2$。'],
 ['[A\\mid b]','增广矩阵','把方程组的系数放在左边，等号右边的数贴在右边。消元时要一起动。','$x+2y=3$ 写成一行是 $[1\\quad2\\mid3]$。'],
 ['\\alpha,\\,\\beta,\\,\\xi','向量的常用代号','分别读作阿尔法、贝塔、克西。字母不同，但这里都可以代表一列数。','$\\alpha=(2,-1)^T$ 是一个二维列向量。'],
 ['\\lambda','特征值常用的字母','读作拉姆达。它告诉你沿某个特征向量方向伸缩的倍数。','当 $Av=3v,\\ v\\ne0$，就有特征值 $\\lambda=3$。'],
 ['x^TAx','二次型','一个行向量、一个对称矩阵和一个列向量相乘，最后得到一个数。','若 $A=E_2$，则 $x^TAx=x_1^2+x_2^2$。']
]
let cardNum=0
function deckButton(){
 return '<button class="deckbtn paper" data-do="cards"><span class="cardart">'+math('A^T')+'</span><span><b>符号翻翻卡</b><small>从零认识 10 个常用符号</small></span>'+icon('CirclePlay',25)+'</button>'
}
function drawCard(){
 const [symbol,title,desc,example]=deck[cardNum]
 show('符号翻翻卡 · '+(cardNum+1)+' / 10',progress((cardNum+1)*10)+'<button class="flip" data-do="flip" aria-label="翻转卡片" aria-pressed="false"><span class="front">'+math(symbol)+'<small>想想它是什么意思，点击翻面</small></span><span class="back"><b>'+title+'</b><span>'+desc+'</span><span>'+rich(example)+'</span></span></button><div class="under"><button class="soft" data-do="card" data-val="-1" '+(!cardNum?'disabled':'')+'>上一张</button>'+button('card',cardNum===9?'再看一轮':'下一张',null,'btn',1)+'</div>')
}
function collectibles(){
 return '<div class="collection"><h3>章节徽章</h3><div>'+chapters.map((c,i)=>'<span class="theme'+i+' '+(chapter(i).every(l=>state.done.includes(l.id))?'earned':'')+'">'+planet(i)+'<small>第'+num[i]+'章</small></span>').join('')+'</div><p>点亮本章所有考点，解锁彩色徽章。</p></div>'
}
function choosePaper(){
 show('按题号选练 · 2020 年 A 卷','<p class="small muted">选择一题单独练习。题号及分值沿用原卷。</p><div class="picklist">'+paper.map(q=>'<button data-do="start" data-val="exam'+q.id+'">'+icon(state.records[q.id]?.ok?'CircleCheck':'Circle',17)+'<b>'+q.num+'</b><span>'+lessons[q.l].title+'</span><small>'+q.points+' 分</small></button>').join('')+'</div>')
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]')
 if(!btn)return
 switch(btn.dataset.do){
 case 'cards':cardNum=0;drawCard();break
 case 'card':cardNum=(cardNum+Number(btn.dataset.val)+deck.length)%deck.length;drawCard();break
 case 'flip':btn.classList.toggle('flipped');btn.setAttribute('aria-pressed',btn.classList.contains('flipped'));break
 case 'pick':choosePaper();break
 }
})

