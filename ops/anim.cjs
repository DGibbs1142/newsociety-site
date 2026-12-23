// Animated NewSociety graphic: node anim.cjs config.json
// config: {out, label, headline (html, <em> for accent line), rows:[[title,sub,val]], q, foot, hook?}
// hook (Dec 3, Danny approved): frame 1 shows the debate question in huge type for ~1.2s, then the card plays.
// hook defaults to the question part of q (text up to the first '?'); set hook:false to turn it off.
const { chromium } = require('playwright');
const fs = require('fs');
const { execFileSync } = require('child_process');
const cfg = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = cfg.out; fs.mkdirSync(out + '/frames', { recursive: true });
for (const f of fs.readdirSync(out + '/frames')) fs.unlinkSync(out + '/frames/' + f);

const css = fs.readFileSync('cfb.cjs', 'utf8').match(/const css = `([\s\S]*?)`;/)[1].replace(/\$\{process\.cwd\(\)\}/g, process.cwd()) + `
.list{margin-top:90px;display:flex;flex-direction:column;gap:18px}
.row{display:grid;grid-template-columns:80px 1fr auto;align-items:center;border:2px solid #2c2c33;padding:22px 26px;position:relative;overflow:hidden}
.row .bar{position:absolute;left:0;top:0;bottom:0;width:6px;background:#6e56ff}
.row .n{font-family:Anton;font-size:72px;color:#6e56ff;line-height:1}
.row .t{font-family:Anton;font-size:52px;text-transform:uppercase;line-height:1.05}
.row .t small{display:block;font-family:JBM;font-size:24px;color:#808088;letter-spacing:.06em;margin-top:8px}
.row .k{font-family:JBM;font-size:34px;color:#f2f2f4;letter-spacing:.04em;font-weight:700}
.foot{margin-top:auto !important}
.anim{will-change:transform,opacity}
.cta{margin-top:40px;font-family:Anton;font-size:64px;text-transform:uppercase;color:#f2f2f4;text-align:center;border:3px solid #6e56ff;background:#6e56ff;padding:22px 20px;line-height:1.05}
#hook{position:fixed;inset:0;z-index:10;background:#0b0b0e;display:flex;flex-direction:column;justify-content:center;padding:0 84px;gap:36px}
#hook .hl{font-family:JBM;font-size:34px;letter-spacing:.14em;color:#8f7bff;text-transform:uppercase}
#hook .hq{font-family:Anton;font-size:170px;line-height:.95;text-transform:uppercase;color:#f2f2f4}
#hook .hq em{font-style:normal;color:#6e56ff}
.cta small{display:block;font-family:JBM;font-size:28px;letter-spacing:.08em;color:#e8e4ff;margin-top:8px;text-transform:none}`;

const hookText = cfg.hook === false ? '' : (cfg.hook || (cfg.q.includes('?') ? cfg.q.slice(0, cfg.q.indexOf('?') + 1) : ''));
const HOOK = hookText ? 1.2 : 0;
const W = 1080, H = 1920, SZ = 124, FPS = 30, DUR = 8 + HOOK;
const [line1, em] = cfg.headline.split('<em>');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>:root{--w:${W}px;--h:${H}px}${css}</style></head><body>
<div class="glow anim" id="glow"></div>${hookText ? `<div id="hook"><div class="hl">● ${cfg.label}</div><div class="hq">${hookText}</div></div>` : ''}<div class="wrap">
<div class="label anim" data-a="fade" data-s="-0.45"><span class="dot"></span>${cfg.label}</div>
<h1 style="font-size:${SZ}px"><span class="anim" style="display:inline-block" data-a="up" data-s="-0.25">${line1}</span>${em ? `<em class="anim" style="display:inline-block" data-a="pop" data-s="0.05"><em>${em.replace('</em>', '')}</em></em>` : ''}</h1>
<div class="list">${cfg.rows.map((r, i) => `<div class="row anim" data-a="left" data-s="${0.15 + i * 0.2}"><div class="bar anim" data-a="bar" data-s="${0.15 + i * 0.2}"></div><div class="n">${cfg.nums ? cfg.nums[i] : i + 1}</div><div class="t">${r[0]}<small>${r[1]}</small></div><div class="k anim" data-a="pop" data-s="${0.3 + i * 0.2}">${r[2]}</div></div>`).join('')}</div>
<div class="q anim" data-a="q" data-s="${0.45 + cfg.rows.length * 0.2}">${cfg.q}</div>
${cfg.cta === false ? '' : `<div class="cta anim" data-a="up" data-s="5.2">${cfg.cta || 'Follow for a new debate every night<small>sports · anime · pop culture · NY/NJ</small>'}</div>`}
<div class="foot anim" data-a="fade" data-s="${0.6 + cfg.rows.length * 0.2}"><b>NewSociety</b><span>${cfg.foot}</span></div>
</div>
<script>
const ease=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
const back=x=>{x=Math.min(Math.max(x,0),1);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
window.setT=T=>{
 const HK=${HOOK}; const t=T-HK;
 const hk=document.getElementById('hook');
 if(hk){const f=Math.min(Math.max((T-(HK-0.3))/0.3,0),1);hk.style.opacity=1-f;hk.style.transform='scale('+(1+0.04*Math.min(T/HK,1)+0.06*f)+')';hk.style.display=f>=1?'none':'flex';}
 document.querySelectorAll('[data-a]').forEach(el=>{
  const s=+el.dataset.s, p=(t-s)/0.45, a=el.dataset.a;
  if(a==='fade'){el.style.opacity=ease(p);}
  else if(a==='up'){el.style.opacity=ease(p);el.style.transform='translateY('+(60*(1-ease(p)))+'px)';}
  else if(a==='pop'){el.style.opacity=ease(p*1.5);el.style.transform='scale('+(0.6+0.4*back(p))+')';el.style.transformOrigin='left center';}
  else if(a==='left'){el.style.opacity=ease(p);el.style.transform='translateX('+(-140*(1-ease(p)))+'px)';}
  else if(a==='bar'){el.style.transform='scaleY('+ease(p)+')';el.style.transformOrigin='top';}
  else if(a==='q'){const e=ease(p);el.style.opacity=e;el.style.transform='translateY('+(30*(1-e))+'px)';
    const pulse=t>s+0.5?0.5+0.5*Math.sin((t-s)*5):0;el.style.boxShadow='0 0 '+(30*pulse)+'px rgba(110,86,255,'+(0.6*pulse)+')';}
 });
 const g=document.getElementById('glow'); if(g){g.style.transform='translate('+(Math.sin(t*0.8)*40)+'px,'+(Math.cos(t*0.6)*30)+'px)';}
};
</script></body></html>`;
fs.writeFileSync(out + '/_anim.html', html);

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + process.cwd() + '/' + out + '/_anim.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  const n = FPS * DUR;
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.setT(t), i / FPS);
    await p.screenshot({ path: `${out}/frames/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 });
  }
  // cover / still = final frame
  await p.evaluate(t => window.setT(t), DUR);
  await p.screenshot({ path: `${out}/tt-final.png` });
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${out}/frames/f%04d.jpg`,
    '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-shortest', '-c:v', 'libx264', '-preset', 'veryfast',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', `${out}/${cfg.name || 'anim'}.mp4`]);
  console.log('done', `${out}/${cfg.name || 'anim'}.mp4`);
})();
