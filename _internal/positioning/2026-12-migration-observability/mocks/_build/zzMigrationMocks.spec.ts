/* eslint-disable */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { expect, test } from "./backend";
import type { ModeSetting } from "../src/core/mode/api";

const SCRATCH = "C:/Users/tyler/AppData/Local/Temp/claude/s/699422545260/scratchpad";
const FRAG = `${SCRATCH}/mockfrag2`;
const MX_CSS = `${SCRATCH}/mockfrag/mx.css`;
const OUT = "C:/Users/tyler/competition/_internal/positioning/2026-12-migration-observability/mocks";
const SHIP = "/ideas?demo=on&open=011-loan-servicing-migration&station=ship";
const PLAN = "/ideas?demo=on&open=011-loan-servicing-migration&station=plan";
const IDEAS = "/ideas?demo=on";

// One entry per mock. kind: station (inside an idea's Ship or Plan station), page (a
// full page with the content below its header replaced), now (the Now page), design
// (the Design overview's Capabilities tab, renamed User journeys).
const SCREENS = [
  { n: "p1-01-ship-plan", kind: "station", url: SHIP, frag: "p1-01-ship-plan" },
  { n: "p1-02-ship-strategy-readonly", kind: "station", url: SHIP, frag: "p1-02-ship-strategy-readonly" },
  { n: "p1-03-ship-strategy-none", kind: "station", url: SHIP, frag: "p1-03-ship-strategy-none" },
  { n: "p1-04-plan-strategy", kind: "station", url: PLAN, frag: "p1-04-plan-strategy" },
  { n: "p1-05-plan-strategy-data", kind: "station", url: PLAN, frag: "p1-05-plan-strategy-data" },
  { n: "p1-06-releases", kind: "page", url: IDEAS, frag: "p1-06-releases", nav: true, title: ["Releases", "Across environments"] },
  { n: "p1-07-release-strategy", kind: "page", url: IDEAS, frag: "p1-07-release-strategy", nav: true, title: ["January go-live", "Release · Strategy"] },
  { n: "p1-08-design-user-journeys", kind: "design", url: "/design/overview?demo=on", frag: "p1-08-design-user-journeys" },
  { n: "p2-01-ship-migration", kind: "station", url: SHIP, frag: "p2-01-ship-migration", migrating: true },
  { n: "p2-02-ship-migration-calm", kind: "station", url: SHIP, frag: "p2-02-ship-migration-calm", migrating: true },
  { n: "p2-03-capability-tray", kind: "station", url: SHIP, frag: "p2-03-capability-tray", migrating: true },
  { n: "p2-04-capability-retire", kind: "station", url: SHIP, frag: "p2-04-capability-retire", migrating: true },
  { n: "p2-05-release", kind: "page", url: IDEAS, frag: "p2-05-release", nav: true, title: ["January go-live", "Release · Production · 18 to 22 January 2027"] },
  { n: "p2-06-now", kind: "now", url: "/now?demo=on", frag: "p2-06-now" },
  { n: "p2-07-stage-command", kind: "station", url: SHIP, frag: "p2-07-stage-command", migrating: true },
];

const MARK_CSS = `
[data-new]{outline:3px dashed #ff2bd6!important;outline-offset:2px!important}
.mock-wrap{display:block!important;min-width:0}
.mock-label{display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:0 0 8px;padding:4px 9px;border-radius:3px;background:#ff2bd6;color:#fff;font:600 13px/1.4 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;text-align:left;letter-spacing:0;text-transform:none;pointer-events:none}
th > .mock-label,td > .mock-label{max-width:210px;margin:0 0 6px}
`;

// Layout added to the console's styles for the mock fragments.
const SHELL_CSS = `
.mx-tray-wrap .ix-card{margin-top:12px}
`;

