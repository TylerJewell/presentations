# Governing AI with Akka Verify: the walkthrough film

`storyboard.md` holds the narrative and the four phases. Each phase is its own film, built on the method of the
modernize v5 film, and `film/join.mjs` joins the four. The console is served at http://localhost:3011 in its demo mode.

Every console screen plays full frame: the console is photographed at 3840x2160 in a 1024x576 window and shown at
1920x1080, exactly half its pixels, with no zoom. The drawn scenes and the cards are in `film/fx.js`; each phase's
shots are `film/shots-N.js`, and `film/index.html?phase=N` plays phase N.

Phase 1's screens are recorded by `capture/scenes.mjs` with the console's clock at `capture/now.json`. Phases 2 to 4
are recorded by `capture/later.mjs` in one page with the Loan Origination Assistant as the active system, because the
demo data's production record belongs to it, and with the clock at December 5, 2026.

| Step | Command (from the repository root) |
|---|---|
| Sentences | `node website/demo/verify-film/walkthrough/sentences.mjs` |
| Voice | `ELEVENLABS_VOICE_ID=Bnd74uonOEZYmdUm8SZs ELEVENLABS_MODEL_ID=eleven_v4 ELEVENLABS_OUTPUT_FORMAT=mp3_44100_192 node website/demo/sample/tts.mjs --dir=C:/Users/tyler/competition/website/demo/verify-film/walkthrough/sentences` |
| Cut the voice | `node website/demo/verify-film/walkthrough/film/assemble.mjs` |
| Record the console | `MSYS_NO_PATHCONV=1 node website/demo/verify-film/walkthrough/capture/scenes.mjs [--only=programs,...]` (phase 1) and `capture/later.mjs [--only=members,...]` (phases 2 to 4) |
| Check the boxes | `node website/demo/verify-film/walkthrough/film/boxes.mjs` |
| Lay out the clock | `node website/demo/verify-film/walkthrough/film/timeline.mjs --phase=N` |
| Stills and contact sheet | `node .../film/render.mjs --phase=N --stills=$(node .../film/sheet.mjs --phase=N --times)`, then `node .../film/sheet.mjs --phase=N` |
| Render, sound, checks | `node .../film/render.mjs --phase=N`, `node .../film/sound.mjs --phase=N`, `node .../film/check.mjs --phase=N` |
| Join the phases | `node .../film/join.mjs`: `film/out/verify-walkthrough.mp4`, its SRT and a 720p copy |

Each phase's clock, stills, contact sheet and films are in `film/out/phase-N/`.
