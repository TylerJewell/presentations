"""Builds ../concepts.html: one inline SVG drawing per concept group and per scenario."""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parent.parent / "concepts.html"

TONES = {
    "n": ("#ffffff", "#c9c9c4", "#1f2328"),
    "old": ("#f6f3ee", "#c9bfae", "#3d3428"),
    "new": ("#eef4f1", "#a9c6b6", "#1f3d2e"),
    "router": ("#f2f0f8", "#bdb5dc", "#2f2858"),
    "warn": ("#fbf4e8", "#e0c79c", "#5a3d10"),
    "bad": ("#fbefed", "#e2b5af", "#5c1f19"),
    "spec": ("#eef3f9", "#b3c6dd", "#1c3553"),
    "mute": ("#f4f4f2", "#d4d4d0", "#4b5058"),
}


def esc(s):
    return escape(s, quote=True)


def box(x, y, w, h, title, sub=None, tone="n", sub2=None):
    fill, stroke, ink = TONES[tone]
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="1"/>']
    lines = [l for l in (sub, sub2) if l]
    total = 16 + 14 * len(lines)
    ty = y + (h - total) / 2 + 12
    out.append(f'<text x="{x + w / 2}" y="{ty}" text-anchor="middle" class="t" fill="{ink}">{esc(title)}</text>')
    for i, l in enumerate(lines):
        out.append(f'<text x="{x + w / 2}" y="{ty + 16 + 14 * i}" text-anchor="middle" class="s">{esc(l)}</text>')
    return "".join(out)


def arrow(pts, label=None, dash=False, lx=None, ly=None, anchor="middle", tone="#6b7280"):
    d = "M" + " L".join(f"{x},{y}" for x, y in pts)
    da = ' stroke-dasharray="4 3"' if dash else ""
    out = f'<path d="{d}" fill="none" stroke="{tone}" stroke-width="1.2"{da} marker-end="url(#ah)"/>'
    if label:
        if lx is None:
            (x1, y1), (x2, y2) = pts[0], pts[-1]
            lx, ly = (x1 + x2) / 2, (y1 + y2) / 2 - 6
        out += f'<text x="{lx}" y="{ly}" text-anchor="{anchor}" class="l">{esc(label)}</text>'
    return out


def text(x, y, s, cls="l", anchor="start"):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" class="{cls}">{esc(s)}</text>'


def line(x1, y1, x2, y2, dash=False):
    da = ' stroke-dasharray="3 3"' if dash else ""
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#d4d4d0" stroke-width="1"{da}/>'


def svg(h, body, w=960):
    return (f'<svg viewBox="0 0 {w} {h}" role="img" xmlns="http://www.w3.org/2000/svg">'
            '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="#6b7280"/></marker></defs>' + body + "</svg>")


def figure(svg_markup, caption):
    return f'<figure><div class="scroll">{svg_markup}</div><figcaption>{esc(caption)}</figcaption></figure>'


# ---------------------------------------------------------------- concept drawings

def d_capability():
    b = []
    b.append(box(20, 20, 420, 250, "", tone="old"))
    b.append(text(40, 44, "Old system", "t"))
    b.append(box(40, 64, 380, 92, "", tone="n"))
    b.append(text(56, 84, "Capability: Payment posting", "t"))
    b.append(box(56, 96, 170, 48, "Routes", "POST and GET /payments", tone="mute"))
    b.append(box(236, 96, 170, 48, "Tables", "payment, payment_line", tone="mute"))
    b.append(box(40, 170, 180, 80, "Escrow statements", "routes and tables", tone="mute"))
    b.append(box(240, 170, 180, 80, "Collections notices", "routes and tables", tone="mute"))
    b.append(box(560, 64, 380, 92, "New system", "Akka services, entities, journals", tone="new"))
    b.append(arrow([(420, 110), (556, 110)], "moves on its own"))
    b.append(box(560, 180, 380, 70, "One capability, one record", "stage · state · topology · failure rule · target", tone="n"))
    return svg(290, "".join(b))


