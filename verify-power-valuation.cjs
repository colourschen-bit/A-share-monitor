'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {loadResearch,classify}=require('./scripts/alert-quotes.cjs');
class Clock extends Date{constructor(...args){super(...(args.length?args:['2026-12-08T07:00:00Z']));}}
const html=fs.readFileSync('verify-fixtures/legacy-markup.html','utf8') + fs.readFileSync('index.html','utf8').replace(/<script src="core-asset-review-[^"]+"><\/script>/g,'');
const nodes=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{value:'',innerHTML:'',textContent:'',options:[{},{},{}],showModal(){},remove(){}}]));
nodes.tier.value='all';
const ctx=vm.createContext({window:{},Date:Clock,Intl,console,setTimeout:()=>1,document:{getElementById:k=>nodes[k]??null,createElement:()=>({}),body:{appendChild(){}}}});
const run=s=>vm.runInContext(s,ctx),plain=x=>JSON.parse(JSON.stringify(x)),round=x=>x.toFixed(2);
let before;
for(const [,file] of html.matchAll(/<script src="([^"?]+)(?:\?[^"<]*)?"><\/script>/g)){
 if(file.startsWith('power-valuation-'))before=plain(ctx.window.RESEARCH);
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
}
const after=plain(ctx.window.RESEARCH);
const expected={
 '002028':{button:'viewSieyuan',hold:true,zone:'97.02–99.17',old:'90.00–98.00',stress:'89.26–94.22',cap:'101.43',cases:['63.58','111.57','154.72']},
 '600875':{button:'viewDongfang',hold:true,zone:'19.43–19.86',old:'18.83–21.12',stress:'17.38–18.62',cap:'20.31',cases:['12.16','22.35','32.88']},
};
const {assets:beforeAssets,...beforeGlobal}=before,{assets:afterAssets,...afterGlobal}=after;
assert.deepEqual(afterGlobal,beforeGlobal);
assert.deepEqual(afterAssets.filter(a=>!expected[a.code]),beforeAssets.filter(a=>!expected[a.code]));
const alerts=loadResearch();
for(const [code,e] of Object.entries(expected)){
 const a=afterAssets.find(x=>x.code===code),old=beforeAssets.find(x=>x.code===code);
 assert.deepEqual(a.portfolio,old.portfolio);
 assert.equal(a.rankReview?.date,old.rankReview?.date);
 assert.deepEqual(a.powerReview.previousModel,old.model);
 assert.equal(a.model.targetDate,'2027-12-08');
 assert.equal(a.executionHold,e.hold);
 assert.equal(a.gate,'pending');
 assert.equal(a.conditionStatus,'pending');
 assert.equal(a.modelReviewDueAt,'2027-01-30');
 const x="state.find(a=>a.code==='"+code+"')",v=plain(run('value('+x+')'));
 assert.equal([v.lo,v.hi].map(round).join('–'),e.zone);
 assert.equal(round(v.pv),e.cap);
 assert.deepEqual(v.cases.map(round),e.cases);
 assert.equal(a.powerReview.previousZone.map(round).join('–'),e.old);
 assert.equal(a.powerReview.stressMultiples.map(n=>round(a.model.inputs[1]*n/1.125)).join('–'),e.stress);
 assert.deepEqual(plain(run(`value({...(${x}),quote:{price:1,time:'20261208150000'}})`)),v);
 assert.ok(Math.abs(run(`impliedInput(${x},${v.pv})`)-a.model.inputs[1])<1e-10);
 const price=(v.lo+v.hi)/2;
 const q=`{...(${x}),quote:{price:${price},time:'20261208150000'}}`;
 assert.equal(run(`signal(${q})[0]`),e.hold?'试算达区，暂不建仓':'有折价');
 assert.match(run(`buyState(${q})[0]`),e.hold?/暂不启用/:/条件待核验/);
 nodes[e.button].onclick();
 for(const fragment of [e.zone,e.old,e.stress,e.cap,...e.cases,'电力设备订单与现金复核'])assert.ok(nodes.dBody.innerHTML.includes(fragment),code+' '+fragment);
 assert.doesNotMatch(nodes.dBody.innerHTML,/undefined|NaN|腾讯财报专项复核/);
 assert.ok(nodes.powerPrices.textContent.includes(a.name+' '+e.zone));
 assert.ok((a.portfolio.included?nodes.idealGrid:nodes.excludedRows).innerHTML.includes(e.zone+' CNY'));
 assert.ok(nodes.rows.innerHTML.includes(e.zone));
 const alert=classify(alerts,alerts.assets.find(x=>x.code===code),{price,time:'20261208150000'});
 assert.equal(alert.bucket,'zone');
 assert.match(alert.condition,e.hold?/暂不启用/:/经营成立条件未自动通过/);
}
console.log('PASS power equipment: two scenario valuations and archived zones, pending gates, browser rendering, alerts and unchanged portfolio.');
