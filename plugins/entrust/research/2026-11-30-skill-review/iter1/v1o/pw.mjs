import { createRequire } from 'module';
const require = createRequire('/opt/node22/lib/node_modules/');
const { chromium } = require('playwright');
const base='/tmp/entrust/agent-skills/run-f9457f71c265/iter1/';
const b = await chromium.launch();
for (const [name,f] of [['mockups',base+'g1/mockups.html'],['review',base+'review/review.html']]) {
 for (const theme of ['light','dark']) {
  const ctx = await b.newContext({viewport:{width:1440,height:900},colorScheme:theme});
  const p = await ctx.newPage(); const errs=[];
  p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push('PE '+e.message));
  await p.goto('file://'+f,{waitUntil:'load'}); await p.waitForTimeout(500);
  let extra='';
  if(name==='mockups') extra=JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('section.mk')].map(s=>[s.id,/макет/i.test(s.innerText), s.querySelectorAll('.frame').length])));
  else extra=await p.title();
  console.log(name,theme,'errors',errs.length,JSON.stringify(errs),extra);
  await ctx.close();
 }
}
await b.close();
