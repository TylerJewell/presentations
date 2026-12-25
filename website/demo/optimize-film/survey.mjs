// Photographs console pages in demo mode, for planning the Optimize films before anything is recorded.
//   node website/demo/optimize-film/survey.mjs [--host=http://localhost:3012] [--screens=N] <name>=<path> ...
// Each page is saved whole to survey/<name>.jpg, and its visible text to survey/<name>.txt.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
const { chromium } = require("playwright");
const OUT = join(dirname(fileURLToPath(import.meta.url)), "survey");
mkdirSync(OUT, { recursive: true });
const args = process.argv.slice(2);
const host = args.find((a) => a.startsWith("--host="))?.slice(7) ?? "http://localhost:3012";
const screens = Number(args.find((a) => a.startsWith("--screens="))?.slice(10) ?? 1);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, colorScheme: "dark" });
// Demo mode is the console's own setting, kept in the browser, and takes effect on a development build.
await ctx.addInitScript(() => { try { localStorage.setItem("console.demo", "on"); } catch { /* no storage */ } });
// The CLI's companion accepts the console only from port 3000, so its requests are relayed without their origin.
// The survey reads demo mode whatever mode the machine's profile sets.
await ctx.route("http://127.0.0.1:9889/**", async (route) => {
  if (new URL(route.request().url()).pathname === "/api/companion/mode") {
    return route.fulfill({ json: { mode: "demo", setBy: "setting", build: "survey", development: true, apiVersion: 2 }, headers: { "access-control-allow-origin": "*" } });
  }
  const headers = { ...route.request().headers() }; delete headers.origin; delete headers.referer;
  try { const res = await route.fetch({ headers }); await route.fulfill({ response: res, headers: { ...res.headers(), "access-control-allow-origin": "*" } }); } catch { await route.abort(); }
});
for (const spec of args.filter((a) => !a.startsWith("--"))) {
  const name = spec.slice(0, spec.indexOf("=")), path = spec.slice(spec.indexOf("=") + 1);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  await page.goto(host + path, { waitUntil: "domcontentloaded", timeout: 180000 });   // a cold dev server compiles on the first load
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.screenshot({ path: join(OUT, `${name}.jpg`), type: "jpeg", quality: 72 });
  // The console scrolls inside its own page area, so the screens further down are photographed after a wheel turn.
  for (let i = 2; i <= screens; i++) {
    await page.mouse.move(1070, 600);
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(700);
    await page.screenshot({ path: join(OUT, `${name}-${i}.jpg`), type: "jpeg", quality: 72 });
  }
  const text = await page.evaluate(() => document.body.innerText);
  writeFileSync(join(OUT, `${name}.txt`), text);
  console.log(`${name}: ${text.length} chars${errors.length ? `, errors: ${errors.join(" | ")}` : ""}`);
  await page.close();
}
await browser.close();
