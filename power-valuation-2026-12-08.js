'use strict';
{
const r=window.RESEARCH,date='2026-12-08',period='2026-09-30',targetDate='2027-12-08',due='2027-01-30';
const report='https://github.com/colourschen-bit/A-share-monitor/blob/main/POWER-VALUATION-2026-12-08.md';
const entries=[
 {
  code:'002028',close:110.79,shares:7.8676,revenue:[290,330,365],margins:[.115,.133,.145],multiples:[15,20,23],stressMultiples:[18,19],
  q3:'https://static.cninfo.com.cn/finalpage/2026-10-24/1225618525.PDF',
  sources:[['10月24日业绩说明会记录','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12658799'],['美国能源部大电网设备实施说明','https://www.energy.gov/ceser/declaring-national-emergency-secure-united-states-bulk-power-system-executive-order']],
  facts:'2026前三季营收177.62亿元（+28.46%）、归母24.03亿元、扣非23.15亿元（+13.69%）。公司称前九个月新增订单增速超30%（不完全统计）；低毛利储能占比提升，前三季毛利率同比下降约1.7个百分点。',
  cash:'前三季经营现金9.83亿元、购建6.91亿元；TTM合并经营现金减购建约18.87亿元。较年末合同负债增加14.32亿元，但库存增加23.63亿元、应收账款增加13.36亿元。差额非归母FCFE。',
  method:'基准从旧版收入340亿元、净利率13.5%、21倍，调为330亿元、13.3%、20倍。对交付与回款有要求，不把新签订单增长率直接套到利润。',
  scenarios:['低毛利业务占比上升，海外验收或回款延期。','开关和变压器顺利交付，利润率仅较当前扣非归母口径小幅改善。','高毛利设备订单转化，周转和现金提升，支撑更高倍数。'],
  judgment:'保留核心席位。预收提供需求线索，真正的改善要来自高毛利设备验收与回款；储能放量、汇兑与少数股东归属均可能弱化利润传导。',
  hold:'海外验收、库存和应收转化、归母现金待核；急跌时先核新增信息与卖压',
  verify:'核对海外交付与客户回款、库存和应收账龄、思源东芝归属及美国规则的实际订单暴露；价格触区后仍需核验市场承接。',
  fail:'海外订单实质变更、库存和应收继续积压，或产品结构和归母现金明显弱于假设，下调利润与退出倍数。'
 },
 {
  code:'600875',close:19.91,shares:34.58360326,revenue:[730,805,880],margins:[.048,.06,.068],multiples:[12,16,19],stressMultiples:[14,15],
  q3:'https://static.cninfo.com.cn/finalpage/2026-10-30/1225638727.PDF',
  sources:[['2025年年度报告','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12053065'],['东方电气集团：扎拉首台转轮安装','https://www.dongfang.com/info/1035/21170.htm']],
  facts:'2026前三季营业总收入561.98亿元（+1.22%）、归母38.39亿元、扣非34.94亿元（+28.17%）；新增生效订单934.75亿元，装备制造69%、制造服务21%、新兴产业10%。扎拉首台转轮已安装，仍须跟踪验收、投运和回款。',
  cash:'前三季经营现金−22.79亿元（上年同期−37.04亿元）、购建12.96亿元；TTM合并经营现金减购建约−8.49亿元。库存较年末增加50.90亿元，合同负债减少5.54亿元。差额非归母FCFE，需拆财务公司与工业经营现金。',
  method:'基准805亿元营业总收入、6.0%正常化归母净利率、16倍。保留制造服务的改善潜力，不以燃机或水电单项的景气给全部利润高倍数。',
  scenarios:['部分项目排期延迟，低利润交付与营运资金占用持续。','项目交付稳步转化，制造服务改善利润结构，但股东现金仍需证明。','高质量项目集中验收，制造服务扩张，回款和资本回报同时改善。'],
  judgment:'保留候选。生效订单是需求证据，安装也验证设备能力；订单、生效、交付与收款的时点不同。与思源同受电力设备投资周期影响，不是组合对冲。',
  hold:'滚动购建后合并现金仍为负，项目回款和财务公司现金待拆',
  verify:'核验项目验收回款与购建支出。按前三季已披露值，四季度经营现金需超过约35.75亿元加当季购建支出，全年合并经营现金减购建才转正；再拆分财务公司和预收等驱动，单季回正不等于持续改善。',
  fail:'交付延迟、库存及合同资产继续积压，或回款未随扣非利润改善，降低测算利润和倍数。'
 }
];
for(const e of entries){
 const x=r.assets.find(a=>a.code===e.code),previousModel=x.model;
 const lastPv=previousModel.reviewValueToday??((previousModel.inputs[1]*previousModel.multiples[1]+previousModel.extra[1])/1.12**(previousModel.discountYears??.5));
 const previousZone=previousModel.reviewBuyZone||previousModel.margin.map(m=>lastPv*(1-m));
 const earnings=e.revenue.map((n,i)=>n*e.margins[i]),eps=earnings.map(n=>n/e.shares);
 const sources=[['2026第三季度报告',e.q3],...e.sources];
 const next=e.verify+' 最迟'+due+'复核；重大披露则提前复核。';
 const pricing='2027正常化归母利润＝情景收入×归母净利率；除以股本得到EPS，乘退出PE后按一年12.5%–15%回报倒推。旧区归档，报价不参与估值。';
 x.model={type:'eps',inputs:eps,multiples:e.multiples,extra:[0,0,0],annualReturnRates:[.10,.125,.15],timeBasis:'earnings-year',forecastYear:2027,targetDate,valuationDate:date,evidenceUrl:e.q3,reference:'经营假设和退出倍数独立设定，不计股息和税费。'};
 x.powerReview={shares:e.shares,previousModel,previousZone,stressMultiples:e.stressMultiples,report};
 x.snapshot={price:e.close,time:'2026-12-07'};
 x.reportPeriod=period;x.fact=e.facts+' '+e.cash;x.source=e.q3;x.sources=sources;
 x.modelReviewedAt=date;x.modelReviewDueAt=due;x.valuationStatus='sensitivity';x.executionHold=true;x.executionHoldReason=e.hold;
 x.gate='pending';x.conditionStatus='pending';x.catalyst=next;x.risk=e.fail;x.verification='正式三季报与订单、现金已复核；2027情景仍待验证。';
 x.fullReview={...x.fullReview,date,reportPeriod:period,kind:'电力设备订单与现金复核',facts:e.facts,cash:e.cash,judgment:e.judgment,priceDecision:pricing,limitation:e.verify,source:e.q3,report};
 x.quarterReview={...x.quarterReview,date,depth:'detailed',status:'电力设备订单与现金复核；一年回报重算',fields:{'披露与财务事实':e.facts,'现金质量':e.cash,'估值与预期差':e.method,'下次核验':next},sources,report};
 x.audit={...x.audit,date,stage:'盈利与一年回报已重算；执行待核验',done:'正式财报、订单可见度、现金桥接、一年估值与退出倍数敏感性。',missing:e.verify,next,conclusion:pricing};
 x.analysis={...x.analysis,source:e.q3,fact:e.facts,quality:e.cash,inputs:eps,bridge:earnings.map((n,i)=>['压力','基准','修复'][i]+'：收入'+e.revenue[i]+'亿元 × '+(e.margins[i]*100).toFixed(1)+'%归母净利率＝'+n.toFixed(3)+'亿元，EPS '+eps[i].toFixed(2)+'元。'+e.scenarios[i]),basis:pricing+' '+e.method,confirm:e.verify,fail:e.fail,limit:e.verify,reflexivity:e.judgment,verdict:e.judgment+' 价格进入区间仍暂不启用。'};
 if(x.rankReview)x.rankReview={...x.rankReview,reason:e.judgment,pricing,anchor:'2026Q3＋订单与现金复核',evidenceDate:date};
}
}
