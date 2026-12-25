/* eslint-disable */
// Builds the migration mocks: loads real local console pages in demo mode,
// injects each fragment from frag/, and writes a labelled and a clean HTML
// snapshot and a full-page PNG of each. See README.md.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { expect, test } from "./backend";
import type { ModeSetting } from "../src/core/mode/api";

const BUILD = process.env.MOCK_BUILD || "C:/Users/tyler/competition/_internal/positioning/2026-12-migration-review/mocks/_build";
const OUT = BUILD.replace(/\/_build$/, "");
const SCREENS: any[] = JSON.parse(readFileSync(`${BUILD}/screens.json`, "utf8"));

const MARK_CSS = `
[data-new]{outline:2px dashed #ff2bd6!important;outline-offset:2px!important}
.mock-wrap{display:block!important;min-width:0}
.mock-label{display:block;width:fit-content;max-width:100%;box-sizing:border-box;margin:0 0 6px;padding:3px 8px;border-radius:4px;background:#ff2bd6;color:#fff;font:600 12px/1.4 system-ui,sans-serif;white-space:normal;overflow-wrap:anywhere;text-align:left;letter-spacing:0;text-transform:none;pointer-events:none}
[data-mark-only]{outline:2px dashed #ff2bd6!important;outline-offset:2px}
.mock-labels{display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin:0 0 6px}
.mock-labels .mock-label{margin:0}
tr.mock-label-row > td{padding:6px 8px 4px!important;height:auto!important;background:transparent!important;border-bottom:0!important}
`;

