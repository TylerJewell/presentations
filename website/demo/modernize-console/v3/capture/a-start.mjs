// Scenes 6 to 10: the owner starts the idea, and the idea is in motion at Discover.
//   node website/demo/modernize-console/v3/capture/a-start.mjs [--only=start,inmotion]
import { open, close, finish, recording, want, settle, ideaPath } from "./lib.mjs";

const WORDS = "Analyze our existing loan application system, and help me design and build its replacement on Akka.";

if (want("start")) {
  const p = await open("/ideas", "started");
  const rec = recording(p, "start");
  const d = p.locator("[role=dialog]");
  const fold = (name) => d.getByRole("button", { name, exact: false }).first();
  const kind = (name) => d.getByRole("button", { name, exact: true }).first();
  const ph = (text) => d.getByPlaceholder(text).first();
  const add = () => d.getByRole("button", { name: "Add", exact: true }).first();
  // One material: its kind is chosen, its two fields are filled, and it is added to the list.
  const material = async (k, name, field, value, mark) => {
    await rec.point(kind(k), { mark });
    await rec.click(kind(k), { quiet: 250, after: 2 });
    await rec.point(ph("Name"), { frames: 14 });
    await rec.type(ph("Name"), name, { per: 3 });
    await rec.type(ph(field), value, { per: 3 });
    await rec.point(add(), { frames: 14 });
    await rec.click(add(), { quiet: 350, after: 6 });
  };

  /* 6. The Ideas page, whole; Start with an idea opens, and the words are typed. */
  await rec.frame();
  await rec.point(p.getByTestId("start-with-an-idea").first(), { mark: "toStart", frames: 30 });
  await rec.click(p.getByTestId("start-with-an-idea").first(), { mark: "open", quiet: 700, after: 8 });
  await rec.park();
  await rec.type(p.getByTestId("start-idea-words"), WORDS, { per: 1, mark: "type" });
  await rec.box("dialog", d);

  /* 7. Materials: a file, a codebase, a link and a database. */
  await rec.point(fold("Materials"), { mark: "materials" });
  await rec.click(fold("Materials"), { quiet: 350 });
  await p.getByTestId("start-idea-file").setInputFiles({ name: "lending-policy-v7.md", mimeType: "text/markdown", buffer: Buffer.from("# Lending policy, version 7\n") });
  await settle(p, 500);
  rec.mark("file");
  for (let i = 0; i < 6; i++) await rec.frame();
  await material("Codebase", "Apache Fineract source", "Path to the folder", "legacy/fineract", "codebase");
  await material("Link", "Running test copy", "Address", "https://fineract-test.bank.example/api/v1", "link");
  await material("Database", "Core banking database, read only", "Environment variable", "FINERACT_DB_URL", "database");

  /* 8. People who know, then Discovery: the track for replacing an existing system, and its probes. */
  await rec.point(fold("People who know"), { mark: "people" });
  await rec.click(fold("People who know"), { quiet: 350 });
  await rec.type(ph("Name or role"), "Head of credit approvals", { per: 2 });
  await rec.type(ph("What they know"), "How approvers decide an application today", { per: 2 });
  await rec.point(d.getByRole("button", { name: "Add", exact: true }).last(), { frames: 14 });
  await rec.click(d.getByRole("button", { name: "Add", exact: true }).last(), { quiet: 350, after: 6 });
  await rec.point(fold("Discovery"), { mark: "discovery" });
  await rec.click(fold("Discovery"), { quiet: 350 });
  await rec.point(d.getByText("Replacing an existing system").first());
  await rec.click(d.getByText("Replacing an existing system").first(), { mark: "track", quiet: 450, after: 8 });

  /* 9. Where the work ships, what it may spend, and stopping after each station. */
  await rec.point(p.getByTestId("start-idea-project-new"), { mark: "side" });
  await rec.click(p.getByTestId("start-idea-project-new"), { quiet: 300 });
  await rec.type(ph("Project name"), "Loan Applications", { per: 2 });
  await rec.point(p.getByTestId("start-idea-lane-akka"), { mark: "lane", frames: 26 });
  await rec.point(p.getByTestId("start-idea-limit"), { mark: "limit", frames: 26 });
  await rec.type(p.getByTestId("start-idea-limit"), "$200", { per: 1 });
  await rec.point(p.getByTestId("start-idea-advance-step"), { mark: "step", frames: 26 });
  await rec.point(p.getByTestId("start-idea-submit"), { mark: "aim", frames: 30 });
  for (let i = 0; i < 3; i++) await rec.frame();
  rec.done();
  await close(p);
}

/* 9, its last line: the idea in the list, at Discover. */
if (want("inmotion")) {
  const p = await open("/ideas", "discover");
  const rec = recording(p, "inmotion");
  await rec.frame();
  await rec.box("row", p.getByTestId("idea-row").first());
  rec.done();
  await close(p);
}

await finish();
