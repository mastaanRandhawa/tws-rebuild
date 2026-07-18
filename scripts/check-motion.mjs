import { chromium } from 'playwright';
const ORIGIN="http://localhost:3000";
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
console.log(vertical.length? `FAIL: ${vertical.length} elements translate vertically`:"PASS: no vertical translation on any animated element");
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
console.log(drift<1.5? `PASS: first h2 vertical drift during reveal = ${drift.toFixed(2)}px`:`FAIL: element drifted ${drift.toFixed(2)}px vertically`);

// 3. Reveals still fire when jumping past content.
await page.goto(ORIGIN+"/",{waitUntil:'networkidle'});
await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight*0.55));
await page.waitForTimeout(1200);
const stuck=await page.evaluate(()=>[...document.querySelectorAll('[data-reveal="hidden"]')].filter(e=>e.getBoundingClientRect().top<window.innerHeight).length);
console.log(stuck===0? "PASS: no stuck reveals after jump-scroll":`FAIL: ${stuck} stuck reveals`);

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
console.log(rmHidden===0? "PASS: reduced-motion shows content immediately":`FAIL: ${rmHidden} elements hidden under reduced motion`);
await browser.close();
