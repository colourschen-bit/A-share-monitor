'use strict';
{
 const r=window.RESEARCH, date='2026-12-12', close='2026-12-11';
 const report='https://github.com/colourschen-bit/A-share-monitor/blob/main/REVIEW-2026-12-12.md';
 const byCode=new Map(r.assets.map(x=>[x.code,x]));
 const groups={"A": "条件核心", "B": "优先候补", "C": "事件观察", "T": "主题观察", "D": "归档"};
 // Codes, not old ranks, identify assets. Quotes never set ranking or valuation inputs.
 const pdf=path=>'https://static.cninfo.com.cn/finalpage/2026-'+path+'.PDF';
 const additions=[
  {
   code:'300308',name:'中际旭创',role:'高速光互联',bucket:'AI 互联',cap:6,price:416.75,quote:'https://data.cfi.cn/300308.html',
   shares:11.72,profits:[290,420,510],pe:[12,15,18],zone:[370,400],
   sources:[['三季报',pdf('10-30/1225643953')],['半年报摘要',pdf('08-22/1225491752')],['订单与供给',pdf('11-06/1225660601')]],
   facts:'第三季度收入 277.69 亿元，归母 85.87 亿元，扣非 90.18 亿元。9 月末应收 173.09 亿元，存货 238.78 亿元。',
   cash:'上半年经营现金净流入 18.00 亿元，第三季度单季约 62.08 亿元。前三季经营现金流仍低于购建长期资产支出约 11.52 亿元。',
   note:'第三季度回款改善。跟踪 1.6T 放量后净利率和库存周转。',
   driver:'客户认证、硅光良率和带宽升级有利于持续交付。供货紧张带来的溢价可能随扩产回落。',
   gate:'核验 1.6T 订单交付、归母净利率能否维持 28% 以上，以及现金回收能否继续改善。',
   fail:'核心客户砍单、净利率连续两季低于 25%，或库存和应收持续快于收入增长时重估。',
   overlap:'与通信 ETF、工业富联共享云厂商资本开支风险。订单覆盖与实际回款须分开跟踪。'
  },
  {
   code:'300693',name:'盛弘股份',role:'工业配套电源',bucket:'电力电子',cap:4,price:31.55,quote:'https://quote.cfi.cn/quote_300693.html',
   shares:3.13,profits:[4.6,6.4,7.6],pe:[15,19,22],zone:[27,30],
   sources:[['三季报',pdf('10-23/1225615748')],['半年报分部数据','https://pdf.dfcfw.com/pdf/H2_AN202608101827815235_1.pdf#page=28'],['经营调研',pdf('11-27/1225692993')]],
   facts:'上半年工业配套电源收入 4.41 亿元，同比增长 57.81%，毛利率 61.94%。前三季度归母 3.66 亿元。',
   cash:'前三季经营现金净流入 5.05 亿元，扣除购建长期资产支出余约 3.74 亿元。预收与应付增加也支持了现金流。',
   note:'工业配套电源贡献上升。核验毛利率、预收转收入与四季度去库存。',
   driver:'电能质量产品有助于客户减少停机损失。充电设备降价会抵消结构改善，模型未单列 AI 溢价。',
   gate:'核验工业配套电源毛利率能否保持在 55% 以上，存货和合同负债能否转为交付。',
   fail:'工业配套电源毛利率跌破 50%、收入增速低于 15%，或库存积压时重估。',
   overlap:'与电网设备共享部分用电需求。核对客户预付与供应商账期，避免高估持续现金流。'
  },
  {
   code:'603986',name:'兆易创新',role:'存储设计',bucket:'半导体存储',cap:3,price:218.44,quote:'https://quote.cfi.cn/quote.aspx?actstockid=22790',
   shares:7.04,profits:[75,125,170],pe:[11,13,15],zone:[175,195],
   stake:{shares:10.85672415,recognition:.6,prices:[12500,24000,39000].map(v=>v/678.84)},
   sources:[['三季报',pdf('10-30/1225641959')],['长鑫持股',pdf('10-31/1225649723')],['关联采购',pdf('09-29/1225584778')]],
   facts:'前三季归母 110.66 亿元，扣非 94.34 亿元。三季度末直接持有长鑫科技 10.8567 亿股。',
   cash:'前三季经营现金净流入 101.24 亿元，扣除购建长期资产支出后余约 87.20 亿元。第三季度经营现金净流入 40.76 亿元。',
   note:'分开估算主营利润与长鑫股权。跟踪存储价差、库存减值及回款。',
   driver:'产品设计与客户关系支撑长期需求。存储涨价和投资重估的贡献可能消退。',
   gate:'核验存储售价与采购成本之差、扣非盈利和库存周转，复核长鑫股权价值。',
   fail:'产品降价快于采购成本下降、库存减值或长鑫股权同步缩水时重估。',
   overlap:'长鑫同时是供应商和被投资企业。存储下行可同时压低主营盈利与股权价值。'
  },
  {
   code:'601138',name:'工业富联',role:'AI 服务器制造',bucket:'AI 硬件',cap:3,price:36.98,quote:'https://quotewh.cfi.cn/quote_601138.html',
   shares:198.44,profits:[480,650,800],pe:[10,13,15],zone:[30,33],
   sources:[['三季报',pdf('10-30/1225639532')],['半年报摘要',pdf('08-12/1225468088')]],
   facts:'第三季度归母 166.34 亿元，云计算收入同比增长 75%。9 月末应收账款约 1,975 亿元。',
   cash:'上半年经营现金净流入 73.91 亿元，第三季度单季净流出约 41.76 亿元。前三季经营现金流低于购建长期资产支出约 108.72 亿元。',
   note:'服务器与交换机出货增长，第三季度经营现金净流出。等待应收回落。',
   driver:'规模制造、ASIC 和交换机拓展支持收入。低净利率使回款延迟、融资成本和客户压价的影响放大。',
   gate:'核验应收账款是否回落、全年经营现金流能否覆盖归母利润的 60%，净利率能否保持在 4% 以上。',
   fail:'应收和借款同时快速上升，或净利率持续跌破 4% 时下调盈利预期。',
   overlap:'与中际旭创共享云厂商资本开支风险。优先核查回款，再评估核心席位。'
  }
 ];
 for(const a of additions){
  const {code,name,role,bucket,shares,profits,pe,zone,stake,cap,sources,facts,cash,note,driver,gate,fail,overlap}=a;
  if(byCode.has(code))throw Error('Duplicate research code '+code);
  const market=code.startsWith('6')?'SH':'SZ',source=sources[0][1];
  const extra=stake?stake.prices.map(p=>p*stake.shares*stake.recognition/shares):[0,0,0];
  const basis=stake?'按主营正常化利润估值，剔除投资估值变动。长鑫按 18.41、35.35、57.45 元三种情景，持股 10.8567 亿股，价值计入 60%。':'2027 年归母利润乘退出 PE，再除以股本。';
  const bridge=profits.map((n,i)=>['压力','基准','修复'][i]+'情景　'+n+' 亿元 × '+pe[i]+' 倍 ÷ '+shares+' 亿股'+(stake?'，另计股权每股 '+extra[i].toFixed(2)+' 元':''));
  const asset={name,code,market,key:market.toLowerCase()+code,kind:'stock',portfolio:{rank:null,role,bucket,weight:0},
   model:{type:'eps',inputs:profits.map(n=>n/shares),multiples:pe,extra,annualReturnRates:[.1,.125,.15],reviewBuyZone:zone,
    timeBasis:'earnings-year',forecastYear:2027,valuationDate:close,targetDate:'2027-12-11',evidenceUrl:source,reference:basis},
   entryReview:{shares,cap,stake},reportPeriod:'2026Q3',modelReviewedAt:date,modelReviewDueAt:'2027-01-30',
   valuationStatus:'conditional',conditionStatus:'pending',gate:'pending',catalyst:gate,risk:fail,verification:driver,
   fact:facts,source,sources,analysis:{verdict:note,moat:driver,bridge,basis,quality:cash,overlap},
   quarterReview:{date,depth:'detailed',status:'三季度与一年回报重算',fields:{经营:facts,现金:cash},report:source},
   audit:{date,stage:'情景已更新，经营待验证',done:basis,missing:gate,next:gate,conclusion:note}};
  r.assets.push(asset);
  byCode.set(code,asset);
 }
 const additionRows=additions.map(a=>[a.code,a.code==='601138'?'B':'A',a.note,a.price,a.quote]);
 const ranked=[
  ["600036", "A", "净息差1.82%，零售负债仍有优势。若关注及逾期贷款率继续上升，按较低持续ROE重算，不能只等股价跌。", 42.72, "https://cn.investing.com/equities/merchants-bank-historical-data"],
  ["601899", "A", "金铜放量要看权益产量。下调实现价后，跟踪卡莫阿复产和赤峰黄金归母贡献。", 24.76, "https://hk.investing.com/equities/zijin-mining-historical-data"],
  ["02328", "A", "前三季综合成本率95.8%，承保改善与净利下滑并存。若赔付率恶化、准备金不足或偿付能力走弱则下调。", 16.83, "https://ca.investing.com/equities/picc-property---casualty-historical-data"],
  ["00700", "A", "Q3实际自由现金流负691亿元。剔除预付后的正数不能用于分红。等实际连续两季为正、滚动达950亿元并核新采购。", 347.2, "https://hk.investing.com/equities/tencent-holdings-hk-historical-data"],
  ["002270", "A", "单季扣非快于累计，维保与海外认证有价值。分拆电站租赁，核验设备回款和海外毛利，暂不追价。", 20.59, "https://www.laocaifu.com/stock/002270/lishi/"],
  additionRows[0],
  ["002028", "A", "第三季度毛利率同比回落约2.37个百分点。跟踪变压器交付、库存和回款。", 99.55, "https://cn.investing.com/equities/sieyuan-electric-a-historical-data"],
  ["600938", "A", "以中周期油价核分红。若库存持续上升，查产量、桶油成本与维持性投入能否抵消油价回落。", 28.82, "https://cn.investing.com/equities/cnooc-ltd-a-historical-data"],
  ["02057", "A", "Q3件量增7%，调整后净利仅增2.6%，经营现金37.21亿元。若单票利润继续下滑或驿站补贴加码则降级。", 164.5, "https://cn.investing.com/equities/zto-express-cayman-inc-hk-historical-data"],
  additionRows[1],
  ["600941", "A", "Q3扣非接近持平，现金底盘仍强。价格远超原区间，检查算力租赁及资本开支后能分多少现金。", 105.35, "https://www.dpyi.com/stocks/600941.html"],
  ["300760", "A", "单季降幅收窄仍未转正。等国内采购转为验收回款，并复核海外毛利与耗材复购。", 187.09, "https://cn.investing.com/equities/shenzhen-mindray-bio-medical-historical-data"],
  ["001872", "A", "吞吐量和利润增速要与联营现金分红对照。若扩建回报低于融资成本或贸易量价齐降则下调。", 27, "https://tw.stock.yahoo.com/quote/001872.SZ"],
  additionRows[2],
  ["000333", "A", "前三季归母增9.27%，扣非降22.5%。先配对看汇兑与套保，再拆工业现金，海外增长不能单独支撑提价。", 93.31, "https://hk.investing.com/equities/midea-group-a-historical-data"],
  ["600900", "B", "单季降幅扩大。剔除来水波动后核电价、偿债与股息率，防守资产同样有估值风险。", 30.64, "https://cn.investing.com/equities/yangtze-power-historical-data"],
  additionRows[3],
  ["605499", "B", "单季扣非转负，品牌优势仍在。观察终端动销、经销商库存与销售费用率，若连续走弱则让位。", 122.74, "https://cn.investing.com/equities/eastroc-beverage-group-historical-data"],
  ["002463", "B", "第三季度应收、存货环比增速低于收入。核验回款能否覆盖扩产。", 78, "https://m.igu888.com/hangqing/002463.html"],
  ["002142", "B", "不良率0.76%，核心一级资本充足率9.56%。增速领先，需核扩表资本消耗和逾期迁徙，与招行二选一。", 35.53, "https://hk.investing.com/equities/bank-of-ningbo-a-historical-data"],
  ["000792", "B", "钾锂分开估，确认并表、少数权益和钾肥合同价。若锂回落后现金仍覆盖扩产，可再上调。"],
  ["600875", "B", "单季扣非增长，前三季经营现金负22.79亿元。按交付节点核预收、合同资产和质保金，避免按订单总额估值。", 20.52, "https://quote.cfi.cn/quote.aspx?stockcode=600875"],
  ["000807", "B", "铝现货比三季度均价低约15%。重算吨铝价差，等待铝价企稳及电价确认。", 19.9, "https://cn.investing.com/equities/yunnan-alumin-a-historical-data"],
  ["603993", "B", "铜钴利润兑现但现金覆盖弱于紫金。核钴出口、库存释放和实际收款，不能按最高现货价推全年。", 12.46, "https://cn.investing.com/equities/china-molybden-historical-data"],
  ["600406", "B", "单季扣非负增长且前三季经营现金负29.20亿元。年末结算有季节性，若全年回款与电网软件利润同步恢复则重返核心。", 24.9, "https://quote.cfi.cn/quote.aspx?stockid=1752"],
  ["09988", "B", "云收入增长53%，当季自由现金流负344.72亿元。观察云利润率、即时零售减亏与采购现金支出。", 83.5, "https://cn.investing.com/equities/alibaba-group-holding-hk-historical-data"],
  ["601816", "B", "现金稳定、需求来源有别于设备制造。核客座率、跨线车清算及维修支出，收益率合适可替代高估值防守股。"],
  ["600583", "B", "油服订单向现金转换有改善。核实新增项目毛利与回款能否跨过油价下行周期，避免重复海油敞口。"],
  ["603345", "B", "调制品增长有韧性，现价对净利率要求较高。等渠道与扣非利润率改善。", 96.77, "https://www.verityrank.com.cn/companies/fujian-anjoy-foods-co-ltd/market-history"],
  ["603444", "B", "前三季扣非增长掩盖单季下滑。等老产品流水稳定、新品扣除买量后仍盈利，现金持续覆盖分红。"],
  ["600660", "C", "海外产能利用率和单位毛利未恢复前，保留制造替补。留意贸易成本由谁承担。"],
  ["603606", "C", "海缆订单与回款错位，前三季经营现金为负。看重大项目验收、预付铜材与质保金收回。"],
  ["002472", "C", "主业现金较好，机器人收入未独立验证。看齿轮单价、客户放量和新产线回报。"],
  ["300124", "C", "工控长期价值保留。收入向现金转化弱，等汽车业务毛利企稳、应收周转改善。"],
  ["601009", "C", "增速不错，比较净息差与债券投资贡献。资本补充后每股收益仍增长才值得替换主银行。"],
  ["601838", "C", "关注区域贷款集中度、存款成本和资本补充。仅在风险调整后股息优势明显时重新比较。"],
  ["002032", "C", "小家电增速弱，与美的重复。等待出口订单和现金回报同步改善。"],
  ["603195", "C", "单季扣非降幅大于累计。核渠道去库、铜价转嫁和自由现金分红覆盖。"],
  ["601318", "C", "投资波动拖累盈利。用新业务价值、营运利润和偿付能力复核，不能套工业企业现金口径。"],
  ["01193", "C", "集团沿用半年报，经营现金减资本开支约11.4亿港元。核顺价和接驳现金，子公司季报不能替代集团。"],
  ["601872", "C", "运价弹性大。油轮与散货分拆，等中周期运价下仍能覆盖新船支出和分红。"],
  ["688313", "C", "光器件利润加速但滚动现金缺口明显。等客户验收转回款和扩产利用率稳定。"],
  ["001280", "C", "拆自产与贸易毛利，核长协结算和库存变现。铀价上涨不能直接外推归母现金。"],
  ["002335", "C", "扣非基本持平，关注数据中心业务独立毛利和收款，剔除处置收益后再估。"],
  ["600690", "C", "单季降幅扩大，与美的海外敞口重叠。海外利润率与经营现金同步回升才提级。"],
  ["601058", "C", "单季扣非大幅回落且滚动现金缺口未消。等海外工厂利用率和关税转嫁改善。"],
  ["600132", "C", "现金较强但销量与吨价需重查。等待旺季结构恢复、费用收敛。"],
  ["600096", "C", "磷肥景气未转成持续利润。看原料与成品价差、出口及库存。"],
  ["000568", "C", "单季扣非仍大幅下降，滚动经营现金几乎全被购建消耗。等批价、库存及回款同时改善。"],
  ["002438", "C", "核电认证向利润转换慢。以阀门交付、合同负债和回款拐点作为重启条件。"],
  ["562550", "T", "发电运营与电网设备分开跟踪。电价和利用小时改善后重评。"],
  ["513120", "T", "保留海外授权与商业化观察。核前十持仓、融资期限和折溢价后再估。"],
  ["588000", "T", "用于观察硬科技广度。先核半导体集中度和盈利覆盖，避免和硬件重复。"],
  ["159530", "T", "保留量产跟踪。复核零部件对外订单、毛利和回款，再判断指数能否受益。"],
  ["601728", "D", "与移动高度重复，单季扣非更弱。仅在扣除算力投入后股息覆盖和估值均占优时恢复。"],
  ["002555", "D", "买量回收与利润均需证明。新品连续两季贡献正现金后再看。"],
  ["002318", "D", "扣非与经营现金均弱。待剔除一次性项目后主业利润和回款同时转正增长。"],
  ["601012", "D", "前三季归母亏损，单季仍亏损。等组件单位盈利、减值风险和经营现金共同改善。"],
  ["300207", "D", "归母与扣非质量、少数权益及扩产现金均待核。待滚动现金转正再看。"],
  ["520550", "D", "与银行、能源和运营商重叠。需要一篮子港股红利替代个股时重开。"],
  ["513260", "D", "与平台股部分重叠。只有转为指数配置且核清前十权重及溢价后才启用。"],
  ["159928", "D", "保留消费广度观察。白酒和食品权重会改变风险，不能替代安井的独立逻辑。"],
  ["516120", "D", "待多种化工品价差与行业经营现金共同回升再开。"],
  ["513090", "D", "券商对成交量敏感。仅在明确需要交易活跃度敞口时重启。"],
  ["589720", "D", "与港股创新药有主题重合但成分不同。无独立科创药配置需求时归档。"],
 ];
 if(ranked.length!==byCode.size||new Set(ranked.map(row=>row[0])).size!==byCode.size)throw Error('Incomplete December ranking');
 const count={A:0,B:0,C:0,T:0,D:0};
 ranked.forEach(([code,group,note,price,url],i)=>{
  const x=byCode.get(code),p=x.portfolio,included=group==='A',previousRank=p.rank;
  const rank=i+1,groupRank=++count[group];
  x.reviewDec={previousRank,group,groupRank,note,date};
  x.portfolio={...p,included,rank,grade:groups[group],reason:note,weight:included?p.weight:0};
  x.tier=included?'core':'secondary';
  if(code==='601899')Object.assign(x.portfolio,{role:'铜金资源',bucket:'金属资源'});
  if(price){x.snapshot={price,time:close};x.reviewDec.quoteSource=url;}
  if(included)delete x.rankReview;
  else x.rankReview={date,group,groupRank,previousRank,candidateRank:rank-count.A,reason:note,
   anchor:x.reportPeriod||'见披露记录',evidenceDate:x.modelReviewedAt||x.fullReview?.date||date,
   pricing:x.entryReview?x.model.reference:x.fullReview?.priceDecision||'保留原有价格核验限制'};
 });
 const allocated=r.assets.reduce((n,x)=>n+x.portfolio.weight,0);
 Object.assign(r.portfolio,{allocated,reserve:r.portfolio.equity-allocated,
  method:'最多15个条件核心，按持续盈利、现金兑现、估值及风险重叠分配研究时间。五家专项跟踪次序独立于长期席位。',
  changes:'紫金进入核心，权重待定。国电南瑞、吉比特转候补，安井复核后留在候补。中际旭创、盛弘股份、兆易创新进入条件核心，权重待定。长江电力、东鹏饮料转候补，工业富联列候补第 2。研究仓位上限不自动转为目标权重。'});
 Object.assign(r.excludedReview,{date,count:r.assets.length-count.A,
  method:'候补按周复核，事件观察等待财报或经营变化，主题观察跟踪行业。归档项仅在筛选或搜索时展示，保留原风险提醒。',
  groups:'15 家优先候补，20 家事件观察，4 只主题 ETF，11 项归档。',
  scope:'原 61 项中 22 项更新收盘快照、五家重估。再新增四家及其情景，合计 65 项。其他资产沿用原模型与到期限制。ETF 未重算成分权重。'});
 r.asOf=date;
 r.decMacro=[
  ['中国制造业 · 11月','制造业 PMI 49.4。','关注订单能否转化为出货和回款。','https://www.stats.gov.cn/sj/sjjd/202611/t20261130_1965954.html'],
  ['国内价格 · 12月9日','11月工业购进价格同比涨8.4%，出厂价格涨5.3%。','加工企业需核实成本转嫁，不能用行业均值代替个股毛利。','https://www.stats.gov.cn/xxgk/sjfb/zxfb2020/202612/t20261209_1966049.html'],
  ['美国利率 · 12月9日','联邦基金目标区间上调25个基点至4%–4.25%。','单独测算退出倍数下降后的价格上限。','https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm'],
  ['铝价 · 12月11日','SMM A00 铝均价 20,180 元/吨。','与三季度约 23,723 元/吨的均价分开看，云铝增加低价持续情景。','https://smm.com.cn/price']
 ].map(([title,fact,inference,url])=>({title,fact,inference,url}));
 // Close the disclosure gap without renewing the expired valuation.
 const z=byCode.get('02057'),zSource='https://static.cninfo.com.cn/finalpage/2026-11-18/1225677010.PDF';
 const zFact='2026年第三季度件量102.41亿件，同比增长7%，调整后净利同比增2.6%，经营现金流37.21亿元。';
 const zNext='核验单票利润、网络补贴及股东现金后重建估值。';
 delete z.nextDisclosure;
 Object.assign(z,{source:zSource,sources:[['中通三季度业绩',zSource]],fact:zFact,reportPeriod:'2026Q3',catalyst:zNext,executionHold:true,executionHoldReason:zNext,verification:zFact});
 z.fullReview={date,reportPeriod:'2026Q3',facts:zFact,cash:'经营现金仍需扣除维持性资本支出。',judgment:z.reviewDec.note,priceDecision:'旧模型已到期，只供历史比较。',limitation:zNext,source:zSource,report};
 z.quarterReview={date,depth:'disclosure',status:'第三季度业绩已披露',fields:{经营:zFact,待核:zNext},sources:z.sources};
 Object.assign(z.audit,{stage:'三季报已更新，估值到期',done:zFact,missing:zNext,next:zNext});
 z.analysis={verdict:z.reviewDec.note,quality:zFact,basis:'历史估值待重建',reflexivity:zNext};
 r.focusCodes=['002028','002463','601899','000807','603345'];
 const models={
  "601899":{"shares": 266, "low": 11, "labels": ["矿铜实现价 · 元/吨", "矿金实现价 · 元/克", "其他归母变化 · 亿"], "sc": [[75000, 700, -25, 9], [82000, 780, 0, 12], [95000, 920, 50, 14]], "formula": "690 + (铜价−89,539) × 0.005225 + (金价−868) × 0.54 + 其他变化。690 亿沿用上次正常化起点，含四季度约 132 亿假设。铜 95 万吨、金 90 吨，分别按 55%、60% 传导。仅测价格变化，产量、成本与权益变动在其他项反映。", "gate": "卡莫阿 2027 年指引为全矿 30–35 万吨。核对公司权益产量、金锭单位成本和新增并购支出。若金铜同步下行，改用压力情景。", "url": "https://static.cninfo.com.cn/finalpage/2026-10-24/1225620996.PDF#page=8", "more": "https://www.ivanhoemines.com/wp-content/uploads/20261103-IVN-Q3-Financial-Results-ABF.pdf#page=1"},
  "000807":{"shares": 34.6796, "low": 6.5, "labels": ["铝均价含税 · 元/吨", "吨成本变化不含税 · 元", "其他归母变化 · 亿"], "sc": [[19000, 450, 0, 6], [21500, 200, 0, 7], [23500, 0, 0, 8.5]], "formula": "39.1745 × 4 + [(铝价−23,722.62) ÷ 1.13 − 成本变化] × 0.02002 + 其他变化。单季扣非年化只作价格敏感度起点。以 308 万吨产能近似风险量，传导 65%，1.13 为含税折算假设。正成本变化表示成本上升。", "gate": "关注铝价、氧化铝采购、电价及实际销量。现货与季度均价有时间差。对比若铝价全年停在 20,180，基准利润将明显下降。", "url": "https://static.cninfo.com.cn/finalpage/2026-10-30/1225643518.PDF#page=3", "more": "https://quote.cfi.cn/ybdata.aspx?id=20261201000005"},
  "603345":{"shares": 3.33288932, "low": 16, "labels": ["营收 · 亿", "归母净利率 · %"], "sc": [[188, 7, 15], [205, 8, 18], [220, 9, 21]], "formula": "营业收入 × 归母净利率。过去四季收入约 182.83 亿，基准收入高约 12%。前三季扣非净利率约 7.80%。不为并表增长单独增加估值倍数。", "gate": "鼎味泰自 2025 年 7 月并表，第三季度可比性更好。看调制品和菜肴增速、经销商库存、销售费用率，以及合同负债消化后的经营现金。", "url": "https://static.cninfo.com.cn/finalpage/2026-10-29/1225634869.PDF#page=1", "more": "https://static.cninfo.com.cn/finalpage/2026-10-29/1225634825.PDF#page=1"},
  "002463":{"shares": 19.5, "low": 17, "labels": ["营收 · 亿", "归母净利率 · %"], "sc": [[340, 20, 15], [385, 23, 19], [440, 25, 23]], "formula": "营业收入 × 归母净利率。用 19.5 亿股预留稀释，11 月 6 日约 19.34 亿股。基准每季平均收入约 96 亿，接近当季 95.36 亿，不外推单季高利润率。", "gate": "跟踪同口径的应收和库存环比、泰国良率、回款与资本开支。若销售放缓且应收继续增长，压力情景更相关。", "url": "https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12664696&stockid=002463", "more": "https://static.cninfo.com.cn/finalpage/2026-08-26/1225502252.PDF#page=14"},
  "002028":{"shares": 7.86763, "low": 18, "labels": ["营收 · 亿", "归母净利率 · %"], "sc": [[290, 11.5, 15], [330, 13.3, 20], [365, 14.5, 23]], "formula": "营业收入 × 归母净利率。滚动营收约 254.74 亿，基准比它高约 30%。模型采用三季末股本，若新增发股应调整分母和新增利润。", "gate": "第三季度毛利率约 30.88%，上年同期约 33.25%。复核变压器产品结构、应收账龄、预收款转交付和实际股本变化。", "url": "https://disc.static.szse.cn/disc/disk03/finalpage/2026-10-24/c6e6cfa9-0b00-4af0-81ad-c1b5e9fe038e.PDF#page=1", "more": "https://static.cninfo.com.cn/finalpage/2026-08-15/1225473691.PDF#page=44"},
 };
 const theses={
  '002028':['海外认证、开关和变压器订单支持增长。低毛利产品占比增加会削弱利润弹性，第三季度经营现金约7.56亿元。','毛利率持续低于30%，或库存增加且回款恶化。','89–94元再核交付，85元以下先排查基本面。'],
  '002463':['高速交换机板已批量出货。第三季度收入环比增27.6%，应收和库存分别增21.1%和18.2%。单季回款改善，但扩产仍占用现金。','应收连续两季跑赢收入，或新增产能利用率和毛利率同步走弱。','68.62–72.66元复核回款及泰国良率。'],
  '601899':['低成本矿山支持盈利，金铜涨价红利可能消退。卡莫阿全矿指引不能全算为权益产量。赤峰黄金持股25.85%，不预支并表协同。','金铜实现价同时下降，卡莫阿恢复延期或并购回报偏低。','22.17元附近再评估金铜实现价和成本。'],
  '000807':['水电铝有成本优势，高价差未必持续。若全年铝价维持20,180元/吨，吨成本增200元，7倍PE下情景价约18.15元，12.5%回报上限约16.13元。','铝价持续低于20,000元/吨且电价或氧化铝成本抬升。','19元重审价差，16–18元仍需成本验证。'],
  '603345':['调制品和菜肴有自然增长，鼎味泰并表增量会减弱。前三季扣非净利率约7.8%，合同负债增加也支持了现金流。','扣非净利率长期低于8%或经销商库存增加。','约70元复核终端动销和利润率。']
 };
 for(const code of r.focusCodes){
  const x=byCode.get(code),m=models[code],[driver,fail,watch]=theses[code];
  const earnings=m.sc.map(([a,b,c])=>{
   if(code==='601899')return 690+(a-89539)*.005225+(b-868)*.54+c;
   if(code==='000807')return 39.1745*4+((a-23722.62)/1.13-b)*.02002+c;
   return a*b/100;
  });
  const multiples=m.sc.map(s=>s.at(-1));
  x.decModel={...m,earnings,driver,fail,watch};
  delete x.metalsReview;delete x.powerReview;delete x.wusReview;
  const pricing='2027年归母利润 ÷ 股本 × 退出PE。以基准价格反推12.5%–15%一年价格回报，不含股息及税费。';
  x.model={type:'eps',inputs:earnings.map(n=>n/m.shares),multiples,extra:[0,0,0],annualReturnRates:[.10,.125,.15],
   timeBasis:'earnings-year',forecastYear:2027,valuationDate:close,targetDate:'2027-12-11',evidenceUrl:m.url,reference:pricing};
  Object.assign(x,{modelReviewedAt:date,modelReviewDueAt:'2027-01-30',gate:'pending',conditionStatus:'pending',
   valuationStatus:x.executionHold?'sensitivity':'conditional',catalyst:m.gate,risk:fail,verification:driver,source:m.url});
  if(x.executionHold)x.executionHoldReason=m.gate;
  x.sources=[['三季报',m.url],['经营依据',m.more],['12月11日行情',x.reviewDec.quoteSource]];
  if(code==='601899')x.sources.push(['赤峰黄金交割','https://static.cninfo.com.cn/finalpage/2026-10-23/1225617035.PDF']);
  if(code==='000807')x.sources.push(['铝价',r.decMacro[3].url]);
  const {facts,cash}=x.fullReview;
  x.fact=facts+' '+cash;
  x.fullReview={date,reportPeriod:'2026Q3',facts,cash,judgment:driver,priceDecision:pricing,limitation:m.gate,source:m.url,report};
  x.quarterReview={date,depth:'detailed',status:'三季度与一年回报重算',fields:{财务事实:facts,现金:cash,复核:m.gate},sources:x.sources};
  x.audit={date,stage:'情景已更新，经营待验证',done:pricing,missing:m.gate,next:m.gate,conclusion:watch};
  const bridge=m.sc.map((s,i)=>m.labels.map((l,j)=>l+' '+s[j]).join('，')+'。归母 '+earnings[i].toFixed(2)+' 亿元，退出 '+multiples[i]+' 倍。');
  x.analysis={verdict:x.reviewDec.note,quality:cash,bridge,basis:m.formula+' '+pricing,reflexivity:driver,confirm:m.gate,fail,limit:m.gate};
  if(x.rankReview)Object.assign(x.rankReview,{pricing,anchor:'2026Q3及一年情景',evidenceDate:date});
 }
}