// Runs in the browser. Everything it needs arrives in `a`.
function applyMock(a: any): void {
  const q = (s: string, r: ParentNode = document) => r.querySelector(s) as HTMLElement | null;
  const qa = (s: string, r: ParentNode = document) => [...r.querySelectorAll(s)] as HTMLElement[];
  const style = document.createElement("style");
  style.id = "mx-css";
  style.textContent = a.css;
  document.head.appendChild(style);
  const setText = (el: Element, from: string, to: string) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = w.nextNode())) if ((n.textContent || "").includes(from)) n.textContent = (n.textContent || "").replace(from, to);
  };
  const keepOpenIdeaOnly = () => {
    qa('[data-testid="idea-row"]').forEach((r) => {
      if (!r.closest('[data-testid="expanded-idea"]') && !r.querySelector('[data-testid="expanded-idea"]')) r.remove();
    });
    document.querySelector('[data-testid="ideas-history"]')?.closest("header")?.remove();
    qa(".ix-cols").forEach((e) => e.remove());
    for (const id of ["timeline", "plan-band"]) {
      const el = q(`[data-testid="${id}"]`);
      if (!el) continue;
      let up: HTMLElement = el;
      while (up.parentElement && !up.parentElement.querySelector('[data-testid="station-rail"]')) up = up.parentElement;
      up.remove();
    }
  };
  const navReleases = () => {
    const labels = qa('[data-testid="nav-item-label"]');
    const ideas = labels.find((l) => (l.textContent || "").trim().startsWith("Ideas"))!;
    const active = labels.find((l) => l.className.includes("bg-"))!;
    const plainClass = ideas === active ? labels.find((l) => !l.className.includes("bg-") && l !== ideas)!.className : ideas.className;
    const activeClass = active.className;
    const li = (ideas.closest("li") || ideas.parentElement) as HTMLElement;
    const clone = li.cloneNode(true) as HTMLElement;
    clone.querySelector('[data-testid="nav-badge"]')?.remove();
    const lbl = (clone.matches('[data-testid="nav-item-label"]') ? clone : clone.querySelector('[data-testid="nav-item-label"]')) as HTMLElement;
    setText(lbl, "Ideas", "Releases");
    const svg = lbl.querySelector("svg");
    if (svg) { const vb = (svg.getAttribute("viewBox") || "0 0 48 48").split(" ").map(Number); const k = vb[2] / 48; svg.innerHTML = `<path fill="currentColor" d="${"M12 6h3v38h-3z M17 8h22l-6 9 6 9H17z".replace(/[0-9.]+/g, (n) => String(+n * k))}"/>`; }
    active.className = plainClass;
    lbl.className = activeClass;
    clone.setAttribute("data-new", "Releases: a page of its own under Specify, for releases that batch ideas into one go-live across environments.");
    li.after(clone);
  };

  let anchor: HTMLElement = document.body;

  if (a.kind === "station") {
    keepOpenIdeaOnly();
    const panel = q('[data-testid="station-panel"]')!;
    const head = panel.children[0] as HTMLElement;
    [...panel.children].forEach((c) => { if (c !== head) c.remove(); });
    const tp = q('[data-testid="transcript-panel"]');
    if (tp) { (tp.parentElement as HTMLElement).style.gridTemplateColumns = "minmax(0, 1fr)"; tp.remove(); }
    if (a.migrating) {
      setText(head, "Not started", "In progress");
      const ship = q('[data-testid="station-ship"]');
      if (ship) setText(ship, "Not started", "In progress");
    }
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    panel.appendChild(wrap);
    anchor = panel;
    if (a.phone) {
      // On a phone the stations stack; only the station shown stays.
      const keep = a.station || "ship";
      for (const st of ["discover", "specify", "clarify", "plan", "tasks", "implement", "review", "conform", "ship"]) if (st !== keep) q(`[data-testid="station-${st}"]`)?.remove();
    }
  }

  if (a.kind === "page") {
    const p = a.page;
    if (p.nav) navReleases();
    q('[data-testid="page-title"]')!.textContent = p.title;
    const group = q('[data-testid="page-control"] [role="radiogroup"]')!;
    const btns = qa("button", group);
    const on = btns.find((b) => b.getAttribute("aria-checked") === "true")!;
    const off = btns.find((b) => b.getAttribute("aria-checked") !== "true")!;
    group.innerHTML = "";
    p.control.forEach((label: string, i: number) => {
      const b = (i === p.active ? on : off).cloneNode(true) as HTMLElement;
      (b.querySelector("span") as HTMLElement).textContent = label;
      b.setAttribute("aria-label", label);
      group.appendChild(b);
    });
    group.setAttribute("data-new", p.title === "Releases" ? "Page control: the page's one pivot, current or shipped releases." : "Page control: the release's board or its strategy.");
    q('[data-testid="page-control-measure"]')?.remove();
    const slot = q('[data-testid="page-band-slot"]');
    if (slot && p.band) { slot.innerHTML = p.band; slot.style.justifyContent = "flex-end"; }
    const header = q('[data-testid="page-header"]')!;
    let n = header.nextElementSibling;
    while (n) { const nx = n.nextElementSibling; n.remove(); n = nx; }
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    header.after(wrap);
    anchor = wrap;
  }

  if (a.kind === "now") {
    const rows = qa('[data-testid="attention-row"]');
    const tbody = rows[0].closest("tbody") as HTMLElement;
    const groupRow = [...tbody.children].find((r) => !r.matches('[data-testid="attention-row"]')) as HTMLElement;
    const g = groupRow.cloneNode(true) as HTMLElement;
    setText(g, (g.textContent || "").trim(), "Releases and migrations");
    const mk = (title: string, detail: string, chip: string, link: string, label: string) => {
      const r = rows[0].cloneNode(true) as HTMLElement;
      (r.querySelector('[data-testid="attention-title"]') as HTMLElement).textContent = title;
      (r.querySelector('[data-testid="attention-detail"]') as HTMLElement).textContent = detail;
      const sev = r.querySelector('[data-testid="attention-severity"]') as HTMLElement;
      setText(sev, (sev.textContent || "").trim(), chip);
      const since = r.querySelector('[data-testid="attention-since"]') as HTMLElement;
      if (since) since.textContent = "Dec 12";
      const lk = [...r.querySelectorAll("a")].find((x) => (x.textContent || "").includes("→")) as HTMLElement;
      if (lk) lk.textContent = link;
      r.setAttribute("data-new", label);
      return r;
    };
    const r1 = mk("Payment posting needs you: decide whether to move from 5% to 25% of callers", "Move loan servicing off the legacy core · decided outside Specify · Ship › Migration", "Needs you", "Migration →",
      "Migration row: the same words as the first screen's item, linking to Ship › Migration.");
    const r2 = mk("January go-live is not ready: 2 of 6 ideas wait on checks", "Production · 18 to 22 Jan 2027 · Releases", "Needs you", "Release →",
      "Release row: the same words as the release's status sentence, linking to the release.");
    tbody.prepend(g, r1, r2);
    const all = qa("button").find((b) => /^\d+\s*All$/.test((b.textContent || "").trim()));
    if (all) { const w = document.createTreeWalker(all, NodeFilter.SHOW_TEXT); let t: Node | null; while ((t = w.nextNode())) if (/^\d+$/.test((t.textContent || "").trim())) { t.textContent = String(+(t.textContent || "0") + 2); break; } }
    anchor = tbody.closest("table") as HTMLElement;
  }

  if (a.kind === "menu") {
    const list = q('[data-testid="needs-you-items"]')!;
    const items = qa('[data-testid="needs-you-item"]', list);
    const mig = items.find((i) => (i.getAttribute("href") || "").includes("011")) || items[0];
    const spans = mig.querySelectorAll("span");
    spans[0].textContent = "Payment posting needs you";
    spans[1].textContent = "Decide whether to move from 5% to 25% of callers · Move loan servicing off the legacy core · Ship";
    mig.setAttribute("data-new", "Migration item: the same words as the first screen.");
    const rel = mig.cloneNode(true) as HTMLElement;
    const rs = rel.querySelectorAll("span");
    rs[0].textContent = "January go-live is not ready";
    rs[1].textContent = "2 of 6 ideas wait on checks · Releases";
    rel.setAttribute("data-new", "Release item: the same words as the release page.");
    list.prepend(mig, rel);
  }

  if (a.kind === "design") {
    const tab = qa("button, a, [role=tab]").find((b) => (b.textContent || "").trim() === "Capabilities")!;
    setText(tab, "Capabilities", "User journeys");
    tab.setAttribute("data-mark-only", "");
    const th = qa("th").find((t) => (t.textContent || "").trim().startsWith("Capability"));
    if (th) { setText(th, "Capability", "Journey"); th.setAttribute("data-new", "Tab and column renamed: User journeys lists what a user can do; each row is a Journey. Capability now means only a part of the old system that moves on its own."); }
  }

  if (a.tray) {
    // The tray lies over the right of the page, full height, as the console's
    // overlay tray does; the station's content keeps left of it.
    const holder = document.createElement("div");
    holder.innerHTML = a.tray;
    document.body.style.position = "relative";
    document.body.appendChild(holder.firstElementChild as HTMLElement);
    document.body.classList.add("mx-trayopen");
  }
  if (a.term) {
    const holder = document.createElement("div");
    holder.innerHTML = a.term;
    document.body.style.position = "relative";
    const t = holder.firstElementChild as HTMLElement;
    document.body.appendChild(t);
  }

  document.querySelectorAll<HTMLElement>(".ix-ws").forEach((e) => { e.style.animation = "none"; e.style.opacity = "1"; });
  if (!a.viewportOnly) {
    // Let the page grow to its content so a full-page capture shows all of it.
    const main = q("main[data-main-content]")!;
    let up: HTMLElement | null = main;
    while (up && up !== document.documentElement) {
      up.style.height = "auto";
      up.style.maxHeight = "none";
      up.style.minHeight = "0";
      up.style.overflow = "visible";
      up = up.parentElement;
    }
    qa("main[data-main-content] *").forEach((e) => {
      const cs = getComputedStyle(e);
      if (cs.overflowY === "auto" || cs.overflowY === "scroll") { e.style.overflow = "visible"; e.style.maxHeight = "none"; e.style.height = "auto"; }
    });
    document.documentElement.style.height = "auto";
    document.body.style.height = "auto";
    const shell = q('[data-testid="shell"]');
    if (shell) { shell.style.minHeight = "100vh"; }
    // The terminal sits in room added below the page, so it covers none of it.
    const term = q(".mx-termwin");
    if (shell && term) shell.style.minHeight = `${shell.offsetHeight + term.offsetHeight + 100}px`;
    // A tray taller than the page stretches the shell, so the bottom bar sits below it.
    const tray = q(".mx-tray-aside");
    if (shell && tray) {
      const below = tray.offsetTop + tray.offsetHeight - shell.offsetHeight;
      if (below > 0) shell.style.minHeight = `${shell.offsetHeight + below + 24}px`;
    }
  }
  qa('[data-testid="answer-toasts"]').forEach((e) => (e.innerHTML = ""));
  document.querySelectorAll("script, link[rel=modulepreload], link[rel=preload]").forEach((e) => e.remove());
}