def d_plan():
    b = []
    b.append(box(20, 20, 200, 60, "Migration plan", "Plan station, with the agent", tone="spec"))
    parts = ["Replacement", "Traffic", "Data", "Proof", "Rollback", "Retirement"]
    b.append(text(260, 30, "Strategy: one choice for each part of the work", "s"))
    for i, p in enumerate(parts):
        b.append(box(260 + i * 115, 40, 105, 40, p, tone="n"))
    b.append(arrow([(220, 50), (256, 58)]))
    b.append(text(20, 122, "Capabilities in order", "s"))
    caps = [("1 Payment posting", "router first · decide by stage"), ("2 Escrow statements", "router first · decide by stage"), ("3 Collections notices", "edge first · fail closed")]
    for i, (c, s) in enumerate(caps):
        b.append(box(20 + i * 310, 132, 290, 56, c, s, tone="mute"))
    b.append(text(20, 222, "Each capability carries", "s"))
    items = ["readiness checks", "signals and sources", "availability target", "rollback in one line"]
    for i, it in enumerate(items):
        b.append(box(20 + i * 232, 232, 216, 36, it, tone="n"))
    b.append(arrow([(200, 80), (200, 128)], "writes", lx=208, ly=108, anchor="start"))
    return svg(290, "".join(b))


def d_release():
    b = []
    envs = [("Test", 40), ("Staging", 360), ("Production", 680)]
    for n, x in envs:
        b.append(box(x, 90, 240, 70, n, "checks before moving on", tone="n"))
    b.append(arrow([(280, 125), (356, 125)], "checks pass"))
    b.append(arrow([(600, 125), (676, 125)], "checks pass"))
    ideas = ["Idea A", "Idea B (migration)", "Idea C (migration)", "Idea D"]
    for i, idea in enumerate(ideas):
        b.append(box(40 + i * 232, 20, 216, 36, idea, tone="spec"))
    b.append(text(40, 78, "Batched by a cut-off: ideas that reach Conform by 11 January", "s"))
    b.append(box(680, 190, 240, 46, "Freeze 23 Dec to 2 Jan", "advances refused, stops allowed", tone="warn"))
    b.append(box(40, 190, 560, 46, "Release rollback", "each idea's own rollback, in reverse dependency order", tone="mute"))
    return svg(260, "".join(b))


def d_stages():
    b = []
    st = [("Not started", "old only"), ("Shadow", "old answers, new compared"), ("Canary n%", "share on new"), ("New system", "new answers all"), ("Retired", "old side read-only, archived")]
    for i, (s, sub) in enumerate(st):
        b.append(box(20 + i * 188, 40, 168, 60, s, sub, tone="new" if i == 3 else ("old" if i == 0 else "n")))
        if i:
            b.append(arrow([(20 + i * 188 - 20, 70), (20 + i * 188 - 2, 70)]))
    b.append(arrow([(584, 104), (584, 150), (110, 150), (110, 104)], "Rolled back: re-enter Shadow or Not started", lx=347, ly=166))
    b.append(text(20, 210, "States, shown only when a capability needs attention, each with its action:", "s"))
    sts = [("Needs you", "spec"), ("Blocked", "bad"), ("Holding", "warn"), ("No reading", "mute")]
    for i, (s, t) in enumerate(sts):
        b.append(box(20 + i * 160, 222, 144, 34, s, tone=t))
    return svg(280, "".join(b))


def d_modes():
    b = []
    nodes = {
        "LEGACY": (20, 40), "SHADOW": (210, 40), "CANARY": (400, 40), "CUTOVER": (590, 40),
        "ROLLBACK_FENCE": (590, 190), "ROLLBACK_FAILED": (780, 190),
    }
    tone = {"LEGACY": "old", "CUTOVER": "new", "ROLLBACK_FENCE": "warn", "ROLLBACK_FAILED": "bad"}
    for n, (x, y) in nodes.items():
        b.append(box(x, y, 160, 50, n, tone=tone.get(n, "n")))
    b.append(arrow([(180, 58), (206, 58)]))
    b.append(arrow([(370, 58), (396, 58)]))
    b.append(arrow([(560, 58), (586, 58)]))
    b.append(text(400, 30, "share steps; cutover runs the fence sequence", "s"))
    b.append(arrow([(480, 90), (480, 130), (140, 130), (140, 94)], "stop, no new-side writes", lx=310, ly=124))
    b.append(arrow([(670, 90), (670, 186)], "fenced rollback, two approvals", lx=678, ly=140))
    b.append(arrow([(590, 225), (100, 225), (100, 94)], "replay, compare zero, flip", lx=340, ly=218))
    b.append(arrow([(750, 205), (776, 205)]))
    b.append(text(770, 262, "fence held, writes refused", "s"))
    b.append(text(20, 280, "Hold, pause and lock sit beside the mode as overlays. A stop is allowed in every state that is not final.", "s"))
    return svg(300, "".join(b))


