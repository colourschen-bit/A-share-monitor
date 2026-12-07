'use strict';
{
const r=window.RESEARCH,x=r.assets.find(a=>a.code==='002463');
const date='2026-12-07',period='2026-09-30';
const q3='https://pdf.dfcfw.com/pdf/H2_AN202610271831026171_1.pdf';
const ir='https://pdf.dfcfw.com/pdf/H2_AN202612031832345653_1.pdf';
const report='https://github.com/colourschen-bit/A-share-monitor/blob/main/WUS-VALUATION-2026-12-07.md';
const sources=[['2026年三季报',q3],['12月3日投资者关系活动记录',ir],['12月1日回购进展','https://static.cninfo.com.cn/finalpage/2026-12-01/1225696183.PDF']];
const shares=19.5,scenarios=[
 {revenue:340,margin:.20,multiple:15,driver:'订单放缓，新产能折旧与爬坡挤压净利率'},
 {revenue:385,margin:.23,multiple:19,driver:'1.6T放量、泰国改善，新增产线仍有爬坡成本'},
 {revenue:440,margin:.25,multiple:23,driver:'高阶板放量、良率与回款同时改善'}
];
const inputs=scenarios.map(s=>s.revenue*s.margin/shares);
const annualReturnRates=[.10,.125,.15],stressMultiples=[17,18];
const prev=x.model;
const previousPv=(prev.inputs[1]*prev.multiples[1]+prev.extra[1])/1.12**(prev.discountYears??.5);
const previousZone=prev.margin.map(m=>previousPv*(1-m));
const facts='2026Q3单季营收95.36亿元（+90.02%）、归母26.99亿元、扣非26.80亿元（+159.50%）；前三季营收232.25亿元、归母56.22亿元。';
const cash='前三季经营现金27.04亿元（−6.61%），现金购建52.77亿元；TTM经营现金36.81−购建63.72≈−26.91亿元，为合并口径中间值，非归母FCFE。期末应收96.50亿元、存货71.39亿元，较上年末分别约+75%和+68%。';
const orders='12月3日调研：1.6T交换机PCB已批量出货、适配224Gbps产品小批量供货，泰国子公司前三季扭亏。3.2T和448Gbps仍属预研，不计入基准；未披露可逐期核对的在手金额、回款和产线回报。';
const pricing='按2027年营收、归母净利率和约19.5亿股重建EPS，再乘退出PE；条件区是基准一年期12.5%–15%回报对应的入场价，17–18倍另列压力观察。旧27倍价带只作归档。';
const gate='应收和库存增速持续低于营收，经营现金转化改善；泰国和国内新增产线需出现与出货同步的良率、毛利及回款证据。价格达区不解除限制。';
const next='跟踪年报、业绩预告及经营披露：核应收账龄、库存、1.6T回款、泰国毛利和维持/扩张投入；最迟2027-01-30检查。';
const risk='若头部客户推迟采购、良率不达预期、库存和应收相对营收继续增加，或扩产后仍无现金改善，撤回基准并重算盈利和倍数；跌破区间不机械补仓。';
const judgment='客户认证与前置研发使高阶PCB有机会随客户平台迭代持续出货，但扩产会先消耗营运资金。出货、利润与回款是三条证据，不能由任一条直接推断另外两条。';
x.model={type:'eps',inputs,multiples:scenarios.map(s=>s.multiple),extra:[0,0,0],annualReturnRates,
 timeBasis:'earnings-year',forecastYear:2027,targetDate:'2027-12-07',valuationDate:date,
 evidenceUrl:q3,reference:'2027盈利与退出倍数为研究假设；一年价格回报，不计股息税费。'};
x.wusReview={scenarios,shares,previousZone,previousPv,previousMultiple:prev.multiples[1],previousEps:prev.inputs[1],stressMultiples,report};
x.reportPeriod=period;x.fact=facts+' '+cash;x.source=q3;x.sources=sources;
x.snapshot={price:85.16,time:'2026-12-04',source:'https://cn.investing.com/equities/wus-circuit-a-historical-data'};
x.verification='正式Q3财务＋12月3日经营更新；2027情景独立于报价';
x.modelReviewedAt=date;x.executionHold=true;x.executionHoldReason='扩产后现金、应收库存和新增产线回款待核';
x.valuationStatus='sensitivity';x.gate='pending';x.conditionStatus='pending';x.catalyst=next;x.risk=risk;
x.fullReview={...x.fullReview,date,reportPeriod:period,kind:'沪电估值复核 · 现金待核',facts,cash,judgment:orders+' '+judgment,priceDecision:pricing,limitation:gate,source:q3,report};
x.quarterReview={date,depth:'detailed',status:'Q3财务与12月3日经营信息已核对',fields:{'财报事实':facts,'订单和交付':orders,'现金转化':cash,'估值处理':pricing,'经营核验':gate},sources,report};
x.analysis={...x.analysis,source:q3,fact:facts,moat:'高阶PCB认证、协同研发、量产良率与可靠性交付。',bridge:scenarios.map((s,i)=>s.driver+'；营收'+s.revenue+'亿元×归母净利率'+(s.margin*100).toFixed(0)+'%÷'+shares+'亿股 → EPS '+inputs[i].toFixed(2)+'元。'),basis:pricing,confirm:gate,fail:risk,limit:gate,quality:cash,reflexivity:judgment,verdict:'提高出货证据等级，但现金尚未跟上；新试算区不启用。'};
x.audit={...x.audit,date,stage:'2027盈利与倍数已重算；现金待核',done:'复算三季报现金与营运资本、核对调研及出货进度、以三种利润和倍数重算一年价格回报。',missing:gate,next,conclusion:pricing};
x.rankReview={...x.rankReview,reason:'高阶PCB已见批量出货、泰国扭亏；营运资金和扩产现金仍承压，维持候选顺位。',pricing,anchor:'正式Q3＋12月3日调研',evidenceDate:date};
}
