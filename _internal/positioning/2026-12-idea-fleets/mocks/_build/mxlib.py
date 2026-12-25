# Building blocks for the My IdeAItion mock fragments. Each helper returns an HTML
# string that uses the console's own classes and variables, so a fragment
# injected into a running console page draws in the console's style.
import html

E = html.escape

RING = '<circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/>'
ICONS = {
    "alert": RING + '<path d="M8 4.6v4.2M8 10.9v.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    "clock": RING + '<path d="M8 4.5V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "info": RING + '<path d="M8 7.2v4.2M8 4.8v.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    "check": RING + '<path d="M5.2 8.2l1.9 1.9 3.8-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    "waived": RING + '<path d="M5 8h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    "open": '<rect x="2.5" y="3" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.5 3v10" stroke="currentColor" stroke-width="1.5"/>',
    "inline": '<rect x="2.5" y="3" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 6.5h11M5.5 9h5M5.5 11h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    "close": '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "down": '<path d="M4.5 6.5L8 10l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    "right": '<path d="M6.5 4.5L10 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    "spin": '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="1.8"/><path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    "grip": '<path d="M6 3.5v.01M10 3.5v.01M6 8v.01M10 8v.01M6 12.5v.01M10 12.5v.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    "arrow": '<path d="M2.5 8h10M9 4.5L12.5 8 9 11.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
    "more": '<path d="M3.5 8v.01M8 8v.01M12.5 8v.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    "download": '<path d="M8 2.5v7M5 7l3 3 3-3M3 12.5h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
}


def icon(name, size=12):
    return f'<svg viewBox="0 0 16 16" aria-hidden="true" style="width:{size}px;height:{size}px;flex:none">{ICONS[name]}</svg>'


# Status words and their one tone, as the console's StatusChip draws them.
# Words marked NEW are not yet in STATUS_TONES; the README lists them.
TONES = {
    "Passed": "success", "Ready": "success", "In sync": "success", "Accepted": "success",
    "Answered": "success", "Recorded": "success", "Matched": "success", "In date": "success",
    "Shipped": "success", "Met": "success",
    "Needs you": "warning", "Blocked": "warning", "Stale": "warning", "Not ready": "warning",
    "Refused": "warning", "Expiring": "warning", "Waiting": "warning", "Missing": "warning",
    "Incomplete": "warning", "Due": "warning", "No reading": "warning",  # NEW
    "Not accepted": "warning",  # NEW
    "Cannot be read": "danger", "Error": "danger", "Rolled back": "danger", "Failed": "danger",
    "Not measured": "accent", "Running": "accent", "In progress": "accent",
    "Drafting": "accent",  # NEW
    "Approved": "default", "Proposed": "default", "Not started": "default", "Draft": "default",
    "Expired": "default", "Retired": "default", "Rejected": "default", "Not answered": "default",
    "Not yet defined": "default",  # NEW
    "Deferred": "default",  # NEW
    "Ruled out": "default",  # NEW
    "Annotated": "default",  # NEW
    "Left for later": "default",  # NEW
    # My IdeAItion. Words marked NEW are not yet in STATUS_TONES; the README lists them.
    "At risk": "warning", "Stuck": "warning",  # NEW
    "Damaged": "danger",  # NEW
    "Code": "default", "Informing": "accent",  # NEW
    "Handed over": "success", "With credit risk": "default",
    "Open": "accent", "Merged": "success", "Closed": "default",  # NEW
    "Changes requested": "warning", "Review requested": "warning",  # NEW
    "Holds": "success", "Failed later": "danger", "Not reviewed": "default", "Excluded": "default",  # NEW
    "Stops": "warning", "Informs": "accent", "Runs": "default", "Agent answers": "default",  # NEW
    "Would stop": "warning", "Would inform": "accent", "No change": "default",  # NEW
    "Enforced": "success", "Trial": "accent", "Not tested": "default",  # NEW
    "Read": "success", "Not read": "danger",  # NEW
    "Stopped at limit": "warning",  # NEW
}
WORD_ICON = {"Approved": "check", "Proposed": "clock", "Retired": "waived", "Rejected": "waived",
             "Expired": "waived", "Not yet defined": "waived", "Deferred": "clock",
             "Ruled out": "waived", "Not started": "waived", "Annotated": "info",
             "Drafting": "spin", "Not answered": "clock", "Left for later": "clock",
             "Code": "inline", "With credit risk": "clock", "Draft": "waived", "Closed": "waived",
             "Not reviewed": "clock", "Excluded": "waived", "Runs": "arrow", "Agent answers": "arrow",
             "No change": "waived", "Not tested": "clock", "Running": "spin"}