def d_signals():
    b = []
    b.append(box(20, 30, 260, 96, "Readiness check", "condition · owner · evidence", tone="n", sub2="age 12 min · max age 1 h"))
    srcs = [("Measured by Specify", "spec"), ("Measured by the Akka platform", "spec"), ("Measured through a customer read", "spec"),
            ("Measured by the migration router", "router"), ("Attested by a named person", "warn"), ("No source yet", "mute")]
    for i, (s, t) in enumerate(srcs):
        b.append(box(400, 10 + i * 40, 300, 32, s, tone=t))
        b.append(arrow([(280, 78), (396, 26 + i * 40)]))
    b.append(text(712, 150, "proposed sixth label", "s"))
    b.append(box(20, 160, 260, 70, "Older than max age", "reads as stale and does not pass", tone="bad"))
    b.append(box(760, 182, 180, 50, "Attested", "who · date · expiry", tone="warn"))
    b.append(arrow([(700, 186), (756, 200)]))
    return svg(260, "".join(b))


def d_parity():
    b = []
    b.append(box(20, 80, 120, 50, "Caller", tone="mute"))
    b.append(box(220, 80, 140, 50, "Router", "shadow", tone="router"))
    b.append(box(460, 20, 160, 50, "Old system", "answers the caller", tone="old"))
    b.append(box(460, 140, 160, 50, "New system", "copy, effects suppressed", tone="new"))
    b.append(arrow([(140, 105), (216, 105)]))
    b.append(arrow([(360, 95), (456, 50)]))
    b.append(arrow([(360, 115), (456, 165)], "copy", dash=True, lx=400, ly=160))
    b.append(box(700, 70, 240, 70, "Comparison", "normalised by rule v3", tone="n"))
    b.append(arrow([(620, 45), (696, 95)]))
    b.append(arrow([(620, 165), (696, 115)]))
    b.append(box(460, 220, 150, 34, "Matched 411,969", tone="new"))
    b.append(box(620, 220, 120, 34, "Mismatched 0", tone="n"))
    b.append(box(750, 220, 190, 34, "Ignored 31, with reasons", tone="warn"))
    b.append(arrow([(820, 140), (820, 216)]))
    return svg(270, "".join(b))


def d_router_planes():
    b = []
    b.append(box(20, 20, 180, 260, "Callers", tone="mute"))
    b.append(box(260, 20, 440, 260, "", tone="router"))
    b.append(text(276, 42, "Migration router (platform domain)", "t"))
    planes = [("Traffic plane", "route map, proxy, shadow, split, sessions"),
              ("Data plane", "capture contract, reverse sync, ID map, fence"),
              ("Control plane", "capability entity, controller, guards, approvals"),
              ("Evidence plane", "transition log, diff store, archive export")]
    for i, (p, s) in enumerate(planes):
        b.append(box(276, 56 + i * 54, 408, 46, p, s, tone="n"))
    b.append(box(760, 20, 180, 100, "New system", "Akka services", tone="new"))
    b.append(box(760, 180, 180, 100, "Old system", "customer network", tone="old"))
    b.append(arrow([(200, 80), (272, 80)]))
    b.append(arrow([(684, 72), (756, 60)]))
    b.append(arrow([(684, 84), (756, 210)]))
    b.append(box(760, 132, 180, 36, "Executor (customer-run)", tone="warn"))
    b.append(arrow([(684, 133), (756, 150)]))
    b.append(arrow([(850, 168), (850, 176)]))
    b.append(box(20, 300, 420, 40, "Specify: sends requests, records approvals", tone="spec"))
    b.append(arrow([(440, 320), (480, 284)]))
    b.append(box(520, 300, 420, 40, "Customer archive: every record, at write time", tone="mute"))
    b.append(arrow([(600, 272), (640, 296)]))
    return svg(360, "".join(b))


def d_lifecycle():
    b = []
    steps = [("Provisioned", "start approved"), ("Prepared", "edge switch, capture"), ("Moving", "shadow, canary, cutover"),
             ("Rollback if needed", "stop or fenced"), ("Retirement ready", "last callers counted"), ("Removed", "evidence verified")]
    for i, (s, sub) in enumerate(steps):
        b.append(box(20 + i * 156, 60, 144, 64, s, sub, tone="router" if i in (0, 5) else "n"))
        if i:
            b.append(arrow([(20 + i * 156 - 12, 92), (20 + i * 156 - 2, 92)]))
    b.append(line(20, 160, 940, 160))
    b.append(text(20, 186, "Evidence leaves the router at every transition, so removal loses nothing.", "s"))
    b.append(text(20, 36, "Removal condition written at provisioning: zero calls to the old endpoints for a stated period, from three sources.", "s"))
    return svg(210, "".join(b))


