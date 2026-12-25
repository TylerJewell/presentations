// Writes sentences/narration.json from narration.json, one clip per sentence, numbered as the storyboard's beats.
//   node website/demo/verify-film/walkthrough/sentences.mjs
// then, with ELEVENLABS_VOICE_ID, ELEVENLABS_MODEL_ID=eleven_v4 and ELEVENLABS_OUTPUT_FORMAT=mp3_44100_192:
//   node website/demo/sample/tts.mjs --dir=C:/Users/tyler/competition/website/demo/verify-film/walkthrough/sentences
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url)), OUT = join(DIR, "sentences");
const { ALL: ORDER } = await import("./film/order.mjs");
const lines = JSON.parse(readFileSync(join(DIR, "narration.json"), "utf8"));
const sentences = Object.fromEntries(ORDER.flatMap((id) => lines[id].split(/(?<=[.!?])\s+/).map((s, i) => [`${id}.${i + 1}`, s])));
mkdirSync(join(OUT, "audio"), { recursive: true });
writeFileSync(join(OUT, "narration.json"), JSON.stringify(sentences, null, 1));
console.log(`${Object.keys(sentences).length} sentences, ${Object.values(sentences).reduce((n, s) => n + s.length, 0)} characters`);
