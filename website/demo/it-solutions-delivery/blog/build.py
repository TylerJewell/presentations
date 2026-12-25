"""Builds index.html, a local page in the Akka blog's look, from draft.md.

The page follows blog-technical/economics-of-modernization-with-ai.html: the shared theme, the hero, the TL;DR note,
the sections list, Section I to N headings, wide figures and a notes footer. The theme (blog-technical/theme/base.css)
is read at build time and set inline, so the page opens from any folder.

A figure block in the draft (a blockquote opening "**Figure N** **headline**") becomes a figure drawn in the page: an
inline SVG or an HTML graphic from FIGURES. The block's plain lines are the figure's description, and its italic line
is its source line. A figure drawn as SVG has a second drawing for phone widths, because type in a scaled-down SVG is
too small to read.

A note marker is written [@key]. Notes are numbered in the order the text first cites them, and "@key" in a figure's
source line takes the same number.

    py -3 build.py
"""
import html
import math
import re
from pathlib import Path

import markdown
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[4] / "tools" / "blog-technical"))
from table_balance import balance  # noqa: E402

HERE = Path(__file__).parent
SRC, OUT = HERE / "draft.md", HERE / "index.html"
THEME = HERE.parents[3] / "blog-technical" / "theme" / "base.css"
WORDS_PER_MINUTE = 230

WHITE, YELLOW, GREY, RED = "#F1F1F1", "#FFCE4A", "#A6A6A6", "#FF5400"
GRID = "#2A2A2A"


def n(v):
    """A coordinate with at most two decimals."""
    return f"{v:.2f}".rstrip("0").rstrip(".")


def text(x, y, s, size, fill=WHITE, anchor="start", weight=600, extra=""):
    return (f'<text x="{n(x)}" y="{n(y)}" font-size="{size}" font-weight="{weight}" fill="{fill}" '
            f'text-anchor="{anchor}"{extra}>{s}</text>')


def svg(cls, w, h, desc, body):
    return (f'<svg class="{cls}" viewBox="0 0 {n(w)} {n(h)}" role="img" aria-label="{html.escape(desc)}">'
            + "".join(body) + "</svg>")


# ---- Figure 1: the delivery cycle in series and run together ----

STAGES = ["Plan", "Budget", "Allocate", "Build", "Test", "Review", "Release"]
N = len(STAGES)
ZF = 1.5                 # z of the far end of the last stage in series; the near edge of the road is z = 1
GZ = 0.024               # the gap in z between the end of one stage and the start of the next
SLABS, GAP = 4, 0.004    # a stage in series is four slabs of work
LA, TAIL = 0.009, 0.025  # run together: the length in z of each stage before Release, and of Release
ZL, ZP = ZF + 0.02, 1.027  # the production line in series, and run together: 5% of the way to ZF

# Each drawing: its size (W by PH for one panel), the vanishing point's x, the y of the near edge, the camera height,
# the lanes, and each constraint as (name, anchor, label x/y/alignment, stages it holds, links it holds). A link is
# the hand-off after that stage. `prod` places the word "Production" from the right end of its line, in series and
# run together.
WIDE = dict(W=940, PH=372, VX=410, Y0=318, HC=690, LANE0=-325, LANEW=83, PAD=7, HB=9, HA=4, dot=1.3, fs=14, fc=16,
            fl=15, lx=24, ly=30, names=24, dash="4 3.5",
            forces=[("Funding cycles", (760, 258), (774, 263, "start"), [1], []),
                    ("Scarce experts", (760, 198), (774, 203, "start"), [2, 3], []),
                    ("Hand-offs", (116, 95), (24, 100, "start"), [], [0, 1, 2, 3, 4, 5]),
                    ("Gated reviews", (760, 136), (774, 141, "start"), [5, 6], [])],
            prod=((12, 5, "start"), (12, 5, "start")))
PHONE = dict(W=390, PH=330, VX=195, Y0=292, HC=570, LANE0=-181, LANEW=51.7, PAD=4.5, HB=7, HA=3, dot=1.0, fs=10.5,
             fc=11.5, fl=12.5, lx=14, ly=24, names=18, dash="3 3",
             forces=[("Funding cycles", (290, 240), (378, 244, "end"), [1], []),
                     ("Scarce experts", (290, 206), (378, 210, "end"), [2, 3], []),
                     ("Hand-offs", (73, 114), (10, 118, "start"), [], [0, 1, 2, 3, 4, 5]),
                     ("Gated reviews", (296, 170), (378, 174, "end"), [5, 6], [])],
             prod=((0, -7, "end"), (-95, -7, "end")))


