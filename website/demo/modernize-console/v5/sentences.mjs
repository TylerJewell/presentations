// Writes sentences/narration.json from narration.json, one clip per sentence, and brings over the clip of the third or
// fourth cut for every sentence that is word for word the same, under the name demo/sample/tts.mjs looks for.
//   node website/demo/modernize-console/v5/sentences.mjs [--seg=N]
// then, with ELEVENLABS_VOICE_ID, ELEVENLABS_MODEL_ID=eleven_v4 and ELEVENLABS_OUTPUT_FORMAT=mp3_44100_192:
//   node website/demo/sample/tts.mjs --dir=C:/Users/tyler/competition/website/demo/modernize-console/v5/sentences
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url)), OUT = join(DIR, "sentences");
const OLD = ["v3", "v4"].map((v) => join(DIR, "..", v, "sentences"));
const json = (f) => JSON.parse(readFileSync(f, "utf8"));
const { ORDER } = await import("./film/order.mjs");
const lines = json(join(DIR, "narration.json"));
const sentences = Object.fromEntries(ORDER.flatMap((id) => lines[id].split(/(?<=[.!?])\s+/).map((s, i) => [`${id}.${i + 1}`, s])));
mkdirSync(join(OUT, "audio"), { recursive: true });
writeFileSync(join(OUT, "narration.json"), JSON.stringify(sentences, null, 1));

// The spoken form and the cache name, as tts.mjs makes them.
const tts = readFileSync(join(DIR, "..", "..", "sample", "tts.mjs"), "utf8");
const SPOKEN = eval(/const SPOKEN = (\[[\s\S]*?\]);\n/.exec(tts)[1]);
const spoken = (t) => SPOKEN.reduce((a, [term, said]) => a.replace(term, said), t);
const name = (id, text) => `${id}-${createHash("sha1").update(`${process.env.ELEVENLABS_VOICE_ID}-${process.env.ELEVENLABS_MODEL_ID}\n${spoken(text)}`).digest("hex").slice(0, 12)}.mp3`;

const recorded = new Map();
for (const dir of OLD) {
  const old = json(join(dir, "narration.json")), clips = json(join(dir, "durations.json"));
  for (const [id, text] of Object.entries(old)) if (clips[id] && existsSync(clips[id].file)) recorded.set(text, clips[id].file);
}
let reused = 0, fresh = 0;
const chars = [];
for (const [id, text] of Object.entries(sentences)) {
  const to = join(OUT, "audio", name(id, text)), from = recorded.get(text);
  if (from) { if (!existsSync(to)) copyFileSync(from, to); reused++; }
  else if (!existsSync(to)) { fresh++; chars.push(text.length); }
}
console.log(`${Object.keys(sentences).length} sentences: ${reused} reuse a recorded clip, ${fresh} to generate (${chars.reduce((a, b) => a + b, 0)} characters)`);
