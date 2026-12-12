'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {loadResearch,classify,alertAssets}=require('./scripts/alert-quotes.cjs');
const ctx=loadResearch(),r=ctx.window.RESEARCH,run=s=>vm.runInContext(s,ctx);
ctx.Date=class Clock extends Date{constructor(...args){super(...(args.length?args:['2026-12-12T04:00:00Z']));}};
const assets=alertAssets(ctx);
assert.equal(new Set(assets.map(a=>a.code)).size,65);
assert.equal(r.portfolio.allocated,66);
assert.equal(r.portfolio.reserve+r.portfolio.allocated+r.portfolio.cash,100);
assert.deepEqual(Array.from(assets,x=>x.portfolio.rank).sort((a,b)=>a-b),Array.from({length:65},(_,i)=>i+1));
assert.equal(new Set(assets.map(a=>a.key)).size,65);
for(const [code,rank,lo,hi,terminal] of [
 ['300308',6,370,400,537.54],['300693',10,27,30,38.85],
 ['603986',14,175,195,263.54],['601138',17,30,33,42.58]
]){
 const a=ctx.item=assets.find(x=>x.code===code),v=run('value(item)');
 assert.equal(a.portfolio.rank,rank);
 assert.equal(a.portfolio.included,rank<=15);
 assert.equal(a.conditionStatus,'pending');
 assert.deepEqual([v.lo,v.hi,+v.terminalValue.toFixed(2)],[lo,hi,terminal]);
 for(const [price,bucket] of [[lo-.01,'below'],[lo,'zone'],[hi,'zone'],[hi+.01,'between']])
  assert.equal(classify(ctx,a,{price,time:'20261211150000'}).bucket,bucket);
}
assert.equal(assets.find(x=>x.code==='601138').rankReview.groupRank,2);
const expected={'601899':[23.66,24.18,27.21],'000807':[19.89,20.33,22.87],'603345':[77.02,78.73,88.57],'002463':[75.03,76.69,86.28],'002028':[97.02,99.17,111.57]};
const calculator=fs.readFileSync('five-20261212.html','utf8').split('<script>')[1].split('</script>')[0];
const calc=vm.createContext({document:{querySelectorAll:()=>[]}});
vm.runInContext(calculator,calc);
for(const [code,want] of Object.entries(expected)){
 const a=ctx.focus=assets.find(x=>x.code===code);
 const val=run('value(focus)');
 assert.deepEqual([val.lo,val.hi,val.terminalValue].map(n=>+n.toFixed(2)),want);
 assert.equal(a.conditionStatus,'pending');
 assert.deepEqual(val,run('value({...focus,quote:{price:1}})'));
 const targets=vm.runInContext('data.map((d,i)=>[d[1],d[6].map(s=>profit(i,s)*s.at(-1)/d[3])])',calc).find(d=>d[0]===code)[1];
 for(let i=0;i<3;i++)assert.ok(Math.abs(targets[i]-val.cases[i])<1e-8);
 for(const [price,bucket] of [[val.lo-.05,'below'],[(val.lo+val.hi)/2,'zone'],[val.pv+1,'above']]){
  const result=classify(ctx,a,{price,time:'20261211150000'});
  assert.equal(result.bucket,bucket);assert.equal(result.high,val.hi);
 }
}
const nodes=Object.fromEntries([...fs.readFileSync('index.html','utf8').matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{value:'',innerHTML:'',textContent:'',showModal(){},addEventListener(){}}]));
ctx.document={getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener(){},createElement:()=>({}),body:{appendChild(){}}};
ctx.window.addEventListener=()=>{};ctx.location={hash:''};ctx.setTimeout=()=>1;
for(const a of assets){
 ctx.item=a;run('openDetail(item)');
 const html=nodes.dBody.innerHTML;
 assert.doesNotMatch(html,/undefined|NaN/,a.code);
 if(a.decModel)assert.match(html,/报价隐含的经营要求/);
}
let onClick;
ctx.document.addEventListener=(type,fn)=>{if(type==='click')onClick=fn;};
nodes.focusPanel.showModal=()=>{nodes.focusPanel.open=true;};
nodes.focusPanel.close=()=>{nodes.focusPanel.open=false;};
vm.runInContext(fs.readFileSync('dashboard.js','utf8'),ctx);
assert.ok(!nodes.focusReview);
assert.match(nodes.bento.innerHTML,/aria-controls="focusPanel">五家公司测算/);
assert.equal(nodes.focusStocks.innerHTML,'');
onClick({target:{closest:s=>s==='#openFocus'}});
assert.equal(nodes.focusPanel.open,true);
const drawerCodes=[...nodes.focusStocks.innerHTML.matchAll(/five-20261212.html#s(\d+)/g)].map(m=>m[1]);
assert.deepEqual(drawerCodes,Array.from(r.focusCodes));
assert.doesNotMatch(nodes.focusStocks.innerHTML,/undefined|NaN/);
for(const code of drawerCodes)assert.ok(nodes.focusStocks.innerHTML.includes(expected[code][2].toFixed(2)));
nodes.closeFocus.onclick();
assert.equal(nodes.focusPanel.open,false);
const rows=el=>(el.innerHTML.match(/<tr data-code/g)||[]).length;
assert.equal(rows(nodes.coreList),15);
assert.match(nodes.coreList.innerHTML,/601899/);
assert.doesNotMatch(nodes.coreList.innerHTML,/600406|603444|603345/);
ctx.location.hash='#watchlist';
for(const [group,n] of Object.entries({all:39,B:15,C:20,T:4,D:11})){
 nodes.candidateGroup.value=group;ctx.window.DASHBOARD_UI.render();
 assert.equal(rows(nodes.candidateList),n);
 assert.doesNotMatch(nodes.candidateList.innerHTML,/undefined|NaN/);
 if(group==='all')assert.doesNotMatch(nodes.candidateList.innerHTML,/601012/);
}
nodes.search.value='601012';ctx.window.DASHBOARD_UI.render();
assert.equal(rows(nodes.searchList),1);
assert.match(nodes.searchList.innerHTML,/归档/);
console.log('PASS Dec 12: 65 details, 15 core, 15/20/4/11 groups, archive search, five valuations, calculator parity and alerts.');
