'use strict';
(() => {
 const $=id=>document.getElementById(id), h=escapeHTML;
 const panels=['overview','watchlist','research'];
 const groupNames={B:'优先观察',C:'等待证据',D:'低优先观察'};
 const logs=[
  ['2026-12-08','移动、招行、华明、美的','补齐分红、回购和经营证据，现行关注区间不变。','CORE-ASSET-REVIEW-2026-12-08.md',['600941','600036','002270','000333']],
  ['2026-12-08','思源电气、东方电气','重算一年回报门槛，继续核交付与现金。','POWER-VALUATION-2026-12-08.md',['002028','600875']],
  ['2026-12-07','紫金矿业、云铝股份、洛阳钼业','将商品情景与估值倍数敏感性分列。','METALS-VALUATION-2026-12-07.md',['601899','000807','603993']],
  ['2026-12-07','沪电股份','重估盈利与退出倍数，回款核验仍保留。','WUS-VALUATION-2026-12-07.md',['002463']],
  ['2026-11-19','腾讯、阿里','统一分部估值及十八个月回报口径。','PLATFORM-VALUATION-2026-11-19.md',['00700','09988']],
  ['2026-11-18','腾讯三季报','分拆现金流、资本投入与估值条件。','TENCENT-Q3-2026-11-18.md',['00700']],
  ['2026-11-11','全池财报与宏观复核','保留报告当日的模型与证据快照。','FULL-REVIEW-2026-11-11.md',[]],
  ['2026-11-01','15只核心：买价证据','归档现金口径、估值推导和剩余条件。','CORE-EVIDENCE-2026-11-01.md',[]],
  ['2026-10-30','季度复核','正式财报、模型调整与披露状态。','QUARTERLY-REVIEW-2026-10-30.md',[]],
  ['2026-10-23','候选排序','保存原候选分组及排序依据。','EXCLUDED-RANKING-2026-10-23.md',[]],
 ];
 const byCode=code=>state.find(x=>x.code===code);
 const codeButton=(x,text=x.name)=>'<button type="button" class="link" data-asset="'+h(x.code)+'">'+h(text)+'</button>';
 const repo='https://github.com/colourschen-bit/A-share-monitor/blob/main/';
 const report=(file,text='查看研究报告')=>'<a href="'+repo+file+'" target="_blank" rel="noopener">'+text+'</a>';
 const nav=()=>panels.includes(location.hash.slice(1))?location.hash.slice(1):'overview';
 const labels={below:'低于关注区',inside:'进入关注区',above:'高于关注区',none:'暂不比较'};
 function marketView(x){
  const v=value(x),p=price(x),date=quoteDate(x.quote),today=chinaToday();
  const valid=!!v&&p!==null&&!!date&&Number.isFinite(Date.parse(date))&&date<=today&&!modelIsDue(x,today)&&x.gate!=='failed';
  const position=!valid?'none':p<v.lo?'below':p>v.hi?'above':'inside';
  const fx=x.market==='HK'?research.hkdCny:1,unit=x.market==='HK'?'HKD':'CNY',digitsFor=digits(x);
  const exec=x.gate==='failed'?['论点失效','alert']:modelIsDue(x,today)?['模型到期','alert']:x.executionHold?['暂不建仓','alert']:!v?['证据待补','alert']:x.gate==='verified'&&x.conditionStatus==='verified'&&x.valuationStatus==='conditional'?['条件已核验','neutral']:['条件待核验','neutral'];
  return {v,p,date,today,position,valid,exec,unit,spot:fmt(p===null?null:x.quote.price,digitsFor),band:v?fmt(v.lo/fx,digitsFor)+'–'+fmt(v.hi/fx,digitsFor):'—'};
 }
 function range(x,m){
  if(!m.valid)return '<span class="no-range">—</span>';
  const {v,p,date,today}=m, span=Math.max(v.hi-v.lo,v.hi*.02),lo=Math.min(v.lo-span*.8,p-span*.2),hi=Math.max(v.hi+span*.8,p+span*.2);
  const point=n=>100*(n-lo)/(hi-lo);
  const label=m.spot+' '+m.unit+' · '+labels[m.position]+' · '+date+(date===today?'（可能延迟）':'（历史）');
  return '<span role="img" aria-label="'+h(label)+'" title="'+h(label)+'" class="range'+(date===today?'':' stale')+'"><span class="range-band" style="--start:'+point(v.lo)+'%;--width:'+(point(v.hi)-point(v.lo))+'%"></span><span class="range-point" style="--point:'+point(p)+'%"></span></span>';
 }
 function quoteTime(q){const d=quoteDate(q),n=String(q?.time??'').replace(/\D/g,'');return d+(n.length===14?' '+n.slice(8,10)+':'+n.slice(10,12):'');}
 function row(x,showReason){
  const m=marketView(x),r=x.rankReview,q=x.quote;
  const change=Number.isFinite(q?.change)&&q.change!==0?'<span class="change '+(q.change>0?'up':'down')+'">'+(q.change>0?'+':'')+fmt(q.change,2)+'%</span>':'';
  const reason=showReason&&r?r.reason:x.catalyst;
  return '<tr data-code="'+h(x.code)+'"><th scope="row"><div class="asset-id"><span class="rank">'+(showReason&&r?'#'+r.candidateRank:'#'+x.portfolio.rank)+'</span>'+codeButton(x)+'</div><div class="asset-sub">'+h(x.code)+' · '+h(x.portfolio.included?x.portfolio.weight+'% 目标配置':r?.group?'候选 '+r.group:x.kind)+'</div></th>'+
   '<td class="quote-cell"><span class="mobile-caption">报价</span><strong>'+m.spot+'</strong> <span class="unit">'+m.unit+'</span>'+change+'<span class="subline">'+h(m.date?quoteTime(q)+(m.date!==m.today?' · 历史':''):'暂无报价')+'</span></td>'+
   '<td class="band-cell"><span class="mobile-caption">条件关注区</span><strong>'+m.band+'</strong> <span class="unit">'+(m.v?m.unit:'')+'</span>'+range(x,m)+'<span class="subline">'+labels[m.position]+(m.v&&modelIsDue(x)?' · 旧区间':'')+'</span></td>'+
   '<td class="status-cell"><span class="badge '+m.exec[1]+'">'+m.exec[0]+'</span></td>'+
   '<td class="reason-cell"><span class="reason" title="'+h(reason)+'">'+h(reason)+'</span>'+(showReason&&r?'<small class="subline">重新评估：'+h(x.catalyst)+'</small>':'')+'</td></tr>';
 }
 const table=(xs,watch=false)=>xs.length?'<div class="table-panel"><table><thead><tr><th>标的</th><th>最新报价</th><th>条件关注区</th><th>执行状态</th><th>'+(watch?'候选理由与重新评估':'下一项核验')+'</th></tr></thead><tbody>'+xs.map(x=>row(x,watch)).join('')+'</tbody></table></div>':'<div class="empty">没有符合条件的标的。</div>';
 function summary(core){
  const models=core.map(marketView);
  const comparable=models.filter(m=>m.valid&&m.date===m.today),inZone=comparable.filter(m=>m.position==='inside');
  const held=models.filter(m=>m.exec[1]==='alert').length;
  const touchedAndBlocked=inZone.filter(m=>m.exec[1]==='alert').length;
  const last=logs[0];
  const date=state.map(x=>quoteDate(x.quote)).filter(d=>d&&d<=chinaToday()).sort().at(-1);
  $('quoteDateLabel').textContent=date?'最近报价 '+date:'暂无有效报价';
  $('scopeTag').textContent=state.length+' 项研究资产';
  $('coreCount').textContent=core.length+' 只';
  $('allocation').textContent='零持仓理想组合 · 股票目标 '+research.portfolio.equity+'% · 现金底线 '+research.portfolio.cash+'%';
  $('bento').innerHTML=
   '<article class="tile"><div class="tile-label">核心标的进入关注区</div><div class="metric">'+(comparable.length?inZone.length:'—')+'<span> / '+core.length+'</span></div><div class="tile-note">'+(comparable.length?'同日可比 '+comparable.length+' 只 · 其中触区受限 '+touchedAndBlocked+' 只':'暂无可比较的同日报价 · 历史报价见列表')+'</div><div class="segments" aria-hidden="true">'+models.map(m=>'<i class="'+(m.valid&&m.date===m.today?m.position==='inside'?'in':'seen':'')+'"></i>').join('')+'</div></article>'+
   '<article class="tile"><div class="tile-label">核心标的执行受限</div><div class="metric">'+held+'<span> / '+core.length+'</span></div><div class="tile-note">暂不建仓、模型到期或证据待补</div><small class="tile-foot">价格触区不会解除限制</small></article>'+
   '<article class="tile update"><div class="tile-label">最近研究更新 <time>'+last[0]+'</time></div><div class="update-title">'+h(last[1])+'</div><div class="tile-note">'+h(last[2])+'</div><button class="link update-link" type="button" data-view="research">查看研究记录 <span aria-hidden="true">›</span></button></article>';
 }
 function candidateList(){
  const candidates=state.filter(x=>!x.portfolio.included),group=$('candidateGroup').value;
  $('candidateList').innerHTML=Object.entries(groupNames).filter(([g])=>group==='all'||group===g).map(([g,label])=>{
   const xs=candidates.filter(x=>x.rankReview?.group===g);
   return '<section class="candidate-group"><div class="section-head"><h2>'+g+' 组 <span class="group-label">'+label+'</span></h2><span class="count">'+xs.length+' 只</span></div>'+table(xs,true)+'</section>';
  }).join('');
 }
 function render(){
  const core=state.filter(x=>x.portfolio.included);summary(core);
  const query=$('search').value.trim().toLowerCase(),active=nav();
  for(const id of panels)$(id).hidden=!!query||id!==active;
  $('searchView').hidden=!query;
  for(const b of document.querySelectorAll('.nav button')){if(b.dataset.view===active&&!query)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
  if(query){
   const xs=state.filter(x=>[x.name,x.code,x.key].some(s=>String(s).toLowerCase().includes(query)));
   $('searchCount').textContent='全部 '+state.length+' 项中找到 '+xs.length+' 项';
   $('searchList').innerHTML=table(xs);
  }else if(active==='overview')$('coreList').innerHTML=table(core);
  else if(active==='watchlist')candidateList();
 }
 function accordion(name,content,classes=''){return '<details class="fold '+classes+'"><summary>'+h(name)+'</summary><div class="fold-content">'+content+'</div></details>';}
 function method(){
  const p=research.portfolio, buckets={};
  for(const x of state.filter(x=>x.portfolio.included))buckets[x.portfolio.bucket]=(buckets[x.portfolio.bucket]||0)+x.portfolio.weight;
  return '<p>'+h([p.method,p.caveat,p.execution,p.changes].join(' '))+'</p><p>盈利驱动分布（不是实测相关系数）：'+h(Object.entries(buckets).map(([k,v])=>k+' '+v+'%').join(' · '))+'</p><p>报价可能延迟。历史报价不计入同日触区指标。港股列表采用港元；历史与模型汇率按对应报告口径。情景回报只对存在明确目标日的标的计算，不含税费；腾讯及阿里按各自模型计入假设股息。ETF历史成分权重及限制见个股研究。</p><p>'+report('FULL-REVIEW-2026-11-11.md','全池复核口径')+' · <a href="archive/2026-09-v2.html" target="_blank" rel="noopener">旧版归档（已停用）</a></p>';
 }
 function researchLog(){
  const macro=research.macro.map(m=>'<article><h3>'+h(m.title)+'</h3><p>'+h(m.fact)+'</p><p>'+h(m.inference)+'</p><a href="'+h(m.url)+'" target="_blank" rel="noopener">证据来源</a></article>').join('');
  $('researchContent').innerHTML='<div class="journal">'+logs.map(([date,name,summary,file,codes])=>'<article class="journal-row"><time>'+date+'</time><div><h2>'+name+'</h2><p>'+summary+'</p><div class="journal-assets">'+codes.map(c=>byCode(c)).filter(Boolean).map(x=>codeButton(x)).join('')+'</div></div>'+report(file)+'</article>').join('')+'</div>'+
   accordion('宏观依据 · 2026-11-11','<div class="macro-grid">'+macro+'</div>')+
   accordion('候选规则与复核范围','<p>'+h(research.excludedReview.method+' '+research.excludedReview.groups+' '+research.excludedReview.scope)+'</p><p>'+h(research.expansion.scope+' '+research.expansion.method+' '+research.expansion.boundary)+'</p><ul>'+research.auditReview.items.map(([name,note])=>'<li><b>'+h(name)+'</b>：'+h(note)+'</li>').join('')+'</ul>')+
   accordion('口径与组合规则',method(),'method-fold');
 }
 const drawer=$('detail');
 let lastFocus;
 function detail(x,raw){
  const m=marketView(x),content=document.createElement('template');content.innerHTML=raw;
  const groups={valuation:[],evidence:[],history:[],risk:[]};
  for(const el of content.content.children){
   const label=el.querySelector(':scope > h3, :scope > summary')?.textContent||'';
   const k=/历史对照|旧版对照|历史现金|10月23日历史/.test(label)?'history':
    /风险|研究完成度|执行限制/.test(label)||el.classList.contains('conditions')?'risk':
    /估值|情景|回报|关注区|穿透|定价/.test(label)||el.tagName==='P'?'valuation':'evidence';
   groups[k].push(el.outerHTML);
  }
  $('dBody').innerHTML='<div class="drawer-summary"><div class="drawer-prices"><div><span>报价 · '+h(m.date||'—')+'</span><strong>'+m.spot+' <small>'+m.unit+'</small></strong><span class="meta">'+h(x.quoteOrigin||'')+'</span></div><div><span>条件关注区'+(m.v&&modelIsDue(x)?' · 已到复核日':'')+'</span><strong>'+m.band+' <small>'+m.unit+'</small></strong>'+range(x,m)+'<span class="meta">'+labels[m.position]+'</span></div></div><div class="drawer-gate"><span class="badge '+m.exec[1]+'">'+m.exec[0]+'</span><p>'+h(executionText(x))+'</p></div><p><b>下一项核验</b>　'+h(x.catalyst)+'</p></div>'+
   [['估值推导与价格敏感性','valuation'],['财报、现金与研究证据','evidence'],['复核期限、成立与失效条件','risk'],['历史估值与对照','history']].filter(([,k])=>groups[k].length).map(([label,k])=>accordion(label,groups[k].join(''))).join('');
  const ema=window.DASHBOARD_EMA20?.mount($('dBody').querySelector('.drawer-summary'),x);
  if(ema)window.DASHBOARD_ASHARE_INDICATORS?.mount(ema,x);
  $('dBody').scrollTop=0;
 }
 function showMethod(){
  $('dCode').textContent='PORTFOLIO RULES';$('dName').textContent='口径与组合规则';$('dBody').innerHTML=method();$('dBody').scrollTop=0;drawer.showModal();
 }
 document.addEventListener('click',e=>{
  const tab=e.target.closest('[data-view]'), home=e.target.closest('.brand'), asset=e.target.closest('[data-asset]');
  if(tab||home){
   e.preventDefault();$('search').value='';const dest=tab?.dataset.view||'overview';
   if(nav()!==dest)location.hash=dest;else render();
   window.scrollTo(0,0);return;
  }
  const tr=e.target.closest('tr[data-code]');
  if(asset||tr){const x=byCode(asset?.dataset.asset||tr.dataset.code);if(x){lastFocus=asset||tr.querySelector('button');openDetail(x);}return;}
  const methodButton=e.target.closest('[data-open-method]');
  if(methodButton){lastFocus=methodButton;showMethod();}
 });
 drawer.addEventListener('close',()=>{if(lastFocus?.isConnected)lastFocus.focus();lastFocus=null;});
 drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close();});
 $('closeBtn').onclick=()=>drawer.close();
 $('search').oninput=render;
 $('clearSearch').onclick=()=>{$('search').value='';render();$('search').focus();};
 $('candidateGroup').onchange=candidateList;
 window.addEventListener('hashchange',render);
 $('refreshBtn').onclick=refresh;
 window.DASHBOARD_UI={render,detail};
 researchLog();
 render();
 refresh();
})();
