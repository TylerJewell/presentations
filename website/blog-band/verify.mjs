import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const hide = "[id*=cookie],[class*=cookie],#hs-eu-cookie-confirmation{display:none!important}";
const [, , url, name, mode] = process.argv;
const b = await chromium.launch();
for (const [w, h, tag] of [[1440, 1000, "1440"], [390, 1400, "390"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(url + (url.includes("?") ? "&" : "?") + "v=" + Date.now(), { waitUntil: "load" });
  await p.waitForTimeout(2500);
  await p.addStyleTag({ content: hide });
  await p.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  if (mode === "band") { await p.evaluate(() => { const e = document.querySelector(".hbb"); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 140); }); await p.waitForTimeout(2500); await p.screenshot({ path: join(HERE, `${name}-${tag}.png`) }); }
  else if (mode === "bottom") { await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(2500); await p.screenshot({ path: join(HERE, `${name}-${tag}.png`) }); }
  else await p.screenshot({ path: join(HERE, `${name}-${tag}.png`) });
  if (mode === "post" && tag === "1440") {
    const v = p.locator("#figure-1 video");
    await v.scrollIntoViewIfNeeded(); await p.waitForTimeout(2500);
    const st = () => p.evaluate(() => { const x = document.querySelector("#figure-1 video"); return { t: +x.currentTime.toFixed(1), paused: x.paused, ended: x.ended, loop: x.loop }; });
    console.log("playing", JSON.stringify(await st()));
    await v.click(); console.log("click", JSON.stringify(await st()));
    await v.click(); await p.waitForTimeout(13000); console.log("end", JSON.stringify(await st()));
    await v.click(); await p.waitForTimeout(1000); console.log("replay", JSON.stringify(await st()));
    await p.screenshot({ path: join(HERE, `${name}-figure.png`) });
  }
}
await b.close();
