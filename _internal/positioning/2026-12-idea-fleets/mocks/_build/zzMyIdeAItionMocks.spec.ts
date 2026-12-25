/* eslint-disable */
// Builds the My IdeAItion mocks: loads real local console pages in demo mode,
// injects each fragment from frag/, and writes a labelled and a clean HTML
// snapshot and a full-page PNG of each. See README.md.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { expect, test } from "./backend";
import type { ModeSetting } from "../src/core/mode/api";

const BUILD = process.env.MOCK_BUILD || "C:/Users/tyler/competition/_internal/positioning/2026-12-idea-fleets/mocks/_build";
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
  // The page is taken out of React's hands first: the tree React renders into is
  // replaced by a copy, so a later render cannot undo or trip over the changes below.
  const root = document.getElementById("root");
  if (root) root.replaceWith(root.cloneNode(true));
  const style = document.createElement("style");
  style.id = "mx-css";
  style.textContent = a.css;
  document.head.appendChild(style);
  const setText = (el: Element, from: string, to: string) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = w.nextNode())) if ((n.textContent || "").includes(from)) n.textContent = (n.textContent || "").replace(from, to);
  };
  // My IdeAItion is opened from "My Work", the left nav's second item, between Now and Services.
  // The item is the Now item's markup with the console's own user icon. On a My IdeAItion
  // page it is the current item and no other item is marked.
  const navMyWork = (current: boolean) => {
    const now = q('[data-testid="nav-page-now"]');
    if (!now) return;
    const labels = qa('[data-testid="nav-item-label"]');
    const active = labels.find((l) => /(^|\s)bg-/.test(l.className));
    const plain = labels.find((l) => l !== active && !/(^|\s)bg-/.test(l.className));
    const li = now.cloneNode(true) as HTMLElement;
    li.setAttribute("data-testid", "nav-page-my-work");
    const link = q("a", li) as HTMLAnchorElement | null;
    if (link) {
      link.setAttribute("href", "/my-ideaition");
      if (current) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    }
    const label = q('[data-testid="nav-item-label"]', li);
    if (label) {
      const cls = current ? active?.className : plain?.className;
      if (cls) label.className = cls;
      const icon = q('[data-testid="icon-user"]')?.cloneNode(true) as SVGElement | undefined;
      const old = q("svg", label);
      if (icon && old) { icon.setAttribute("class", old.getAttribute("class") || ""); old.replaceWith(icon); }
      const text = q("span", label);
      if (text) text.textContent = "My Work";
    }
    if (current) {
      if (active && plain) active.className = plain.className;
      qa('[data-testid="left-nav"] a[aria-current="page"]').forEach((x) => x.removeAttribute("aria-current"));
      link?.setAttribute("aria-current", "page");
    }
    now.after(li);
    if (a.markTop) li.setAttribute("data-mark-only", "");
  };

  // The System selector reads the system named, and can carry a label.
  const topSystem = (name?: string, label?: string) => {
    const box = q('[data-testid="top-bar-system"]');
    if (!box) return;
    if (name) {
      const t = q(".truncate", box);
      if (t) t.textContent = name;
      q('[data-testid="system-menu"]', box)?.setAttribute("aria-label", `System: ${name}`);
    }
    if (label) box.setAttribute("data-new", label);
  };
  // The link from a system's Ideas page to My IdeAItion, or the way back to it.
  const bandLink = (back: boolean, label?: string) => {
    const acts = q('[data-testid="page-band-actions"]')!;
    const hist = q('[data-testid="ideas-history"]')!;
    const link = hist.cloneNode(true) as HTMLElement;
    link.removeAttribute("data-testid");
    link.removeAttribute("id");
    link.className = back ? "button button--sm button--outline" : "button button--sm button--ghost";
    link.innerHTML = back ? "← Back to My Work" : "My Work →";
    link.style.whiteSpace = "nowrap";
    if (label) link.setAttribute("data-new", label);
    acts.prepend(link);
  };

  let anchor: HTMLElement = document.body;

  if (a.kind === "page") {
    const p = a.page;
    navMyWork(true);
    topSystem(p.system, p.systemLabel);
    const title = q('[data-testid="page-title"]')!;
    title.textContent = p.title;
    if (p.titleLabel) title.setAttribute("data-new", p.titleLabel);
    const ctl = q('[data-testid="page-control"]')!;
    // The control keeps its width; the band's commands move to a second line when the title is long.
    const room = q('[data-testid="page-control-room"]');
    if (room && window.innerWidth > 700) { room.style.flex = "0 0 auto"; }
    q('[data-testid="page-control-measure"]')?.remove();
    const group = q('[role="radiogroup"]', ctl);
    const sel = q("select", ctl) as HTMLSelectElement | null;
    if (!p.control || !p.control.length) {
      ctl.innerHTML = "";
    } else if (group) {
      const btns = qa("button", group);
      const on = btns.find((b) => b.getAttribute("aria-checked") === "true")!;
      const off = btns.find((b) => b.getAttribute("aria-checked") !== "true")!;
      group.innerHTML = "";
      p.control.forEach((label: string, i: number) => {
        const b = (i === p.active ? on : off).cloneNode(true) as HTMLElement;
        (b.querySelector("span") as HTMLElement).textContent = label;
        b.setAttribute("aria-label", label);
        b.setAttribute("aria-checked", i === p.active ? "true" : "false");
        b.style.paddingLeft = "10px"; b.style.paddingRight = "10px"; b.style.whiteSpace = "nowrap";
        group.appendChild(b);
      });
      if (p.controlLabel) group.setAttribute("data-new", p.controlLabel);
    } else if (sel) {
      sel.innerHTML = "";
      p.control.forEach((label: string, i: number) => {
        const o = document.createElement("option");
        o.textContent = label;
        if (i === p.active) o.setAttribute("selected", "");
        sel.appendChild(o);
      });
      sel.selectedIndex = p.active;
      if (p.controlLabel) (sel.parentElement as HTMLElement).setAttribute("data-new", p.controlLabel);
    }
    const slot = q('[data-testid="page-band-slot"]');
    if (slot && p.band) { slot.innerHTML = p.band; slot.style.justifyContent = "flex-end"; slot.classList.add("mx"); slot.style.flexDirection = "row"; slot.style.flex = "1 0 auto"; slot.style.maxWidth = "100%"; }
    const header = q('[data-testid="page-header"]')!;
    let n = header.nextElementSibling;
    while (n) { const nx = n.nextElementSibling; n.remove(); n = nx; }
    const wrap = document.createElement("div");
    wrap.innerHTML = a.frag;
    header.after(wrap);
    anchor = wrap;
  }

  if (a.kind === "sysideas") {
    navMyWork(false);
    bandLink(false, a.page.bandLabel);
  }

  // An open idea on its system's Ideas page, with the parts My IdeAItion adds to it.
  if (a.kind === "sysidea") {
    const p = a.page;
    navMyWork(false);
    topSystem(undefined, p.systemLabel);
    bandLink(!!p.back, p.bandLabel);
    const ws = q('[data-testid="expanded-idea"]')!;
    // The list keeps one idea above and one below the open one, so the capture stays short.
    const list = ws.parentElement!;
    const kids = [...list.children] as HTMLElement[];
    const at = kids.indexOf(ws);
    kids.forEach((k, n) => { if (k !== ws && (k.matches('[data-testid="idea-row"]') || k.querySelector('[data-testid="idea-row"]')) && n !== at - 1 && n !== at + 1) k.remove(); });
    if (a.facts) {
      const dec = q('[data-testid="idea-decisions"]', ws);
      const adv = q('[aria-label="After each station"]', ws)?.closest(".ix-fact") as HTMLElement | null;
      const holder = document.createElement("div");
      holder.innerHTML = a.facts;
      const facts = q(".ix-facts", ws)!;
      [...holder.children].forEach((c) => facts.appendChild(c));
      dec?.remove();
      adv?.remove();
    }
    if (p.cut) {
      // A long station keeps its head and first parts; the rest of its own content is left out of the capture.
      const sb = q('[data-testid="station-panel"]', ws)!;
      ([...sb.children] as HTMLElement[]).forEach((c, n) => { if (n >= p.cut) c.remove(); });
      const tp = q('[data-testid="transcript-panel"]', ws);
      if (tp) { tp.style.maxHeight = `${Math.max(420, sb.offsetHeight)}px`; tp.style.overflow = "hidden"; tp.setAttribute("data-keep", ""); }
    }
    if (a.ptop) q('[data-testid="station-head"]', ws)?.insertAdjacentHTML("afterend", a.ptop);
    if (a.pend) {
      const panel = q(".ix-panel", ws)!;
      const holder = document.createElement("div");
      holder.className = "mx-pend";
      holder.innerHTML = a.pend;
      panel.appendChild(holder);
    }
    if (a.wsAdd) ws.insertAdjacentHTML("beforeend", a.wsAdd);
  }

  if (a.tray) {
    // The tray lies over the right of the page, full height, as the console's
    // overlay tray does; the page's content keeps left of it.
    const holder = document.createElement("div");
    holder.innerHTML = a.tray;
    document.body.style.position = "relative";
    document.body.appendChild(holder.firstElementChild as HTMLElement);
    document.body.classList.add("mx-trayopen");
  }
  if (a.dialog) {
    const holder = document.createElement("div");
    holder.innerHTML = a.dialog;
    document.body.style.position = "relative";
    const modal = holder.firstElementChild as HTMLElement;
    document.body.appendChild(modal);
    // Over an open idea the dialog sits beside the list it acts on.
    const by = q(".mx-wsadd");
    if (by) modal.setAttribute("data-by", "wsadd");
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
      if (e.closest("[data-keep]")) return;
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
  const byModal = q('.mx-modal[data-by="wsadd"]');
  const wsAdd = q(".mx-wsadd");
  if (byModal && wsAdd) byModal.style.paddingTop = `${Math.max(120, wsAdd.getBoundingClientRect().top + window.scrollY - 60)}px`;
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
  const HOSTS = '.mx-c4, .mx-lanes, .mx-cmdrow, .ix-facts, .sec-h, [data-testid="page-header"], [data-testid="top-bar"]';
  document.querySelectorAll<HTMLElement>("[data-new]").forEach((el) => {
    const text = el.getAttribute("data-new") || "";
    if (el.tagName === "TH" || el.tagName === "TD") {
      const table = el.closest("table") as HTMLElement;
      const host = (table.parentElement?.classList.contains("mx-gridwrap") ? table.parentElement : table) as HTMLElement;
      let box = above.get(host);
      if (!box) { box = document.createElement("div"); box.className = "mock-labels"; host.parentNode!.insertBefore(box, host); above.set(host, box); }
      box.appendChild(lab(text));
    } else if (el.closest(HOSTS) && !el.matches(HOSTS)) {
      // Parts of a row of cards, a facts strip, the lanes or the title band keep their
      // layout: the part is outlined and its label joins a list above the whole row.
      const host = el.closest(HOSTS) as HTMLElement;
      let box = above.get(host);
      if (!box) { box = document.createElement("div"); box.className = "mock-labels"; host.parentNode!.insertBefore(box, host); above.set(host, box); }
      box.appendChild(lab(text));
    } else if (el.tagName === "TR") {
      const tr = document.createElement("tr");
      tr.className = "mock-label-row";
      const td = document.createElement("td");
      td.colSpan = [...(el as HTMLTableRowElement).cells].reduce((n, c) => n + c.colSpan, 0);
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
  // Labels make a tray taller; the shell grows with it so the bottom bar stays below.
  const shell = document.querySelector<HTMLElement>('[data-testid="shell"]');
  const tray = document.querySelector<HTMLElement>(".mx-tray-aside");
  if (shell && tray) {
    const below = tray.offsetTop + tray.offsetHeight - shell.offsetHeight;
    if (below > 0) shell.style.minHeight = `${shell.offsetHeight + below + 24}px`;
  }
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

test("build the My IdeAItion mocks", async ({ page }) => {
  const css = readFileSync(`${BUILD}/mx.css`, "utf8");
  const only = process.env.MOCK_ONLY ? process.env.MOCK_ONLY.split(",") : null;
  for (const s of SCREENS) {
    if (only && !only.some((o) => s.id.startsWith(o))) continue;
    const phone = !!s.phone;
    await page.setViewportSize(phone ? { width: 390, height: 844 } : { width: 1440, height: 900 });
    const url = s.kind === "page" ? "/now?demo=on" : s.url;
    await page.goto(url, { waitUntil: "domcontentloaded" });
    const ready = s.kind === "sysidea" ? '[data-testid="station-panel"]' : s.kind === "sysideas" ? '[data-testid="idea-row"]' : '[data-testid="attention-row"]';
    await expect(page.locator(ready).first()).toBeVisible({ timeout: 120_000 });
    await page.waitForTimeout(2500);
    const f = (x: string) => (existsSync(`${BUILD}/frag/${s.id}${x}`) ? readFileSync(`${BUILD}/frag/${s.id}${x}`, "utf8") : null);
    const args = { kind: s.kind, frag: f(".html"), tray: f(".tray.html"), term: f(".term.html"), dialog: f(".dialog.html"), facts: f(".facts.html"), ptop: f(".ptop.html"), pend: f(".pend.html"), wsAdd: f(".ws.html"), page: s.page, phone: s.phone, css, markTop: s.markTop, viewportOnly: false };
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
        await page.screenshot({ path: `${OUT}/${png}`, fullPage: true });
      }
    }
  }
});
