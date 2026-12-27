const guideData=[{"step":3,"pre":0,"preStep":1,"next":2,"topic":"两条对角线的积要相减","fixes":["顺序颠倒了：先算从左上到右下的积，再减另一条线的积。","11 是 8 加 3。把两条线分开写，连接符号是减号，不是加号。","","8 只是左上到右下的积，别漏掉另一条线上的 3 × 1。"],"paper":5,"source":"三（1）计算行列式"},{"step":3,"pre":0,"preStep":2,"next":3,"topic":"先写方程，再求未知数","fixes":["","代入 2，得到 6 − 12，不等于 0。等号左边应当写成 3t − 12。","12 是 3t 的值，还要除以 t 的系数 3。","移项后右边是正的 12，不是负的 12；代回原式检查符号。"],"paper":6,"source":"三（2）字母行列式"},{"step":1,"pre":0,"preStep":3,"next":47,"topic":"分清倍加、交换、倍乘","fixes":["不能直接从行列式的值减去 3。3 是某一行的倍数，要用在每个对应元素上。","","被乘 3 的是借来相减的第一行副本，不是把原第二行整个乘 3。","交换两行才需要按换行规则变号。这里第一行原封不动，只有第二行减去第一行的三倍。"],"paper":0,"source":"二（1）四阶行列式"},{"step":3,"pre":1,"preStep":1,"next":47,"topic":"先乘对角元，再处理交换","fixes":["","−6 是换行前的值。互换两行后，再把它取相反数。","−2 只用到前两个对角元，还应乘 3，再因换行改变符号。","交换不会让两行变得相同。原对角积非零，换行后仍非零。"],"paper":1,"source":"三（1）计算行列式"},{"step":1,"pre":0,"preStep":1,"next":6,"topic":"把余子式乘上位置符号","fixes":["5 是余子式本身。行号加列号等于 5，是奇数，要再乘 −1。","位置符号只有 +1 和 −1，不会把非零余子式变成零。","","行号与列号的和只决定正负，不能拿它去乘余子式的大小。"],"paper":1,"source":"一（1）代数余子式"},{"step":3,"pre":2,"preStep":2,"next":47,"topic":"识别不同两行的展开","fixes":["","1+2+3 只加了系数。把它们写成第二行，就会和第一行完全一样。","不需知道其他元素。新行与第一行相同，行列式必为零。","第二行的代数余子式要乘第二行元素才能还原原式。题目给的是第一行。"],"paper":1,"source":"一（1）余子式组合"},{"step":1,"pre":0,"preStep":1,"next":8,"topic":"核对内维，保留外维","fixes":["两个 3 是配对时需要相等的内维，不是结果的尺寸。","","外维没有反过来：左边贡献行数 2，右边贡献列数 4。","相乘不要求两个矩阵同型。A 的列数与 B 的行数都是 3，条件满足。"],"paper":9,"source":"三（2）矩阵方程的乘法基础"},{"step":1,"pre":3,"preStep":1,"next":48,"topic":"按左行右列做带符号的点积","fixes":["10 把第二项当成了正的 4。应保留左侧的 −1，第二项是 −4。","","点积是带符号的乘积相加，不是把第一项从第二项里减掉。写成 6 + (−4)。","6 只是第一对相乘。两行列都有两个分量，第二对 −1 × 4 也要加进来。"],"paper":2,"source":"二（4）矩阵元素计算"},{"step":3,"pre":1,"preStep":1,"next":10,"topic":"数主元而不是数零行","fixes":["三行并不代表秩为 3。最后一行没有主元。","有零行不等于零矩阵。秩为 0 要求每行每项都是 0。","1 是零行的条数。第一、二行的首个非零元在不同列，提供两份独立信息。",""],"paper":4,"source":"五 · 列向量组的秩"},{"step":1,"pre":1,"preStep":1,"next":29,"topic":"找出主元消失的参数","fixes":["代入 0 后，消元得到的第二行是 (0,−4)，仍有两个主元。","","第二行首项是 2，必须等于第一行的两倍才会消失。第二项 2 不等于 2 × 2。","取 a=0 即可得到秩 2。必须先看第二行消元后的末项何时等于 0。"],"paper":7,"source":"二（2）已知秩求参数"},{"step":1,"pre":4,"preStep":3,"next":41,"topic":"可逆等价于方阵满秩","fixes":["只在左上角填 1、其余位置全是 0 就能反驳。这个矩阵只有一个主元。","三阶方阵需要三个主元。秩为 2 表示至少丢失一个方向。","","条件刚好相反。行列式为零时矩阵不可逆。"],"paper":6,"source":"三（1）可逆性与矩阵方程"},{"step":3,"pre":3,"preStep":3,"next":41,"topic":"撤销两个变换要倒序","fixes":["","交换顺序不等于求逆。例如 A=2E、B=E 时，BA=2E，乘回去不是 E。","转置一般不等于求逆。取 A=2E、B=E，转置仍是自身，但逆要将 2 换成 1/2。","把所选式放到 AB 右侧，B 和 A 的逆挨在一起，通常不能约掉。先撤销 B。"],"paper":0,"source":"一（1）乘积可逆"},{"step":3,"pre":5,"preStep":3,"next":14,"topic":"看清未知矩阵在哪一侧","fixes":["左乘逆才适用于 AX=B。本题 A 在 X 的右边，要把逆也放在右边。","把 AB 代回去得到 ABA，通常不是 B。要让 A 紧挨自己的逆。","","矩阵乘法不能用做减法来撤销。取 A=E，原式应有 X=B，而非 B−E。"],"paper":5,"source":"三（3）移项与求解矩阵方程"},{"step":1,"pre":6,"preStep":3,"next":48,"topic":"移项后从左侧提系数","fixes":["A−2E 在 X 的左边。把逆放在 B 的右边，通常不能消掉这个左因子。","先消掉右侧的 2X。原系数 A 不一定可逆，题设保证的是 A−2E 可逆。","","移到左边的是 −2X，提出来是 A−2E。加号会把它变成另一道题。"],"paper":1,"source":"三（2）矩阵方程"},{"step":3,"pre":5,"preStep":1,"next":51,"topic":"伴随矩阵不是逆矩阵","fixes":["1/2 是逆矩阵的行列式。伴随矩阵还要把逆矩阵整体乘上原行列式。","8 是右边 2E 的行列式；左边还含有原矩阵 A，别忘了再除以 2。","2 是原行列式的值。对三阶单位阵整体乘 2，行列式要乘 2 的三次方，再除以原值。",""],"paper":3,"source":"一（3）伴随矩阵"},{"step":2,"pre":6,"preStep":1,"next":51,"topic":"把所选表达式乘回 A","fixes":["A 乘以 E−A 得 A−A²，平方项符号与题设相反。","","要检验的是 A³ 是否等于 E。代入 A²=E−A，得到 2A−E，不能保证等于 E。","A 乘以 A−E 得 A²−A，与题设中的 A²+A 差了 2A。"],"paper":0,"source":"四（1）用矩阵等式凑逆"},{"step":2,"pre":3,"preStep":1,"next":18,"topic":"数乘作用于每个分量","fixes":["","第一个分量算成了 2+2。题目要求减去 v，必须是 2−2。","先整体算出 2u=(2,4)，再减 (2,0)。第一项不是 1。","第二个分量也要乘 2：2 × 2 − 0，而不是 2 − 0。"],"paper":0,"source":"三（1）列向量的线性表示"},{"step":3,"pre":8,"preStep":1,"next":49,"topic":"看准题干问的是不能表示","fixes":["两个系数都取 0 就能得到零向量，故它可以表示。","","第一支向量乘 −1 就是这一项。线性组合允许系数为负。","把第一支向量乘 3 即可得到它。真正无法表示的项不满足 y=2x。"],"paper":5,"source":"四 · 在基下表示向量"},{"step":3,"pre":4,"preStep":3,"next":42,"topic":"区分整体相关与两两相关","fixes":["","试试 (1,0)、(0,1)、(1,1)。整体相关，但没有两支成比例。","题设允许零向量。即使三支全非零，也不代表它们整体无关。","二维最多容纳两个独立方向。把三支箭头按列排好，秩不可能等于 3。"],"paper":0,"source":"一（2）列向量无关性"},{"step":2,"pre":8,"preStep":1,"next":44,"topic":"用一个不全为零的组合反驳","fixes":["乘 0 后所有向量都变成零向量。无关组中的向量必须非零。","给新增零向量系数 1，其他系数全取 0，就能凑出零向量，故相关。","","原向量与副本的系数分别取 1 和 −1，其余取 0，就构成非平凡零组合。"],"paper":7,"source":"五（1）证明线性无关"},{"step":2,"pre":4,"preStep":3,"next":22,"topic":"从各行首个非零数找主元列","fixes":["","最大无关组不是取尽所有列。三列中前两列相关，不能同时保留。","第 2 列是第 1 列的两倍，两列相关。第二行的首个非零数在第 3 列。","秩是 2，需要两支独立向量。只取一列无法表示第三列。"],"paper":8,"source":"三（3）最大无关组"},{"step":3,"pre":8,"preStep":2,"next":49,"topic":"保持系数顺序和符号","fixes":["这组系数恰好与目标列相反。把它乘回单位列，得到的是目标的负向量。","前两列已经构成二维空间的一组基，第三列可以且只能按一组系数表示。","系数按从上到下读取。第一行的 −2 对应第一列，第二行的 3 对应第二列。",""],"paper":9,"source":"四 · 最大无关组与线性表示"},{"step":2,"pre":8,"preStep":1,"next":53,"topic":"先用零向量做快速排除","fixes":["零向量的第一项为 0，不满足严格大于 0，数乘 0 也会跑出这个集合。","","原点代入左边为 0 而右边为 1。这条线不经过原点。","这是单位圆周，代入原点等式不成立；乘 2 后长度也不再是 1。"],"paper":1,"source":"五（2）判断子空间"},{"step":3,"pre":8,"preStep":2,"next":49,"topic":"坐标是新基下的系数","fixes":["这是原坐标。按新基计算 4u+3v 得 (7,3)，并非目标。","","若令 u 的系数为 7，两个向量的第一分量合计就成了 10。应解 c+3=4。","代入 3u+v 得 (4,1)。只有 v 能贡献第二个分量，因此 v 的系数应是 3。"],"paper":7,"source":"二（6）基与坐标"},{"step":2,"pre":4,"preStep":3,"next":43,"topic":"先比较两秩，再看未知数个数","fixes":["唯一解要求两个秩都等于 3。这里只有增广矩阵的秩等于 3。","零向量也是一个解才可能说仅有零解。这里两秩不等，没有任何解。","只比较了系数秩与未知数个数。若增广秩更大，必须先处理矛盾行。",""],"paper":0,"source":"一（3）非齐次组相容性"},{"step":1,"pre":12,"preStep":3,"next":28,"topic":"自由变量数等于未知数个数减秩","fixes":["有四个未知数却只有三个主元，至少留下一个自由变量。","","3 是主元变量的个数。需要数的是剩下多少个没有主元的位置。","四个都能任取只会出现在零系数矩阵中。这里已经有三个约束方向。"],"paper":1,"source":"二（3）基础解系与秩"},{"step":3,"pre":8,"preStep":1,"next":52,"topic":"代入后检查等号右端","fixes":["","A(u+v)=b+b=2b。非齐次意味着 b 非零，这个和不能抵消。","数乘会把右端也乘 2，所以得到 2b 而非 0。","v 是原非齐次组的解，代入得到 b 而非零。要用两个解的差。"],"paper":5,"source":"三（4）利用已知解求通解"},{"step":3,"pre":12,"preStep":3,"next":54,"topic":"由零空间维数反推秩","fixes":["","4 是变量总数。若秩也是 4，就不会存在两支独立的非零解。","行数虽未知，但列数是 4，零空间维数为 2。两者足够确定秩。","秩不能超过 4 列。基础解系有 2 支，应从变量总数中减掉 2。"],"paper":1,"source":"二（3）基础解系与秩"},{"step":1,"pre":12,"preStep":3,"next":54,"topic":"先找让主元变零的参数","fixes":["a=0 时第二式强制 x=0，再由第一式得 y=0。","","a 代入 2，消元后是 −2y=0，仍然只能取 y=0。","正好相反：若 a−4 不为 0，就会强制 y=0，进而 x=0。"],"paper":0,"source":"五 · 齐次组参数分类"},{"step":2,"pre":12,"preStep":1,"next":54,"topic":"遇到零主元还要读右端","fixes":["把 x=y=0 代回首式也不成立。非齐次组不能把零解当作默认答案。","a=2 时不能除以 a−2。这时第二式左侧恒为 0，却要求它等于 1。","","只有整行变成 0=0 才能删去。这里是 0=1，不可删。"],"paper":2,"source":"五 · 非齐次组参数讨论"},{"step":1,"pre":8,"preStep":2,"next":32,"topic":"内积为零要保留每项系数","fixes":["","代入 1 得 1−2=−1，并不正交。第二个分量贡献的是 −2。","单个分量为零不够，内积要看所有对应分量的乘积之和。","代入 −2 后两项都是 −2。令第一项和第二项抵消，需要正的 2。"],"paper":8,"source":"三（2）正交条件"},{"step":3,"pre":15,"preStep":1,"next":55,"topic":"长度先平方求和再开方","fixes":["","7 是 3+4。欧氏长度不是直接把两个分量相加。","25 是长度的平方。单位化要除以开方后的长度。","12 是两个分量相乘，长度应由向量与自身的内积开方得到。"],"paper":2,"source":"六 · 正交变换中的单位化"},{"step":1,"pre":1,"preStep":3,"next":45,"topic":"三角阵只读取主对角线","fixes":["7 在右上角，不参与三角行列式的对角积。漏掉的是 −1。","7 不是主对角元，第一行提供的是 2−λ，而不是 7−λ。","对角元是 −1。解 −1−λ=0，得到的是负的 1。",""],"paper":3,"source":"四（3）特征值与特征向量"},{"step":3,"pre":16,"preStep":1,"next":46,"topic":"把每个特征值先代入再相乘","fixes":["","9=3×3，漏掉了特征值 2 产生的因子 7。","−4 是原矩阵的行列式，而不是矩阵多项式的行列式。","只乘两个因子 7 和 3 不够。原矩阵是三阶，还要把第三个因子乘进去。"],"paper":1,"source":"一（5）矩阵多项式行列式"},{"step":3,"pre":5,"preStep":3,"next":36,"topic":"区分相似不变量和具体坐标","fixes":["","交换两个坐标轴会调换两列的和。列和依赖坐标选择，不是相似不变量。","交换坐标轴可把 diag(1,2) 变成 diag(2,1)。它们相似但对应元素不同。","把 diag(1,2) 换基成上三角阵，右上元变 1 后，原第二个单位向量不再是特征向量。"],"paper":1,"source":"二（5）相似不变量"},{"step":3,"pre":16,"preStep":2,"next":55,"topic":"不同实根保证独立方向","fixes":["diag(0,1,2) 有三个不同的实根，却含零特征值，所以不可逆。","diag(−1,1,2) 有三个不同的实根，但沿第一个方向二次型取负。","","取对角为 1、2、3 且右上角为 1 的上三角阵。特征值不同，但矩阵不对称。"],"paper":4,"source":"三（3）可否对角化"},{"step":1,"pre":3,"preStep":1,"next":55,"topic":"交叉项在对称位置各出现一次","fixes":["2 是平方项 y² 的系数，应该放在右下角，不是非对角位置。","大小对了，符号反了。两处都填 3 会得到 +6xy 而非 −6xy。","若上下两处都填 −6，展开后交叉项将变成 −12xy，重复计算了。",""],"paper":0,"source":"六 · 从二次型写出对称阵"},{"step":2,"pre":16,"preStep":2,"next":55,"topic":"按正交阵的列顺序写系数","fixes":["这会让两个特征值同时变成 3，漏掉第二列对应的 1。","单位化使向量长度为 1，不是把特征值都变成 1。第一列仍对应 3。","","你选的次序与题目相反。第一列对应 3，应让第一个平方项的系数为 3。"],"paper":9,"source":"七 · 正交变换化标准形"},{"step":2,"pre":0,"preStep":3,"next":50,"topic":"顺序主子式必须严格大于零","fixes":["","等号不能保留。t=4 时取 (−2,1)，二次型恰为 0。","非对角是 2 和 2，乘积是 4。比如 t=3 虽大于 2，但行列式为负。","此范围使行列式为负。检查不等号方向，应是 t−4 大于 0。"],"paper":6,"source":"二（6）正定参数范围"},{"step":2,"pre":0,"preStep":3,"next":50,"topic":"不能只看最后一个行列式","fixes":["第一阶已经是 0。取 (1,0)，二次型会取 0 而不是正数。","对角两项虽然为正，但行列式为 1−4=−3，不满足正定条件。","","总行列式虽正，但第一个顺序主子式等于 −1。"],"paper":4,"source":"六 · 判断正定性"},{"step":3,"pre":3,"preStep":1,"next":12,"topic":"直接构造逆验证结论","fixes":["","把 B 的逆放在 A 的逆前面，就能把 AB 从内向外消去，乘积恰好是单位阵。"],"paper":0,"source":"一（1）"},{"step":3,"pre":4,"preStep":3,"next":21,"topic":"分清存在和任意","fixes":["取三列 (1,0)、(0,1)、(1,0)，行秩为 2。但选第 1、3 列时，它们完全一样。",""],"paper":0,"source":"一（2）"},{"step":2,"pre":4,"preStep":3,"next":25,"topic":"先确认非齐次组相容","fixes":["齐次组有自由变量不能保证右端可实现。给零系数行配上 1 就会产生矛盾。",""],"paper":0,"source":"一（3）"},{"step":3,"pre":9,"preStep":2,"next":26,"topic":"把矩阵乘向量译为列组合","fixes":["","无关的定义就是零组合只能有全零权重。Ax=0 里的权重正是 x 的各分量。"],"paper":0,"source":"一（4）"},{"step":2,"pre":9,"preStep":2,"next":33,"topic":"先排除不合法的零向量","fixes":["任意常数包含 0。取 k=0 后乘积是零向量，虽然等式成立，却不再符合定义。",""],"paper":0,"source":"一（5）"},{"step":3,"pre":3,"preStep":1,"next":34,"topic":"在同一支特征向量上连续作用","fixes":["","沿这支向量，A² 的倍数是 9 而不是 6。算 4×9+3−3 就能检验 36。"],"paper":0,"source":"一（6）"},{"step":1,"pre":0,"preStep":3,"next":48,"topic":"先做列相加，再做行相减","fixes":["","全行和 x+8 只提出一次。减掉第一行后，另三个对角位置都剩 x+4。","把 x=−4 代入，这一项也会得零，单点检验不够。换成 x=0 时它给 624，逐行消元得到 512。","只有三角阵才可以直接取对角积。这里非对角全是 1，不能把它们忽略。"],"paper":0,"source":"二（1）"},{"step":1,"pre":5,"preStep":2,"next":51,"topic":"把 B 留在同一侧并核对乘积","fixes":["","令 B=E 会让左边变成 A−E，与要求的 A 相差单位阵。","A−E 是未知量的左系数，不是 B。代回时左上角变成 1，但右边要求 2。","若 B 是 A 的逆，则 AB=E，左边为 E−A⁻¹，左上角仅为 1/2。"],"paper":0,"source":"二（2）"},{"step":2,"pre":4,"preStep":3,"next":21,"topic":"先判秩，再回乘两组系数","fixes":["","第二组末两项交换了。代回第一行得到 −2，而目标首项是 −6。","两组系数都能回代，问题在秩。行列式是 −16，非零说明三列全部独立。","将第一组系数代回第二行，只得到 −2，没有得到目标的 −8。"],"paper":0,"source":"三（1）"},{"step":2,"pre":2,"preStep":1,"next":39,"topic":"检查最大阶的顺序主子式","fixes":["只要求对角元为正不够。比如 c=1 时整个行列式为 −7。","c=8 时最后一个顺序主子式为 0。正定要求严格为正，不能含端点。","","取 c=5 即可反驳。按首行展开，行列式为 2(5c−4)−9c，此时为 −3。"],"paper":0,"source":"三（2）"},{"step":2,"pre":6,"preStep":1,"next":16,"topic":"凑出的因子必须是 A−E","fixes":["该式乘 A 等于 E，求出的是 A 自己的逆。题目要撤销的是 A−E。","乘回 A−E 得 A²−3A+2E，代入题设后变成 6E−4A，不等于单位阵。","","符号不能随意翻转。乘回去并代入题设，得到 2A−3E，而不是 E。"],"paper":0,"source":"四（1）"},{"step":3,"pre":9,"preStep":2,"next":27,"topic":"先用 A 消掉所有齐次解","fixes":["","导出组有两支独立非零解，不可能有可逆系数矩阵。","β 满足 Aβ=b 且 b 非零。令 β 为零会直接违背题设。","基础解系保证独立，不保证垂直。比如取两个正交单位向量后，第一个与两者之差仍不正交。"],"paper":0,"source":"四（2）"},{"step":2,"pre":8,"preStep":1,"next":23,"topic":"检验零向量和线性组合封闭性","fixes":["所有分量取 0，得到 0=6×0，等式成立，零向量就在集合内。","","有约束也能成子空间，比如过原点的直线。关键在约束是否对线性组合保持。","非空不是充分条件。只含一个非零向量的集合非空，却不含零向量。"],"paper":0,"source":"四（3）"},{"step":1,"pre":12,"preStep":3,"next":30,"topic":"拆开每一个为零的因子","fixes":["a=−1 时两个因子都不为零。不能把一般二次方程的两根想成必定相反。","","除了 a−1，另一个因子 5a+4 也能为零。不要直接除掉这个因子。","5a+4=0 时移项要变号。代入正的 4/5，行列式为 −1.6，仍然可逆。"],"paper":0,"source":"五"},{"step":2,"pre":15,"preStep":3,"next":38,"topic":"先查迹，再按目标顺序排特征向量","fixes":["参数正确，但 (1,0,0) 对应 2。第一列要对应 1，它应当放在第二列。","向量方向看起来合适，但 a=5 时原矩阵的迹为 10，与目标的 8 不同。","a=1 时矩阵的迹是 6，目标系数之和却是 8。先用迹筛掉这个选项。",""],"paper":0,"source":"六"}];
// v3 uses existing question IDs. No local profile, account or external data is needed.
function routeChain(q){
 const out=[q]
 while(!out.at(-1).num&&out.length<5)out.push(allQ[rec3(out.at(-1)).next-1])
 return out
}
function pathMap(){
 return '<div class="quizpage">'+link('train','刷题训练','NotebookPen')+subhead('从基础题到历年题','选一条路线，从左到右练。最后一题均改编自 2020 年 A 卷。你也可以跳过熟悉的部分。',link('walk','从行变换开始','Footprints','soft'))+
 chapters.map(([name],i)=>'<details class="paper lanes" '+(!i?'open':'')+'><summary>第'+num[i]+'章　'+name+'</summary>'+
 chapter(i).map(l=>'<section class="lane">'+link('lesson/'+l.id,l.title,'BookOpen')+bank.filter(q=>q.l===l.id).map(q=>'<div><p>'+rec3(q).topic+'</p><div class="routechips">'+routeChain(q).map((x,k)=>link('quick/'+(x.id+1),x.num?'原卷 '+x.num:'基础 '+(x.id+1),state.records[x.id]?.ok?'CircleCheck':null,'chip3 '+(x.num?'examchip':''))).join('<span aria-hidden="true">›</span>')+'</div></div>').join('')+'</section>').join('')+'</details>').join('')+
 '<p class="quiet3">圆形对勾表示最近一次作答正确。基础练习只借鉴卷中用到的方法，不是原卷原题。路线按知识衔接安排，不代表考试概率。</p></div>'
}
const signpost=(topic,route)=>link(route,topic,'BookOpen','text')
const tabPath=(id,t=0)=>'lesson/'+id+'/'+t
const label3=q=>q.num?'2020 A 卷 · '+q.num:'基础题 '+(q.id+1)
const rec3=q=>guideData[q.id]
let drill=null
const drills=()=>state.focusSets||(state.focusSets={})
const inlineSets=()=>state.lessons3||(state.lessons3={})
function getMode(){
 return $('#inlinequiz')?'inline':$('#quickquiz')?'quick':'batch'
}
function getSession(mode=getMode()){
 return mode==='inline'?localQuiz:mode==='quick'?drill:state.session
}
function walkthrough(mode=0){
 const options=['倍加','交换','倍乘']
 const [op,first,second,det,tip,detail]=[
   ['R₂ ← R₂ − 2R₁',[1,2],[0,5],5,'倍加不改行列式','第一行保留。第二行的两格都减去对应位置的两倍：2 − 2 × 1 = 0，9 − 2 × 2 = 5。原来的 2 正好被消掉了。'],
   ['R₁ ↔ R₂',[2,9],[1,2],-5,'交换两行，行列式变号','两行完整地对调，数字本身没有被乘或被减。原来主对角线的两个数换到了另一条对角线上。'],
   ['R₂ ← 2R₂',[1,2],[4,18],10,'一行乘 2，行列式也乘 2','只把第二行本身乘 2。第二行两格从 2、9 变成 4、18。第一行不变。']
 ][mode]
 const mat=(a,b)=>'<div class="miniDet"><div>'+a.map(v=>'<i>'+v+'</i>').join('')+'</div><div>'+b.map(v=>'<i>'+v+'</i>').join('')+'</div></div>'
 return '<article class="walk"><div class="sectionhead">'+link('home','考前冲刺','Map')+link('paths','逐题导航','Route')+'</div>'+
 '<div class="pagehead"><div><h1>先把左下角变成 0</h1><p>横着一排就是一行。R₁ 指第一行，R₂ 指第二行，符号 ← 表示用右边的计算结果替换左边。</p></div></div>'+
 '<section class="paper pad"><div class="sectionhead"><h2>同一张数表，三种操作</h2><span class="small">第 1 步 / 3</span></div><p class="walknote">竖线表示算行列式：左上 × 右下 − 右上 × 左下。</p><div class="tabs walktab">'+options.map((t,i)=>button('op3',t,null,i===mode?'active':'',i)).join('')+'</div>'+
 '<div class="example3" aria-live="polite"><div class="matrix3"><div><span>原来的数表</span>'+mat([1,2],[2,9])+'<p>1 × 9 − 2 × 2 = <b>5</b></p></div><strong>'+op+'</strong><div><span>操作后</span>'+mat(first,second)+'<p>'+first[0]+' × '+second[1]+' − '+first[1]+' × '+second[0]+' = <b>'+det+'</b></p></div></div>'+
 '<h3>'+tip+'</h3><p>'+detail+'</p></div><div class="callout tip"><b>怎么判断用哪条规则？</b>看被替换那一行。它还保留自己，只是借了另一行的倍数，就是倍加。若只是把自己放大，则是倍乘。交换是两行互换位置。</div>'+
 '<div class="under">'+signpost('先补二阶计算','lesson/0/step3')+link('quick/3','第 2 步 · 自己试一次','NotebookPen','btn')+'</div></section></article>'
}
function singleQuestion(id){
 const q=allQ[id]
 drill=drills()[id]||(drills()[id]={name:label3(q),ids:[id],answers:[],pos:0})
 save()
 let desc=id===2?'第 2 步 · 用不同的数字试一遍。先辨认行变换的类型。':id===46?'第 3 步 · 先试着把各列加到第一列，再用刚学的行变换制造零。':
 q.num?'按 2019–20 学年第二学期 A 卷题意改编，建议先在纸上写步骤。':'一次专练一个考点，不会覆盖正在进行的整组训练。'
 return '<div class="quizpage"><div class="crumb">'+link('home','考前冲刺','Map')+icon('ChevronRight',16)+link('train','刷题训练')+'</div>'+
 subhead(label3(q),desc,id===2||id===46?link('walk','回看行变换','Footprints','soft'):'')+
 '<div id="quickquiz">'+question(drill)+'</div>'+
 (state.session&&state.session.pos<state.session.ids.length?'<div class="under">'+link('quiz','返回之前的整组训练','ListChecks')+'</div>':'')+'</div>'
}
function target3(q){
 const next=allQ[rec3(q).next-1]
 return link('quick/'+(next.id+1),(next.num&&!q.num?'迁移到':'关联练习 · ')+label3(next),'NotebookPen','soft')
}
function support3(q,answer,mode){
 const meta=rec3(q),correct=q.correct===answer
 if(correct){
  return '<div class="rec3"><span class="small">下一步：'+rec3(allQ[meta.next-1]).topic+'</span>'+target3(q)+'</div>'
 }
 let url='repair/'+(q.id+1)+'/'+answer+'/'+mode
 return '<div class="wronghint"><strong>你选了 '+letters[answer]+' · '+meta.topic+'</strong><p>'+meta.fixes[answer]+'</p></div><div class="tools3">'+link(url,'看易错步骤','BookOpen','soft')+link(url+'/pre','补先修','Layers','text')+button('redo3','马上重练','RotateCcw','text',q.id)+'</div>'
}
function wrongTrace(q){
 const r=state.records[q.id],a=r?.lastWrong
 if(!Number.isInteger(a)||!rec3(q).fixes[a])return ''
 return '<div class="wronghint"><strong>上次错选 '+letters[a]+'</strong>　'+rich(q.opts[a])+'<p>'+rec3(q).fixes[a]+'</p>'+signpost('查看对应步骤','repair/'+(q.id+1)+'/'+a+'/wrong')+'</div>'
}
function diagnosis(q,answer,mode,pre){
 const meta=rec3(q), index=pre?meta.pre:q.l, target=pre?meta.preStep:meta.step
 const lesson=lessons[index],path='repair/'+(q.id+1)+'/'+answer+'/'+mode
 const seq=lesson.steps.map((s,i)=>'<li class="'+(i===target-1?'markstep':'')+'"><b>'+(i+1)+'</b><div>'+(i===target-1?'<strong>重点看这一步</strong><br>':'')+rich(s)+'</div></li>').join('')
 const str=pre?'先修 · '+lesson.title:'易错步骤 · '+meta.topic
 const back=mode==='inline'?tabPath(q.l,2):mode==='batch'?'quiz':mode==='wrong'?'mistakes':'quick/'+(q.id+1)
 return '<article class="quizpage repair">'+link(back,'返回原练习','NotebookPen')+
 '<div class="pagehead"><div><h1>'+str+'</h1><p>'+label3(q)+' · 原选项 '+letters[answer]+'：'+rich(q.opts[answer])+'</p></div></div><div class="paper pad prose">'+
 '<div class="wronghint">'+meta.fixes[answer]+'</div><div class="tools3">'+link(path,'对应步骤',null,!pre?'btn':'soft')+link(path+'/pre','先修知识',null,pre?'btn':'soft')+'</div>'+
 '<h2>'+lesson.title+'</h2><p>'+rich(lesson.intro)+'</p><div class="formula">'+math(lesson.formula)+'</div>'+
 '<h3>用一个例子说明</h3><p>'+rich(lesson.example)+'</p><ol class="focussteps">'+seq+'</ol>'+
 '<div class="callout tip">'+rich(lesson.tip)+'</div><div class="tools3">'+link('lesson/'+index+'/step'+target+'/'+(q.id+1)+'/'+answer+'/'+mode,'定位到课文第 '+target+' 步','BookOpen')+
 ([1,4].includes(index)?link('walk','动手换一行','Footprints'):'')+'</div></div>'+
 '<section class="paper pad backquestion"><h2>再看原题</h2><p>'+rich(q.stem)+'</p><div class="tools3">'+button('return3','重做这道题','RotateCcw','btn',[q.id,mode].join(','))+target3(q)+'</div>'+evidence3(q)+'</section></article>'
}
function evidence3(q){
 const idx=q.num?0:rec3(q).paper
 const row=traceData[idx]
 return '<div class="original3"><b>'+(q.num?'真题出处':'同类考法')+'</b><br>'+row[1]+' · '+(q.num?q.num:rec3(q).source)+'　'+button('trace','查看卷源','FileText','text',idx)+'<br><small>'+(q.num?'题面改为自测形式，题号沿用原卷。':'本题为基础练习，并非原卷原题。')+' 历史出现频次不代表考试概率。</small></div>'
}
function quickFinish(s){
 const q=allQ[s.ids[0]],ok=s.answers[0]===q.correct
 return '<section class="paper pad"><h2>'+(ok?'本题已答对':'回顾刚才的选择')+'</h2><p class="question">'+rich(q.stem)+'</p>'+support3(q,s.answers[0],'quick')+'<p class="answer3">'+rich(q.why)+'</p>'+evidence3(q)+'<div class="under">'+button('restart','再试一次','RotateCcw','soft')+link('home','回冲刺路线','Map')+'</div></section>'
}
function repeat3(id,mode){
 const q=allQ[id]
 let s=mode==='inline'?inlineSets()[q.l]:mode==='batch'?state.session:drills()[id]
 if(mode==='wrong'||!s||s.ids[s.pos]!==id){
  s=drills()[id]={name:label3(q),ids:[id],answers:[],pos:0};mode='quick'
 }else{s.answers.splice(s.pos)}
 portable6.mark(s)
 save()
 const to=mode==='inline'?tabPath(q.l,2):mode==='batch'?'quiz':'quick/'+(id+1)
 go(to)
}
function move3(el,scroll=true){
 if(!el)return
 if(!el.matches('a,button,input,[tabindex]'))el.tabIndex=-1
 el.focus({preventScroll:true})
 if(scroll)el.scrollIntoView({block:'nearest'})
}
function routeFocus(keep){
 if(keep)return
 const path=location.hash.slice(1).split('/')
 if(path[0]==='lesson'&&/^step[123]$/.test(path[2])){
  const target=document.querySelectorAll('.steps>div')[+path[2].slice(4)-1]
  if(target){target.classList.add('marked3');move3(target);target.scrollIntoView({block:'center'});return}
 }
 if(!location.hash||path[0]==='home')return
 const f=$('.quiz .feedback')
 if(f){move3(f);f.scrollIntoView({block:'start'});return}
 move3($('.quiz .question')||$('main h1'),false)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(!b)return
 const v=b.dataset.val
 switch(b.dataset.do){
 case 'op3':
  $('#main').innerHTML=walkthrough(+v)
  move3($('.walktab .active'),false);break
 case 'redo3':repeat3(+v,getMode());break
 case 'return3':{let [id,mode]=v.split(',');repeat3(+id,mode);break}
 }
})


