# Modernizing with Akka Specify, fourth cut

The film follows `../storyboard-v4.md`. The words are in `narration.json`.

## Build

From the repository root:

1. `bash website/demo/modernize-console/v4/serve.sh companion`, and in another terminal
   `bash website/demo/modernize-console/v4/serve.sh console`.
2. `node website/demo/modernize-console/v4/capture/scenes.mjs` records every console scene
   (`--only=15a,15b` records some). It reports any scene it could not record, and any markdown it saw on a screen.
3. The voice, with `ELEVENLABS_VOICE_ID=Bnd74uonOEZYmdUm8SZs`, `ELEVENLABS_MODEL_ID=eleven_v4` and
   `ELEVENLABS_OUTPUT_FORMAT=mp3_44100_192`: `node website/demo/modernize-console/v4/sentences.mjs` (writes one line
   per sentence and brings over the third cut's clips for sentences that are unchanged), then
   `node website/demo/sample/tts.mjs --dir=C:/Users/tyler/competition/website/demo/modernize-console/v4/sentences`,
   then `node website/demo/modernize-console/v4/film/assemble.mjs`.
4. `node website/demo/modernize-console/v4/film/timeline.mjs`
5. `node website/demo/modernize-console/v4/film/render.mjs` writes `film/out/modernize-v4-picture.mp4` and
   `modernize-v4.srt` (`--stills=12,40` writes frames to look at).
6. `node website/demo/modernize-console/v4/film/sound.mjs` writes `film/out/modernize-v4.mp4`.

The web app and the closing field of ideas are the recordings of the third cut, copied into `capture/img`;
`cues.json` pins the web app's actions to its sentences.

## Data

`fixture/build.mjs` writes the Loan Applications record into the console checkout's demo data at a stage of the film;
`fixture/extra.mjs` holds what the record does not: the experience standard, mocks, probes, exit conditions, review
gates, the plan and its agents; `fixture/plain.mjs` takes markdown marks out of text the console shows as written.
The console moves recorded times by the age of the data, so the builder dates the data at the film's own now and the
recorder fixes the browser's clock to it (`capture/now.json`).
