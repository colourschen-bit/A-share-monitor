'use strict';
(() => {
 const source='https://proxy.finance.qq.com/ifzqgtimg/appstock/app/';
 const history=new Map();
 const dateOk=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 // Align with the observatory's completed-day filter. Allow extra time for the HK closing auction.
 function completedThrough(now,market){
  const local=new Date(now.getTime()+28800000);
  const hour=local.getUTCHours(),mins=hour*60+local.getUTCMinutes();
  if(mins<(market==='HK'?16*60+15:16*60))local.setUTCDate(local.getUTCDate()-1);
  return local.toISOString().slice(0,10);
 }
 function series(payload,key,through){
  const entry=payload?.data?.[key];
  if(payload?.code!==0||!entry)return null;
  const adjusted=Array.isArray(entry.qfqday)&&entry.qfqday.length>0;
  const rows=adjusted?entry.qfqday:entry.day;
  if(!Array.isArray(rows))return null;
  const unique=new Map();
  for(const row of rows){
   if(!Array.isArray(row))continue;
   const [date,,rawClose]=row,close=Number(rawClose);
   if(dateOk(date)&&date<=through&&Number.isFinite(close)&&close>0)unique.set(date,close);
  }
  let ema;
  const points=[];
  [...unique].sort(([a],[b])=>a.localeCompare(b)).forEach(([date,close],i)=>{
   ema=i===0?close:close*(2/21)+ema*(19/21);
   if(i>=19)points.push({date,close,ema,gap:(close/ema-1)*100});
  });
  return {points,adjusted};
 }
 function get(key,market){
  if(!/^(?:sh\d{6}|sz\d{6}|hk\d{5})$/.test(key))return Promise.reject(new Error('Invalid symbol'));
  const through=completedThrough(new Date(),market),id=key+':'+through;
  if(history.has(id))return history.get(id).promise;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),10000);
  const url=source+(market==='HK'?'hkfqkline':'fqkline')+'/get?'+new URLSearchParams({param:key+',day,,,260,qfq'});
  const promise=fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-cache'}).then(res=>{
   if(!res.ok)throw new Error('Data unavailable');
   return res.json();
  }).then(payload=>{
   const result=series(payload,key,through);
   if(!result)throw new Error('Missing history');
   // A provider can publish today's bar after the cut-off.
   if(!result.points.length||result.points.at(-1).date!==through)history.delete(id);
   return result;
  }).catch(error=>{history.delete(id);throw error;}).finally(()=>clearTimeout(timeout));
  for(const k of history.keys())if(k.startsWith(key+':')&&k!==id)history.delete(k);
  history.set(id,{promise});
  return promise;
 }
 const element=(tag,cls,label)=>{
  const el=document.createElement(tag);if(cls)el.className=cls;if(label!==undefined)el.textContent=label;return el;
 };
 const svgNS='http://www.w3.org/2000/svg';
 const svg=(tag,attrs,label)=>{
  const el=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(label!==undefined)el.textContent=label;return el;
 };
 const signed=n=> (n>0?'+':'')+n.toFixed(2)+'%';
 function draw(target,rows){
  const W=530,H=150,L=48,R=513,T=15,B=116;
  const min=Math.min(0,...rows.map(p=>p.gap)),max=Math.max(0,...rows.map(p=>p.gap));
  const pad=Math.max(.5,(max-min)*.15),lo=min-pad,hi=max+pad;
  const xx=i=>rows.length===1?(L+R)/2:L+(R-L)*i/(rows.length-1);
  const yy=n=>T+(B-T)*(hi-n)/(hi-lo);
  const graph=svg('svg',{viewBox:'0 0 '+W+' '+H,role:'img',tabindex:0,'aria-label':'日线20EMA乖离率。聚焦后用左右方向键查看日期和数值。'});
  const zero=yy(0);
  graph.append(svg('line',{x1:L,x2:R,y1:zero,y2:zero,class:'ema-zero'}));
  graph.append(svg('text',{x:L-8,y:zero+4,'text-anchor':'end',class:'ema-label'},'0%'));
  const points=rows.map((p,i)=>[xx(i),yy(p.gap)]);
  graph.append(svg('path',{d:'M'+points.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join(' L'),class:'ema-line'}));
  graph.append(svg('text',{x:L,y:140,class:'ema-label'},rows[0].date));
  if(rows.length>1)graph.append(svg('text',{x:R,y:140,'text-anchor':'end',class:'ema-label'},rows.at(-1).date));
  const guide=svg('line',{y1:T,y2:B,class:'ema-guide'}),dot=svg('circle',{r:3.7,class:'ema-dot'});
  graph.append(guide,dot);
  const cursor=element('output','ema-cursor');
  let selected=rows.length-1;
  function select(i){
   selected=i;const p=rows[i],pos=points[i];
   for(const key of ['x1','x2'])guide.setAttribute(key,pos[0]);
   dot.setAttribute('cx',pos[0]);dot.setAttribute('cy',pos[1]);
   cursor.textContent=p.date+' · '+signed(p.gap);
  }
  graph.addEventListener('pointermove',e=>{
   const box=graph.getBoundingClientRect();
   if(!box.width)return;
   const x=(e.clientX-box.left)*W/box.width;
   select(Math.max(0,Math.min(rows.length-1,Math.round((x-L)/(R-L)*(rows.length-1)))));
  });
  graph.addEventListener('pointerleave',()=>select(rows.length-1));
  graph.addEventListener('keydown',e=>{
   const i=e.key==='ArrowLeft'?selected-1:e.key==='ArrowRight'?selected+1:e.key==='Home'?0:e.key==='End'?rows.length-1:null;
   if(i!==null){e.preventDefault();select(Math.max(0,Math.min(rows.length-1,i)));}
  });
  select(selected);
  target.replaceChildren(graph,cursor);
 }
 function mount(after,asset){
  const panel=element('section','ema-panel');
  const head=element('div','ema-head'),title=element('h3','','20EMA 乖离率'),last=element('strong','ema-value');
  head.append(title,last);
  const note=element('p','ema-note','正在获取该标的的已结束交易日日线…');
  note.setAttribute('role','status');
  const content=element('div','ema-content');
  const method=element('p','ema-method','（收盘价 ÷ 20 日 EMA − 1）× 100%，与 A 股机会观察站口径一致。');
  panel.append(head,note,content,method);
  after.after(panel);
  function load(){
   note.textContent='正在获取该标的的已结束交易日日线…';content.replaceChildren();
   get(asset.key,asset.market).then(result=>{
    if(!panel.isConnected)return;
    const {points,adjusted}=result;
    if(!points.length){note.textContent='有效收盘价不足 20 个交易日，暂不计算。';return;}
    const p=points.at(-1);
    last.textContent=signed(p.gap);
    note.textContent='截至 '+p.date+' · 腾讯日线 · '+(adjusted?'前复权':'原始日线（未提供前复权；除权除息可能造成跳变）');
    const controls=element('div','ema-ranges'),plot=element('div','ema-plot');
    controls.setAttribute('aria-label','乖离率图表范围');
    const buttons=[20,60,120].map(n=>{
     const btn=element('button','ema-range',n+'日');
     btn.type='button';
     btn.addEventListener('click',()=>show(n));controls.append(btn);
     return [n,btn];
    });
    function show(n){
     const selected=points.slice(-n);
     for(const [days,button] of buttons)button.setAttribute('aria-pressed',String(n===days));
     draw(plot,selected);
     plot.querySelector('svg')?.setAttribute('aria-description','显示 '+selected.length+' 个实际交易日');
     if(points.length<n)plot.append(element('p','ema-method','可用历史 '+selected.length+' 日'));
    }
    content.append(controls,plot);show(60);
   }).catch(()=>{
    if(!panel.isConnected)return;
    note.textContent='暂时无法获取该标的日线。';
    const retry=element('button','ema-range','重试');retry.type='button';retry.addEventListener('click',load);
    content.replaceChildren(retry);
   });
  }
  load();
  return panel;
 }
 if(typeof module==='object')module.exports={series,completedThrough};
 else window.DASHBOARD_EMA20={mount};
})();