def cycle(c, cls, desc):
    """The seven stages on one road in perspective, drawn twice: in series, then run together. Distance along a lane
    is calendar time, and no scale is drawn."""
    W, PH, VX, Y0, HC, L0, LW, PAD = (c[k] for k in ("W", "PH", "VX", "Y0", "HC", "LANE0", "LANEW", "PAD"))
    VY, RIGHT, sc = Y0 - HC, L0 + N * LW, LW / 83

    def zs(k):
        return 1 + k * (ZF - 1) / N

    def panel(oy, together):
        def P(x, z, h=0):
            return VX + x / z, VY + (HC - h) / z + oy

        def poly(points, fill, stroke, extra=""):
            p = " ".join(f"{n(x)},{n(y)}" for x, y in points)
            return f'<polygon points="{p}" fill="{fill}" stroke="{stroke}" stroke-linejoin="round"{extra}/>'

        def line(a, b, stroke, w=1, extra=""):
            return (f'<line x1="{n(a[0])}" y1="{n(a[1])}" x2="{n(b[0])}" y2="{n(b[1])}" stroke="{stroke}" '
                    f'stroke-width="{w}"{extra}/>')

        def dot(p, r, fill):
            return f'<circle cx="{n(p[0])}" cy="{n(p[1])}" r="{r}" fill="{fill}"/>'

        def slab(xa, xb, a, b, h, col):
            """A slab of work: black faces with hairline edges and a filled top. The side drawn is the one that faces
            the vanishing point."""
            xs = xa if xa > 0 else xb if xb < 0 else None
            side = [poly([P(xs, a), P(xs, b), P(xs, b, h), P(xs, a, h)], "#000", col)] if xs is not None else []
            return side + [poly([P(xa, a), P(xb, a), P(xb, a, h), P(xa, a, h)], "#000", col),
                           poly([P(xa, a, h), P(xb, a, h), P(xb, b, h), P(xa, b, h)], col, col)]

        g = []
        # the plain: each row of dots is one dashed line, and the rows fade with distance
        step, z, rows = LW / 4, 1.0, []
        while z < 1.63:
            fade = min(1, max(0, (z - 1.33) / 0.3))
            alpha = 1 - fade * fade * (3 - 2 * fade)
            if alpha > 0.03:
                s, x0 = step / z, VX + (L0 + step / 2) / z
                x0 -= math.ceil((x0 + s) / s) * s
                rows.append(f'<line x1="{n(x0)}" y1="{n(VY + HC / z + oy)}" x2="{n(W + s)}" y2="{n(VY + HC / z + oy)}" '
                            f'stroke-width="{n(2 * c["dot"] / z)}" stroke-dasharray="0.01 {n(s - 0.01)}" '
                            f'opacity="{n(alpha)}"/>')
            z += step / (2.55 * HC)
        g.append('<g stroke="#6E6E6E" stroke-linecap="round">' + "".join(rows) + "</g>")
        # the lanes and the near edge
        g += [line(P(L0 + i * LW, 1), P(L0 + i * LW, ZF + 0.03), "rgba(241,241,241,.3)") for i in range(N + 1)]
        g.append(line(P(L0, 1), P(RIGHT, 1), "rgba(241,241,241,.44)"))

        def production(zp, color, w, extra=""):
            a, b = P(L0 - 12 * sc, zp), P(RIGHT + 12 * sc, zp)
            g.append(line(a, b, color, w, extra))
            return b

        def span(k):
            return L0 + k * LW + PAD, L0 + (k + 1) * LW - PAD, zs(k), zs(k + 1) - GZ

        if together:
            # a dashed outline stays where each stage stood in series, and where production was
            dashed = f' stroke-dasharray="{c["dash"]}" opacity=".85"'
            for k in range(N):
                xa, xb, za, zb = span(k)
                g.append(poly([P(xa, za), P(xb, za), P(xb, zb), P(xa, zb)], "none", GREY, dashed))
            production(ZL, GREY, 1, dashed)
            g.append('<g class="breathe">')
            for k in range(N):
                xa, xb, _, _ = span(k)
                g += slab(xa, xb, 1, 1 + (TAIL if k == N - 1 else LA), c["HA"], YELLOW)
            end = production(ZP, YELLOW, 2)
            g.append("</g>")
        else:
            for k in reversed(range(N)):
                xa, xb, za, zb = span(k)
                ln = (zb - za - (SLABS - 1) * GAP) / SLABS
                for i in reversed(range(SLABS)):
                    g += slab(xa, xb, za + i * (ln + GAP), za + i * (ln + GAP) + ln, c["HB"], WHITE)
            end = production(ZL, YELLOW, 1.5)
        dx, dy, anchor = c["prod"][together]
        g.append(text(end[0] + dx, end[1] + dy, "Production", c["fc"], YELLOW, anchor))

        # the constraints: in series a cable runs from each anchor to what it holds; run together they have let go
        col, r = (GREY, 3 * sc ** 0.5) if together else (WHITE, 4 * sc ** 0.5)
        for name, at, (lx, ly, la), stages, links in c["forces"]:
            A = (at[0], at[1] + oy)
            if together:
                g.append(line(A, (A[0] + (-14 if A[0] > VX else 14), A[1]), GREY, 1.25))
            for k in ([] if together else stages):
                to = P(L0 + (k + 1) * LW - PAD, zs(k), c["HB"])
                g += [line(A, to, WHITE, 1.25), dot(to, 2.4, WHITE)]
            for k in ([] if together else links):
                x = L0 + (k + 1) * LW
                to = P(x, zs(k + 1) - GZ / 2, c["HB"])
                g += [line(P(x - PAD, zs(k + 1) - GZ, c["HB"]), P(x + PAD, zs(k + 1), c["HB"]), WHITE, 2),
                      line(A, to, WHITE, 1.25), dot(to, 2.4, WHITE)]
            g += [dot(A, n(r), col), text(lx, ly + oy, name, c["fc"], col, la)]

        g += [text(VX + L0 + (k + 0.5) * LW, Y0 + c["names"] + oy, s, c["fs"], WHITE, "middle")
              for k, s in enumerate(STAGES)]
        label = "Every stage automated, in about 5% of the time" if together else "The stages run one after another"
        g.append(text(c["lx"], c["ly"] + oy, label, c["fl"], WHITE if together else GREY, weight=500))
        return g

    body = panel(0, False) + [f'<line x1="0" y1="{PH}" x2="{W}" y2="{PH}" stroke="{GRID}"/>'] + panel(PH + 1, True)
    return svg(cls, W, 2 * PH + 1, desc, body)


