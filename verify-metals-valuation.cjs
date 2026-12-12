'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {classify}=require('./scripts/alert-quotes.cjs');
class Clock extends Date{constructor(...args){super(...(args.length?args:['2026-12-07T07:00:00Z']));}}
const html=fs.readFileSync('verify-fixtures/legacy-markup.html','utf8') + fs.readFileSync('index.html','utf8').replace(/<script src="core-asset-review-[^"]+"><\/script>/g,'');
const nodes=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{value:'',innerHTML:'',textContent:'',options:[{},{},{}],showModal(){},remove(){}}]));
nodes.tier.value='all';
const ctx=vm.createContext({window:{},Date:Clock,Intl,console,setTimeout:()=>1,document:{getElementById:k=>nodes[k]??null,createElement:()=>({}),body:{appendChild(){}}}});
const run=s=>vm.runInContext(s,ctx),plain=x=>JSON.parse(JSON.stringify(x)),round=x=>x.toFixed(2);
let before;
for(const [,file] of html.matchAll(/<script src="([^"?]+)(?:\?[^"<]*)?"><\/script>/g)){
 if(file.startsWith('power-valuation-'))continue;
 if(file.startsWith('metals-valuation-'))before=plain(ctx.window.RESEARCH);
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
}
const after=plain(ctx.window.RESEARCH);
const expected={
 '601899':{button:'viewZijin',hold:false,zone:'25.63–26.20',old:'22.41–25.94',stress:'21.83–24.01',cap:'26.79',cases:['16.88','29.47','44.03']},
 '000807':{button:'viewYunAl',hold:true,zone:'21.07–21.54',old:'19.35–21.77',stress:'18.46–20.00',cap:'22.03',cases:['15.93','24.23','37.99']},
 '603993':{button:'viewCMOC',hold:true,zone:'11.97–12.23',old:'13.27–14.92',stress:'10.48–11.65',cap:'12.51',cases:['7.99','13.76','20.47']},
};
const {assets:beforeAssets,...beforeGlobal}=before,{assets:afterAssets,...afterGlobal}=after;
assert.deepEqual(afterGlobal,beforeGlobal);
assert.deepEqual(afterAssets.filter(a=>!expected[a.code]),beforeAssets.filter(a=>!expected[a.code]));
// Replay alerts on the same December 7 snapshot as the historical UI.
const alerts=ctx; alerts.assets=ctx.window.RESEARCH.assets;
for(const [code,e] of Object.entries(expected)){
 const a=afterAssets.find(x=>x.code===code),old=beforeAssets.find(x=>x.code===code);
 assert.deepEqual(a.portfolio,old.portfolio);
 assert.equal(a.rankReview.date,old.rankReview.date);
 assert.equal(a.executionHold,e.hold);
 assert.equal(a.gate,'pending');
 assert.equal(a.conditionStatus,'pending');
 assert.equal(a.modelReviewDueAt,'2027-01-30');
 const x="state.find(a=>a.code==='"+code+"')",v=plain(run('value('+x+')'));
 assert.equal([v.lo,v.hi].map(round).join('–'),e.zone);
 assert.equal(round(v.pv),e.cap);
 assert.deepEqual(v.cases.map(round),e.cases);
 assert.equal(a.metalsReview.previousZone.map(round).join('–'),e.old);
 assert.equal(a.metalsReview.stressMultiples.map(n=>round(a.model.inputs[1]*n/1.125)).join('–'),e.stress);
 assert.deepEqual(plain(run(`value({...(${x}),quote:{price:1,time:'20261207150000'}})`)),v);
 assert.ok(Math.abs(run(`impliedInput(${x},${v.pv})`)-a.model.inputs[1])<1e-10);
 const price=(v.lo+v.hi)/2;
 const q=`{...(${x}),quote:{price:${price},time:'20261207150000'}}`;
 assert.equal(run(`signal(${q})[0]`),e.hold?'试算达区，暂不建仓':'有折价');
 assert.match(run(`buyState(${q})[0]`),e.hold?/暂不启用/:/条件待核验/);
 nodes[e.button].onclick();
 for(const fragment of [e.zone,e.old,e.stress,e.cap,...e.cases,'资源股财报与周期复核'])assert.ok(nodes.dBody.innerHTML.includes(fragment),code+' '+fragment);
 assert.doesNotMatch(nodes.dBody.innerHTML,/undefined|NaN|腾讯财报专项复核/);
 assert.ok(nodes.metalsPrices.textContent.includes(a.name+' '+e.zone));
 assert.ok(nodes.excludedRows.innerHTML.includes(e.zone+' CNY'));
 assert.ok(nodes.rows.innerHTML.includes(e.zone));
 const alert=classify(alerts,alerts.assets.find(x=>x.code===code),{price,time:'20261207150000'});
 assert.equal(alert.bucket,'zone');
 assert.match(alert.condition,e.hold?/暂不启用/:/经营成立条件未自动通过/);
}
console.log('PASS metals: three scenario valuations and archived zones, pending gates, browser rendering, alerts and unchanged portfolio.');
