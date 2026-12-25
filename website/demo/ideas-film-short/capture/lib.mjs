// A browser for the console served on :3002. The companion on 9889 admits only the :3000 origin, so requests to it
// are sent with that origin and answered back to :3002.
import { createRequire } from "node:module";
const require = createRequire("C:/Users/tyler/ai-console/kalix-console/apps/stories/package.json");
export const { chromium } = require("playwright");
export const BASE = "http://localhost:3002/ideas?demo=on";
export async function context(browser, opts) {
  const ctx = await browser.newContext(opts);
  await ctx.route(/127\.0\.0\.1:9889\//, async (route) => {
    const req = route.request();
    const cors = { "access-control-allow-origin": "http://localhost:3002", "access-control-allow-headers": "*", "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS" };
    if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
    const res = await route.fetch({ headers: { ...req.headers(), origin: "http://localhost:3000" } });
    await route.fulfill({ response: res, headers: { ...res.headers(), ...cors } });
  });
  return ctx;
}
