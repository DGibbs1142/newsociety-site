// Builds social/issue-09/newsociety-anime.mp4 (the moving Witch on the Holy Night Reel).
// Run from a folder holding Anton.woff2 (from fonts/), with Playwright available:
//   NODE_PATH=/opt/node-tools/node_modules node witch-reel-make.js
// then: ffmpeg -framerate 30 -i frames/f%04d.png -f lavfi -i anullsrc=r=44100:cl=stereo \
//   -map 0:v -map 1:a -t 8 -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac -shortest out.mp4
// Copy this pattern for future card Reels: hook on frame one, facts animating in.
const { chromium } = require('playwright');
const fs = require('fs');
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(f).toString('base64');
const anton = font('Anton.woff2');
const C = '#e0679a';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Anton;src:url(${anton}) format('woff2')}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;background:#0a0a0c;color:#f4f3ef;font-family:Inter,Helvetica,sans-serif;position:relative;overflow:hidden}
.bar{position:absolute;left:0;top:0;bottom:0;width:24px;background:${C};transform-origin:top}
.glow{position:absolute;right:-300px;top:-200px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${C}40,transparent 65%)}
.in{position:absolute;inset:150px 90px 170px 116px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace;font-size:30px;letter-spacing:.12em;text-transform:uppercase}
.tag{color:${C};border:3px solid ${C};padding:10px 18px}
.hook{margin-top:110px;font-family:'JetBrains Mono',monospace;font-size:40px;letter-spacing:.06em;text-transform:uppercase;color:${C}}
h1{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:178px;line-height:.95;text-transform:uppercase;margin-top:26px}
h1 span{display:inline-block}
h1 .em{color:${C}}
.rows{margin-top:80px}
.row{display:grid;grid-template-columns:250px 1fr;gap:30px;border-top:4px solid #2a2a30;padding:34px 0;align-items:baseline}
.row b{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:66px;color:${C};text-transform:uppercase}
.row span{font-size:46px;line-height:1.25;font-weight:600}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:30px}
.q{font-size:52px;font-weight:700}
.url{font-family:'JetBrains Mono',monospace;font-size:30px;color:#8470ff;white-space:nowrap}
.a{opacity:0}
</style></head><body><div class="bar a" id="bar"></div><div class="glow"></div><div class="in">
<div class="top a" id="top"><span class="tag">Anime</span><span>NewSociety</span></div>
<div class="hook a" id="hook">A sequel is already coming</div>
<h1><span class="a w" id="w1">Witch</span> <span class="a w" id="w2">on</span> <span class="a w" id="w3">the</span><br><span class="a w" id="w4">Holy</span> <span class="a w em" id="w5">Night.</span></h1>
<div class="rows">
<div class="row a" id="r1"><b>Nov 20</b><span>Opened in theaters in Japan</span></div>
<div class="row a" id="r2"><b>Sequel</b><span>Confirmed after the credits. No date yet.</span></div>
<div class="row a" id="r3"><b>Jan 29</b><span>U.S. and Canada, via Crunchyroll and Sony</span></div>
</div>
<div class="foot a" id="foot"><span class="q">Seeing it in theaters?</span><span class="url">newsociety.netlify.app</span></div>
</div></body></html>`;
// [id, start second, duration, slide px]
const T = [['bar',-1,.1,0],['top',-1,.1,0],['hook',-1,.1,0],['w1',-1,.1,0],['w2',.1,.3,60],['w3',.22,.3,60],['w4',.34,.3,60],['w5',.46,.35,60],
  ['r1',1.6,.45,80],['r2',2.6,.45,80],['r3',3.6,.45,80],['foot',4.8,.5,40]];
const ease = x => 1 - Math.pow(1 - x, 3);
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
  await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  const FPS = 30, N = 8 * FPS;
  for (let f = 0; f < N; f++) {
    const t = f / FPS;
    await p.evaluate(([T, t]) => {
      const ease = x => 1 - Math.pow(1 - x, 3);
      for (const [id, s, d, px] of T) {
        const k = Math.min(1, Math.max(0, (t - s) / d)), e = 1 - Math.pow(1 - k, 3);
        const el = document.getElementById(id);
        el.style.opacity = e;
        el.style.transform = id === 'bar' ? `scaleY(${e})` : `translateY(${(1 - e) * px}px)`;
      }
      // gentle pulse on the question once it's in
      const q = document.querySelector('.q'); const pk = Math.max(0, t - 5.4);
      q.style.transform = `scale(${1 + 0.03 * Math.sin(pk * 4) * (pk > 0 ? 1 : 0)})`;
      q.style.transformOrigin = 'left bottom';
    }, [T, t]);
    await p.screenshot({ path: `frames/f${String(f).padStart(4, '0')}.png` });
  }
  await b.close();
  console.log('frames', N);
})();
