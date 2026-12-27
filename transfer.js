// Manual local progress transfer. Never enumerate storage, files, other profiles or remote devices.
const portable6=(()=>{
 const TYPE='orbit-study-progress', COURSE='linear-algebra:20:55:option-order-2'
 const CAP=2*1024*1024
 let staged=null,reading=0
 const owns=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)
 const list=o=>Object.entries(o)
 const clone=o=>JSON.parse(JSON.stringify(o))
 const asText=v=>JSON.stringify(v)
 const integer=(v,lo,hi)=>Number.isSafeInteger(v)&&v>=lo&&v<=hi
 const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.getPrototypeOf(o)===Object.prototype
 const validTime=n=>integer(n,1,8640000000000000)
 const allowedNames=['随机热身','2020 年 A 卷拆解','2020 年 A 卷选练','错题重练',...chapters.map(c=>c[0]+'专项练习')]
 const idKey=(a,len)=>typeof a==='string'&&integer(+a,0,len-1)&&String(+a)===a
 const validChoice=(i,a)=>integer(a,0,allQ[i].opts.length-1)
 const require6=(c,msg='文件格式、题号或记录不一致。请选择线代星球的进度备份。')=>{if(!c)throw new Error(msg)}
 function shape(obj,req,opt=[]){
  require6(plain(obj)&&req.every(k=>owns(obj,k))&&Object.keys(obj).every(k=>req.includes(k)||opt.includes(k)))
 }
 function day6(s){
  if(typeof s!=='string'||!/^\d{4}-\d{1,2}-\d{1,2}$/.test(s))return false
  const [a,b,c]=s.split('-').map(Number),d=new Date(Date.UTC(a,b-1,c))
  return a>=1900&&[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()].join('-')===s
 }
 function checkRow(r,id){
  shape(r,['total','right','missed','ok'],['lastWrong'])
  require6(integer(r.total,1,10000000)&&integer(r.right,0,r.total)&&integer(r.missed,0,r.total)&&r.total===r.right+r.missed)
  require6(typeof r.ok==='boolean'&&(r.ok?r.right>0:r.missed>0))
  require6(r.missed>0?validChoice(id,r.lastWrong)&&r.lastWrong!==allQ[id].correct:!owns(r,'lastWrong'))
 }
 function checkSheet(s,key,kind,records){
  const req=['ids','answers','pos',kind==='inline'?'lesson':'name']
  shape(s,req,['edit'])
  require6(!owns(s,'edit')||validTime(s.edit))
  const ids=s.ids,answers=s.answers
  require6(Array.isArray(ids)&&ids.length>=1&&ids.length<=55&&new Set(ids).size===ids.length&&ids.every(i=>integer(i,0,54)))
  require6(integer(s.pos,0,ids.length)&&Array.isArray(answers)&&answers.length>=s.pos&&answers.length<=Math.min(ids.length,s.pos+1))
  if(kind==='inline')require6(s.lesson===key&&ids.length===2&&ids[0]===key*2&&ids[1]===key*2+1)
  if(kind==='quick')require6(ids.length===1&&ids[0]===key&&s.name===label3(allQ[key]))
  if(kind==='batch'){
   require6(allowedNames.includes(s.name))
   if(s.name===allowedNames[0])require6(ids.length===10&&ids.every(i=>i<40)&&chapters.every((_,c)=>ids.filter(i=>lessons[allQ[i].l].c===c).length===2))
   if(s.name===allowedNames[1])require6(ids.length===15&&ids.every((i,j)=>i===40+j))
   if(s.name===allowedNames[2])require6(ids.length===1&&ids[0]>=40)
   if(s.name===allowedNames[3])require6(ids.every(i=>records[i]?.missed>0))
   if(allowedNames.indexOf(s.name)>=4){
    const expected=bank.filter(q=>lessons[q.l].c===allowedNames.indexOf(s.name)-4).map(q=>q.id)
    require6(asText(ids)===asText(expected))
   }
  }
  for(let j=0;j<answers.length;j++){
   const a=answers[j],i=ids[j]
   require6(validChoice(i,a)&&records[i]&&(a===allQ[i].correct?records[i].right:records[i].missed)>0)
  }
 }
 function reduceHistory(base,log){
  const records=clone(base)
  for(const [uid,qid,answer] of log){
   const r=records[qid]||(records[qid]={total:0,right:0,missed:0,ok:false})
   r.total++;r.ok=answer===allQ[qid].correct
   if(r.ok)r.right++;else{r.missed++;r.lastWrong=answer}
  }
  return records
 }
 function ordered(log){
  return log.slice().sort((a,b)=>a[3]-b[3]||(a[0]<b[0]?-1:a[0]>b[0]?1:0))
 }
 function checkState(s,legacy=false){
  const req=['done','records','days','last','sort','session']
  shape(s,req,legacy?['focusSets','lessons3']:['focusSets','lessons3','log6','base5'])
  require6(integer(s.last,0,19)&&integer(s.sort,0,1))
  require6(Array.isArray(s.done)&&s.done.length<=20&&s.done.every(i=>integer(i,0,19))&&new Set(s.done).size===s.done.length)
  require6(Array.isArray(s.days)&&s.days.length<=50000&&s.days.every(day6)&&s.days.length===new Set(s.days).size)
  require6(plain(s.records))
  for(const [id,row] of list(s.records)){require6(idKey(id,55));checkRow(row,+id)}
  if(legacy){s.base5=clone(s.records);s.log6=[]}
  if(!owns(s,'base5'))s.base5={}
  if(!owns(s,'log6'))s.log6=[]
  require6(plain(s.base5)&&Array.isArray(s.log6))
  for(const [id,row] of list(s.base5)){require6(idKey(id,55));checkRow(row,+id)}
  const seen=new Set()
  for(const e of s.log6){
   require6(Array.isArray(e)&&e.length===4&&typeof e[0]==='string'&&/^[0-9a-f]{32}$/.test(e[0])&&!seen.has(e[0]))
   require6(integer(e[1],0,54)&&validChoice(e[1],e[2])&&validTime(e[3]))
   seen.add(e[0])
  }
  s.log6=ordered(s.log6)
  const recomputed=reduceHistory(s.base5,s.log6)
  require6(Object.keys(recomputed).length===Object.keys(s.records).length)
  for(const [id,r] of list(recomputed)){
   const cmp=s.records[id]
   require6(cmp&&['right','total','missed','ok','lastWrong'].every(f=>r[f]===cmp[f]))
  }
  s.records=recomputed
  const n=Object.values(recomputed).reduce((total,r)=>total+r.total,0)
  require6((n>0)===(s.days.length>0)&&s.days.length<=n)
  require6(s.done.every(i=>s.records[2*i]?.right>0&&s.records[2*i+1]?.right>0))
  if(s.session!==null)checkSheet(s.session,-1,'batch',s.records)
  for(const [k,limit,kind] of [['focusSets',55,'quick'],['lessons3',20,'inline']]){
   if(!owns(s,k))s[k]={}
   require6(plain(s[k]))
   for(const [id,sheet] of list(s[k])){require6(idKey(id,limit));checkSheet(sheet,+id,kind,s.records)}
  }
  return s
 }
 function merge6(a,b){
  const c=clone(a)
  for(const [i,r] of list(b.base5)){
   const old=c.base5[i]
   if(!old)c.base5[i]=r
   else{
    const later=old.total>=r.total?old:r,earlier=later===old?r:old
    const sameResult=old.ok===r.ok&&old.lastWrong===r.lastWrong
    require6(later.right>=earlier.right&&later.missed>=earlier.missed&&
     (later.total!==earlier.total||sameResult)&&
     (later.missed!==earlier.missed||later.lastWrong===earlier.lastWrong)&&
     (later.total===earlier.total||(later.ok?later.right>earlier.right:later.missed>earlier.missed)),
     '两份 v5 汇总记录有冲突，无法判断先后。本次未合并；请选同一份 v5 学习历史的最新备份。')
    c.base5[i]=later
   }
  }
  const unique=new Map()
  for(const e of a.log6.concat(b.log6)){
   if(unique.has(e[0]))require6(asText(unique.get(e[0]))===asText(e),'备份中的作答编号发生冲突，未合并。')
   unique.set(e[0],e)
  }
  c.log6=ordered([...unique.values()])
  c.records=reduceHistory(c.base5,c.log6)
  c.done=[...new Set([...a.done,...b.done])]
  c.days=[...new Set([...a.days,...b.days])]
  if(!a.days.length&&!a.session&&a.last===0){c.last=b.last;c.sort=b.sort}
  // Snapshot positions are not attempts. Do not concatenate or count their answer arrays.
  const latest=(x,y)=>!x?y:!y?x:(y.edit||0)>(x.edit||0)?y:x
  c.session=latest(a.session,b.session)
  for(const k of ['focusSets','lessons3']){
   for(const [id,sheet] of list(b[k]))c[k][id]=latest(a[k][id],sheet)
  }
  return checkState(c)
 }
 function mark(s){
  const lastEvent=state.log6?.at(-1)?.[3]||0
  s.edit=Math.max(Date.now(),lastEvent,(s.edit||0)+1)
 }
 function logAttempt(question,choice,sheet){
  const uid=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')
  const log=state.log6||(state.log6=[])
  const when=Math.max(Date.now(),(log.at(-1)?.[3]||0)+1)
  log.push([uid,question,choice,when])
  mark(sheet)
 }
 function stats6(s){
  const rows=Object.values(s.records)
  return [s.done.length,rows.length,rows.reduce((n,r)=>n+r.total,0),rows.filter(r=>r.missed&&!r.ok).length,rows.filter(r=>r.missed&&r.ok).length,s.days.length]
 }
 function download(s,version){
  checkState(clone(s),version===5)
  const pack={format:TYPE,schema:1,course:COURSE,edition:version,exportedAt:new Date().toISOString(),progress:s}
  const blob=new Blob([asText(pack)],{type:'application/json'})
  require6(blob.size<=CAP,'这份数据超过 2 MiB，未生成不可重导的备份。请保留当前浏览器记录。')
  const url=URL.createObjectURL(blob)
  const a=document.createElement('a')
  a.href=url;a.download='线代星球-v'+version+'-学习备份-'+pack.exportedAt.slice(0,19).replace(/[T:]/g,'-')+'.json'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
  notify('已请求下载，请检查浏览器下载列表')
 }
 function entry(){
  return '<div class="portActions">'+button('backup6','备份与迁移','Download','soft')+'<span>换设备前先导出</span></div>'
 }
 const dismiss=()=>{staged=null;reading++}
 function menu6(message=''){
  dismiss()
  show('备份与迁移','<section class="port6"><p class="portLead">从旧离线版迁移：在旧版点头像导出进度，再在这里选择 JSON 文件。确认前只预览，不上传。</p>'+
    (message?'<p class="portErr" role="alert">'+message+'</p>':'')+
    '<h3>1　保存一份备份</h3><p>包含错题、已攻克、完成的考点、答题记录和练习位置。文件为明文 JSON，请自己保管。</p>'+
    button('export6','导出当前进度','Download','btn')+
    '<h3>2　在目标设备合并</h3><p>选择本站或旧离线终版导出的 JSON。先预览变化，确认前不会修改任何学习记录。重复导入不会增加同一次作答。</p>'+
    '<label class="file6">选择备份文件<input type="file" id="import6" accept=".json,application/json" aria-label="选择备份文件"></label><p id="fileStatus6" role="status"></p>'+
    '<details><summary>支持范围和合并规则</summary><p>接收本网站及旧离线终版生成的标准备份（v6 格式，以及由旧离线终版导出的 v5 快照），最大 2 MiB。HTML、截图、未封装的数据以及 v1–v4 不适用。</p><p>v6 按作答编号去重，同一道题以最近作答决定待巩固或已攻克。新旧设备时钟要尽量准确。考点和日期取并集。同类练习位置取较新的，不拼接两轮。</p><p>v5 没有逐次时间，只支持同一份旧历史，作为 v6 之前的基线。相关题目已有 v6 作答时以 v6 的最近结果为准。v5 出现无法判别的冲突时停止合并。</p></details>'+
    '<div class="under">'+button('profile','返回学习记录',null,'text')+'</div></section>')
 }
 function asBackup(o){
  shape(o,['format','schema','course','edition','exportedAt','progress'])
  require6(o.format===TYPE&&o.course===COURSE&&o.schema===1&&(o.edition===5||o.edition===6),'版本或题库不匹配。请选本网站或旧离线终版生成的 v6 或 v5 专用备份。')
  require6(typeof o.exportedAt==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(o.exportedAt)&&Number.isFinite(Date.parse(o.exportedAt))&&new Date(o.exportedAt).toISOString()===o.exportedAt)
  return checkState(o.progress,o.edition===5)
 }
 function readSaved(){
  try{return localStorage.getItem(storeKey)}catch{throw new Error('此浏览器不允许本地保存，未合并。请换可保存的浏览器后再试。')}
 }
 function preview6(raw){
  const pack=JSON.parse(raw),incoming=asBackup(pack),current=checkState(clone(state))
  const base=readSaved()
  require6(base===lastWrite6,'本浏览器的记录有其他改动或尚未保存。请先导出当前进度，再刷新后重试。')
  const combined=merge6(current,incoming)
  require6(new Blob([asText(combined)]).size<=CAP-512,'合并后将超出可备份大小，未合并。请保留两份备份。')
  const unchanged=asText(combined)===asText(current)
  const a=stats6(current),b=stats6(incoming),c=stats6(combined)
  staged={base,prior:asText(state),combined}
  show('核对后再合并','<div class="port6"><p>来源：v'+pack.edition+' · 导出时间 '+new Date(pack.exportedAt).toLocaleString('zh-CN')+'</p>'+
    '<div class="portTable" role="table" aria-label="合并前后比较"><div><b>学习记录</b><b>当前</b><b>文件</b><b>合并后</b></div>'+
    ['已学考点','已练题目','答题次数','待巩固','已攻克','练习天数'].map((label,i)=>'<div><span>'+label+'</span><span>'+a[i]+'</span><span>'+b[i]+'</span><b>'+c[i]+'</b></div>').join('')+'</div>'+
    '<p class="portLead">'+(unchanged?'这些进度已在本机，无需再次合并。':'新增 '+(c[2]-a[2])+' 次作答。相同记录不会重复计入；合并前可取消。')+'</p>'+
    '<p>已学考点和练习日取并集，错题状态看最近作答。同类练习保留较新的位置。'+(pack.edition===5?'v5 仅作为较早的汇总历史，不能用于多份独立旧记录相加。':'')+'</p>'+
    '<div class="under">'+button('backup6',unchanged?'返回':'取消',null,'soft')+(unchanged?'':button('apply6','确认合并','Check','btn'))+'</div></div>')
 }
 async function file6(el){
  staged=null
  const selected=el.files?.[0],seq=++reading
  if(!selected)return
  el.value=''
  try{
   require6(selected.size>0&&selected.size<=CAP,'文件为空或大于 2 MiB，未导入。')
   $('#fileStatus6').textContent='正在校验文件…'
   const text=await selected.text()
   if(seq!==reading||!$('#pop').open||!el.isConnected)return
   preview6(text.replace(/^\uFEFF/,''))
  }catch(e){if(seq===reading)failure(e)}
 }
 function apply6(){
  if(!staged)return
  const proposal=staged
  dismiss()
  require6(asText(state)===proposal.prior&&readSaved()===proposal.base,'预览后学习记录已变化，未写入。请刷新并重新选择。')
  const encoded=asText(proposal.combined)
  try{localStorage.setItem(storeKey,encoded)}catch{throw new Error('浏览器存储空间不足或禁止保存。本次未合并，原记录保留。')}
  lastWrite6=encoded
  state=proposal.combined;dailyId=-1;pickedAnswer=null;localQuiz=null;drill=null;filter=-1;wrongView=0
  $('#pop').close()
  // Refresh the visible view rather than visiting an unrelated lesson.
  render()
  notify('合并完成，可在学习记录和错题本核对')
 }
 function failure(e){
  const known=e instanceof Error&&e.constructor===Error&&/^[\u4e00-\u9fffv]/.test(e.message)&&!/[<>&]/.test(e.message)
  menu6(known?e.message:'备份无效或无法读取，未改动进度。请重新选择。')
 }
 function act(kind){
  try{
   switch(kind){
    case 'backup6':menu6();break
    case 'export6':download(clone(state),6);break
    case 'apply6':apply6();break
   }
  }catch(e){failure(e)}
 }
 document.addEventListener('change',e=>{if(e.target.id==='import6')file6(e.target)})
 document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b&&b.dataset.do.endsWith('6'))act(b.dataset.do)})
 $('#pop').addEventListener('close',dismiss)
 return {entry,mark,logAttempt}
})()


