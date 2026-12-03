
const FOOT={id:'foot',afterDraw(c){const x=c.ctx;x.save();x.font='600 11px "IBM Plex Sans",system-ui,sans-serif';x.fillStyle='#5C564C';x.textAlign='right';x.fillText('Latent Capital · @latent__capital',c.width/(window.devicePixelRatio||1)-6,c.height/(window.devicePixelRatio||1)-4);x.restore();}};
Chart.register(FOOT);
Chart.defaults.font.family='"IBM Plex Sans",system-ui,sans-serif';Chart.defaults.color='#1B1A17';
Chart.defaults.layout={padding:{bottom:22,right:8}};
const CFG=JSON.parse(document.getElementById('chart-cfg').textContent);
for(const [id,cfg] of CFG){cfg.options=cfg.options||{};cfg.options.responsive=true;cfg.options.maintainAspectRatio=false;
 cfg.options.interaction=cfg.options.interaction||{mode:'index',intersect:false};
 cfg.options.plugins=cfg.options.plugins||{};const ev=cfg.options.plugins.evnotes;
 cfg.options.plugins.tooltip={callbacks:{label:(ctx)=>{const v=ctx.raw;if(v===null||v===undefined)return ctx.dataset.label+': blank (not printed / n/a)';if(Array.isArray(v))return ctx.dataset.label+': '+v[0]+' to '+v[1];return ctx.dataset.label+': '+(typeof v==='number'?v.toLocaleString():v);},
   afterBody:(items)=>{if(!ev)return '';const l=items[0].label;return ev[l]?['',ev[l]]:'';}}};
 cfg.options.plugins.legend={labels:{boxWidth:12}};
 new Chart(document.getElementById(id),cfg);}
