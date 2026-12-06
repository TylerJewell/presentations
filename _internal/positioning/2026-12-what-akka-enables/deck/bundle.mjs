// Builds the deck as one self-contained HTML file to share: stylesheets, fonts, scripts, slide files, logos and the
// research images are all inlined, so the file opens on its own with no other files beside it.
//   node bundle.mjs [out.html]      (default: out/your-roadmap-accelerated.html)
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const deck = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] || join(deck, "out", "your-roadmap-accelerated.html"));
const html = readFileSync(join(deck, "index.html"), "utf8");
const b64 = (p) => readFileSync(p).toString("base64");

/* stylesheets; only the latin, upright faces are kept, one per weight as the stylesheet lists them (WebKit draws a
   single face declared with a weight range in its default weight) */
let css = "";
for (const m of html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)) {
  const p = resolve(deck, m[1]);
  let s = readFileSync(p, "utf8");
  if (/@font-face/.test(s)) {
    s = [...s.matchAll(/@font-face\s*{[^}]*}/g)].map((x) => x[0])
      .filter((b) => /U\+0000-00FF/.test(b) && !/italic/.test(b))
      .map((b) => b.replace(/unicode-range:[^;]+;/, "")).join("\n");
  }
  s = s.replace(/url\(([^)"']+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${b64(resolve(dirname(p), f))})`);
  css += s + "\n";
}

/* logos and research images as data URIs, looked up by their relative path */
const files = {};
for (const f of readdirSync(join(deck, "logos")).filter((f) => f.endsWith(".svg"))) files[`logos/${f}`] = `data:image/svg+xml;base64,${b64(join(deck, "logos", f))}`;
for (const f of readdirSync(join(deck, "research")).filter((f) => f.endsWith(".jpg"))) files[`research/${f}`] = `data:image/jpeg;base64,${b64(join(deck, "research", f))}`;
const fix = (s) => s.replace(/(logos|research)\/\$\{([^}]+)\}\.(svg|jpg)/g, (_, dir, expr, ext) => `\${window.DECK_FILES['${dir}/' + (${expr}) + '.${ext}']}`);

/* scripts in load order; the slide loader is replaced by the slide files themselves, one script each */
const scripts = [`window.DECK_FILES = ${JSON.stringify(files)};`];
for (const m of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
  const s = readFileSync(resolve(deck, m[1]), "utf8");
  if (m[1] === "slides/index.js") {
    const head = s.slice(0, s.lastIndexOf("(function () {"));
    scripts.push(head);
    const order = (0, eval)(head.replace(/window\./g, "globalThis.") + ";globalThis.TALK_ORDER");
    for (const id of order) scripts.push(readFileSync(join(deck, "slides", id + ".js"), "utf8"));
  } else scripts.push(s);
}

const body = html.slice(html.indexOf("<body"), html.lastIndexOf("</html>"));
const doc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Your roadmap, accelerated</title>
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<style>
${css}</style>
${scripts.map((f) => `<script>\n${fix(f).replace(/<\/script/gi, "<\\/script")}\n</script>`).join("\n")}
</head>
${body}</html>
`;
writeFileSync(out, doc);
console.log(`${(doc.length / 1024).toFixed(0)} KB -> ${out}`);