function cleanSnapshot(): string {
  const clone = document.documentElement.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-new]").forEach((e) => e.removeAttribute("data-new"));
  clone.querySelectorAll("[data-mark-only]").forEach((e) => e.removeAttribute("data-mark-only"));
  return clone.outerHTML;
}

function markSnapshot(markCss: string): string {
  const s = document.createElement("style");
  s.id = "mock-marks";
  s.textContent = markCss;
  document.head.appendChild(s);
  const lab = (t: string) => { const d = document.createElement("div"); d.className = "mock-label"; d.textContent = t; return d; };
  const above = new Map<HTMLElement, HTMLElement>();
  document.querySelectorAll<HTMLElement>("[data-new]").forEach((el) => {
    const text = el.getAttribute("data-new") || "";
    if (el.tagName === "TH" || el.tagName === "TD") {
      const table = el.closest("table") as HTMLElement;
      const host = (table.parentElement?.classList.contains("mx-gridwrap") ? table.parentElement : table) as HTMLElement;
      let box = above.get(host);
      if (!box) { box = document.createElement("div"); box.className = "mock-labels"; host.parentNode!.insertBefore(box, host); above.set(host, box); }
      box.appendChild(lab(text));
    } else if (el.tagName === "TR") {
      const tr = document.createElement("tr");
      tr.className = "mock-label-row";
      const td = document.createElement("td");
      td.colSpan = (el as HTMLTableRowElement).cells.length;
      td.appendChild(lab(text));
      tr.appendChild(td);
      el.parentNode!.insertBefore(tr, el);
    } else if (el.classList.contains("mx-tray-aside") || el.classList.contains("mx-termwin")) {
      el.prepend(lab(text));
    } else if (el.tagName === "LI" && el.parentElement?.closest('[data-testid="left-nav"]')) {
      el.parentNode!.insertBefore(lab(text), el);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "mock-wrap";
      el.parentNode!.insertBefore(wrap, el);
      wrap.appendChild(lab(text));
      wrap.appendChild(el);
    }
  });
  return document.documentElement.outerHTML;
}