def fig_cycle(desc):
    return cycle(WIDE, "wide-only", desc) + cycle(PHONE, "phone", desc)


# ---- HTML graphics: thin tables, bars and strips ----

def thin_table(heads, rows, classes):
    """A thin table: hairline rules between rows. `classes` names each column's cell class; "k" is the small
    uppercase label column. On a phone each row stacks, and a cell shows its column's name above it."""
    th = "".join(f"<th>{h}</th>" for h in heads)
    tr = ""
    for row in rows:
        tds = "".join(f'<td class="{cl}"' + (f' data-l="{h}"' if cl != "k" and h else "") + f">{cell}</td>"
                      for cell, cl, h in zip(row, classes, heads))
        tr += f"<tr>{tds}</tr>"
    head = f"<thead><tr>{th}</tr></thead>" if any(heads) else ""
    return f'<table class="tt">{head}<tbody>{tr}</tbody></table>'


OWNERS = [("Plan", "Portfolio planning", "PMO"), ("Budget", "Project funding", "Finance"),
          ("Allocate", "Staffing and procurement", "PMO"), ("Build", "Design and code", "Engineering"),
          ("Test", "Testing", "QA"), ("Review", "Security and risk review", "Security"),
          ("Release", "Deployment and cutover", "Operations")]


def stage_row(label):
    """The seven stages as separate blocks, each with its work and its team; the gaps are the hand-offs."""
    cells = "".join(f'<div class="sb"><b>{st}</b><span>{w}</span><em>{t}</em></div>' for st, w, t in OWNERS)
    return f'<p class="sl">{label}</p><div class="sg">{cells}</div>' if label else f'<div class="sg">{cells}</div>'


def fig_owners(_):
    return stage_row("")


def strip(on, more=()):
    cells = "".join(f'<i class="{"on" if s in on else "more" if s in more else ""}"></i>' for s in STAGES)
    names = "".join(f"<b>{s}</b>" for s in STAGES)
    return f'<div class="strip-l">{names}</div><div class="strip">{cells}</div>'


def fig_methods(_):
    rows = [("Agile", "Teams deliver code in short iterations.", "Planning, budgeting and release work as before.",
             strip({"Build"})),
            ("DevOps", "The path from a commit to a deployment is automated.",
             "The work before the first commit is unchanged.", strip({"Test", "Release"})),
            ("Cloud", "Servers are available on demand.", "Funding, testing and review work as before.",
             strip({"Allocate"})),
            ("AI coding tools", "Code is faster to write.", "Reviewers have more code to read.",
             strip({"Build"}, {"Review"}))]
    out = "".join(f'<div class="m-row"><div class="m-name">{a}</div><div class="m-what">{b}<span>{c}</span></div>'
                  f'<div class="m-strip">{d}</div></div>' for a, b, c, d in rows)
    key = ('<div class="m-key"><span><i class="on"></i>The method changed work in this stage</span>'
           '<span><i class="more"></i>The stage received more work</span></div>')
    return f'<div class="methods">{out}{key}</div>'


def bars(rows, top):
    """Horizontal bars from one baseline, each with its value at the tip. `top` is the value a full track shows."""
    out = ""
    for label, value, shown, hi in rows:
        out += (f'<div class="bar-row"><div class="bar-l">{label}</div><div class="bar-t">'
                f'<span class="bar{" hi" if hi else ""}" style="--v:{n(value / top)}"></span>'
                f'<span class="bar-v">{shown}</span></div></div>')
    return f'<div class="bars">{out}</div>'


def fig_faros(_):
    return bars([("Tasks completed", 21, "+21%", False), ("Pull requests merged", 98, "+98%", False),
                 ("Time pull requests spent in review", 91, "+91%", True)], 100)


def fig_surveys(_):
    return thin_table(["Share", "Finding", "Survey"], [
        ["13%", "of CIOs say their organization has realized significant or transformational value from AI",
         "Gartner, 2,002 CIOs and technology executives, May to July 2026"],
        ["19%", "of respondents say their AI initiatives have met or exceeded business goals",
         "CIO.com, 662 IT leaders and 249 line-of-business users, 2026"],
        ["5%", "of companies generate measurable value from AI at scale",
         "BCG, 1,250 companies, second quarter of 2025"],
    ], ["n", "", "s"])


