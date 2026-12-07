'use strict';
{
const r=window.RESEARCH,date='2026-12-07',period='2026-09-30',targetDate='2027-12-07',due='2027-01-30';
const report='https://github.com/colourschen-bit/A-share-monitor/blob/main/METALS-VALUATION-2026-12-07.md';
const commoditySource='https://www.stats.gov.cn/sj/zxfb/202612/t20261203_1966001.html';
// Exposure units and coefficients are explicit research assumptions; changes are in CNY 100 million.
const entries=[
 {
  code:'601899',price:24.35,anchor:690,shares:273,multiples:[9,12,14],stressMultiples:[10,11],
  q3:'https://static.cninfo.com.cn/finalpage/2026-10-24/1225620996.PDF',
  sources:[['12月2日回购进展','https://pdf.dfcfw.com/pdf/H2_AN202612011832266995_1.pdf']],
  anchorText:'前三季扣非558.42亿元，加Q4约132亿元的研究假设，取690亿元为测算起点。铜按95万吨、金按90吨估暴露；价格传导系数已粗略折税费及归属。',
  drivers:[{label:'矿铜实现价（千元/吨）',anchor:89,factor:9.5*.55},{label:'矿金实现价（元/克）',anchor:868,factor:.9*.60}],
  inputs:[[75,720],[85,815],[98,945]],other:[-25,30,80],
  facts:'2026前三季归母575.26亿元、经营现金842.76亿元；矿产金70.13吨（约+8%），矿产铜81.57万吨（约−1.7%），剔除卡莫阿后约+6%。赤峰黄金控制权于10月22日交割。',
  cash:'前三季购建189.70亿元；TTM经营现金减购建约728.27亿元，为合并中间值，未扣并购、少数留存及其他股东归属限制，非FCFE。',
  judgment:'本轮三只优先核证。铜和金的产销分别调整；赤峰黄金并表不是100%归母，朱诺建设或资源备案不是投产。现金领先，仍要核新增矿量的回收率和并购对净债务的影响。',
  verify:'核卡莫阿恢复、朱诺实际出矿和回收率、赤峰黄金权益与并购后股东现金。到更保守区间也需核验市场承接。',
  fail:'爬坡不达预期、单位成本持续上升，或并购后归母现金及净债务明显恶化，重算利润和倍数。',
 },
 {
  code:'000807',price:20.51,anchor:150,shares:34.68,multiples:[6,7,8.5],stressMultiples:[6,6.5],
  q3:'https://static.cninfo.com.cn/finalpage/2026-10-30/1225643518.PDF',
  sources:[['2026半年报与铝商品产量','https://static.cninfo.com.cn/finalpage/2026-08-28/1225522152.PDF']],
  anchorText:'前三季扣非115.37亿元，加Q4约35亿元的研究假设，取150亿元为起点。按320万吨铝商品暴露及65%税后归属传导，统一用有效吨铝价差，已反映氧化铝、电力等成本。',
  drivers:[{label:'有效吨铝经营价差（元/吨）',anchor:6800,factor:.032*.65}],
  inputs:[[4400],[5600],[6800]],other:[-8,-5,5],
  facts:'2026前三季归母116.12亿元、经营现金141.31亿元。H1铝商品产量162.16万吨、电解铝毛利率34.04%。',
  cash:'前三季现金购建2.81亿元；TTM经营现金减购建约151.53亿元。合并差额非归母FCFE，低购建不能永久化，需复核维护、扩张和少数股东归属。',
  judgment:'云南水电与完整产业链提供成本弹性，利润仍由铝价、氧化铝和电价共同决定。近期高毛利不直接用于长期；价差每少500元，按本模型归母利润约少10.4亿元。',
  hold:'吨铝价差、常态维护投入与现金归属待核',
  verify:'复核铝价减氧化铝、电力与阳极成本后的价差；检查枯水期电力、应收及正常维护开支。现金与成本未过门槛前保持观察。',
  fail:'铝价下行与原料电力成本上升共振、现金转化明显回落或维护支出高于假设，重估价差和倍数。',
 },
 {
  code:'603993',price:12.21,anchor:303,shares:216,multiples:[8,10.5,12],stressMultiples:[9,10],
  q3:'https://static.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-24/603993_20261024_G58C.pdf',
  sources:[['11月21日公司经营与回报行动方案','https://pdf.dfcfw.com/pdf/H2_AN202611201831897238_1.pdf']],
  anchorText:'前三季扣非233.35亿元，加Q4约70亿元的研究假设，取303亿元为起点；铜按78万吨暴露、58%税后归属传导。钴按实际销量，每多卖1000吨假设归母多1亿元，不把库存预支成现金。',
  drivers:[{label:'矿铜实现价（千元/吨）',anchor:92.4,factor:7.8*.58},{label:'钴对外销量（千吨）',anchor:17,factor:1}],
  inputs:[[78,10],[88,17],[100,28]],other:[-15,0,20],
  facts:'2026前三季归母240.20亿元、经营现金134.72亿元（−15.08%）；自产铜59.67万吨、对外销售56.72万吨，钴自产9.97万吨、对外销售仅1.27万吨。',
  cash:'TTM经营现金减购建约77.89亿元，仍为合并中间值；前三季经营现金约为归母的56.1%，低于原80%筛查线。公司说明贸易业务现金净流出扩大，另有巴西金矿并购资金占用。',
  judgment:'铜采选经营与IXM贸易占款须分开看。钴以实际对外销量和回款验证，基准不预支库存变现。铜价、刚果（金）风险与紫金有重叠。',
  hold:'经营现金约为归母的56%，低于原80%筛查线；矿山和贸易现金待拆',
  verify:'先核矿山归属现金、IXM贸易预付款及库存是否回落、钴实际销售与回款；合并经营现金/归母比仅为筛查，不能替代分部归属。',
  fail:'贸易预付款和应收继续占用、铜钴回款恶化，或巴西金矿并购与新增投入削弱归母现金，撤回旧假设。',
 },
];
for(const e of entries){
 const x=r.assets.find(a=>a.code===e.code),old=x.model;
 const oldPv=(old.inputs[1]*old.multiples[1]+old.extra[1])/1.12**(old.discountYears??.5);
 const previousZone=old.margin.map(m=>oldPv*(1-m));
 const earnings=e.inputs.map((row,i)=>e.anchor+row.reduce((total,n,j)=>total+(n-e.drivers[j].anchor)*e.drivers[j].factor,0)+e.other[i]);
 const eps=earnings.map(n=>n/e.shares);
 const pricing='一年后的价格按2027研究EPS × 退出PE计算；基准12.5%–15%回报倒推出条件关注区，另列下调倍数的入场敏感性。旧区间归档，报价不参与估值。';
 const next=e.verify+' 最迟'+due+'检查。';
 const sources=[['2026三季报',e.q3],...e.sources,['国家统计局11月下旬商品流通价',commoditySource]];
 x.model={type:'eps',inputs:eps,multiples:e.multiples,extra:[0,0,0],annualReturnRates:[.10,.125,.15],timeBasis:'earnings-year',
  forecastYear:2027,targetDate,valuationDate:date,evidenceUrl:e.q3,reference:'研究情景独立设定，不计股息税费，不使用现价反推。'};
 x.metalsReview={anchor:e.anchor,anchorText:e.anchorText,shares:e.shares,drivers:e.drivers,inputs:e.inputs,other:e.other,earnings,
  stressMultiples:e.stressMultiples,previousZone,previousEps:old.inputs[1],previousMultiple:old.multiples[1],report};
 x.snapshot={price:e.price,time:date};
 x.reportPeriod=period;x.fact=e.facts+' '+e.cash;x.source=e.q3;x.sources=sources;
 x.modelReviewedAt=date;x.modelReviewDueAt=due;x.valuationStatus=e.hold?'sensitivity':'conditional';x.executionHold=!!e.hold;
 if(e.hold)x.executionHoldReason=e.hold;
 x.gate='pending';x.conditionStatus='pending';x.catalyst=next;x.risk=e.fail;x.verification='正式Q3与周期价差复核；2027情景为研究假设';
 x.fullReview={...x.fullReview,date,reportPeriod:period,kind:'资源股周期估值复核',facts:e.facts,cash:e.cash,judgment:e.judgment,priceDecision:pricing,limitation:e.verify,source:e.q3,report};
 x.quarterReview={...x.quarterReview,date,depth:'detailed',status:'财务字段核对；周期盈利与回报重算',fields:{'财报事实':e.facts,'现金质量':e.cash,'周期与经营':e.judgment,'定价变更':pricing,'下次核验':next},sources,report};
 x.audit={...x.audit,date,stage:'周期盈利和一年价格已重算；经营待验证',done:'Q3正式报、商品情景、现金质量、估值倍数敏感性。',missing:e.verify,next,conclusion:pricing};
 x.analysis={...x.analysis,source:e.q3,fact:e.facts,quality:e.cash,bridge:earnings.map((n,i)=>'归母利润试算 '+n.toFixed(1)+'亿元 ÷ '+e.shares+'亿股 = EPS '+eps[i].toFixed(2)+'元。'),basis:pricing,confirm:e.verify,fail:e.fail,limit:e.verify,reflexivity:e.judgment,verdict:e.judgment+' '+(e.hold?'试算暂不启用。':'优先核证，价格触区不代表可以买。')};
 x.rankReview={...x.rankReview,reason:e.judgment,pricing,anchor:'2026Q3＋周期价格敏感性',evidenceDate:date};
}
}