async function embedFonts(page: any, html: string, baseUrl: string): Promise<string> {
  const urls = new Set<string>();
  html.replace(/url\((["']?)([^"')\s]+\.(?:woff2|woff|ttf))(?:\?[^"')\s]*)?\1\)/g, (m: string, _q: string, u: string) => { urls.add(u); return m; });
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

test.beforeEach(async ({ backend }) => {
  backend.answer("GET /api/companion/mode", { mode: "production", apiVersion: 2, development: true } satisfies ModeSetting);
  test.setTimeout(1800_000);
});

test("build the migration mocks", async ({ page }) => {
  const css = readFileSync(`${BUILD}/mx.css`, "utf8");
  const only = process.env.MOCK_ONLY ? process.env.MOCK_ONLY.split(",") : null;
  for (const s of SCREENS) {
    if (only && !only.some((o) => s.id.startsWith(o))) continue;
    const phone = !!s.phone;
    await page.setViewportSize(phone ? { width: 390, height: 844 } : { width: 1440, height: 900 });
    const url = s.kind === "page" ? "/now?demo=on" : s.url;
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const ready = s.kind === "station" ? '[data-testid="station-panel"]'
      : s.kind === "design" ? 'button:has-text("Capabilities"), a:has-text("Capabilities"), [role=tab]:has-text("Capabilities")'
      : '[data-testid="attention-row"]';
    await expect(page.locator(ready).first()).toBeVisible({ timeout: 120_000 });
    await page.waitForTimeout(2500);
    if (s.kind === "design") {
      await page.locator(ready).first().click();
      await page.waitForTimeout(1200);
    }
    if (s.kind === "menu") {
      await page.locator('[data-testid="needs-you-chip"]').first().click();
      await page.waitForTimeout(1200);
    }
    const f = (x: string) => (existsSync(`${BUILD}/frag/${s.id}${x}`) ? readFileSync(`${BUILD}/frag/${s.id}${x}`, "utf8") : null);
    const args = { kind: s.kind, frag: f(".html"), tray: f(".tray.html"), term: f(".term.html"), page: s.page, migrating: s.migrating, phone: s.phone, station: s.station, css, viewportOnly: s.kind === "menu" };
    const baseUrl = page.url();
    await page.evaluate(applyMock, args);
    await page.waitForTimeout(400);
    const clean: string = await page.evaluate(cleanSnapshot);
    const marked: string = await page.evaluate(markSnapshot, MARK_CSS);
    writeFileSync(`${OUT}/${s.id}.html`, `<!DOCTYPE html>\n${await embedFonts(page, marked, baseUrl)}`, "utf8");
    writeFileSync(`${OUT}/${s.id}-clean.html`, `<!DOCTYPE html>\n${await embedFonts(page, clean, baseUrl)}`, "utf8");
    for (const [file, png] of [[`${s.id}.html`, `${s.id}.png`], [`${s.id}-clean.html`, `${s.id}-clean.png`]]) {
      await page.goto(pathToFileURL(`${OUT}/${file}`).href, { waitUntil: "load" });
      await page.waitForTimeout(600);
      if (phone) {
        // The console's top bar is wider than a phone; the capture keeps to the phone's width.
        const h = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ width: 390, height: h });
        await page.screenshot({ path: `${OUT}/${png}`, clip: { x: 0, y: 0, width: 390, height: h } });
      } else {
        await page.screenshot({ path: `${OUT}/${png}`, fullPage: s.kind !== "menu" });
      }
    }
  }
});