def d_topology():
    b = []
    b.append(text(20, 26, "Router first (default)", "t"))
    b.append(box(20, 40, 110, 46, "Callers", tone="mute"))
    b.append(box(170, 40, 120, 46, "Router", tone="router"))
    b.append(box(330, 10, 120, 46, "New system", tone="new"))
    b.append(box(330, 76, 120, 46, "Old system", tone="old"))
    b.append(arrow([(130, 63), (166, 63)]))
    b.append(arrow([(290, 56), (326, 36)]))
    b.append(arrow([(290, 72), (326, 98)]))
    b.append(text(20, 150, "No bypass unless the customer adds one.", "s"))
    b.append(text(500, 26, "Edge first (edge cannot change)", "t"))
    b.append(box(500, 40, 90, 46, "Callers", tone="mute"))
    b.append(box(612, 40, 126, 46, "Customer edge", tone="old"))
    b.append(box(766, 10, 80, 46, "Router", tone="router"))
    b.append(box(866, 10, 74, 46, "New", tone="new"))
    b.append(box(800, 96, 140, 46, "Old system", tone="old"))
    b.append(arrow([(590, 63), (608, 63)]))
    b.append(arrow([(738, 50), (762, 34)]))
    b.append(arrow([(846, 33), (862, 33)]))
    b.append(arrow([(820, 56), (850, 92)]))
    b.append(arrow([(738, 78), (796, 116)], dash=True))
    b.append(text(500, 160, "Dashed: other routes, and any bypass the router counts.", "s"))
    return svg(180, "".join(b))


def d_adapter():
    b = []
    steps = [("Discover finds", "unknown framing", "port 9435", "spec"), ("Sample recorded", "customer grant", "test copy", "n"),
             ("Adapter written", "code and tests", "by Specify", "spec"), ("Verified", "counts on sample", "then shadow", "n"),
             ("Approved", "by the lead", "pinned to migration", "warn"), ("Router loads it", "traffic plane", None, "router")]
    for i, (s, sub, sub2, t) in enumerate(steps):
        b.append(box(20 + i * 156, 40, 144, 64, s, sub, tone=t, sub2=sub2))
        if i:
            b.append(arrow([(20 + i * 156 - 12, 72), (20 + i * 156 - 2, 72)]))
    b.append(text(20, 140, "An adapter's parts: framing · operation name and key · write classifier · comparison normaliser · handshake probe · shadow suppression", "s"))
    b.append(text(20, 162, "HTTP is built in. Binary RPC, HL7 over MLLP, 3270 and queues are concepts until an adapter exists.", "s"))
    return svg(180, "".join(b))


def d_direct():
    b = []
    b.append(box(20, 50, 200, 60, "Router", "readings with age", tone="router"))
    b.append(box(320, 50, 200, 60, "Executor", "read-only grant", tone="warn"))
    b.append(box(620, 20, 320, 120, "", tone="old"))
    b.append(text(636, 42, "Old system", "t"))
    for i, s in enumerate(["request log per old route", "change-capture lag", "grant state", "table counts"]):
        b.append(text(636, 66 + i * 18, "· " + s, "s"))
    b.append(arrow([(220, 80), (316, 80)], "ask"))
    b.append(arrow([(520, 80), (616, 80)], "read"))
    b.append(box(20, 160, 500, 40, "Specify shows: Measured by the migration router · 4 min ago", tone="spec"))
    b.append(arrow([(120, 110), (120, 156)]))
    return svg(220, "".join(b))


def d_failure():
    b = []
    rules = [("Fail toward the old system", "callers go to the old system"), ("Fail closed", "callers get an error"),
             ("Decide by stage (default)", "old only if it holds the newest data")]
    for i, (r, s) in enumerate(rules):
        b.append(box(20 + i * 310, 20, 290, 56, r, s, tone="n" if i < 2 else "spec"))
    b.append(text(20, 110, "Decide by stage, by mode", "t"))
    rows = [("LEGACY, SHADOW", "toward old (bypass needed)", "old"), ("CANARY, no new-side writes", "toward old (bypass needed)", "old"),
            ("CANARY with writes, CUTOVER", "closed: no stale reads", "bad"), ("ROLLBACK_FENCE", "closed", "bad")]
    for i, (m, r, t) in enumerate(rows):
        b.append(box(20 + i * 232, 122, 216, 56, m, r, tone=t))
    b.append(text(20, 208, "The planner chooses the rule and states the availability target for each capability in the Plan station.", "s"))
    return svg(226, "".join(b))


