'use strict';
{
const date='2026-12-08';
const report='https://github.com/colourschen-bit/A-share-monitor/blob/main/CORE-ASSET-REVIEW-2026-12-08.md';
const data={
 '600941':{
  price:105.14,time:'20261208161455',change:-0.15,
  fact:'前三季主营收入同比−3.7%、扣非归母−8.1%；Q3扣非同比约−0.2%，主营收入仍降5.1%。滚动十二个月合并经营现金减购建约1,140亿元，尚未完成租赁、付息及归母现金对账。',
  pricing:'保留原70.84–77.51元试算区。正常化EPS 6.30元×14倍为88.20元，旧折现和安全余量继续沿用。12月8日收盘价对应约16.7倍正常化EPS；若仅给14倍，需EPS 7.51元才支撑该快照价格，尚未留余量。',
  next:'12月11日16:00–17:00（北京时间）业绩说明会：主营收入何时企稳、算力投资与租赁后股息覆盖。',
  sources:[['2026三季报','https://static.cninfo.com.cn/finalpage/2026-10-21/1225613028.PDF'],['三季度业绩说明会公告','https://www.hkexnews.hk/listedco/listconews/sehk/2026/1204/2026120401812_c.pdf']]
 },
 '600036':{
  price:42.27,time:'20261208161454',change:-0.40,
  fact:'Q3普通股BPS 46.87元，前三季归母增长2.38%、净息差1.82%；不良率0.94%持平，关注率升至1.59%，逾期率升至1.32%。本次230亿元永续债补充其他一级资本，不并入普通股BPS。',
  pricing:'含权基准PB 0.90倍，对应42.18元及35.86–40.07元关注区。若持续ROE由12%降为11%、成本及增长假设不变，含权区间31.87–35.62元。',
  next:'中期每股派1.043元，A股预计2027年1月5日前后发放。等实施公告确认除权日，另跟踪关注及逾期贷款向不良迁徙。',
  dividend:{perShare:1.043,expected:'2027年1月5日前后',dateConfirmed:false},
  sources:[['2026三季报','https://static.cninfo.com.cn/finalpage/2026-10-31/1225649239.PDF'],['中期利润分配方案','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12743496&stockid=600036'],['永续债发行公告','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12745448&stockid=600036']]
 },
 '002270':{
  price:19.53,time:'20261208161409',change:0.05,
  fact:'前三季电力设备海外用户收入7.09亿元、同比+45.91%；扣非归母增长5.11%，Q3单季增长11.29%。12月7日调研显示海外需求较强；海外维保依赖装机与运行年限，管理层预计最快2030年前后才可能形成较持续需求。',
  pricing:'保留15.08–16.97元试算区。0.95元正常化EPS×21倍为19.95元，保留旧折现与安全余量。不按间接出口推算海外服务收入，不把远期维保提前计入，也不把股份支付视为无成本。12月8日收盘约20.6倍正常化EPS。',
  next:'看海外交付是否转成毛利和回款；拆开电站融资租赁提前还款，核对核心设备业务现金。',
  sources:[['2026三季报','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12660326&stockid=002270'],['12月7日调研记录','https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?CompanyCode=80121960&gather=1&id=12743891']]
 },
 '000333':{
  price:92.72,time:'20261208161457',change:-1.58,
  fact:'前三季归母413.93亿元、同比+9.27%，扣非287.88亿元、同比−22.49%。汇兑损失与对冲收益分属不同口径；金融工具类别亦含股权投资。Q3海外自有品牌收入同比增长逾20%。回购121.06亿元已完成，约1.95%总股本拟注销。',
  pricing:'保留58.42–64.12元试算区。5.80元正常化EPS×13倍为75.40元，旧折现与安全余量继续沿用。全数注销且净利润不变时EPS机械提升约2%，不抵消归母现金与持续盈利的不确定性。12月8日收盘若按13倍估值，需正常化EPS约7.13元才支撑价格，尚未留余量。',
  next:'查年报汇兑与套保的税后净影响、工业主业现金，以及拟注销股份完成情况。',
  sources:[['2026三季报','https://static.cninfo.com.cn/finalpage/2026-10-30/1225645132.PDF'],['11月27日调研记录','https://static.cninfo.com.cn/finalpage/2026-11-27/1225694303.PDF'],['回购实施结果公告','https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12735421&stockid=000333']]
 }
};
for(const [code,d] of Object.entries(data)){
 const x=window.RESEARCH.assets.find(a=>a.code===code);
 if(!x)continue;
 x.snapshot={price:d.price,time:d.time,change:d.change};
 x.catalyst=d.next;
 x.modelReviewedAt=date;
 x.coreAssetReview={date,report,...d};
 if(d.dividend){
  const exBook=x.bankReconciliation.reportedBps-d.dividend.perShare;
  const exValue=exBook*x.model.multiples[1];
  x.coreAssetReview.dividend={...d.dividend,exBook,exValue,exZone:x.model.margin.map(m=>exValue*(1-m))};
  x.bankReconciliation={...x.bankReconciliation,convention:'Q3含权普通股净资产；已公布中期每股1.043元，实际除权前不扣除。除息后同假设对照见本轮专项复核。'};
 }
}
}
