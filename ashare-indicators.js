'use strict';
(() => {
 const tencent='https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get';
 const eastmoney='https://datacenter-web.eastmoney.com/api/data/v1/get';
 const cache=new Map(),decimal=new Intl.NumberFormat('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const eligible=x=>x.kind==='stock'&&({SH:/^sh\d{6}$/,SZ:/^sz\d{6}$/})[x.market]?.test(x.key)&&x.key.slice(2)===x.code;
 const dateOk=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 const numeric=v=>typeof v==='number'||typeof v==='string'&&v.trim()!==''?Number(v):NaN;
 const shanghai=now=>new Date(now.getTime()+8*3600000);
 function completedThrough(now){
  const local=shanghai(now);
  if(local.getUTCHours()<16)local.setUTCDate(local.getUTCDate()-1);
  return local.toISOString().slice(0,10);
 }
 function volumePoints(body,key,through){
  const rows=body?.data?.[key]?.day;
  if(body?.code!==0||!Array.isArray(rows))throw new Error('Missing raw daily bars');
  const days=new Map();
  for(const row of rows){
   if(!Array.isArray(row))continue;
   const [date,rawOpen,rawClose,,,rawVolume]=row,open=numeric(rawOpen),close=numeric(rawClose),volume=numeric(rawVolume);
   if(!dateOk(date)||date>through||!Number.isFinite(open)||open<=0||!Number.isFinite(close)||close<=0||!Number.isFinite(volume)||volume<=0)continue;
   days.set(date,{up:close>open?volume:0,down:close<open?volume:0});
  }
  const sorted=[...days].sort(([a],[b])=>a.localeCompare(b));
  let up=0,down=0;
  const points=[];
  sorted.forEach(([date,day],i)=>{
   up+=day.up;down+=day.down;
   if(i>=20){up-=sorted[i-20][1].up;down-=sorted[i-20][1].down;}
   if(i>=19)points.push({date,value:down>0?up/down:null});
  });
  return points.slice(-60);
 }
 function marginPoints(body,code,through){
  if(body?.code===9201&&!body.result)return [];
  if(!body?.success||!Array.isArray(body.result?.data))throw new Error('Missing margin disclosures');
  const days=new Map();
  for(const row of body.result.data){
   const date=typeof row?.DATE==='string'?row.DATE.slice(0,10):'',value=numeric(row?.RZYE);
   if(row?.SCODE===code&&dateOk(date)&&date<=through&&Number.isFinite(value)&&value>=0&&!days.has(date))days.set(date,value/1e8);
  }
  return [...days].sort(([a],[b])=>a.localeCompare(b)).slice(-60).map(([date,value])=>({date,value}));
 }
 function request(id,url,parse){
  const previous=cache.get(id);
  if(previous&&previous.until>Date.now())return previous.promise;
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
  const item={until:Infinity,promise:null};
  item.promise=fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-cache'}).then(response=>{
   if(!response.ok)throw new Error('Indicator unavailable');
   return response.json();
  }).then(parse).then(points=>{
   item.until=Date.now()+(points.length?180000:60000);
   return points;
  }).catch(error=>{cache.delete(id);throw error;}).finally(()=>clearTimeout(timeout));
  for(const [key,entry] of cache)if(entry.until<=Date.now())cache.delete(key);
  cache.set(id,item);
  return item.promise;
 }
 const tag=(name,cls,label)=>{
  const el=document.createElement(name);if(cls)el.className=cls;if(label!==undefined)el.textContent=label;
  return el;
 };
 const svg=(name,attrs)=>{
  const el=document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  return el;
 };
 function plot(host,points,metric){
  const available=points.filter(p=>p.value!==null);
  if(available.length<2)return;
  const values=available.map(p=>p.value);
  if(metric.reference!==undefined)values.push(metric.reference);
  const W=270,H=48,L=4,R=266,T=4,B=44;
  const min=Math.min(...values),max=Math.max(...values),pad=Math.max((max-min)*.08,min===max?Math.max(.01,min*.02):.00001);
  const x=i=>L+(R-L)*i/(points.length-1),y=v=>T+(B-T)*(max+pad-v)/(max-min+2*pad);
  const graph=svg('svg',{viewBox:'0 0 '+W+' '+H,preserveAspectRatio:'none',tabindex:0,role:'img','aria-label':metric.title+'历史，聚焦后用左右方向键查看日期和数值'});
  if(metric.reference!==undefined)graph.append(svg('line',{x1:L,x2:R,y1:y(metric.reference),y2:y(metric.reference),class:'ema-zero'}));
  let segment=false,path='';
  points.forEach((p,i)=>{
   if(p.value===null){segment=false;return;}
   path+=(segment?' L':' M')+x(i).toFixed(2)+' '+y(p.value).toFixed(2);
   segment=true;
  });
  const guide=svg('line',{y1:T,y2:B,class:'ema-guide'}),dot=svg('circle',{r:2.8,class:'ema-dot'});
  graph.append(svg('path',{d:path.trim(),class:'ema-line'}),guide,dot);
  const cursor=tag('output','ema-cursor');
  let selected=points.length-1;
  function select(index){
   selected=Math.max(0,Math.min(points.length-1,index));
   const p=points[selected],at=x(selected);
   guide.setAttribute('x1',at);guide.setAttribute('x2',at);
   dot.setAttribute('visibility',p.value===null?'hidden':'visible');
   if(p.value!==null){dot.setAttribute('cx',at);dot.setAttribute('cy',y(p.value));}
   cursor.textContent=p.date+' · '+(p.value===null?'不可计算':metric.format(p.value));
  }
  graph.addEventListener('pointermove',e=>{
   const box=graph.getBoundingClientRect();
   if(box.width)select(Math.round(((e.clientX-box.left)*W/box.width-L)/(R-L)*(points.length-1)));
  });
  graph.addEventListener('pointerleave',()=>select(points.length-1));
  graph.addEventListener('keydown',e=>{
   const index={ArrowLeft:selected-1,ArrowRight:selected+1,Home:0,End:points.length-1}[e.key];
   if(index!==undefined){e.preventDefault();select(index);}
  });
  select(selected);
  host.append(graph,cursor);
 }
 function card(root,metric){
  const box=tag('section','ashare-indicator'),title=tag('h4','',metric.title),value=tag('strong','','—');
  const note=tag('p','ema-note'),body=tag('div','ashare-trend'),method=tag('p','ema-method',metric.method);
  note.setAttribute('role','status');
  box.append(title,value,note,body,method);root.append(box);
  function load(){
   note.textContent='正在读取 '+metric.source+'…';body.replaceChildren();
   metric.load().then(points=>{
    if(!box.isConnected)return;
    const last=points.at(-1);
    if(!last){note.textContent=metric.empty;return;}
    value.textContent=last.value===null?'—':metric.format(last.value);
    note.textContent='截至 '+last.date+' · '+metric.source+(last.value===null?' · 阴线成交量为零':'');
    plot(body,points,metric);
   }).catch(()=>{
    if(!box.isConnected)return;
    note.textContent='暂时无法读取 '+metric.source+'。';
    const retry=tag('button','ema-range','重试');retry.type='button';retry.addEventListener('click',load);body.append(retry);
   });
  }
  load();
 }
 function mount(panel,asset){
  if(!eligible(asset))return;
  const group=tag('div','ashare-indicators');panel.append(group);
  card(group,{
   title:'20 日阳阴量比',source:'腾讯日线',method:'近 20 个已收盘且有成交的交易日，阳线成交量 ÷ 阴线成交量；平盘不计量。',
   format:v=>decimal.format(v)+' 倍',reference:1,empty:'有效日线不足 20 个交易日。',load(){
    const through=completedThrough(new Date());
    return request('volume:'+asset.key+':'+through,tencent+'?'+new URLSearchParams({param:asset.key+',day,,,90,'}),body=>volumePoints(body,asset.key,through));
   }
  });
  card(group,{
   title:'融资余额',source:'东方财富',method:'融资未偿余额，以披露日期为准。',
   format:v=>decimal.format(v)+' 亿元',empty:'暂无可用的融资余额披露。',load(){
    const through=shanghai(new Date()).toISOString().slice(0,10);
    const params=new URLSearchParams({reportName:'RPTA_WEB_RZRQ_GGMX',columns:'DATE,SCODE,RZYE',filter:'(SCODE="'+asset.code+'")',sortColumns:'DATE',sortTypes:'-1',pageNumber:'1',pageSize:'60',source:'WEB',client:'WEB'});
    return request('margin:'+asset.code+':'+through,eastmoney+'?'+params,body=>marginPoints(body,asset.code,through));
   }
  });
 }
 if(typeof module==='object')module.exports={eligible,completedThrough,volumePoints,marginPoints};
 else window.DASHBOARD_ASHARE_INDICATORS={mount};
})();
