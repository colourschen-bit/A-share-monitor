'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {loadResearch,classify}=require('./scripts/alert-quotes.cjs');
class Clock extends Date{constructor(...args){super(...(args.length?args:['2026-12-07T07:00:00Z']));}}
const html=fs.readFileSync('verify-fixtures/legacy-markup.html','utf8') + fs.readFileSync('index.html','utf8').replace(/<script src="core-asset-review-[^"]+"><\/script>/g,'');
const nodes=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{value:'',innerHTML:'',textContent:'',options:[{},{},{}],showModal(){},remove(){}}]));
nodes.tier.value='all';
const ctx=vm.createContext({window:{},Date:Clock,Intl,console,setTimeout:()=>1,document:{getElementById:k=>nodes[k]??null,createElement:()=>({}),body:{appendChild(){}}}});
const run=s=>vm.runInContext(s,ctx),plain=x=>JSON.parse(JSON.stringify(x));
let before;
for(const [,file] of html.matchAll(/<script src="([^"?]+)(?:\?[^"<]*)?"><\/script>/g)){
 if(file.startsWith('power-valuation-'))continue;
 if(file.startsWith('metals-valuation-'))continue;
 if(file.startsWith('wus-valuation-'))before=plain(ctx.window.RESEARCH);
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
}
const r=plain(ctx.window.RESEARCH),x=r.assets.find(a=>a.code==='002463'),old=before.assets.find(a=>a.code===x.code);
assert.deepEqual(r.assets.filter(a=>a.code!==x.code),before.assets.filter(a=>a.code!==x.code));
assert.deepEqual(r.portfolio,before.portfolio);
assert.deepEqual(x.portfolio,old.portfolio);
assert.equal(x.executionHold,true);
assert.equal(x.gate,'pending');
assert.equal(x.conditionStatus,'pending');
assert.equal(x.modelReviewDueAt,'2027-01-30');
assert.equal(x.model.targetDate,'2027-12-07');
const search="state.find(a=>a.code==='002463')";
const v=plain(run('value('+search+')'));
assert.deepEqual(v.cases.map(n=>n.toFixed(2)),['52.31','86.28','129.74']);
assert.deepEqual(v.returns.map(t=>t.price.toFixed(2)),['78.44','76.69','75.03']);
assert.deepEqual([v.lo,v.hi].map(t=>t.toFixed(2)),['75.03','76.69']);
assert.deepEqual(x.wusReview.previousZone.map(t=>t.toFixed(2)),['96.23','107.97']);
assert.deepEqual(plain(run(`value({...(${search}),quote:{price:1,time:'20261207140000'}})`)),v);
for(const [price,label] of [[72,'低于试算区，复核风险'],[76,'试算达区，暂不建仓'],[79,'高于试算区，现金待核']]){
 assert.equal(run(`signal({...(${search}),quote:{price:${price},time:'20261207140000'}})[0]`),label);
}
nodes.viewWus.onclick();
for(const fragment of ['52.31','86.28','129.74','78.44','76.69','75.03','68.62–72.66','96.23–107.97','暂不建仓','1.6T'])assert.ok(nodes.dBody.innerHTML.includes(fragment),fragment);
assert.doesNotMatch(nodes.dBody.innerHTML,/undefined|NaN|腾讯财报专项复核/);
assert.equal(nodes.wusPrices.textContent,'75.03–76.69 元');
assert.match(nodes.excludedRows.innerHTML,/75\.03–76\.69 CNY/);
const alert=loadResearch(),check=classify(alert,alert.assets.find(a=>a.code===x.code),{price:76,time:'20261207140000'});
assert.equal(check.bucket,'zone');
assert.match(check.condition,/暂不启用/);
console.log('PASS WUS: new return thresholds, old band archive, quote independence, UI, alert hold and unchanged rest of portfolio.');
