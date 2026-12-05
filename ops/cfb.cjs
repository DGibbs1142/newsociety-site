const { chromium } = require('playwright');
const fs=require('fs');
const css = `
@font-face{font-family:Anton;src:url(file://${process.cwd()}/node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2)}
@font-face{font-family:JBM;src:url(file://${process.cwd()}/node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2)}
*{margin:0;box-sizing:border-box}
body{width:var(--w);height:var(--h);background:#0a0a0c;color:#f2f2f4;position:relative;overflow:hidden}
.glow{position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,#6e56ff55,transparent 65%);right:-300px;top:-300px}
.wrap{position:absolute;inset:0;padding:96px 84px;display:flex;flex-direction:column}
.label{font-family:JBM;font-size:30px;letter-spacing:.08em;color:#8470ff;text-transform:uppercase;display:flex;align-items:center;gap:16px}
.dot{width:16px;height:16px;border-radius:50%;background:#ff3b3b}
h1{font-family:Anton;font-size:124px;line-height:.98;text-transform:uppercase;margin-top:40px}
h1 em{font-style:normal;color:#6e56ff}
.stats{margin-top:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.st{border:2px solid #2c2c33;padding:22px 10px;text-align:center}
.st b{display:block;font-family:Anton;font-size:84px;line-height:1}
.st span{font-family:JBM;font-size:26px;color:#808088;letter-spacing:.06em}
.q{margin-top:36px;font-family:JBM;font-size:36px;letter-spacing:.03em;text-transform:uppercase;border:2px solid #6e56ff;padding:24px 30px}
.foot{margin-top:40px;display:flex;justify-content:space-between;font-family:JBM;font-size:26px;letter-spacing:.06em;color:#808088;text-transform:uppercase}
.foot b{color:#f2f2f4;font-weight:500}`;
const body=`<div class="glow"></div><div class="wrap"><div class="label"><span class="dot"></span>// sports · college football</div><h1>No. 1 Miami<br>walks into<br><em>South Bend.</em></h1><div class="stats" style="grid-template-columns:1fr 1fr"><div class="st"><b>A</b><span>MIAMI</span></div><div class="st"><b>B</b><span>NOTRE DAME</span></div></div><div class="q">Who wins tonight? A or B ↓</div><div class="foot"><b>NewSociety</b><span>Sat Nov 7 · 7:30 PM ET · NBC</span></div></div>`;
(async()=>{ const b=await chromium.launch();
 for(const [n,w,h] of [['ig',1080,1350],['tt',1080,1920]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  fs.writeFileSync('cfb/_s.html',`<!doctype html><html><head><meta charset="utf-8"><style>:root{--w:${w}px;--h:${h}px}${css}</style></head><body>${body}</body></html>`);
  await p.goto('file://'+process.cwd()+'/cfb/_s.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(200);
  await p.screenshot({path:`cfb/${n}-miami-nd.png`}); }
 await b.close(); })();
