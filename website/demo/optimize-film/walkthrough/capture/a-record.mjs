// Records the Record step (scenes 5 to 10): the Gateway page, the live traffic as a whole-window picture, and the
// chain in force.
//   node website/demo/optimize-film/walkthrough/capture/a-record.mjs [--only=gateway,big,chain]
import { open, close, finish, recording, settle, want } from "./lib.mjs";

if (want("gateway")) {
  const page = await open("/inference/gateway", "before");
  const rec = recording(page, "gateway");
  await rec.frame();
  // Scene 6: the page scrolls to the live traffic, and the traffic is watched.
  await rec.scrollTo(page.getByText("Live traffic", { exact: true }), 96, { mark: "live", outer: true });
  await rec.watch(6, { mark: "moving" });
  rec.done();
  await close(page);
}

if (want("big")) {
  const page = await open("/inference/gateway?screen=big", "before");
  await settle(page, 600);
  const rec = recording(page, "big");
  // The router's stages, and the column of models, as parts the camera goes into.
  rec.setBox("stages", { x: 380, y: 246, w: 1016, h: 566 });
  rec.setBox("models", { x: 1400, y: 60, w: 500, h: 730 });
  await rec.watch(47, { mark: "first" });
  rec.done();
  await close(page);
}

if (want("chain")) {
  const page = await open("/inference/gateway", "before");
  const rec = recording(page, "chain");
  const chain = page.getByText("Chain in force", { exact: true });
  await rec.restore(page.getByText("Live traffic", { exact: true }), 96);
  await rec.frame();
  await rec.scrollTo(chain, 150, { mark: "down", outer: true });
  await rec.box("chain", chain.locator("xpath=ancestor::section[1]"));
  await rec.frame();
  rec.done();
  await close(page);
}
await finish();