// Runs in the browser. Everything it needs arrives in `a`.
function applyFragment(a: any): void {
  const mx = document.createElement("style");
  mx.id = "mx-css";
  mx.textContent = a.mxCss + "\n" + a.shellCss;
  document.head.appendChild(mx);
  const replaceText = (root: Element, from: string, to: string) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if ((node.textContent || "").trim() === from) node.textContent = to;
    }
  };
  let anchor: HTMLElement = document.body;

  if (a.kind === "station") {
    const panel = document.querySelector('[data-testid="station-panel"]') as HTMLElement;
    const head = panel.children[0] as HTMLElement;
    [...panel.children].forEach((c) => { if (c !== head) c.remove(); });
    const row = panel.parentElement as HTMLElement;
    document.querySelector('[data-testid="transcript-panel"]')?.remove();
    row.style.gridTemplateColumns = "minmax(0, 1fr)";
    if (a.migrating) {
      replaceText(head, "Not started", "In progress");
      // The Ship tab in the stage strip and the timeline's station line show the same status as the heading.
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const hits: Node[] = [];
      let n: Node | null;
      while ((n = walker.nextNode())) {
        if ((n.textContent || "").includes("Not started")) hits.push(n);
      }
      for (const t of hits) {
        let up = t.parentElement;
        let shipped = false;
        for (let i = 0; i < 3 && up; i++) {
          const tx = up.textContent || "";
          if (tx.length < 80 && (tx.includes("Ship") || tx.includes("Station 9 of 9"))) { shipped = true; break; }
          up = up.parentElement;
        }
        if (shipped) t.textContent = (t.textContent || "").replace("Not started", "In progress");
      }
    }
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    panel.appendChild(wrap);
    anchor = panel;
  }

  if (a.kind === "page") {
    if (a.nav) {
      const labels = [...document.querySelectorAll('[data-testid="nav-item-label"]')];
      const ideas = labels.find((l) => (l.textContent || "").trim() === "Ideas") as HTMLElement;
      const ideasLi = ideas.closest("li") as HTMLElement;
      const clone = ideasLi.cloneNode(true) as HTMLElement;
      clone.querySelector('[data-testid="nav-badge"]')?.remove();
      const lbl = clone.querySelector('[data-testid="nav-item-label"]') as HTMLElement;
      replaceText(lbl, "Ideas", "Releases");
      const path = lbl.querySelector("svg path");
      if (path) path.setAttribute("d", "M12 6h3v38h-3z M17 8h22l-6 9 6 9H17z");
      ideas.classList.remove("bg-brand/50");
      lbl.classList.add("bg-brand/50");
      clone.setAttribute("data-new", "Releases: a page under Specify that holds the releases which batch ideas into one go-live.");
      ideasLi.after(clone);
      let up: HTMLElement | null = clone;
      while (up && up !== document.body) { up.style.overflow = "visible"; up = up.parentElement; }
    }
    if (a.title) {
      const h = [...document.querySelectorAll("h1,h2")].find((e) => (e.textContent || "").trim() === "Ideas");
      if (h) h.textContent = a.title[0];
      const sub = [...document.querySelectorAll("span,div,p")].find((e) => e.childElementCount === 0 && (e.textContent || "").trim() === "In motion");
      if (sub) sub.textContent = a.title[1];
    }
    document.querySelector('[data-testid="ideas-history"]')?.remove();
    document.querySelector('[data-testid="start-with-an-idea"]')?.remove();
    const page = document.querySelector('[data-testid="ideas-page"]') as HTMLElement;
    page.innerHTML = a.frag;
    anchor = page;
  }

  if (a.kind === "now") {
    const rows = [...document.querySelectorAll('[data-testid="attention-row"]')];
    const table = rows[0].closest("table") as HTMLElement;
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    table.replaceWith(wrap);
    anchor = wrap;
  }

  if (a.kind === "design") {
    const tab = [...document.querySelectorAll("button, a")].find((b) => (b.textContent || "").trim() === "Capabilities") as HTMLElement;
    tab.textContent = "User journeys";
    const row = tab.parentElement as HTMLElement;
    // The section's table sits beside the tab row's ancestors, so clear what follows at six levels.
    let up: HTMLElement = row;
    for (let i = 0; i < 6 && up.parentElement; i++) {
      let node = up.nextElementSibling;
      while (node) { const nx = node.nextElementSibling; node.remove(); node = nx; }
      up = up.parentElement;
    }
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    row.after(wrap);
    anchor = wrap;
  }

  document.querySelectorAll<HTMLElement>(".ix-ws").forEach((e) => { e.style.animation = "none"; e.style.opacity = "1"; });
  let up: HTMLElement | null = anchor;
  while (up && up !== document.documentElement) {
    up.style.height = "auto";
    up.style.maxHeight = "none";
    up.style.overflow = "visible";
    up = up.parentElement;
  }
  document.documentElement.style.height = "auto";
  document.body.style.height = "auto";
  document.querySelectorAll("script, link[rel=modulepreload], link[rel=preload]").forEach((e) => e.remove());
}