TONE_ICON = {"danger": "alert", "warning": "clock", "accent": "info", "success": "check"}
TONE_TEXT = {"danger": "text-red-700 dark:text-red-300", "warning": "text-amber-800 dark:text-amber-300",
             "accent": "text-blue-700 dark:text-blue-300", "success": "text-green-800 dark:text-green-300",
             "default": "text-foreground/80", "qualifier": "text-muted", "demo": "text-violet-700 dark:text-violet-200"}
TONE_TINT = {"danger": "bg-red-500/12 dark:bg-red-400/13", "warning": "bg-amber-500/15 dark:bg-amber-400/13",
             "accent": "bg-blue-500/12 dark:bg-blue-400/13", "success": "bg-green-500/12 dark:bg-green-400/12",
             "default": "bg-foreground/8", "qualifier": "ring-1 ring-inset ring-foreground/15",
             "demo": "ring-1 ring-inset ring-violet-500/40"}
CHIP = "inline-flex flex-none items-center gap-[5px] rounded-md px-2 font-medium whitespace-nowrap"


def chip(word, sm=False, text=None):
    tone = TONES[word]
    ic = WORD_ICON.get(word) or TONE_ICON.get(tone)
    size = "h-5 text-[11px]" if sm else "h-[22px] text-xs"
    svg = icon(ic, 11 if sm else 12) if ic else ""
    return f'<span class="{CHIP} {size} {TONE_TEXT[tone]} {TONE_TINT[tone]} mx-chip">{svg}{E(text or word)}</span>'


def qual(text):
    return f'<span class="{CHIP} h-5 text-[11px] {TONE_TEXT["qualifier"]} {TONE_TINT["qualifier"]}">{E(text)}</span>'


def demo(text="Demo data"):
    return f'<span class="{CHIP} h-5 text-[11px] {TONE_TEXT["demo"]} {TONE_TINT["demo"]}">{E(text)}</span>'


def L(text):
    """The pink label the labelled version draws above an element."""
    return f' data-new="{E(text, quote=True)}"'


# How a signal is known (design 4.0a). The sixth source, the migration router,
# follows amendment A-07 and is pending decision D-31.
SRC_WORD = {"spec": "Measured", "plat": "Measured", "cust": "Measured", "router": "Measured",
            "att": "Attested", "none": "No source", "agent": "Suggested by the agent"}


def src(kind, detail, stale=False):
    word = SRC_WORD[kind]
    cls = "src" + (" src-none" if kind == "none" else "") + (" src-agent" if kind == "agent" else "")
    st = " " + chip("Stale", sm=True) if stale else ""
    return f'<span class="{cls}"><b>{word}</b> · {detail}</span>{st}'


def btn(text, kind="out", disabled=False, extra=""):
    d = " disabled" if disabled else ""
    k = "ix-primary" if kind == "primary" else "ix-out"
    return f'<button type="button" class="ix-btn {k} ix-sm mx-btn"{d}{extra}>{text}</button>'


def pbtn(text, kind="outline", extra=""):
    """A page-level HeroUI button, as the page bands use."""
    return f'<button type="button" class="button button--sm button--{kind}"{extra}>{text}</button>'


def cmd(kind="open", title="Open"):
    return f'<button type="button" class="mx-cmd" title="{E(title)}">{icon(kind, 14)}</button>'