def fig_decision(_):
    return bars([("Chief executive officer", 40, "40%", False), ("Chief information officer or head of IT", 23, "23%", False),
                 ("Chief AI officer", 4, "4%", True)], 40)


def price_chart(c, cls, desc):
    """The price of the cheapest model that reaches one benchmark score, on a log axis: two measured prices and the
    line between them."""
    W, H, L, R, T, B = (c[k] for k in ("W", "H", "L", "R", "T", "B"))

    def X(years):
        return L + years / 3 * (R - L)

    def Y(price):
        return T + (2 - math.log10(price)) / 4 * (B - T)

    g = [text(L, T - 18, "Price per million tokens, log scale", c["fa"], GREY, weight=500)]
    for price, label in [(100, "$100"), (10, "$10"), (1, "$1"), (0.1, "$0.10"), (0.01, "$0.01")]:
        g.append(f'<line x1="{L}" y1="{n(Y(price))}" x2="{R}" y2="{n(Y(price))}" stroke="{GRID}"/>')
        g.append(text(L - 8, Y(price) + c["fa"] * 0.35, label, c["fa"], GREY, "end", 500, ' class="m"'))
    for i, label in enumerate(["Nov 2021", "Nov 2022", "Nov 2023", "Nov 2024"]):
        g.append(text(X(i), B + c["fa"] + 10, label, c["fa"], GREY, ["start", "middle", "middle", "end"][i], 500))
    x0, y0, x1, y1 = X(0), Y(60), X(3), Y(0.06)
    g.append(f'<line x1="{n(x0)}" y1="{n(y0)}" x2="{n(x1)}" y2="{n(y1)}" stroke="{YELLOW}" stroke-width="2" '
             f'stroke-linecap="round"/>')
    g += [f'<circle cx="{n(x)}" cy="{n(y)}" r="5" fill="{YELLOW}" stroke="#000" stroke-width="2"/>'
          for x, y in ((x0, y0), (x1, y1))]

    def value(x, y, v, note, anchor):
        return (f'<text x="{n(x)}" y="{n(y)}" text-anchor="{anchor}" font-size="{c["fs"]}" fill="{GREY}" '
                f'font-weight="500"><tspan font-size="{c["fv"]}" font-weight="600" fill="{WHITE}">{v}</tspan>'
                f'<tspan dx="7">{note}</tspan></text>')

    g.append(value(x0 + 13, y0 + 1, "$60", "GPT-3, November 2021", "start"))
    g.append(value(x1 - 11, y1 + c["fv"] + 5, "$0.06", "Llama 3.2 3B, November 2024", "end"))
    g.append(text(X(1.5) + 12, Y(1.9) - 12, "Tenfold a year", c["fv"], WHITE))
    return svg(cls, W, H, desc, g)


def fig_price(desc):
    wide = dict(W=640, H=384, L=64, R=616, T=44, B=330, fa=12.5, fv=15, fs=12.5)
    phone = dict(W=350, H=292, L=46, R=336, T=40, B=250, fa=10.5, fv=12.5, fs=10.5)
    aside = ('<div class="aside"><div class="a-k">Epoch AI, September 2026</div><div class="a-n">47%</div>'
             '<div class="a-t">lower each quarter since 2023, for a fixed level of performance on five benchmarks</div>'
             '<div class="a-s">Two years after a level of performance is first reached, the fall slows to 32% a '
             'quarter.</div></div>')
    return ('<div class="price"><div class="chart">' + price_chart(wide, "wide-only", desc)
            + price_chart(phone, "phone", desc) + "</div>" + aside + "</div>")


def fig_stages(_):
    changes = ["Selected from built systems", "A token budget per idea", "Build starts as access is granted",
               "Composed on a known runtime", "Every case compared with the original",
               "Checked against your rules as it is built", "One reversible step per capability"]
    after = "".join(f'<div class="sa"><b>{st}</b><span>{c}</span></div>' for (st, _, _), c in zip(OWNERS, changes))
    return (stage_row("Today") + '<p class="sl">With AI and Akka</p>'
            f'<div class="sg sg-a">{after}</div><div class="sband">Akka Specify</div>')


# Akka customer projects: year, customer, system, the time shown, hours, and whether the time ends at production.
PROJECTS = [
    (2018, "A Fortune 500 telecommunications company", "Commerce platform", "2 years", 17520, True),
    (2021, "A food delivery company", "AI routing system", "1.5 years", 13140, True),
    (2024, "Coupang", "Replatform of a .NET application", "9 months", 6570, True),
    (2025, "Dojo", "Merchant onboarding", "3 months", 2190, True),
    (2026, "A top-5 North American bank", "Payments system rewrite", "12 weeks", 2016, False),
    (2026, "A Fortune Global 500 insurer", "Underwriting calculator", "4 days", 96, False),
    (2026, "The same insurer", "Licensing and compensation mainframe system", "3 days", 72, False),
    (2026, "A major airline", "Chat application with more than 100,000 rules", "36 hours", 36, False),
    (2026, "The same insurer", "Illustration system", "12 hours", 12, False),
]
TICKS = [(24, "1 day"), (168, "1 week"), (730, "1 month"), (8760, "1 year")]
LOG0, LOG1 = math.log10(8), math.log10(20000)