def d_traffic():
    b = []
    def mini(x, title, cap):
        o = [text(x, 22, title, "t")]
        o.append(box(x, 36, 80, 40, "Caller", tone="mute"))
        o.append(box(x + 110, 36, 80, 40, "Router", tone="router"))
        o.append(box(x + 220, 6, 80, 36, "Old", tone="old"))
        o.append(box(x + 220, 72, 80, 36, "New", tone="new"))
        o.append(arrow([(x + 80, 56), (x + 106, 56)]))
        o.append(text(x, 140, cap, "s"))
        return "".join(o)
    b.append(mini(10, "Shadow", "old answers; new gets a copy"))
    b.append(arrow([(200, 50), (226, 26)]))
    b.append(arrow([(200, 64), (226, 88)], dash=True))
    b.append(mini(330, "Mirror", "in path (router) or a tap"))
    b.append(arrow([(520, 50), (546, 26)]))
    b.append(arrow([(520, 64), (546, 88)], dash=True))
    b.append(mini(650, "Split (canary 25%)", "75% old, 25% new, by cohort"))
    b.append(arrow([(840, 50), (866, 26)]))
    b.append(arrow([(840, 64), (866, 88)]))
    b.append(line(20, 158, 940, 158))
    for i, (s, sub) in enumerate([("Route map", "one key, one capability"), ("Unmapped", "refused and counted"), ("Session pin", "finish on the starting side"), ("Idempotency key", "one key, applied once")]):
        b.append(box(20 + i * 232, 172, 216, 50, s, sub, tone="n"))
    return svg(240, "".join(b))


def d_fence():
    b = []
    b.append(box(20, 20, 180, 60, "Router", "epoch 3", tone="router"))
    b.append(box(20, 140, 180, 60, "New system", "refuses writes below epoch", tone="new"))
    b.append(arrow([(110, 80), (110, 136)], "fence + epoch", lx=118, ly=112, anchor="start"))
    b.append(box(300, 20, 180, 60, "Executor", "customer network", tone="warn"))
    b.append(arrow([(200, 50), (296, 50)], "revoke, read back"))
    b.append(box(560, 10, 380, 200, "", tone="old"))
    b.append(text(576, 32, "Old side fence, three layers", "t"))
    layers = [("1 Grant revoked on the capability's tables", "required, read back", "bad"),
              ("2 Router refuses writes it carries", "second layer", "n"),
              ("3 Token check in the old application", "optional, if the customer changes it", "mute")]
    for i, (s, sub, t) in enumerate(layers):
        b.append(box(576, 44 + i * 54, 348, 46, s, sub, tone=t))
    b.append(arrow([(480, 50), (572, 66)]))
    b.append(text(20, 236, "The grant is the only layer that holds for writers the router does not carry.", "s"))
    return svg(250, "".join(b))


def d_rollback_seq():
    lanes = ["Rollback owner", "Approvers", "Router", "New system", "Executor", "Old system"]
    steps = [
        (0, 2, "request fenced rollback"),
        (1, 2, "two approvals, distinct people"),
        (2, 2, "1 persist intent, epoch 2 to 3"),
        (2, 3, "2 fence: refuse writes"),
        (2, 4, "3 confirm grant state"),
        (2, 2, "4 barrier, 5 drain mark"),
        (2, 4, "6 replay backlog"),
        (4, 5, "keyed, tagged writes"),
        (2, 2, "7 compare every entity: zero"),
        (2, 4, "8 restore grant, read back"),
        (2, 2, "flip to LEGACY, read back"),
    ]
    return seq(lanes, steps)


def seq(lanes, steps, gap=None):
    n = len(lanes)
    gap = gap or (800 / (n - 1) if n > 1 else 0)
    xs = [80 + i * gap for i in range(n)]
    top = 50
    rowh = 34
    h = top + 30 + rowh * len(steps) + 20
    b = []
    for x, l in zip(xs, lanes):
        b.append(f'<text x="{x}" y="28" text-anchor="middle" class="t">{esc(l)}</text>')
        b.append(line(x, 40, x, h - 10, dash=True))
    for i, (a, c, label) in enumerate(steps):
        y = top + 30 + i * rowh
        if a == c:
            b.append(f'<circle cx="{xs[a]}" cy="{y}" r="4" fill="#5b4fa0"/>')
            anchor = "start" if a < n - 1 else "end"
            dx = 10 if anchor == "start" else -10
            b.append(text(xs[a] + dx, y + 4, label, "l", anchor))
        else:
            x1, x2 = xs[a], xs[c]
            sgn = 1 if x2 > x1 else -1
            b.append(arrow([(x1, y), (x2 - sgn * 4, y)]))
            b.append(text((x1 + x2) / 2, y - 6, label, "l", "middle"))
    return svg(h, "".join(b))


