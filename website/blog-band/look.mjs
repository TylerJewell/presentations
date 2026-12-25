import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
for (const [w, h, name] of [[1440, 1300, "blog-home-desktop"], [390, 1500, "blog-home-phone"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(pathToFileURL(join(HERE, "preview-blog-home.html")).href);
  await p.waitForTimeout(2500);
  await p.evaluate(() => document.querySelectorAll("img").forEach((i) => (i.loading = "eager")));
  await p.addStyleTag({ content: "[id*=cookie],[class*=cookie]{display:none!important}" });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: join(HERE, name + ".png") });
}
await b.close();
