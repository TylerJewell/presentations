// Draws every recorded box over the photograph it belongs to, for checking: out/boxes/<recording>-<box>.jpg.
//   node website/demo/verify-film/walkthrough/film/boxes.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), ".."), OUT = join(ROOT, "film", "out", "boxes");
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(join(ROOT, "capture", "states"))) {
  const { seq, boxes } = JSON.parse(readFileSync(join(ROOT, "capture", "states", f), "utf8"));
  for (const [k, b] of Object.entries(boxes))
    spawnSync("ffmpeg", ["-y", "-v", "error", "-i", join(ROOT, "capture", "img", seq.at(-1).img), "-vf", `scale=1920:1080,drawbox=x=${b.x}:y=${b.y}:w=${b.w}:h=${b.h}:color=yellow:t=3,scale=960:540`, join(OUT, `${f.replace(".json", "")}-${k}.jpg`)]);
}
console.log(readdirSync(OUT).join(" "));
