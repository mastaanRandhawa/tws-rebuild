import { chromium } from 'playwright';
const ORIGIN="http://localhost:3000";
/**
 * Every assertion below routes through this. Previously the script only
 * console.logged, so a genuine FAIL still exited 0 and `check:all` reported
 * success — a gate that reports failure without failing is worse than none.
 */
let failures = 0;
const assert = (ok, pass, fail) => {
  console.log(ok ? `PASS: ${pass}` : `FAIL: ${fail}`);
  if (!ok) failures++;
};

const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1440,height:900}});
const page=await ctx.newPage();
await page.goto(ORIGIN+"/",{waitUntil:'networkidle'});

// 1. No vertical translation anywhere in the reveal system.
const vertical = await page.evaluate(()=>{
  const bad=[];
  for(const el of document.querySelectorAll('[data-reveal], .wipe-in, .menu-in')){
    const cs=getComputedStyle(el);
    const m=new DOMMatrixReadOnly(cs.transform==='none'?'':cs.transform);
    if(Math.abs(m.f)>0.5) bad.push({cls:el.className.slice(0,40), translateY:m.f});
  }
  return bad;
});
assert(vertical.length===0, "no vertical translation on any animated element", `${vertical.length} elements translate vertically`);
vertical.slice(0,5).forEach(v=>console.log('   ',v));

// 2. Track a section's Y position through reveal — must not move.
await page.evaluate(()=>window.scrollTo(0,0));
await page.waitForTimeout(300);
const target='h2';
const samples=[];
await page.evaluate(()=>window.scrollTo(0,900));
for(let i=0;i<12;i++){
  const y=await page.evaluate(sel=>{const e=document.querySelectorAll(sel)[0];return e?e.getBoundingClientRect().top:null;},target);
  samples.push(y); await page.waitForTimeout(70);
}
const valid=samples.filter(s=>s!==null);
const drift=Math.max(...valid)-Math.min(...valid);
assert(drift<1.5, `first h2 vertical drift during reveal = ${drift.toFixed(2)}px`, `element drifted ${drift.toFixed(2)}px vertically`);

// 3. Reveals still fire when jumping past content.
await page.goto(ORIGIN+"/",{waitUntil:'networkidle'});
await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight*0.55));
await page.waitForTimeout(1200);
const stuck=await page.evaluate(()=>[...document.querySelectorAll('[data-reveal="hidden"]')].filter(e=>e.getBoundingClientRect().top<window.innerHeight).length);
assert(stuck===0, "no stuck reveals after jump-scroll", `${stuck} stuck reveals`);

// 4. Button label stays visible above the sweep fill.
const btn=await page.evaluate(()=>{
  const b=document.querySelector('.btn-sweep');
  if(!b) return null;
  const cs=getComputedStyle(b), before=getComputedStyle(b,'::before');
  return {opacity:cs.opacity, color:cs.color, beforeZ:before.zIndex, isolation:cs.isolation, overflow:cs.overflow};
});
console.log("btn-sweep:", JSON.stringify(btn));

// 5. Reduced motion collapses everything.
const rmCtx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
const rmPage=await rmCtx.newPage();
await rmPage.goto(ORIGIN+"/",{waitUntil:'networkidle'});
await rmPage.waitForTimeout(400);
const rmHidden=await rmPage.evaluate(()=>{
  const els=[...document.querySelectorAll('[data-reveal],.wipe-in')];
  return els.filter(e=>Number(getComputedStyle(e).opacity)<0.9 && e.getBoundingClientRect().top<window.innerHeight).length;
});
assert(rmHidden===0, "reduced-motion shows content immediately", `${rmHidden} elements hidden under reduced motion`);
await browser.close();
if (failures) { console.log(`
${failures} motion assertion(s) failed.`); process.exitCode = 1; }