def mark(x, y, production):
    """Production is a filled dot. Pre-production is a ring. Both carry a ring in the surface colour."""
    if production:
        return f'<circle cx="{n(x)}" cy="{n(y)}" r="6" fill="{YELLOW}" stroke="#000" stroke-width="2"/>'
    return f'<circle cx="{n(x)}" cy="{n(y)}" r="5" fill="#000" stroke="{YELLOW}" stroke-width="2"/>'


# A value label is outlined in the surface colour, so a rule that passes behind it stops short of the letters.
HALO = ' paint-order="stroke" stroke="#000" stroke-width="5" stroke-linejoin="round"'


def legend(x, y, size, gap):
    return [mark(x + 6, y - size * 0.34, True), text(x + 18, y, "Reached production", size, WHITE, weight=500),
            mark(x + gap + 6, y - size * 0.34, False),
            text(x + gap + 18, y, "Reached pre-production", size, WHITE, weight=500)]


def fig_projects(desc):
    def X(hours, left, right):
        return left + (math.log10(hours) - LOG0) / (LOG1 - LOG0) * (right - left)

    # wide: one row a project, labels on the left and the time axis on the right
    L, R, top, pitch = 430, 850, 76, 40
    bottom = top + (len(PROJECTS) - 1) * pitch
    g = legend(L - 6, 30, 13, 190)
    for hours, label in TICKS:
        x = X(hours, L, R)
        g.append(f'<line x1="{n(x)}" y1="{top - 20}" x2="{n(x)}" y2="{bottom + 20}" stroke="{GRID}"/>')
        g.append(text(x, bottom + 42, label, 12.5, GREY, "middle", 500))
    for i, (year, who, what, shown, hours, production) in enumerate(PROJECTS):
        y, x = top + i * pitch, X(hours, L, R)
        g += [text(24, y + 4, year, 12, GREY, weight=500, extra=' class="m"'), text(78, y - 3, who, 14.5),
              text(78, y + 14, what, 12.5, GREY, weight=500), mark(x, y, production), text(x + 14, y + 5, shown, 14, extra=HALO)]
    wide = svg("wide-only", 940, bottom + 62, desc, g)

    # phone: a project's labels stand above its own track
    L, R, top, pitch = 16, 292, 56, 62
    g = legend(8, 22, 11.5, 150)
    for i, (year, who, what, shown, hours, production) in enumerate(PROJECTS):
        y0 = top + i * pitch
        y, x = y0 + 34, X(hours, L, R)
        g += [text(10, y0, who, 12.5), text(10, y0 + 15, f"{what}, {year}", 11, GREY, weight=500),
              f'<line x1="{L}" y1="{y}" x2="{R}" y2="{y}" stroke="{GRID}"/>']
        g += [f'<line x1="{n(X(h, L, R))}" y1="{y - 4}" x2="{n(X(h, L, R))}" y2="{y + 4}" stroke="#4E4E4E"/>'
              for h, _ in TICKS]
        g += [mark(x, y, production), text(x + 12, y + 4.5, shown, 12.5, extra=HALO)]
    last = top + (len(PROJECTS) - 1) * pitch + 34
    g += [text(X(h, L, R), last + 24, label, 10.5, GREY, "middle", 500) for h, label in TICKS]
    return wide + svg("phone", 390, last + 36, desc, g)


PERSON = ('<svg class="person" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="5" r="2.7"/>'
          '<path d="M2.6 14.6c.4-3.1 2.5-4.8 5.4-4.8s5 1.7 5.4 4.8"/></svg>')


def fig_people(_):
    return thin_table(["Decision", "Who makes it"], [
        ["Which ideas are built", "Business and IT leaders"],
        ["How much to spend", "Finance"],
        ["Access to systems and data", "System owners"],
        ["What each system must do", "Business owners"],
        ["Rules and exceptions", "Security, architecture and risk"],
        ["Migration and cutover dates", "The business"],
    ], ["", "s"])


def fig_measures(_):
    return thin_table(["Measure", "What it counts", "Where the number comes from"], [
        ["Lead time per idea", "The time from the start of an idea to its release", "The record of the idea's run in Akka Specify"],
        ["Token cost per idea", "The model usage of the idea at each step", "Akka Optimize"],
        ["Parity", "The share of test cases on which a replacement gives the same answer as the original",
         "The test runs in Akka Specify"],
        ["Rules met and waived", "The rules each release met, and the rules a person waived", "The record of each release"],
        ["Systems in production", "The systems released to production", "The record of each release"],
    ], ["k", "", "s"])