function cleanSnapshot(): string {
  const clone = document.documentElement.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-new]").forEach((e) => e.removeAttribute("data-new"));
  clone.querySelectorAll("style#mock-marks").forEach((e) => e.remove());
  return clone.outerHTML;
}

function markSnapshot(markCss: string): string {
  const s = document.createElement("style");
  s.id = "mock-marks";
  s.textContent = markCss;
  document.head.appendChild(s);
  document.querySelectorAll<HTMLElement>("[data-new]").forEach((el) => {
    const lab = document.createElement("div");
    lab.className = "mock-label";
    lab.textContent = el.getAttribute("data-new") || "";
    if (el.tagName === "TH" || el.tagName === "TD") {
      // A cell label sits above its table, so the header row keeps its height.
      const table = el.closest("table") as HTMLElement;
      table.parentNode!.insertBefore(lab, table);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "mock-wrap";
      el.parentNode!.insertBefore(wrap, el);
      wrap.appendChild(lab);
      wrap.appendChild(el);
    }
  });
  return document.documentElement.outerHTML;
}

async function embedFonts(page: any, html: string, baseUrl: string): Promise<string> {
  const urls = new Set<string>();
  html.replace(/url\((["']?)([^"')\s]+\.(?:woff2|woff|ttf))(?:\?[^"')\s]*)?\1\)/g, (m: string, q: string, u: string) => { urls.add(u); return m; });
  let out = html;
  for (const u of urls) {
    const res = await page.request.get(new URL(u, baseUrl).href);
    if (!res.ok()) continue;
    const buf = await res.body();
    const ext = u.split(".").pop();
    const mime = ext === "woff2" ? "font/woff2" : ext === "woff" ? "font/woff" : "font/ttf";
    const uri = `data:${mime};base64,${buf.toString("base64")}`;
    out = out.split(`url(${u})`).join(`url(${uri})`).split(`url("${u}")`).join(`url(${uri})`).split(`url('${u}')`).join(`url(${uri})`);
  }
  return out;
}

test.beforeEach(async ({ page, backend }) => {
  backend.answer("GET /api/companion/mode", { mode: "production", apiVersion: 2, development: true } satisfies ModeSetting);
  await page.setViewportSize({ width: 1440, height: 900 });
  test.setTimeout(1200_000);
});

test("build the migration mocks", async ({ page }) => {
  mkdirSync(OUT, { recursive: true });
  const mxCss = readFileSync(MX_CSS, "utf8");
  const only = process.env.MOCK_ONLY ? process.env.MOCK_ONLY.split(",") : null;
  for (const s of SCREENS) {
    if (only && !only.includes(s.n)) continue;
    const frag = readFileSync(`${FRAG}/${s.frag}.html`, "utf8");
    await page.goto(s.url, { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-testid="station-panel"], [data-testid="ideas-page"], [data-testid="attention-row"], button:has-text("Capabilities")').first()).toBeVisible({ timeout: 120_000 });
    await page.waitForTimeout(1500);
    if (s.kind === "design") {
      await page.locator('button:has-text("Capabilities"), a:has-text("Capabilities")').first().click();
      await page.waitForTimeout(800);
    }
    const args = { kind: s.kind, frag, nav: (s as any).nav, title: (s as any).title, migrating: (s as any).migrating, mxCss, shellCss: SHELL_CSS };
    const baseUrl = page.url();
    await page.evaluate(applyFragment, args);
    const clean: string = await page.evaluate(cleanSnapshot);
    const marked: string = await page.evaluate(markSnapshot, MARK_CSS);
    const markedFinal = await embedFonts(page, marked, baseUrl);
    const cleanFinal = await embedFonts(page, clean, baseUrl);
    writeFileSync(`${OUT}/${s.n}.html`, `<!DOCTYPE html>\n${markedFinal}`, "utf8");
    writeFileSync(`${OUT}/${s.n}-clean.html`, `<!DOCTYPE html>\n${cleanFinal}`, "utf8");
    await page.goto(pathToFileURL(`${OUT}/${s.n}.html`).href, { waitUntil: "load" });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/${s.n}.png`, fullPage: true });
  }
});
