// Photographs a list of console states at the film's window size, for planning a recording before it is made.
//   node website/demo/modernize-console/v3/capture/survey.mjs <name>=<stage>|<path>[|reader] ...
// The pictures go to capture/survey/<name>.jpg, with the page's test ids printed for each.
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { open, close, finish, reader, settle } from "./lib.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "survey");
mkdirSync(OUT, { recursive: true });
for (const spec of process.argv.slice(2)) {
  const name = spec.slice(0, spec.indexOf("=")), [stageName, path, read] = spec.slice(spec.indexOf("=") + 1).split("|");
  const p = await open(path, ...stageName.split(","));
  if (read) await reader(p);
  await settle(p, 700);
  await p.screenshot({ path: join(OUT, `${name}.jpg`), type: "jpeg", quality: 80, scale: "css" });
  const ids = await p.evaluate(() => [...new Set([...document.querySelectorAll("[data-testid]")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < 1080; }).map((e) => e.getAttribute("data-testid")))].join(" "));
  console.log(`${name}: ${ids.slice(0, 900)}`);
  await close(p);
}
await finish();