def d_actions():
    b = []
    nodes = [("Proposed", 20, 40, "n"), ("AwaitingApproval", 200, 40, "spec"), ("Executing", 400, 40, "n"), ("ReadBack", 580, 40, "n"),
             ("Succeeded", 760, 10, "new"), ("Failed", 760, 70, "bad"), ("Refused", 200, 140, "mute"), ("Unknown", 400, 140, "warn")]
    for n, x, y, t in nodes:
        b.append(box(x, y, 160, 44, n, tone=t))
    b.append(arrow([(180, 62), (196, 62)]))
    b.append(arrow([(360, 62), (396, 62)], "guards re-checked", lx=378, ly=30))
    b.append(arrow([(560, 62), (576, 62)]))
    b.append(arrow([(740, 56), (756, 34)]))
    b.append(arrow([(740, 68), (756, 90)]))
    b.append(arrow([(100, 84), (100, 162), (196, 162)], "a guard fails", lx=108, ly=128, anchor="start"))
    b.append(arrow([(480, 84), (480, 136)], "no answer", lx=488, ly=116, anchor="start"))
    b.append(arrow([(560, 162), (660, 162), (660, 88)], "read-back settles it", lx=668, ly=140, anchor="start"))
    b.append(text(20, 220, "One action per capability may be Executing or Unknown. Unknown blocks every other action until a read-back settles it.", "s"))
    return svg(236, "".join(b))


def d_control_actions():
    b = []
    acts = [("Hold", "freeze where it is", "no approval", "warn"), ("Stop", "back to old, no new-side writes", "no approval, reason", "old"),
            ("Forward", "shadow, share step, cutover", "one approver; cutover two", "new"), ("Fenced rollback", "back to old after writes", "two approvers", "bad")]
    for i, (a, s, ap, t) in enumerate(acts):
        b.append(box(20 + i * 232, 20, 216, 70, a, s, tone=t, sub2=ap))
    b.append(text(20, 124, "Ruled order: 3a hold and stop · 3b forward · 3c fenced rollback", "t"))
    b.append(box(20, 140, 440, 56, "Approval", "named person, digest of what was approved, given in Specify", tone="spec"))
    b.append(box(500, 140, 440, 56, "Router check", "refuses if an approver is the requester, or the two match", tone="router"))
    b.append(arrow([(460, 168), (496, 168)]))
    return svg(216, "".join(b))


def d_evidence():
    b = []
    b.append(box(20, 40, 200, 70, "Transition", "or refusal", tone="router"))
    b.append(box(280, 40, 260, 70, "Transition record", "actor, approvers, guards and ages,", tone="n", sub2="epoch, read-back, comparison, drill"))
    b.append(box(600, 40, 160, 70, "Export", "checksum manifest", tone="n"))
    b.append(box(800, 40, 140, 70, "Customer archive", tone="mute"))
    b.append(arrow([(220, 75), (276, 75)]))
    b.append(arrow([(540, 75), (596, 75)]))
    b.append(arrow([(760, 75), (796, 75)]))
    b.append(arrow([(870, 110), (870, 150), (120, 150), (120, 114)], "acknowledged before the next transition", lx=495, ly=144))
    b.append(box(20, 180, 440, 50, "Last-caller evidence", "router count · old system log · customer network logs", tone="n"))
    b.append(box(500, 180, 440, 50, "Retirement, then removal", "read-only, archived (attested) · router removed", tone="mute"))
    b.append(arrow([(460, 205), (496, 205)]))
    return svg(250, "".join(b))


# ---------------------------------------------------------------- scenarios