# figure number: (the function that draws it, whether its plate is padded)
FIGURES = {1: (fig_cycle, False), 2: (fig_owners, True), 3: (fig_methods, True), 4: (fig_faros, True),
           5: (fig_surveys, True), 6: (fig_decision, True), 7: (fig_price, True), 8: (fig_stages, True),
           9: (fig_projects, False), 10: (fig_people, True), 11: (fig_measures, True)}

NATIVE = {5, 10, 11}  # tables of words, set as the blog's prose tables

FIGURE = re.compile(r"(?m)^> \*\*Figure (\d+)\*\* \*\*(.+?)\*\*\n((?:^>.*\n?)*)")
NOTE = re.compile(r"(?m)^- @(\w+): (.+(?:\n  .+)*)")


def roman(i):
    out = ""
    for value, numeral in [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]:
        while i >= value:
            out, i = out + numeral, i - value
    return out


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", html.unescape(re.sub(r"<[^>]+>", "", s)).lower()).strip("-")


def build():
    md = SRC.read_text(encoding="utf-8")
    title = md.splitlines()[0].lstrip("# ").strip()
    paras = "\n".join(md.splitlines()[1:]).strip().split("\n\n")
    lede, byline, rest = paras[0].replace("\n", " "), paras[1].strip(), "\n\n".join(paras[2:])

    # Notes leave the body, and are numbered in the order the body cites them.
    rest, notes_md = rest.split("\n## Notes\n")
    notes = {k: " ".join(v.split()) for k, v in NOTE.findall(notes_md)}
    order = list(dict.fromkeys(re.findall(r"@(\w+)", rest)))
    unknown, unused = [k for k in order if k not in notes], [k for k in notes if k not in order]
    if unknown or unused:
        raise SystemExit(f"notes cited and not written: {unknown}; written and not cited: {unused}")
    number = {k: i + 1 for i, k in enumerate(order)}

    figures = {}

    def figure(m):
        num, head, block = int(m.group(1)), m.group(2).strip(), m.group(3)
        lines = [re.sub(r"^> ?", "", l) for l in block.strip().splitlines()]
        source = next((l.strip("* ") for l in lines if l.startswith("*")), "")
        source = re.sub(r"@(\w+)", lambda k: str(number[k.group(1)]), source)
        desc = " ".join(l for l in lines if not l.startswith("*")).strip()
        draw, padded = FIGURES[num]
        if num in NATIVE:
            # A table of words is set as the blog's own prose table, the format the economics post uses.
            table = re.sub(r'<table class="tt">', f"<table>\n<caption>{html.escape(head)}</caption>", draw(desc))
            table = re.sub(r'<svg.*?</svg>', "", table, flags=re.S)
            src = f'\n<p class="tsrc">{html.escape(source)}</p>' if source else ""
            # The balancer keeps a table that fits in the reading column and sizes its columns to their text.
            placed = balance(f'<div class="table-scroll tight">\n{table}\n</div>\n')
            figures[num] = f'<span id="figure-{num}"></span>\n{placed}{src}'
            return f"\nFIGURE-{num}-GOES-HERE\n\n"
        cap = f"\n  <figcaption>{html.escape(source)}</figcaption>" if source else ""
        figures[num] = (f'<div class="wide">\n<figure class="viz" id="figure-{num}">\n  <p class="viz-title">Figure {num}</p>\n'
                        f'  <h4>{html.escape(head)}</h4>\n  <div class="plot-wrap"><div class="plate plate--flush g'
                        f'{" g-pad" if padded else ""}">{draw(desc)}</div></div>{cap}\n</figure>\n</div>')
        return f"\nFIGURE-{num}-GOES-HERE\n\n"

    rest = FIGURE.sub(figure, rest + "\n")
    out = markdown.markdown(rest, extensions=["sane_lists"])
    out = re.sub(r"<p>FIGURE-(\d+)-GOES-HERE</p>", lambda m: figures[int(m.group(1))], out)
    out = re.sub(r"<h([23])>(.+?)</h\1>", lambda m: f'<h{m.group(1)} id="{slug(m.group(2))}">{m.group(2)}</h{m.group(1)}>', out)
    out = re.sub(r"\[@(\w+)\]", lambda m: f'<sup><a href="#note-{number[m.group(1)]}">{number[m.group(1)]}</a></sup>', out)
    # Adjacent note markers share one superscript with a comma, so two notes read "1, 16" and not "116".
    out = out.replace("</a></sup><sup><a", "</a>, <a")
    out = re.sub(r'<h2 id="tl-dr">TL;DR</h2>\s*<ul>(.+?)</ul>', r'<div class="enote">\n<b>TL;DR</b>\n<ul>\1</ul>\n</div>',
                 out, flags=re.S)
    heads = re.findall(r'<h2 id="(.+?)">(.+?)</h2>', out)
    toc = "".join(f'<li><a href="#{i}"><span class="num">{roman(k + 1)}</span><span class="ttl">{t}</span></a></li>\n'
                  for k, (i, t) in enumerate(heads))
    out = out.replace("<h2 ", f'<nav class="toc">\n<p class="toc-label">Sections</p>\n<ul>\n{toc}</ul>\n</nav>\n\n<h2 ', 1)
    notes_html = "".join(f'<li id="note-{number[k]}">{html.escape(notes[k])}</li>\n' for k in order)

    words = len(re.sub(r"<svg.*?</svg>|<[^>]+>", " ", out, flags=re.S).split())
    page = PAGE.format(title=html.escape(title), lede=html.escape(lede), byline=html.escape(byline), body=out,
                       notes=notes_html, minutes=round(words / WORDS_PER_MINUTE),
                       theme=THEME.read_text(encoding="utf-8"), style=STYLE)
    OUT.write_text(page, encoding="utf-8", newline="\n")
    print(OUT, f"{words} words, {len(heads)} sections, {len(figures)} figures, {len(order)} notes, "
               f"{len(page.encode('utf-8')) // 1024} KB")


