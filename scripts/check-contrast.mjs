import { chromium } from 'playwright';
const ORIGIN="http://localhost:3000";
// Every product is sampled: each now has its own colour palette, so a
// contrast regression could hide on any one of them.
const pages=["/","/amplifi/","/drex/","/scaida/","/authentify/","/voice-ai/","/services/data-services/","/sectors/energy-2/","/contact-us/","/blogs/","/careers/","/about-us-2/"];
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1440,height:900}});
const results=[];
for(const p of pages){
  const page=await ctx.newPage();
  await page.goto(ORIGIN+p,{waitUntil:'networkidle'});
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  // Wait for every reveal to fire AND for its transition to finish. Measuring
  // mid-transition reads a partial opacity as a contrast failure — a false
  // positive that looks exactly like a real one.
  await page.waitForFunction(
    () => !document.querySelector('[data-reveal="hidden"]'),
    null,
    { timeout: 5000 }
  ).catch(() => {});
  await page.waitForTimeout(1200);
  const r=await page.evaluate(()=>{
    // Resolve any CSS color (oklab, alpha, etc.) to sRGB via the canvas,
    // then composite over the resolved background. Naive regex parsing of
    // computed colors breaks on Tailwind's oklab() alpha output.
    const cv=document.createElement('canvas');cv.width=cv.height=1;
    const cx=cv.getContext('2d',{willReadFrequently:true});
    const toRGBA=c=>{cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;
      const resolved=cx.fillStyle;cx.clearRect(0,0,1,1);cx.fillStyle=resolved;cx.fillRect(0,0,1,1);
      const d=cx.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255];};
    const over=(fg,bg)=>fg[3]>=0.999?fg.slice(0,3):[0,1,2].map(i=>fg[3]*fg[i]+(1-fg[3])*bg[i]);
    const parse=c=>{const r=toRGBA(c);return r[3]===0?null:r.slice(0,3);};
    const lum=rgb=>{const s=rgb.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);});return 0.2126*s[0]+0.7152*s[1]+0.0722*s[2];};
    const bgOf=el=>{let n=el;while(n&&n!==document.documentElement){const c=getComputedStyle(n).backgroundColor;const p=parse(c);if(p&&!/rgba\(0, 0, 0, 0\)/.test(c)&&getComputedStyle(n).backgroundColor!=='transparent'){const a=c.match(/[\d.]+/g);if(!a[3]||Number(a[3])>0.9)return p;}n=n.parentElement;}return [255,255,255];};
    const out=[];
    for(const el of document.querySelectorAll('p,h1,h2,h3,a,span,li,label,button,summary')){
      const t=(el.textContent||'').trim();
      if(!t||el.children.length>0) continue;
      const cs=getComputedStyle(el);
      if(cs.visibility==='hidden'||cs.display==='none') continue;
      // Accumulate opacity from the element and its ancestors. Reading only
      // `color` misses `opacity-55` style dimming, which lowers effective
      // contrast just as much as a lighter colour would.
      let eff=1, node=el;
      while(node && node!==document.documentElement){ eff*=Number(getComputedStyle(node).opacity); node=node.parentElement; }
      if(eff<0.05) continue;
      const fgRaw=toRGBA(cs.color); if(fgRaw[3]===0) continue;
      const bg=bgOf(el);
      // Fold the inherited opacity into the alpha before compositing.
      const fg=over([fgRaw[0],fgRaw[1],fgRaw[2],fgRaw[3]*eff],bg);
      const l1=lum(fg),l2=lum(bg);
      const cr=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
      const size=parseFloat(cs.fontSize), bold=Number(cs.fontWeight)>=700;
      const large=size>=24||(size>=18.66&&bold);
      const min=large?3:4.5;
      if(cr<min) out.push({t:t.slice(0,45),cr:+cr.toFixed(2),min,size,color:cs.color});
    }
    return out;
  });
  if(r.length) results.push({p,r});
  await page.close();
}
await browser.close();
if(!results.length) console.log("No WCAG AA contrast failures found on any sampled page.");
else {
  // Must fail the build, not just print. A contrast regression that only
  // shows up in stdout is one nobody notices.
  process.exitCode = 1;
  for(const {p,r} of results){console.log(`\n${p}  — ${r.length} failures`);r.slice(0,8).forEach(f=>console.log(`   ${f.cr} (need ${f.min})  ${f.size}px  ${f.color}  "${f.t}"`));}
}
