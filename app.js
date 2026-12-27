'use strict'
const $=s=>document.querySelector(s)
const icon=(name,size=20)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+icons[name]+'</svg>'
const button=(act,label,ic,cls='btn',val='')=>'<button class="'+cls+'" data-do="'+act+'" data-val="'+val+'">'+(ic?icon(ic,18):'')+label+'</button>'
const link=(path,label,ic,cls='text')=>'<a class="'+cls+'" href="#'+path+'">'+(ic?icon(ic,18):'')+label+'</a>'
const math=s=>katex.renderToString(s,{throwOnError:true,strict:false})
const rich=s=>s.replace(/\$([^$]+)\$/g,(_,x)=>'<span class="math">'+math(x)+'</span>').replaceAll('¶','</p><p>')
const art=k=>'<span class="sprite s'+k+'" aria-hidden="true"></span>'
const num='一二三四五', letters='ABCD'
const section=(str,i)=>'<h2 class="title">'+icon(i,24)+str+'</h2>'
const views=[['home','考前冲刺','Rocket'],['labs','互动实验','FlaskConical'],['train','刷题闯关','NotebookPen'],['report','考情分析','ChartColumn'],['mistakes','错题本','BookX']]
const chapter=i=>lessons.filter(l=>l.c===i)
const progress=n=>'<div class="track"><span style="width:'+n+'%"></span></div>'
const storeKey=location.protocol==='file:'?'orbit-study-v7':'algebra-orbit:web:1'
const defaults={done:[],records:{},days:[],last:0,sort:0,session:null}
let saved,lastWrite6=null
try{lastWrite6=localStorage.getItem(storeKey);saved=JSON.parse(lastWrite6||'null')}catch{}
let state={...defaults,...saved}, tab=0, filter=-1, wrongView=0
const attempts=()=>Object.values(state.records)
const mistakes=(active=true)=>allQ.filter(q=>{const r=state.records[q.id];return r&&r.missed&&r.ok!==active})
const accuracy=()=>attempts().length?Math.round(attempts().reduce((n,r)=>n+r.right,0)/attempts().reduce((n,r)=>n+r.total,0)*100)+'%':'—'
const day=(offset=0)=>{const d=new Date();d.setDate(d.getDate()-offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function save(learn=false){
 if(learn&&!state.days.includes(day()))state.days.push(day())
 try{
  if(localStorage.getItem(storeKey)!==lastWrite6){$('#save-label').textContent='其他标签页已改动进度，请先备份本页再刷新';return}
  const next=JSON.stringify(state)
  localStorage.setItem(storeKey,next);lastWrite6=next
 }catch{$('#save-label').textContent='未能本地保存，请在关闭前导出备份'}
}
function notify(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(notify.t);notify.t=setTimeout(()=>$('#toast').classList.remove('show'),2500)}
const papers=[
 ['2019–20 下','六 · 14','五 · 12','三（2）','—','48 学时 A 卷；卷面日期 2020.06.02。三（1）考秩与列表示。'],
 ['2017–18 上','七 · 12','六 · 12','四（1）','五（1）','48 学时 A 卷评分标准；五（2）还考子空间。'],
 ['2015–16 上','六 · 14','五 · 12','二（5）','四（1）','32 学时 A 卷答案；第五题为非齐次组。'],
 ['2011–12 上','六 · 12','五 · 12','二（5）','—','四（2）矩阵方程；四（3）实对称阵的特征向量。'],
 ['2010–11 下','七 · 12','四 · 12','一（3）、六','五','六要求说明正定性；三（3）判断可否对角化。'],
 ['2009–10 上','六 · 10','—','二（7）','—','三（4）从已知解求通解，不属含参讨论；四考基与维数。'],
 ['2008–09 上','五 · 12','四 · 10','二（6）','三（3）','三（1）矩阵方程；五先用二次型的秩求参数。'],
 ['2007–08 上','七 · 10','六 · 10','一（6）','四','三有行列式计算；五有无关性证明。'],
 ['2006–07 下','五 · 12','四 · 10','—','三（3）','五利用特征值之和与积，再作正交变换。'],
 ['2006–07 上','七 · 10','六 · 10','—','四','三考行列式和矩阵方程；五讨论特征值。']
]
const hot=[
 ['二次型化标准形',18,'先写对称矩阵，再求特征值和单位正交特征向量。'],
 ['含参数方程组',14,'练会消元，分开讨论零主元，最后把各分支通解写全。'],
 ['正定性判别',19,'顺序主子式要全部严格为正，尤其留意参数端点。'],
 ['最大无关组',10,'按列排向量，行化简后，回到原矩阵选主元列。']
]
const freq=i=>papers.filter(p=>p[i+1]!=='—').length
function stats(){
 return '<div class="sectionhead">'+section('学习进度','ChartPie')+'<span class="streak">'+icon('Flame',17)+'连对 '+runCount()+' 题</span></div><div class="stats"><div class="ring" style="--n:'+state.done.length*5+'%"><div><strong>'+state.done.length*5+'<small>%</small></strong><span>总进度</span></div></div><div class="numbers">'+[['BookOpenCheck','已学考点',state.done.length,'20'],['NotebookPen','已练题目',attempts().length,'55'],['Target','答题正确率',accuracy()]].map(([ic,t,n,m])=>'<div>'+icon(ic,17)+t+'<b>'+n+(m?'<em> / '+m+'</em>':'')+'</b></div>').join('')+'</div></div>'
}
function heatmap(full=false){
 return hot.map(([name,id,desc],i)=>'<a class="heat h'+i+'" href="#lesson/'+id+'"><div class="heatrow"><span>'+(i+1)+'</span>'+name+'<b>'+freq(i)+' <em>/ 10 套</em></b></div>'+progress(freq(i)*10)+(full?'<p>'+desc+'</p>':'')+'</a>').join('')
}
function lessonRow(l,active=false){
 let done=state.done.includes(l.id)
 return '<a class="lessonrow '+(active?'current':'')+(done?' done':'')+'" href="#lesson/'+l.id+'">'+icon(done?'CircleCheck':'Circle',17)+'<span>'+l.title+'</span><small>'+l.min+' 分钟</small></a>'
}
const subhead=(title,desc,more='')=>'<div class="pagehead"><div><h1>'+title+'</h1><p>'+desc+'</p></div>'+more+'</div>'
const scopeData={
  "topics": [
    "二次型正交变换",
    "含参方程组",
    "正定性",
    "明确求最大无关组"
  ],
  "panels": [
    {
      "name": "全部 10 场",
      "n": 10,
      "scores": [
        10,
        9,
        8,
        7
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "每个学期只计一次，每个专题每场至多记一次。它反映出现次数，不能当作下次命题概率。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "最近 3 场",
      "n": 3,
      "scores": [
        3,
        3,
        3,
        2
      ],
      "rank": "二次型 ＝ 方程组 ＝ 正定 ＞ 无关组",
      "note": "含一套 32 学时、两套 48 学时。三个专题并列，不能据此排出固定先后。",
      "ids": [
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "最近 5 场",
      "n": 5,
      "scores": [
        5,
        5,
        5,
        3
      ],
      "rank": "二次型 ＝ 方程组 ＝ 正定 ＞ 无关组",
      "note": "取资料里最后五场，不是连续五年。正定、含参和二次型均出现五次。",
      "ids": [
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "合并为 9 学年",
      "n": 9,
      "scores": [
        9,
        8,
        8,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＝ 正定 ＞ 无关组",
      "note": "同学年任一学期出现就记一次。只改变了 2006–07 的权重，含参和正定均为 8/9。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "同题留前场",
      "n": 10,
      "scores": [
        9,
        7,
        8,
        6
      ],
      "rank": "二次型 ＞ 正定 ＞ 方程组 ＞ 无关组",
      "note": "压力测试：同一题只留较早场，仍以 10 场为参照。每个专题每场至多 1 个有效格。这是去重后的支持格数，不是原始出题次数。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "同题留后场",
      "n": 10,
      "scores": [
        9,
        7,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＝ 正定 ＞ 无关组",
      "note": "压力测试：同一题只留较后场，仍以 10 场为参照。每个专题每场至多 1 个有效格。这是去重后的支持格数，不是原始出题次数。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "最近 2 场",
      "n": 2,
      "scores": [
        2,
        2,
        2,
        1
      ],
      "rank": "二次型 ＝ 方程组 ＝ 正定 ＞ 无关组",
      "note": "两套均为 48 学时。仅看这些卷不足以推断下次分值。",
      "ids": [
        "#22",
        "#23"
      ]
    },
    {
      "name": "最近 6 场",
      "n": 6,
      "scores": [
        6,
        5,
        6,
        3
      ],
      "rank": "二次型 ＝ 正定 ＞ 方程组 ＞ 无关组",
      "note": "再纳入 2009–10 上，其三（4）从已知解求通解，不是按参数分类。",
      "ids": [
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉两份答案卷",
      "n": 8,
      "scores": [
        8,
        7,
        6,
        5
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "剔除 #09 答案与 #22 评分标准。#21 前半为完整题面，保留该场一次。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#23"
      ]
    }
  ],
  "leave": [
    {
      "name": "去掉 2006–07",
      "n": 8,
      "scores": [
        8,
        7,
        8,
        5
      ],
      "rank": "二次型 ＝ 正定 ＞ 方程组 ＞ 无关组",
      "note": "整学年一起去掉。这一年有两场，剩 8 场；正定与二次型并列。",
      "ids": [
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2007–08",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2008–09",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2009–10",
      "n": 9,
      "scores": [
        9,
        9,
        7,
        7
      ],
      "rank": "二次型 ＝ 方程组 ＞ 正定 ＝ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#20",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2010–11",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#21",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2011–12",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        7
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＝ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#09",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2015–16",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#22",
        "#23"
      ]
    },
    {
      "name": "去掉 2017–18",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        6
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＞ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#23"
      ]
    },
    {
      "name": "去掉 2019–20",
      "n": 9,
      "scores": [
        9,
        8,
        7,
        7
      ],
      "rank": "二次型 ＞ 方程组 ＞ 正定 ＝ 无关组",
      "note": "整学年一起去掉。这一年有一场，剩 9 场。",
      "ids": [
        "#04",
        "#12",
        "#08",
        "#18",
        "#11",
        "#20",
        "#21",
        "#09",
        "#22"
      ]
    }
  ],
  "evidence": [
    [
      "方程组",
      "共用方程组 1",
      "#04 六 p7",
      "#21 五 p6",
      "第一式整行（含右端）乘 −1，末两式相同；问题顺序略改。",
      "严格合并"
    ],
    [
      "方程组",
      "共用方程组 2",
      "#08 六 p8",
      "#18 四 p7",
      "三式及右端 (4, λ², −4) 相同；解的分类、求通解相同。",
      "严格合并"
    ],
    [
      "二次型",
      "共用二次型 1",
      "#18 五 p8",
      "#20 七 p6",
      "平方项系数 (1−a,1−a,2)、交叉项 2(1+a)x₁x₂、秩 2 及变换要求相同。",
      "严格合并"
    ],
    [
      "正定",
      "共用正定 1",
      "#18 二(6) p4",
      "#20 一(3) p2",
      "平方项系数 (1,2,3)，交叉项系数 (2,−2,2a)，只改字母。#20 六 p5 还另问 E+AᵀA。",
      "严格合并，仍保留独立设问"
    ],
    [
      "无关组",
      "共用矩阵 1",
      "#18 三(3) p6",
      "#20 五 p5",
      "同一 4×5 矩阵，首行 (1,2,−1,0,3)，末行 (0,−5,2,1,−7)；求秩、最大无关组并表示余列。",
      "严格合并"
    ],
    [
      "无关组",
      "坐标缩放",
      "#04 四 p5",
      "#08 四 p6",
      "前卷整体第 1 行是后卷的两倍，其余三行相同；保留两份题面。",
      "近似题，不合并"
    ],
    [
      "方程组",
      "同系数不同右端",
      "#12 四 p7",
      "#23 五 p6",
      "相同系数阵；前者非齐次，右端 (1,2,−1)，后者齐次。奇异点可复用，解的类型不同。",
      "近似题，不合并"
    ],
    [
      "二次型",
      "正向与逆向",
      "#08 七 p9",
      "#23 六 p7",
      "后者由目标标准形反求 a=3，才与前者得到同一实对称阵；任务不同。",
      "近似题，不合并"
    ]
  ],
  "events": {
    "#04": "2006–07 上",
    "#12": "2006–07 下",
    "#08": "2007–08 上",
    "#18": "2008–09 上",
    "#11": "2009–10 上",
    "#20": "2010–11 下",
    "#21": "2011–12 上",
    "#09": "2015–16 上",
    "#22": "2017–18 上",
    "#23": "2019–20 下"
  }
};
// The only input is the prior 10-term matrix and a hand checked list of overlapping items.
const cases4=scopeData.panels.concat(scopeData.leave)
function start4(){
 const data=[
  ['先学','把计算方法练熟','二阶行列式、倍加消元、主元与秩。先学会把表格化成阶梯形，再学矩阵乘法、转置与求逆。这些操作未必单独设大题，后面的题却一直在用。','如 2017–18 三（2）、五（1）和 2019–20 二（2）。',link('walk','看行变换','Footprints','soft')+link('lesson/4','学主元与秩')],
  ['再练','正定先上手，两道大题写完整','会算行列式后，先用顺序主子式判断正定。接着练最大无关组、参数分类与通解。学完特征值、正交和单位化，再练二次型的标准形。','2019–20 三（2）、五、六；2017–18 四（1）、五（1）、六、七。',link('lesson/19','学正定判别','Target','soft')+link('paths','逐题导航')],
  ['时间够再看','补变式，不押题','先做过基础判断题和常规计算，再补排列符号、基变换、分块技巧和较复杂的行列式。老师有明确要求时，以老师的范围为准。','2017–18 一（2）（3）有排列和过渡矩阵。扩展内容不等于不考。',button('more','补充知识卡','Library','soft')+link('quick/42','练判断理由')]
 ]
 return '<div class="steps4">'+data.map((d,i)=>'<section class="paper pad plan4 p4'+i+'"><span class="k4">'+icon(['BookOpen','NotebookPen','Layers'][i],18)+d[0]+'</span><h2>'+d[1]+'</h2><p>'+d[2]+'</p><p class="small">'+d[3]+'</p><div class="actions">'+d[4]+'</div></section>').join('')+'</div>'
}
function selector4(){
 return '<div class="sectionhead">'+section('换一组试卷看结果','ChartColumn')+'</div><p class="small">只比较四种明确设问；下方数字不代表本次考试概率。</p><div class="switch4">'+[0,1,2,3,4,5].map(k=>'<button data-do="scope4" data-val="'+k+'" aria-pressed="'+(k===0)+'">'+cases4[k].name+'</button>').join('')+'</div>'+
 '<label class="pick4">更多口径与留一学年<select id="perspective4" aria-label="选择统计口径">'+cases4.map((r,i)=>'<option value="'+i+'">'+r.name+'</option>').join('')+'</select></label><div class="statoutput4" aria-live="polite">'+result4(0)+'</div>'
}
function result4(k){
 const c=cases4[k],dupe=[4,5].includes(k),unit=k===3?'学年':'场'
 const bars=[0,1,2,3].sort((a,b)=>c.scores[b]-c.scores[a]).map(i=>{
 const v=c.scores[i]
 return '<a class="heat h'+i+'" href="#lesson/'+hot[i][1]+'"><div class="heatrow">'+scopeData.topics[i]+'<b data-topic="'+i+'">'+v+'<em>'+(dupe?' 个有效格':' / '+c.n+' '+unit)+'</em></b></div>'+progress(v*100/c.n)+'</a>'
 }).join('')
 return '<b class="active4">'+c.name+(dupe?' · 10 场作参照':'')+'</b>'+bars+'<p class="note4">'+c.note+'</p><details class="expand4"><summary>包含哪些学期？</summary><div class="switch4">'+c.ids.slice().reverse().map(id=>button('trace',scopeData.events[id],null,'text',traceData.findIndex(r=>r[0]===id))).join('')+'</div></details>'
}
function table4(t,rows){
 return '<div class="tablewrap"><table><thead><tr>'+t.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function explain4(){
 return '<section class="paper pad prose explain4"><h2>把样本换一换，排序还一样吗？</h2>'+
 '<h3>二次型一直靠前，不等于必考</h3><p>每次去掉一整个学年，共做 9 次对照。二次型有 7 次单独居首、2 次并列第一。四项严格次序和原表完全相同的只有 5 次。样本并不连续，也没有覆盖所有学时和卷型。</p>'+
 '<h3>正定判别值得提早练</h3><p>只看最近 3 场或 5 场，二次型、含参方程组和正定性都出现了。去掉 2006–07 学年后，正定是 8/8，含参是 7/8。学会算行列式就能练正定，不用等到掌握对角化。</p>'+
 '<h3>题型频次和分值是两件事</h3><p>两份 48 学时卷里，参数方程组与二次型大题合计分别占 24、26 分。正定题分别是 7、8 分。先练正定是因为需要的基础较少，不能用它代替两道大题训练。</p>'+
 '<div class="callout"><b>别漏掉先修步骤</b><p>判解和求特征向量都用到消元；写出正交矩阵前还要算内积、把向量除以长度。它们没有在四类题里单独计数，不代表它们少考。</p><div class="actions">'+link('lesson/12','用秩判解')+link('lesson/15','学正交与单位化')+link('lesson/16','学特征值')+'</div></div></section>'
}
function details4(){
 const out=scopeData.leave.map(o=>[o.name,o.n,...o.scores,o.rank])
 return '<section class="paper pad details4">'+section('为什么不能把 10/10 当成保证？','FileText')+
 '<p>10 场来自 9 个学年。不同年份有整道题复用，也有只改一部分条件的题。过去的次数只用来安排练习，不用于预测分值。</p>'+
 '<details class="expand4"><summary>按学期合并、A/B 卷与缺页检查</summary><p>十份所选材料卷头都是 A 卷，未在这些材料中见到同学期的 B 卷，不推断是否存在其他卷型。2006–07 上、下是不同场次。按学期合并仍为 10 场；若按学年合并，两学期只记 1 次。</p><p>未发现影响四类设问的明确缺页。2011–12 答案从 PDF 第 8 页另起；2017–18 的“第 8 页共 7 页”是末题解答续页。2015–16 为 Word 答案卷，七道大题均可定位，但不能靠抽取文字保证原始分页或完全排除公式相同的题。</p><p>复习讲义、练习册、附加题、单独答案均不作考试场次。若暂不计入两份主要依靠评分材料辨认的卷，二次型、含参、正定、最大无关组依次为 8/8、7/8、6/8、5/8。</p></details>'+
 '<details class="expand4"><summary>跨年复用：5 组同题，3 组近似题</summary><p>按场统计时，每次真实出现都记一次。下面是另一种试算：仅将核实相同或等价的题留在其中一场，再数各专题有多少场仍保留题目。只移除重复设问，不删整张试卷，不穷举所有相似题。# 后为压缩包原始序号，从 00 起；p 为 PDF 物理页。</p>'+
 '<p>例如 #18 和 #20 的正定填空题相同，但 #20 另有一道独立证明。若只留前场，两场都还有正定题；若只留后场，#18 的正定格就不再计入。因此同题取舍确实会影响前后顺序。</p>'+
 scopeData.evidence.map(r=>'<div class="pair4"><b>'+r[1]+'</b><p>'+r[2]+'　/　'+r[3]+'</p><p>'+r[4]+'</p><span class="small">'+r[5]+'</span></div>').join('')+'</details>'+
 '<details class="expand4"><summary>查看 9 次去掉一个学年的对照</summary><p>每行按剩余场次重新统计。原来的两学期都属于 2006–07，去掉它只剩 8 场；其他行均剩 9 场。表中“无关组”仅计明确要求选出最大或极大无关组。</p>'+
 table4(['排除范围','剩余场次','二次型','含参','正定','无关组','次序'],out)+'</details></section>'
}
function reportIntro4(){
 return subhead('从哪里开始复习？','按先修关系安排学习，按历年题型安排练习。10 场卷的出现次数不是考试概率。',link('paths','逐题导航','NotebookPen','btn'))+
 start4()+'<div class="split analysis4"><section class="paper pad">'+selector4()+'</section>'+explain4()+'</div>'+details4()
}
function setPerspective4(k){
 if(!cases4[k])return
 $('#perspective4').value=String(k)
 document.querySelectorAll('[data-do=scope4]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.val)===k)))
 $('.statoutput4').innerHTML=result4(k)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do=scope4]')
 if(b)setPerspective4(Number(b.dataset.val))
})
document.addEventListener('change',e=>{if(e.target.id==='perspective4')setPerspective4(Number(e.target.value))})


function report(){return reportIntro4()+
 '<section class="paper pad evidence"><div class="sectionhead">'+section('逐卷核对','FileText')+'</div><p class="muted">格内为大题号或小题号，圆点后是该题分值。“—”表示未见该项明确设问。左右滑动可看全表。点击学年可查压缩包文件与页码。</p><div class="tablewrap"><table><thead><tr><th>学年 / 学期</th><th>正交变换化标准形</th><th>含参方程组</th><th>正定性</th><th>最大无关组</th><th>其他考点与说明</th></tr></thead><tbody>'+papers.map((p,i)=>'<tr><td>'+button('trace',p[0],null,'text',i)+'</td>'+p.slice(1).map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+
 '<div class="prose"><h3>样本怎么选？</h3><p>依据压缩包《线性代数期末考题及答案》里的 26 个文件。按文件内容去掉 8 个重复副本，余 18 个文件。3 份答案或评分标准与同场试卷合并；另排除 5 份：未标学期的两份 32 学时材料、单独答案、附加参考题、2013–14 年材料（文件名标“模拟考试”，正文写“期末试卷”，身份存疑）。最后保留 10 场。2006–07 上下学期分开计；2019–20 以卷面学期及考试日期为准，而非文件名。</p><p>每个专题每卷至多记一次，只计明确设问。例如 2019–20 三（1）只要求秩和线性表示，不计入“最大无关组”。旧卷、不同学时及重复题型并非独立样本。最近一份卷面日期为 2020 年 6 月 2 日。复习顺序另参考 2020–2021–2 第 16 次课总复习第 2–11 页及典型例题；任课老师的新要求优先。</p><h3>别跳过判断理由</h3><p>2017–18 的前两题是填空和选择，2019–20 的第一大题改为 6 道判断并给理由，共 24 分。看到“任意”“一定”，先试零向量、零矩阵、重复列等反例；正确的命题则写出定义或等式。</p></div></section>'
}
function train(){
 return '<div class="goRush">'+icon('Rocket',20)+'<b>零基础？从短例题开始，按顺序过关。</b>'+link('rush','继续冲刺',null,'soft')+'</div>'+subhead('刷题闯关','选一组练习，答错的题会自动记入错题本。重练答对就能移到「已攻克」。',link('paths','逐题导航','Route','btn'))+
 (state.session&&state.session.pos<state.session.ids.length?'<div class="resume paper"><span>上次练到：'+state.session.name+' · 第 '+(state.session.pos+1)+' 题</span>'+link('quiz','继续作答','Play','soft')+'</div>':'')+
 '<div class="split modes"><section class="paper pad"><div class="modeart">'+planet(0)+'</div><h2>随机热身</h2><p>从 5 章基础题中各抽 2 题。遇到不会的，可以回看对应考点。</p>'+button('start','开始 10 题','Play','btn','mix')+'</section><section class="paper pad"><div class="modeart">'+planet(5)+'</div><h2>2020 年 A 卷拆解</h2><p>48 学时卷的 15 小题，改为判断和选择。大题请先在纸上写步骤，再核对完整解法。</p>'+'<div class="actions">'+button('start','开始真题训练','NotebookPen','btn','paper')+button('pick','按题号选练','ListOrdered','text')+'</div>'+'</section></div>'+
 '<div class="sectionhead blocktitle">'+section('按章练习','Layers')+'</div><div class="chapterlist practice">'+chapters.map((c,i)=>{
 const qs=bank.filter(q=>lessons[q.l].c===i)
 return '<section class="paper theme'+i+'"><span class="thumbnail">'+art(i)+'</span><div><h3>第'+num[i]+'章　'+c[0]+'</h3><p>已练 '+qs.filter(q=>state.records[q.id]).length+' / '+qs.length+' 题</p></div>'+button('start','开始练习',null,'soft',i)+'</section>'
 }).join('')+'</div>'
}
function wrongPage(){
 const qs=mistakes(!wrongView).filter(q=>filter<0||lessons[q.l].c===filter)
 return subhead('错题本','把错过的题再做一遍。重做答对的题仍可在「已攻克」中查阅。',qs.length?button('start','重练本组 '+qs.length+' 题','RotateCcw','btn','wrong'):'')+
 '<div class="wrongfilters"><div class="seg">'+['待巩固','已攻克'].map((s,i)=>button('wrongView',s+' '+mistakes(!i).length,'',wrongView===i?'selected':'',i)).join('')+'</div><div class="filters">'+['全部',...chapters.map(c=>c[0])].map((s,i)=>button('filter',s,'',i-1===filter?'active':'',i-1)).join('')+'</div></div>'+
 (qs.length?qs.map(q=>'<div class="paper pad wrongitem"><div class="sectionhead">'+link('lesson/'+q.l,lessons[q.l].title,'BookOpen')+'<span>错过 '+state.records[q.id].missed+' 次</span></div><p class="question">'+rich(q.stem)+'</p>'+wrongTrace(q)+'<div class="under">'+button('return3','再做一次','RotateCcw','soft',q.id+',wrong')+'</div></div>').join(''):
 '<div class="empty paper">'+art(5)+'<h2>'+(wrongView?'这里还没有已攻克的题':'当前没有待巩固的错题')+'</h2><p>'+(wrongView?'在待巩固中重做答对，题目就会移到这里。':'做几道练习，检验一下你对知识点的掌握程度。')+'</p>'+link('train','去刷题','NotebookPen','btn')+'</div>')
}