# The first block is the post's own style in the economics post. The rest styles the figures drawn in the page: each
# sits on a black plate, and a table, a bar chart and a strip reflow at phone widths.
STYLE = """.g .sl{font-family:var(--mono);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.12em;color:#A6A6A6;margin:0 0 10px}
.g .sl~.sl{margin-top:26px}
.g .sg{display:grid;grid-template-columns:repeat(7,1fr);gap:10px}
.g .sb,.g .sa{display:flex;flex-direction:column;gap:6px;padding:12px 12px 14px;background:#141414;border:1px solid #2a2a2a}
.g .sb b,.g .sa b{font-size:15px;font-weight:700;color:#F1F1F1}
.g .sb span,.g .sa span{font-size:13px;line-height:1.35;color:#A6A6A6}
.g .sb em{font-style:normal;font-family:var(--mono);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#F1F1F1;margin-top:auto;padding-top:6px;border-top:1px solid #2a2a2a}
.g .sg-a{gap:0}
.g .sa{background:transparent;border:0;border-left:1px solid #3a3a3a}
.g .sa:first-child{border-left:0}
.g .sa span{color:#F1F1F1}
.g .sband{margin-top:8px;padding:8px 0;background:#FFCE4A;color:#000;text-align:center;font-weight:700;font-size:14px}
@media (max-width:760px){.g .sg{grid-template-columns:1fr;gap:6px}.g .sa{border-left:0;border-top:1px solid #3a3a3a}.g .sa:first-child{border-top:0}}
.body p.tsrc{margin:-26px 0 36px;font-size:13px;color:var(--mute)}
nav.toc{margin:0 0 34px}
nav.toc .toc-label{font-family:var(--display);font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.18em;color:var(--accent);margin:0 0 10px}
nav.toc ul{list-style:none;margin:0;padding:0}
nav.toc li{margin:0;padding:0}
nav.toc a{display:flex;align-items:baseline;gap:10px;padding:7px 0;border-bottom:1px solid var(--rule);color:var(--ink);text-decoration:none}
nav.toc li:last-child a{border-bottom:0}
nav.toc a:hover{color:var(--link)}
nav.toc .num{flex:0 0 44px;font-family:var(--mono);font-size:11.5px;font-weight:600;color:var(--mute);font-variant-numeric:tabular-nums}
nav.toc .ttl{font-family:var(--display);font-size:14px;font-weight:600;letter-spacing:-0.004em}
.body h2,.body h3{scroll-margin-top:96px}
.body h2{align-items:baseline}
.body h2::after{flex:none;white-space:nowrap}
.body sup{font-size:11px;line-height:0;margin-left:1px}
.body sup a{color:var(--accent);text-decoration:none}
.body ol.notes{margin:0;padding-left:24px}
.body ol.notes li{margin:0 0 10px;font-size:14px;line-height:1.55;color:var(--mute);scroll-margin-top:96px}
.body ol.notes li::marker{color:var(--mute)}
.body ol.notes li:target{color:var(--ink)}

figure.viz .plate.g{background:#000;color:#F1F1F1;font-family:var(--display);font-size:15px;line-height:1.4}
figure.viz .plate.g-pad{padding:30px 34px}
.g svg text{font-family:var(--display)}
.g svg text.m{font-family:var(--mono)}
.g .phone{display:none}
@keyframes g-breathe{0%,100%{opacity:1}50%{opacity:.72}}
.g .breathe{animation:g-breathe 5.2s ease-in-out infinite}

.g .tt{width:100%;border-collapse:collapse}
.g .tt th{font-family:var(--mono);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:#A6A6A6;text-align:left;padding:0 20px 10px 0;border-bottom:1px solid #4E4E4E}
.g .tt td{padding:12px 20px 12px 0;border-bottom:1px solid #262626;vertical-align:top}
.g .tt th:last-child,.g .tt td:last-child{padding-right:0}
.g .tt tr:last-child td{border-bottom:0}
.g .tt td.k{font-family:var(--mono);font-size:12px;font-weight:600;line-height:1.75;text-transform:uppercase;letter-spacing:.1em;color:#FFCE4A;white-space:nowrap}
.g .tt td.s{color:#A6A6A6}
.g .tt td.e{font-family:var(--mono);font-size:12px;font-weight:600;line-height:1.75;text-transform:uppercase;letter-spacing:.1em;white-space:nowrap}
.g .tt td.n{font-size:30px;font-weight:600;line-height:1;letter-spacing:-.02em;white-space:nowrap;padding-top:14px}
.g .person{display:inline-block;width:15px;height:15px;margin:0 9px -2px 0;fill:none;stroke:#F1F1F1;stroke-width:1.2}

.g .bars{display:grid;gap:14px}
.g .bar-row{display:grid;grid-template-columns:290px 1fr;gap:20px;align-items:center}
.g .bar-t{display:flex;align-items:center;gap:10px;border-left:1px solid #4E4E4E;padding:4px 0}
.g .bar{flex:0 0 calc((100% - 64px) * var(--v));height:20px;border-radius:0 4px 4px 0;background:#8C8C8C}
.g .bar.hi{background:#FFCE4A}
.g .bar-v{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}

.g .m-row{display:grid;grid-template-columns:140px 1fr 350px;gap:24px;align-items:end;padding:14px 0;border-bottom:1px solid #262626}
.g .m-row:first-child{padding-top:0}
.g .m-name{align-self:start;font-family:var(--mono);font-size:12px;font-weight:600;line-height:1.75;text-transform:uppercase;letter-spacing:.1em;color:#FFCE4A}
.g .m-what{align-self:start}
.g .m-what span{display:block;color:#A6A6A6;margin-top:3px}
.g .strip,.g .strip-l{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.g .strip-l{margin-bottom:6px}
.g .strip-l b{font-size:10.5px;font-weight:500;color:#A6A6A6;text-align:center;white-space:nowrap}
.g .m-row:not(:first-child) .strip-l{display:none}
.g .strip i,.g .m-key i{display:block;height:14px;border:1px solid #4E4E4E}
.g .strip i.on,.g .m-key i.on{background:#FFCE4A;border-color:#FFCE4A}
.g .strip i.more,.g .m-key i.more{border-color:#FF5400}
.g .m-key{display:flex;flex-wrap:wrap;gap:8px 28px;padding-top:16px;font-size:13px;color:#A6A6A6}
.g .m-key span{display:flex;align-items:center;gap:8px}
.g .m-key i{width:22px;flex:none}

.g .price{display:grid;grid-template-columns:minmax(0,1fr) 216px;gap:30px;align-items:center}
.g .aside{border-left:1px solid #262626;padding-left:28px}
.g .a-k{font-family:var(--mono);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:#A6A6A6}
.g .a-n{font-size:52px;font-weight:600;line-height:1.1;letter-spacing:-.03em;margin:10px 0 6px}
.g .a-s{color:#A6A6A6;font-size:13px;margin-top:14px}

@media (max-width:640px){
  .g .wide-only{display:none}
  .g .phone{display:block}
  .body.col > .wide{padding-left:0;padding-right:0}
  figure.viz > .plot-wrap{max-width:none;margin-left:calc(-1 * var(--gutter));margin-right:calc(-1 * var(--gutter))}
  figure.viz .plate.g-pad{padding:22px var(--gutter)}
  .g .tt,.g .tt tbody,.g .tt tr,.g .tt td{display:block}
  .g .tt thead{display:none}
  .g .tt tr{padding:12px 0;border-bottom:1px solid #262626}
  .g .tt tr:first-child{padding-top:0}
  .g .tt tr:last-child{padding-bottom:0;border-bottom:0}
  .g .tt td{padding:0;border:0}
  .g .tt td + td{margin-top:6px}
  .g .tt td[data-l]::before{content:attr(data-l);display:block;font-family:var(--mono);font-size:10px;font-weight:600;line-height:1.6;text-transform:uppercase;letter-spacing:.1em;color:#A6A6A6}
  .g .tt td.e::before{display:inline;margin-right:8px}
  .g .tt td.n{padding:0}
  .g .tt td.n::before,.g .tt td.n + td::before{display:none}
  .g .bar-row{grid-template-columns:1fr;gap:5px}
  .g .m-row{grid-template-columns:1fr;gap:8px}
  .g .m-row:not(:first-child) .strip-l{display:grid}
  .g .strip-l b{font-size:9.5px}
  .g .m-strip{margin-top:4px}
  .g .price{grid-template-columns:1fr;gap:20px}
  .g .aside{border-left:0;border-top:1px solid #262626;padding:18px 0 0}
  .g .a-n{font-size:44px}
}"""

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} — Akka</title>
<meta name="description" content="{lede}">
<link rel="icon" href="https://akka.io/favicon.ico" type="image/x-icon">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Roboto:wght@300;400;500;700&family=Roboto+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
{theme}
</style>
<style>
{style}
</style>
</head>
<body>

<article>

<header class="hero col">
  <h1 class="title">{title}</h1>
  <p class="standfirst">{lede}</p>
  <div class="byline">
    <div><span class='au'>{byline}</span></div>
    <div class="r">{minutes} min read</div>
  </div>
</header>

<div class="body col">

{body}

<div class="postfoot">
<p class="postfoot__h">Notes</p>
<ol class="notes">
{notes}</ol>
</div>

</div>

</article>

</body>
</html>
"""

if __name__ == "__main__":
    build()
