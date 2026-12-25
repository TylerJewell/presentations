// Records what each console page reads in demo mode, so the film's fixture can supply exactly those answers.
//   node website/demo/optimize-film/capture/reads.mjs <name>=<path> ...
// For each page it writes capture/reads/<name>.json: every read the page made through the demo layer, with the
// answer it got. The console must be served at http://localhost:3012 from the capture worktree.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const OUT = join(dirname(fileURLToPath(import.meta.url)), "reads");
mkdirSync(OUT, { recursive: true });
const HOST = "http://localhost:3012";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, colorScheme: "dark" });
await ctx.addInitScript(() => {
  try { localStorage.setItem("console.demo", "on"); } catch { /* no storage */ }
  // The demo layer replaces window.fetch when it is installed. Whatever is assigned is wrapped, so every read the
  // console makes is kept with its answer.
  window.__reads = [];
  let current = window.fetch.bind(window);
  const logged = (send) => async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const res = await send(input, init);
    if (/\/api\/(companion|optimize|models|metrics|traces)\//.test(url)) {
      let body = null;
      try { body = await res.clone().json(); } catch { /* not JSON */ }
      window.__reads.push({ method: init?.method ?? "GET", url: url.replace(/^https?:\/\/[^/]+/, ""), status: res.status, body });
    }
    return res;
  };
  Object.defineProperty(window, "fetch", { configurable: true, get: () => current, set: (v) => { current = logged(v); } });
});
await ctx.route("http://127.0.0.1:9889/**", async (route) => {
  if (new URL(route.request().url()).pathname === "/api/companion/mode") {
    return route.fulfill({ json: { mode: "demo", setBy: "setting", build: "film", development: true, apiVersion: 2 }, headers: { "access-control-allow-origin": "*" } });
  }
  await route.abort();
});
for (const spec of process.argv.slice(2)) {
  const name = spec.slice(0, spec.indexOf("=")), path = spec.slice(spec.indexOf("=") + 1);
  const page = await ctx.newPage();
  await page.goto(HOST + path, { waitUntil: "domcontentloaded", timeout: 180000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const reads = await page.evaluate(() => window.__reads);
  writeFileSync(join(OUT, `${name}.json`), JSON.stringify(reads, null, 1));
  console.log(`${name}: ${reads.length} reads, ${JSON.stringify(reads).length} bytes`);
  for (const r of reads) console.log(`   ${r.status} ${r.method} ${r.url.slice(0, 150)}  (${JSON.stringify(r.body ?? "").length})`);
  await page.close();
}
await browser.close();