let localQuiz=null,activeLesson=0
function start(which){
 let qs,name
 if(which==='mix'){
  qs=chapters.flatMap((_,c)=>{
   const x=bank.filter(q=>lessons[q.l].c===c)
   return Array.from({length:2},()=>x.splice(Math.floor(Math.random()*x.length),1)[0])
  })
  name='随机热身'
 }else if(which==='paper'){qs=paper;name='2020 年 A 卷拆解'}
 else if(which.startsWith('exam')){qs=[allQ[+which.slice(4)]];name='2020 年 A 卷选练'}
 else if(which==='wrong'){qs=mistakes(!wrongView).filter(q=>filter<0||lessons[q.l].c===filter);name='错题重练'}
 else if(which.startsWith('one')){qs=[allQ[+which.slice(3)]];name='错题重练'}
 else{qs=bank.filter(q=>lessons[q.l].c===+which);name=chapters[+which][0]+'专项练习'}
 if(!qs.length)return
 state.session={ids:qs.map(q=>q.id),pos:0,answers:[],name};portable6.mark(state.session)
 save();go('quiz')
}
function go(path){
 if(location.hash==='#'+path)render()
 else location.hash=path
}
function inlineCard(id){
 localQuiz=inlineSets()[id]||(inlineSets()[id]={lesson:id,ids:[id*2,id*2+1],pos:0,answers:[]});save()
 return question(localQuiz,true)
}
function question(s,inline=false){
 const n=s.ids.length,i=s.pos
 if(i===n){
 if(s===drill)return quickFinish(s)
 const hits=s.answers.filter((a,k)=>a===allQ[s.ids[k]].correct).length
 const done=hits===n
 return '<section class="paper pad finish"><div class="prize">'+planet(done?5:0)+'</div><h2>'+(done?(inline?'考点已完成！':'全部答对！'):'本轮练习完成')+'</h2><p>答对 <strong>'+hits+'</strong> / '+n+' 题</p>'+
 (inline?(done?'<p>已记录到学习进度，随时可以回来巩固。</p>':'<p>两题都答对即可点亮这个考点。先回顾解法，再试一次吧。</p>'):'<p>本轮正确率 '+Math.round(hits*100/n)+'%'+(s.name.includes('A 卷')?' · 选择结果仅用于自测，不折算成卷面分。':'')+'</p>')+
 '<div class="actions">'+(inline?button('restart','重新练习','RotateCcw','soft')+(done?(s.lesson===19?link('home','回冲刺路线','Map','btn'):link('lesson/'+(s.lesson+1),'下一考点','BookOpen','btn')):button('tab','回看讲解','BookOpen','btn',0)):
 link('train','选择其他练习','NotebookPen','soft')+button('restart','再来一轮','RotateCcw') )+'</div></section><h2 class="blocktitle">本轮回顾</h2>'+s.ids.map((id,k)=>{
 const q=allQ[id],a=s.answers[k],ok=q.correct===a
 return '<details class="paper review"><summary>'+icon(ok?'CircleCheck':'CircleX',19)+'第 '+(k+1)+' 题　'+lessons[q.l].title+'　'+(ok?'答对':'答错')+'</summary><p>'+rich(q.stem)+'</p><p>你的答案：'+rich(q.opts[a])+'　正确答案：'+rich(q.opts[q.correct])+'</p><p>'+rich(q.why)+'</p>'+(ok?target3(q):support3(q,a,'quick'))+([53,54].includes(q.id)?examButton(q.id+1):'')+'</details>'
 }).join('')
 }
 const q=allQ[s.ids[i]],answer=s.answers[i],answered=answer!==undefined,ok=answer===q.correct
 return '<section class="paper quiz pad"><div class="sectionhead"><span class="small">'+(q.num?'原卷第'+q.num+' 题 · '+q.points+' 分':lessons[q.l].title)+'</span><div class="quizMeter">'+comboMeter()+'<b>'+(i+1)+' / '+n+'</b></div></div>'+progress(100*(i+(answered?1:0))/n)+
 '<p class="small rubric">默认在实数域，矩阵尺寸相容。</p><div class="question">'+rich(q.stem)+'</div><div class="options">'+q.opts.map((o,j)=>{
  const cls=answered?j===q.correct?'correct':j===answer?'incorrect':'':''
  return '<button class="option '+cls+'" data-do="answer" data-val="'+j+'" '+(answered?'disabled':'')+'><b>'+letters[j]+'</b><span>'+rich(o)+'</span>'+(cls?icon(cls==='correct'?'CircleCheck':'CircleX',20):'')+'</button>'
 }).join('')+'</div>'+
 (answered?'<div class="feedback '+(ok?'yes':'no')+'" role="status"><b>'+icon(ok?'CircleCheck':'CircleX')+(ok?'答对了！':'正确答案是 '+letters[q.correct]+(state.records[q.id]?.ok?'，这道题已在其他练习中攻克':'，已记入错题本'))+'</b>'+(ok?'':support3(q,answer,inline?'inline':s===drill?'quick':'batch'))+'<p>'+rich(q.why)+'</p>'+([53,54].includes(q.id)?examButton(q.id+1):'')+(ok?support3(q,answer,inline?'inline':s===drill?'quick':'batch'):'')+'<details class="clinical"><summary>查看关联真题出处</summary>'+evidence3(q)+'</details></div>':'')+
 '<div class="under always">'+(inline?button('tab','回看图解','BookOpen','text',0):button('hint','考点提示','Lightbulb','text',q.l))+(answered?s===drill?button('quickNext','再来一题','Zap'):button('next',i===n-1?'查看结果':'下一题',null):'<span class="muted small">选一个答案立即查看解析</span>')+'</div></section>'
}
function quizPage(){
 let s=state.session
 if(!s)return train()
 return '<div class="quizpage">'+subhead(s.name,s.name.includes('A 卷')?'2019–20 学年第二学期 · 原卷题意改编，建议先独立写出理由或计算步骤。':'即时反馈 · 每次作答都会计入学习记录',link('train','返回训练','NotebookPen','soft'))+'<div id="batch">'+question(s)+'</div></div>'
}
function updateQuiz(){
 const inline=!!$('#inlinequiz')
 const s=getSession()
 const target=inline?$('#inlinequiz'):$('#quickquiz')||$('#batch')
 target.innerHTML=question(s,inline)
 header(inline?'home':'train')

}
function answer(a){
 let inline=!!$('#inlinequiz'),s=getSession()
 if(!s||s.answers[s.pos]!==undefined)return
 let id=s.ids[s.pos],q=allQ[id],ok=q.correct===a
 s.answers[s.pos]=a
 recordChoice(id,a,s)
 if(inline&&s.answers.length===s.ids.length&&s.answers.every((v,i)=>v===allQ[s.ids[i]].correct)&&!state.done.includes(s.lesson)){
  state.done.push(s.lesson)
  showChapterStatus(lessons[s.lesson].c)
  const cur=$('.lessonrow.current')
  if(cur){cur.classList.add('done');cur.querySelector('svg').outerHTML=icon('CircleCheck',17)}
 }
 save(true)
 updateQuiz()
 let f=$('.feedback')
 if(f){move3(f,false);if(f.getBoundingClientRect().bottom>innerHeight-70)f.scrollIntoView({block:'center',behavior:motionOK()?'smooth':'instant'})}
}
function show(title,body){
 const p=$('#pop')
 p.innerHTML='<div class="modalhead"><h2 id="dialog-title">'+title+'</h2><button aria-label="关闭" data-do="close" class="close">'+icon('X')+'</button></div><div class="modalbody">'+body+'</div>'
 if(!p.open)p.showModal()
 p.scrollTop=0
}
function formulas(){
 show('公式速查','<div style="margin-bottom:14px">'+button('cards','符号翻翻卡','Layers','text')+'</div><label class="search">'+icon('Search',19)+'<input type="search" id="lookup" placeholder="搜索考点，如：行列式、正定、秩" aria-label="搜索考点"></label><div id="matches"></div>')
 find('')
 $('#lookup').addEventListener('input',e=>find(e.target.value))
 $('#lookup').focus()
}
function find(s){
 const matches=lessons.filter(l=>(l.title+l.intro+chapters[l.c][0]+l.tip+l.formula).toLowerCase().includes(s.trim().toLowerCase()))
 $('#matches').innerHTML=matches.map(l=>'<article class="formulaentry">'+link('lesson/'+l.id,'第'+num[l.c]+'章 · '+l.title,'BookOpen')+'<div class="formula">'+math(l.formula)+'</div><p>'+rich(l.tip)+'</p></article>').join('')||'<p class="muted">没有匹配的考点，试试更短的关键词。</p>'
}
function extras(){
 show('补充知识卡','<div class="prose">'+[
  ['排列和项的符号','每个数和它右边更小的数构成一个逆序。把行标先排成自然顺序，再数列标的逆序数 $k$，符号为 $(-1)^k$。例如 1324 只有一对逆序，故为负。'],
  ['克拉默法则','若 $Ax=b$ 中 $A$ 为方阵且 $|A|\\ne0$，用 $b$ 替换 $A$ 第 $i$ 列得到 $A_i$，则 $x_i=|A_i|/|A|$。'],
  ['分块求逆','分块对角阵 $\\operatorname{diag}(A,B)$ 的逆是 $\\operatorname{diag}(A^{-1},B^{-1})$，前提是两个对角块都可逆。一般分块矩阵不能逐块取逆。'],
  ['过渡矩阵','若新基矩阵 $B=AP$，其中 $A$ 为旧基矩阵，则 $P=A^{-1}B$。坐标满足 $x_{旧}=P x_{新}$。例如新基是旧基的 2 倍，同一个向量的新坐标就是旧坐标的一半。'],
  ['相似和合同','相似为 $B=P^{-1}AP$，合同为 $B=P^TAP$，两者都要求 $P$ 可逆。若 $P$ 正交，则 $P^{-1}=P^T$，二者同时成立。']
 ].map(([t,b])=>'<h3>'+t+'</h3><p>'+rich(b.replace('x_{旧}','x_{\\rm old}').replace('x_{新}','x_{\\rm new}'))+'</p>').join('')+'</div>')
}
function render(keep=false){
 Nova.stop()
 stopPlayback()
 const [page,raw]=location.hash.slice(1).split('/'),x=Number(raw)||0
 const isValid=Number.isInteger(x)&&x>=0
 if($('#pop').open)$('#pop').close()
 let key=page,content
 if(page==='rush'){key='home';content=sprint.rushPage(isValid?x:0)}
 else if(page==='recap'){key='home';content=sprint.recap()}
 else if(page==='library'){key='home';content=sprint.library()}
 else if(page==='recall'){key='home';content=sprint.recall()}
 else if(page==='lesson'){
  key='home';activeLesson=isValid&&x<lessons.length?x:0
  if(!keep)tab=Number(location.hash.split('/')[2])||0
  if(![0,1,2].includes(tab))tab=0
  content=lessonPage(activeLesson)
  const parts=location.hash.split('/')
  if(/^step[123]$/.test(parts[2])&&/^\d+$/.test(parts[3])){
   const rid=+parts[3]-1,j=+parts[4],m=parts[5]
   if(allQ[rid]&&Number.isInteger(j)&&guideData[rid].fixes[j]&&['inline','batch','quick','wrong'].includes(m))content='<div class="hintback">'+link('repair/'+(rid+1)+'/'+j+'/'+m,'返回错因讲解','BookOpen')+button('return3','重做原题','RotateCcw','soft',rid+','+m)+'</div>'+content
  }
 }else if(page==='paths'){key='train';content=pathMap()}
 else if(page==='walk'){key='home';content=walkthrough()}
 else if(page==='quick'&&isValid&&x>0&&allQ[x-1]){key='train';content=singleQuestion(x-1)}
 else if(page==='repair'&&isValid&&x>0&&allQ[x-1]){
  const parts=location.hash.split('/'),j=Number(parts[2]),m=parts[3]
  key='train'
  content=Number.isInteger(j)&&guideData[x-1].fixes[j]&&['inline','batch','quick','wrong'].includes(m)?diagnosis(allQ[x-1],j,m,parts[4]==='pre'):train()
 }else if(page==='report')content=report()
 else if(page==='labs')content=labPage(isValid&&x<labs.length?x:0)
 else if(page==='train')content=train()
 else if(page==='mistakes')content=wrongPage()
 else if(page==='quiz'){key='train';content=quizPage()}
 else{key='home';content=home()}
 document.body.dataset.page=page||'home'
 header(key)
 $('#main').innerHTML=content
 if($('#chart'))updateLab()
 document.title='线代星球 · '+(page==='lesson'?lessons[activeLesson].title:page==='library'?'完整课程':page==='recall'?'考前速记':views.find(v=>v[0]===key)[1])
 const backHint=$('.hintback'),mark=location.hash.split('/')[2]
 if(backHint&&/^step[123]$/.test(mark)){
   const row=document.querySelectorAll('.steps>div')[+mark.slice(4)-1]
   if(row)row.after(backHint)
 }
 if(!keep)window.scrollTo(0,0)
 routeFocus(keep)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]')
 if(e.target.closest('a:not([download])')&&$('#pop').open)$('#pop').close()
 if(e.target===$('#pop')){
  const r=e.target.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
 }
 if(!btn)return
 const act=btn.dataset.do,v=btn.dataset.val,n=Number(v)
 switch(act){
 case 'tab':go(tabPath(activeLesson,n));break
 case 'start':start(v);break
 case 'answer':answer(n);break
 case 'next':case 'restart':{
  const inline=!!$('#inlinequiz'),s=getSession()
  if(act==='next')s.pos++
  else{s.pos=0;s.answers=[]}
  portable6.mark(s);save();updateQuiz();window.scrollTo(0,0);move3($(".quiz .question")||$(".finish h2")||$("#main h2"));break
 }
 case 'wrongView':wrongView=n;render(true);break
 case 'filter':filter=n;render(true);break
 case 'close':$('#pop').close();break
 case 'formulas':formulas();break
 case 'more':extras();break
 case 'hint':{
   const l=lessons[n]
   show(l.title,'<div class="prose"><p>'+rich(l.intro)+'</p><div class="formula">'+math(l.formula)+'</div><p>'+rich(l.tip)+'</p>'+link('lesson/'+l.id,'查看讲解','BookOpen')+'</div>');break
 }
 case 'profile':profile();break
 case 'askReset':show('清空本网站在此浏览器的学习记录？','<p>只清空本网站的本地进度，不删除已导出的备份或其他版本的记录。若未导出，清空后无法撤销。</p><div class="under">'+button('close','取消',null,'soft')+button('reset','确认清空',null,'btn')+'</div>');break
 case 'reset':state={done:[],records:{},days:[],last:0,sort:0,session:null};save();localQuiz=null;drill=null;filter=-1;wrongView=0;$('#pop').close();go('home');notify('已清空本站在本浏览器的学习记录');break
 case 'preset':lv=v.split(',').map(Number);updateLab();break
 case 'resetLab':lv=[...labs[labID][3]];updateLab();break
 case 'swap':lv=[...lv.slice(2),...lv.slice(0,2)];updateLab();break
 case 'cell':lv=[...v.split(',').map(Number),lv[2]];updateLab();break
 case 'step':lv[0]=Math.min(3,Math.max(0,lv[0]+n));updateLab();break
 }
})
