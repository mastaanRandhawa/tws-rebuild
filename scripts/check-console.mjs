import { chromium } from 'playwright';
const ORIGIN="http://localhost:3000";
const pages=["/","/amplifi/","/drex/","/scaida/","/authentify/","/voice-ai/",
"/services/data-services/","/services/advanced-analytics/","/services/digital-enterprise-services/","/services/it-services/",
"/sectors/energy-2/","/sectors/finance/","/sectors/healthcare/","/sectors/infrastructure/","/sectors/retail/","/sectors/utilities/","/natural-resources/",
"/about-us-2/","/careers/","/alliances/","/security-practices/","/media/","/contact-us/",
"/blogs/","/blogs/why-most-ai-pilots-never-reach-production/","/case-study/","/case-study/asset-management-program/",
"/privacy-policy/","/terms-of-service/","/cookies/","/this-404-page/"];
const browser = await chromium.launch();
let totalErr=0;
let expected404=0;
// Explicit, not a substring match on "404": any real page whose path happened
// to contain that string would otherwise be silently exempt from the gate.
const PROBE_404 = "/this-404-page/";

/**
 * Run every page twice: once normally, once with prefers-reduced-motion.
 *
 * A hydration mismatch caused by branching markup on a client-only media query
 * ONLY appears in the reduced-motion pass — the default pass renders the same
 * branch the server did and stays silent. That blind spot let a real mismatch
 * in GridField reach the browser.
 */
for (const mode of ["default", "reduce"]) {
const ctx = await browser.newContext({
  viewport:{width:1440,height:900},
  ...(mode === "reduce" ? { reducedMotion: "reduce" } : {}),
});
console.log(`
--- prefers-reduced-motion: ${mode} ---`);
for(const p of pages){
  const page = await ctx.newPage();
  const errs=[];
  page.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
  page.on('pageerror', e=>errs.push('PAGEERROR: '+e.message));
  const resp = await page.goto(ORIGIN+p,{waitUntil:'networkidle'});
  // scroll to trigger reveals
  await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));
  await page.waitForTimeout(600);
  const stuck = await page.evaluate(()=>[...document.querySelectorAll('[data-reveal="hidden"]')].filter(e=>e.getBoundingClientRect().top<window.innerHeight).length);
  const h1 = await page.evaluate(()=>document.querySelectorAll('h1').length);
  const noAlt = await page.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>!i.hasAttribute('alt')).length);
  const title = await page.title();
  const flag=[];
  if(errs.length) flag.push(`${errs.length} console errors`);
  if(stuck) flag.push(`${stuck} stuck reveals`);
  if(h1!==1 && p !== PROBE_404) flag.push(`${h1} h1 tags`);
  if(noAlt) flag.push(`${noAlt} imgs missing alt`);
  if(!title) flag.push('no title');
  totalErr+=errs.length;
  if(p === PROBE_404) expected404+=errs.length;
  console.log(`${resp.status()}  ${flag.length? 'FLAG: '+flag.join(', ') : 'clean'}  ${p}`);
  if(errs.length) errs.slice(0,3).forEach(e=>console.log('        '+e.slice(0,150)));
  await page.close();
}
await ctx.close();
}
await browser.close();
// `/this-404-page/` is an intentional probe — its 404 resource error is the
// expected result and must not fail the gate. Anything else must.
const unexpected = totalErr - expected404;
console.log(
  unexpected > 0
    ? `\nUNEXPECTED CONSOLE ERRORS: ${unexpected}`
    : `\nNo unexpected console errors (${expected404} expected from the 404 probe).`
);
if (unexpected > 0) process.exitCode = 1;
