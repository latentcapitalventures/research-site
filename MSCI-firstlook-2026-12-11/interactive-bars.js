const FOOT={id:'foot',afterDraw(c){const x=c.ctx;x.save();x.font='600 11px "IBM Plex Sans",system-ui,sans-serif';x.fillStyle='#5C564C';x.textAlign='right';x.fillText('Latent Capital · @latent__capital',c.canvas.getBoundingClientRect().width-6,c.height/(window.devicePixelRatio||1)-4);x.restore();}};
Chart.register(FOOT);
const NARROW={id:'narrowTip',beforeUpdate(c){const t=c.options.plugins.tooltip;const W=c.canvas.getBoundingClientRect().width;const s=W<480?10:12;t.bodyFont=Object.assign({},t.bodyFont||{}, {size:s});t.titleFont=Object.assign({},t.titleFont||{}, {size:s});t.footerFont=Object.assign({},t.footerFont||{}, {size:s});t.padding=W<480?6:8;t.boxPadding=W<480?3:4;}};
Chart.register(NARROW);
const CLAMP={id:'clampTip',beforeTooltipDraw(c,a){const t=a.tooltip;if(!t)return;const W=c.canvas.getBoundingClientRect().width,H=c.canvas.getBoundingClientRect().height;const x0=t.x,y0=t.y;t.x=Math.max(2,Math.min(t.x,W-t.width-2));t.y=Math.max(2,Math.min(t.y,H-t.height-2));if(t.caretX!==undefined)t.caretX-=(x0-t.x);}};
Chart.register(CLAMP);Chart.defaults.font.family='"IBM Plex Sans",system-ui,sans-serif';Chart.defaults.color='#1B1A17';Chart.defaults.layout={padding:{bottom:22,right:8}};
const CFG=JSON.parse(document.getElementById('chart-cfg').textContent);
window.__charts={};
const PEER_NAMES=["MSCI", "MCO", "FDS", "SPGI — Q4 EPS not found", "ICE — Q4 EPS not found"];
const PEER_COLS=["#B86B3C", "#3D5A80", "#C9A227", "#2C6E49", "#6B4C7A"];
for(const [id,cfg] of CFG){cfg.options=cfg.options||{};cfg.options.responsive=true;cfg.options.maintainAspectRatio=false;cfg.options.interaction=cfg.options.interaction||{mode:'index',intersect:false};cfg.options.plugins=cfg.options.plugins||{};
 cfg.options.plugins.tooltip={callbacks:{label:(ctx)=>{const v=ctx.raw;if(v===null||v===undefined){return ctx.dataset.label.includes('not found')?ctx.dataset.label:ctx.dataset.label+': blank (not printed)';}return ctx.dataset.label+': '+(typeof v==='number'?v.toLocaleString():v);}}};
 if(!cfg.options.plugins.legend)cfg.options.plugins.legend={labels:{boxWidth:12}};
 if(id==='c_peer'){cfg.options.plugins.legend.labels.generateLabels=()=>PEER_NAMES.map((n,i)=>({text:n,fillStyle:PEER_COLS[i],strokeStyle:PEER_COLS[i],lineWidth:0,hidden:false,index:i}));
   cfg.options.plugins.tooltip={filter:(it)=>it.raw!==null&&it.raw!==undefined,callbacks:{label:(ctx)=>PEER_NAMES[ctx.dataIndex]+': '+ctx.raw+'×',afterBody:(items)=>items.length?[]:['No multiple: Q4 EPS not found'],title:function(items){if(items.length)return items.map(i=>i.label);const dp=this._active&&this._active.length?this._active:((this.dataPoints)||[]);const k=dp.length?(dp[0].index!==undefined?dp[0].index:dp[0].dataIndex):undefined;return k!==undefined&&PEER_NAMES[k]?[PEER_NAMES[k]]:[''];}}};}
 window.__charts[id]=new Chart(document.getElementById(id),cfg);}