def cmdtext(text):
    return f'<a class="mx-cmdlink">{text}</a>'


def seg(items, active, label=None, cls=""):
    b = "".join(f'<button type="button" class="ix-cmd" aria-pressed="{"true" if i == active else "false"}">{t}</button>'
                for i, t in enumerate(items))
    return f'<div class="ix-seg2 {cls}" role="group"{L(label) if label else ""}>{b}</div>'


def grid(cols, rows, cls="", label=None, style=""):
    """A table in the DataGrid's compact look. cols: (title, opts) with opts a
    string of flags: n (number, right), w (wraps), o (hidden in narrow lists),
    c (row commands). rows: lists of cells, or dicts {cells, cls, after}."""
    def flags(o):
        c = []
        if "n" in o: c.append("n")
        if "w" in o: c.append("w")
        if "o" in o: c.append("o")
        if "c" in o: c.append("c")
        return " ".join(c)
    nar = "narrow" in cls
    th = "".join(f'<th class="{flags(o)}"{L(lab) if lab and not (nar and "o" in o) else ""}>{t}</th>' for t, o, *rest in cols for lab in [rest[0] if rest else None])
    body = []
    for r in rows:
        if isinstance(r, dict) and "group" in r:
            body.append(f'<tr class="mx-group"{L(r["label"]) if r.get("label") else ""}><td colspan="{len(cols)}">{r["group"]}</td></tr>')
            continue
        if isinstance(r, dict):
            cells, rc, after, rl = r["cells"], r.get("cls", ""), r.get("after"), r.get("label")
        else:
            cells, rc, after, rl = r, "", None, None
        tds = "".join(f'<td class="{flags(cols[i][1])}">{c}</td>' for i, c in enumerate(cells))
        body.append(f'<tr class="{rc}"{L(rl) if rl else ""}>{tds}</tr>')
        if after:
            body.append(f'<tr class="mx-after"><td colspan="{len(cols)}">{after}</td></tr>')
    lab = L(label) if label else ""
    return f'<div class="mx-gridwrap"{lab}><table class="mxg {cls}" style="{style}"><thead><tr>{th}</tr></thead><tbody>{"".join(body)}</tbody></table></div>'


def sec(title, body, label=None, right="", cls=""):
    lab = L(label) if label else ""
    r = f'<span class="r">{right}</span>' if right else ""
    head = f'<div class="sec-h">{title}{r}</div>' if title else ""
    return f'<section class="sec {cls}"{lab}>{head}{body}</section>'


def kv(pairs, cls=""):
    return f'<dl class="mx-kv {cls}">' + "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in pairs) + "</dl>"


def marks(path, cur, done):
    """Stage marks: one segment per stage on the path; done ones filled, the
    current one dark."""
    s = []
    for i in range(len(path)):
        c = "c" if i == cur else ("p" if i <= done else "")
        s.append(f'<s class="{c}" title="{E(path[i])}"></s>')
    return '<span class="mx-marks">' + "".join(s) + "</span>"


def tray(ident, title, about, body, chips="", label=None, width=480):
    lab = L(label) if label else ""
    return (f'<aside class="mx mx-tray-aside" style="width:{width}px"{lab}>'
            f'<header class="mx-tray-h"><div class="mx-tray-t"><p class="mx-tray-id"><span class="mono">{ident}</span></p>'
            f'<div class="mx-tray-title"><span class="text-lg font-medium">{title}</span>{chips}</div>'
            f'<div class="mx-tray-about">{about}</div></div>'
            f'<div class="mx-tray-nav"><button class="mx-cmd" title="Previous">{icon("down", 14).replace("<svg", "<svg style=\"transform:rotate(180deg)\"", 1)}</button>'
            f'<button class="mx-cmd" title="Next">{icon("down", 14)}</button><button class="mx-cmd" title="Close">{icon("close", 14)}</button></div></header>'
            f'{body}</aside>')


def term(lines):
    return '<pre class="mx-term">' + "\n".join(lines) + "</pre>"
