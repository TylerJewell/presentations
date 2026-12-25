import { chromium, BASE, context } from "./lib.mjs";
const ID = "007-decision-reporting";
const b = await chromium.launch();
const ctx = await context(b, { viewport: { width: 1920, height: 1080 }, colorScheme: "dark" });
const p = await ctx.newPage();
await p.goto(`${BASE}&open=${ID}&station=implement`, { waitUntil: "networkidle" }); await p.waitForTimeout(1500);
const tl = await p.getByTestId("expanded-idea").boundingBox();
console.log("expanded", JSON.stringify(tl));
await p.evaluate(() => window.scrollTo(0, 0));
const sc = await p.evaluate(() => { const els=[...document.querySelectorAll("*")].filter(e=>e.scrollHeight>e.clientHeight+20 && getComputedStyle(e).overflowY.match(/auto|scroll/)); return els.map(e=>(e.dataset.testid||e.tagName)+":"+e.scrollHeight+"/"+e.clientHeight); });
console.log(sc);
const main = await p.evaluate(() => { const m=[...document.querySelectorAll("*")].find(e=>e.scrollHeight>e.clientHeight+200 && getComputedStyle(e).overflowY.match(/auto|scroll/)); if(m){m.scrollTop=560; return m.tagName+(m.id||"")+(m.className||"").slice(0,40);} });
await p.waitForTimeout(500); await p.screenshot({ path: "probe/impl-scrolled.png" });
console.log(main);
// timeline drag probe
await p.goto(`${BASE}&open=${ID}`, { waitUntil: "networkidle" }); await p.waitForTimeout(1500);
const plot = await p.getByTestId("timeline-plot").boundingBox(); console.log("plot", JSON.stringify(plot));
for (const f of [0.95, 0.8, 0.6, 0.45]) { const x = plot.x + plot.width * f, y = plot.y + plot.height * 0.55;
  await p.mouse.move(plot.x+plot.width*0.999, y); await p.mouse.down(); await p.mouse.move(x, y, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(500);
  console.log(f, await p.getByTestId("timeline-heading").innerText()); }
await p.screenshot({ path: "probe/drag.png" });
await b.close();
