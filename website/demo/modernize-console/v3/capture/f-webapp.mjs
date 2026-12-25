// The web app of the rebuilt service, in the invented bank's brand (../webapp): a film prop, recorded the way the
// console is. `webapp` is a browser window opening the app at the address the platform's route serves it at, and a
// loan officer entering an application twice. `ux` photographs the two designed screens for the Plan scene.
//   node website/demo/modernize-console/v3/capture/f-webapp.mjs [--only=webapp,ux]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { recording, want, W, H } from "./lib.mjs";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const DIR = dirname(fileURLToPath(import.meta.url));
const APP = join(DIR, "..", "webapp"), url = (f) => pathToFileURL(join(APP, f)).href;
const ADDRESS = "lending.northmere.example/applications/new";
const browser = await chromium.launch();

if (want("webapp")) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(url("browser.html"));
  const rec = recording(p, "webapp");
  const app = p.frameLocator("#page"), amount = app.locator("#amount"), term = app.locator("#term"), submit = app.locator("#submit");
  await rec.frame();

  // The address is entered, and the app loads from the route.
  rec.mark("address");
  for (let k = 2; k < ADDRESS.length + 2; k += 2) { await p.evaluate(([t]) => { document.getElementById("address").textContent = t; }, [ADDRESS.slice(0, k)]); await rec.frame({ wait: 5 }); }
  await p.evaluate((src) => { document.getElementById("page").src = src; }, url("app.html"));
  await amount.waitFor({ timeout: 20000 });
  rec.mark("load");
  await rec.frame({ soft: true });
  await rec.box("form", app.locator("#form"));

  // A Small Business Loan for 120,000 over 60 months: not eligible, with the rule and its limit.
  await rec.point(amount, { mark: "fill", frames: 30 });
  await amount.click();
  await rec.type(amount, "120,000", { per: 1 });
  await rec.type(term, "60", { per: 1 });
  await rec.point(submit, { frames: 24 });
  await rec.click(submit, { mark: "submit", quiet: 900, after: 10 });
  await rec.box("answer", app.locator("#answer"));
  await rec.park();

  // Corrected to 100,000, it is eligible and joins the approvers' queue.
  await rec.point(amount, { mark: "correct", frames: 30 });
  await amount.click();
  await amount.fill("");
  await rec.type(amount, "100,000", { per: 1 });
  await rec.point(submit, { frames: 24 });
  await rec.click(submit, { mark: "eligible", quiet: 900, after: 10 });
  await rec.park();
  for (let i = 0; i < 3; i++) await rec.frame();
  rec.done();
  await ctx.close();
}

if (want("ux")) {
  const OUT = join(DIR, "img", "ux");
  mkdirSync(OUT, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1320, height: 800 }, deviceScaleFactor: 1.5 });
  const p = await ctx.newPage();
  await p.goto(url("app.html"));
  await p.locator("#amount").fill("120,000");
  await p.locator("#term").fill("60");
  await p.locator("#submit").click();
  await p.locator(".answer").waitFor();
  await p.screenshot({ path: join(OUT, "officer.jpg"), type: "jpeg", quality: 90 });
  await p.goto(url("approver.html"));
  await p.screenshot({ path: join(OUT, "approver.jpg"), type: "jpeg", quality: 90 });
  console.log("ux: officer.jpg approver.jpg");
  await ctx.close();
}
await browser.close();