SCEN = [
    ("S1", "A bank moves payment posting off its core system",
     ["Migration lead", "Transition owner", "Router", "Core operations", "Old core"],
     [(0, 2, "plan approved: router provisioned"), (3, 4, "capture tool and executor installed"), (3, 2, "edge switch; reach probe passes"),
      (0, 1, "request: start shadow"), (1, 2, "approve; mode SHADOW"), (2, 2, "14 days, 412,000 comparisons, 31 ignored"),
      (0, 1, "request share 5, 25, 50, 100%"), (1, 2, "approve each step"), (2, 3, "cutover: revoke old write grant"), (2, 2, "compare zero, flip: New system")],
     "Payment posting moves through shadow, four canary steps and a fenced cutover, each step approved and recorded."),
    ("S2", "A fault during the first canary is held and stopped",
     ["Migration lead", "Router", "New system", "Old system"],
     [(2, 1, "error rate 2.1% above 0.5% at 5%"), (1, 1, "automatic hold; Needs you row"), (0, 1, "stop, reason given, no approval"),
      (1, 1, "check: no new-side writes"), (1, 3, "all callers to old; read back"), (0, 1, "later: shadow, then 5% again")],
     "A breach holds the canary automatically, and the lead stops it without a second person because the new side served no writes."),
    ("S3", "A fenced rollback after the new side has accepted writes",
     ["Rollback owner", "Two approvers", "Router", "New system", "Executor", "Old core"],
     [(0, 2, "request; preview names the cost"), (1, 2, "two approvals"), (2, 3, "epoch 2 to 3; writes refused"),
      (2, 2, "barrier and drain mark"), (2, 4, "replay 18,400 writes"), (4, 5, "keyed, tagged applies"),
      (2, 2, "compare every entity: zero"), (4, 5, "restore write grant, read back"), (2, 5, "callers return to old core")],
     "Every new-side write reaches the old core and is compared before a single caller returns to it."),
    ("S4", "An old system on a protocol Specify has never seen",
     ["Migration lead", "Specify agent", "Old-system owner", "Router"],
     [(1, 0, "unknown framing on port 9435"), (2, 1, "grant: recorded sample, 20,000 messages"), (1, 1, "write adapter and tests"),
      (1, 0, "counts: 19,994 named, 6 unknown"), (0, 2, "what are the 6 operations?"), (2, 0, "attests: unused maintenance call"),
      (0, 1, "approve adapter v1"), (1, 3, "adapter pinned and loaded")],
     "Specify writes and verifies an adapter from a recorded sample, and the lead approves it before the router carries the routes."),
    ("S5", "An edge-first customer whose edge cannot change",
     ["Migration lead", "Network operations", "Customer edge", "Router", "Old system"],
     [(0, 0, "plan: edge first, decide by stage"), (1, 2, "rule: claims prefix to router"), (2, 3, "requests arrive; read-back passes"),
      (3, 4, "count compared with old log"), (3, 0, "bypass: 0.4% reach old directly"), (1, 2, "second rule found and fixed"),
      (3, 4, "cutover: grant fence covers bypass")],
     "The router counts traffic that reaches the old system around it, and the grant fence covers what the router does not carry."),
    ("S6", "A release batches several ideas across test, staging and production",
     ["Release manager", "Test", "Staging", "Production", "Routers"],
     [(0, 1, "six ideas, cut-off 11 Jan"), (1, 4, "migrations run in test"), (1, 2, "checks pass"), (2, 4, "drills in staging"),
      (4, 4, "freeze: production advance refused"), (0, 0, "go/no-go: 5 Ready, 1 Blocked"), (2, 3, "five ideas go live 18 Jan")],
     "The release moves through its environments, a freeze refuses an advance, and the one blocked idea waits for the next release."),
    ("S7", "Decommissioning the old system and removing the router",
     ["Migration lead", "Core operations", "Router", "Archive", "Platform team"],
     [(2, 0, "last callers from three sources"), (0, 1, "move the monthly batch job"), (1, 0, "attest: read-only, then archived"),
      (2, 3, "verify every record, sample read-back"), (0, 4, "request removal; customer approves"), (4, 2, "router and state removed"),
      (1, 1, "executor grants withdrawn")],
     "The old system is retired, the evidence is verified in the customer's archive, and then the router is removed."),
]


# ---------------------------------------------------------------- page

CONCEPT_SECTIONS = [
    ("The migration and its plan", [
        (d_capability, "A capability is a set of the old system's routes and the tables they use, and it moves to the new system on its own."),
        (d_plan, "The migration plan holds a strategy with one choice for each part of the work and the capabilities in order, each with its checks, topology and failure rule."),
        (d_release, "A release batches ideas by a cut-off and moves them through test, staging and production, with checks before each move and a freeze that refuses advances."),
    ]),
    ("Where a capability is, and how it is known", [
        (d_stages, "A capability passes through five stages in order, and a state appears beside its stage only when a person must act."),
        (d_modes, "The router enforces modes behind the stages, and every move toward the new system and every return after writes goes through a fence."),
        (d_signals, "Every readiness check states its source and its age, and a check older than its maximum age does not pass."),
        (d_parity, "Parity compares the old and new answers to the same requests and reports matched, mismatched and ignored counts."),
    ]),
    ("The migration router", [
        (d_router_planes, "The router has four planes between callers and the two systems, and the customer-run executor is its only path for writes into the old system."),
        (d_lifecycle, "The router is provisioned when the migration starts and removed when the old system is decommissioned."),
        (d_topology, "Router first is the default, and edge first is used where the customer's edge fronts the old system and cannot change."),
        (d_adapter, "Specify adds a protocol adapter for an unknown system by recording a sample, writing and verifying the adapter, and asking a person to approve it."),
        (d_direct, "The router reads the old system through a read-only grant for the readings phase 2 and phase 3 need."),
        (d_failure, "The planner chooses a failure rule per capability, and the default decides by stage so that callers never read stale data."),
    ]),
    ("Moving traffic", [
        (d_traffic, "Shadow copies requests to the new system, a mirror is the copying mechanism, and a split sends a share of callers to the new system."),
    ]),
    ("Moving data and the fence", [
        (d_fence, "The fence stops writes so that only one side accepts them, and the grant revoke on the old side is the layer that holds for every writer."),
        (d_rollback_seq, "A fenced rollback replays every new-side write into the old system and compares every entity before callers return."),
    ]),
    ("Acting on a capability", [
        (d_control_actions, "The four actions differ in what they move and in how many approvals they need, and the router checks that approvers are distinct people."),
        (d_actions, "Every action passes through the same states, and an action with an unknown outcome blocks the capability until it is read back."),
    ]),
    ("Evidence and the end of the migration", [
        (d_evidence, "Each transition writes a record that is exported to the customer's archive before the next transition, and removal follows retirement and last-caller evidence."),
    ]),
]

