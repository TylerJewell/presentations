import { open, close, finish, settle } from "./lib.mjs";
const p = await open("/design", "run:5:1", "--design=first");
await p.getByTestId("architecture-map").waitFor({ timeout: 60000 });
await p.getByTestId("architecture-map").scrollIntoViewIfNeeded();
await p.screenshot({ path: "survey/d-map.jpg", type: "jpeg", quality: 75, scale: "css" });
for (const n of ["LoanApplicationEntity", "LoanHandoverWorkflow", "EligibilityCheckConsumer"]) {
  try {
    await p.keyboard.press("Escape"); await p.waitForTimeout(300);
    await p.getByTestId("architecture-map").getByText(n, { exact: true }).first().click(); await settle(p, 1000);
    await p.screenshot({ path: `survey/d-${n}.jpg`, type: "jpeg", quality: 75, scale: "css" });
    console.log(n, "tray height", await p.getByTestId("tray-body").evaluate((el) => el.scrollHeight).catch(() => "none"));
  } catch (e) { console.log(n, "FAILED", String(e).slice(0, 150)); await p.screenshot({ path: `survey/d-${n}.jpg`, type: "jpeg", quality: 75, scale: "css" }); await p.reload(); await p.getByTestId("architecture-map").waitFor({ timeout: 60000 }); await p.getByTestId("architecture-map").scrollIntoViewIfNeeded(); }
}
await p.keyboard.press("Escape");
await p.getByTestId("anchor-components").scrollIntoViewIfNeeded(); await settle(p, 500);
await p.screenshot({ path: "survey/d-components.jpg", type: "jpeg", quality: 75, scale: "css" });
await close(p); await finish();