CSS = """
:root { --ink:#1f2328; --muted:#5f6670; --hair:#e2e2de; --bg:#fbfbf9; }
* { box-sizing: border-box; }
body { margin:0; background:var(--bg); color:var(--ink); font-family:'Instrument Sans', system-ui, sans-serif; line-height:1.5; }
main { max-width:1080px; margin:0 auto; padding:40px 24px 80px; }
h1 { font-size:30px; font-weight:600; margin:0 0 28px; letter-spacing:-0.01em; }
h2 { font-size:21px; font-weight:600; margin:48px 0 12px; padding-top:20px; border-top:1px solid var(--hair); }
h3 { font-size:16px; font-weight:600; margin:28px 0 6px; }
nav { display:flex; flex-wrap:wrap; gap:6px 18px; font-size:14px; margin-bottom:8px; }
nav a { color:var(--muted); text-decoration:none; }
nav a:hover { color:var(--ink); }
figure { margin:12px 0 24px; padding:16px; background:#fff; border:1px solid var(--hair); border-radius:8px; }
figure svg { width:100%; height:auto; display:block; }
figcaption { font-size:14px; color:var(--muted); margin-top:10px; }
p { margin:6px 0; font-size:15px; max-width:760px; }
.t { font-family:'Instrument Sans', system-ui, sans-serif; font-size:13px; font-weight:600; }
.s { font-family:'Instrument Sans', system-ui, sans-serif; font-size:11px; fill:#5f6670; }
.l { font-family:'Instrument Sans', system-ui, sans-serif; font-size:11px; fill:#3d434b; }
code { font-family:'JetBrains Mono', ui-monospace, monospace; font-size:13px; }
.scroll { overflow-x:auto; }
@media (max-width:600px) { main { padding:24px 14px 60px; } h1 { font-size:24px; } figure { padding:8px; } .scroll svg { min-width:720px; } }
"""


def build():
    parts = ['<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">',
             '<meta name="viewport" content="width=device-width, initial-scale=1">',
             '<title>Migration concepts</title>',
             '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
             '<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&family=JetBrains+Mono&display=swap" rel="stylesheet">',
             f"<style>{CSS}</style></head><body><main>",
             "<h1>Migration concepts</h1>"]
    nav = [f'<a href="#g{i}">{esc(t)}</a>' for i, (t, _) in enumerate(CONCEPT_SECTIONS)] + ['<a href="#scenarios">Scenarios</a>']
    parts.append("<nav>" + "".join(nav) + "</nav>")
    parts.append("<p>Confidential. Internal to Akka. Definitions are in <code>concepts.md</code>, scenarios in <code>scenarios.md</code>, decisions in <code>decisions-rd.md</code>.</p>")
    for i, (title, figs) in enumerate(CONCEPT_SECTIONS):
        parts.append(f'<h2 id="g{i}">{esc(title)}</h2>')
        for fn, cap in figs:
            parts.append(figure(fn(), cap))
    parts.append('<h2 id="scenarios">Scenarios</h2>')
    for sid, title, lanes, steps, cap in SCEN:
        parts.append(f'<h3 id="{sid.lower()}">{esc(sid)}. {esc(title)}</h3>')
        parts.append(figure(seq(lanes, steps), cap))
    parts.append("</main></body></html>")
    OUT.write_text("".join(parts), encoding="utf-8")
    print(OUT)


if __name__ == "__main__":
    build()
