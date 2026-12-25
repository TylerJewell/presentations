"""Builds ../architecture.html, ../architecture.md and ../architecture.svg."""
from pathlib import Path
from html import escape

OUT = Path(__file__).resolve().parent.parent

TONES = {
    "n": ("#ffffff", "#c9c9c4", "#1f2328"),
    "old": ("#f6f3ee", "#c9bfae", "#3d3428"),
    "new": ("#eef4f1", "#a9c6b6", "#1f3d2e"),
    "router": ("#f2f0f8", "#bdb5dc", "#2f2858"),
    "plane": ("#ffffff", "#cfc9e6", "#2f2858"),
    "spec": ("#eef3f9", "#b3c6dd", "#1c3553"),
    "mute": ("#f4f4f2", "#d4d4d0", "#4b5058"),
}
REL = {
    "3a": ("#eef3f9", "#9fb6d3", "#1c3553", False),
    "3b": ("#eef4f1", "#9cbfab", "#1f3d2e", False),
    "3c": ("#f2f0f8", "#b0a6d6", "#2f2858", False),
    "later": ("#ffffff", "#a8a8a2", "#5f6670", True),
}
REL_NAME = {"3a": "3a hold and stop", "3b": "3b forward", "3c": "3c fenced rollback", "later": "later concept"}


def esc(s):
    return escape(s, quote=True)


def box(x, y, w, h, title, lines=(), tone="n", dash=False, anchor="middle"):
    fill, stroke, ink = TONES[tone]
    da = ' stroke-dasharray="4 3"' if dash else ""
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{fill}" stroke="{stroke}" stroke-width="1"{da}/>']
    total = 16 + 14 * len(lines)
    ty = y + (h - total) / 2 + 12
    tx = x + w / 2 if anchor == "middle" else x + 10
    out.append(f'<text x="{tx}" y="{ty}" text-anchor="{anchor}" class="t" fill="{ink}">{esc(title)}</text>')
    for i, l in enumerate(lines):
        out.append(f'<text x="{tx}" y="{ty + 16 + 14 * i}" text-anchor="{anchor}" class="s">{esc(l)}</text>')
    return "".join(out)


def pill(x, y, rel, label=None):
    fill, stroke, ink, dash = REL[rel]
    label = label or rel
    w = 8 + 6.6 * len(label)
    da = ' stroke-dasharray="3 2"' if dash else ""
    return (f'<rect x="{x}" y="{y}" width="{w:.0f}" height="16" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="1"{da}/>'
            f'<text x="{x + w / 2:.0f}" y="{y + 11.5}" text-anchor="middle" class="m" fill="{ink}">{esc(label)}</text>'), w


def pills(x, y, rels):
    out = []
    for r in rels:
        s, w = pill(x, y, r)
        out.append(s)
        x += w + 5
    return "".join(out)


def arrow(pts, label=None, dash=False, lx=None, ly=None, anchor="middle"):
    d = "M" + " L".join(f"{x},{y}" for x, y in pts)
    da = ' stroke-dasharray="4 3"' if dash else ""
    out = f'<path d="{d}" fill="none" stroke="#6b7280" stroke-width="1.1"{da} marker-end="url(#ah)"/>'
    if label:
        if lx is None:
            (x1, y1), (x2, y2) = pts[0], pts[-1]
            lx, ly = (x1 + x2) / 2, (y1 + y2) / 2 - 6
        out += f'<text x="{lx}" y="{ly}" text-anchor="{anchor}" class="l">{esc(label)}</text>'
    return out


def text(x, y, s, cls="l", anchor="start"):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" class="{cls}">{esc(s)}</text>'


def region(x, y, w, h, label):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="none" stroke="#9a9a94" stroke-width="1" stroke-dasharray="6 4"/>'
            + text(x + 12, y + 18, label, "r"))


STYLE = ('<style>.t{font-family:"Instrument Sans",system-ui,sans-serif;font-size:13px;font-weight:600}'
         '.s{font-family:"Instrument Sans",system-ui,sans-serif;font-size:11px;fill:#5f6670}'
         '.l{font-family:"Instrument Sans",system-ui,sans-serif;font-size:11px;fill:#3d434b}'
         '.r{font-family:"Instrument Sans",system-ui,sans-serif;font-size:12px;font-weight:600;fill:#4b5058}'
         '.h{font-family:"Instrument Sans",system-ui,sans-serif;font-size:12px;font-weight:600;fill:#1f2328;letter-spacing:.04em}'
         '.m{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10px}</style>')


def svg(w, h, body, standalone=False):
    ns = ' xmlns="http://www.w3.org/2000/svg"'
    fonts = ('<style>@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600'
             '&amp;family=JetBrains+Mono&amp;display=swap");</style>') if standalone else ""
    bg = f'<rect width="{w}" height="{h}" fill="#ffffff"/>' if standalone else ""
    return (f'<svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img"{ns}>' + fonts + STYLE +
            '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="#6b7280"/></marker></defs>' + bg + body + "</svg>")


# ---------------------------------------------------------------- main diagram

def main_diagram(standalone=False):
    W, H = 1250, 1060
    b = []
    # Lifecycle strip
    b.append(text(310, 26, "LIFECYCLE OF ONE ROUTER", "h"))
    steps = [("Provisioned", "migration start"), ("Prepare", "edge and capture"),
             ("Move", "shadow, canary"), ("Roll back", "only if needed"),
             ("Retire", "last callers"), ("Removed", "decommission")]
    x = 310
    for i, (t, s) in enumerate(steps):
        b.append(box(x, 38, 96, 40, t, [s], "mute" if i not in (0, 5) else "router"))
        if i < 5:
            b.append(arrow([(x + 96, 58), (x + 112, 58)]))
        x += 112

    # Platform domain and router
    b.append(region(290, 96, 690, 580, "Akka platform domain"))
    b.append(f'<rect x="320" y="124" width="630" height="520" rx="8" fill="#f2f0f8" stroke="#bdb5dc" stroke-width="1"/>')
    b.append(text(336, 146, "Migration router, one per migration and environment", "t"))
    # Adapter strip
    b.append('<rect x="336" y="160" width="112" height="468" rx="6" fill="#ffffff" stroke="#cfc9e6" stroke-width="1"/>')
    for i, l in enumerate(["Protocol", "adapter layer"]):
        b.append(text(392, 186 + 15 * i, l, "t", "middle"))
    for i, l in enumerate(["Frames messages,", "names operation", "and key, classifies", "writes, normalises", "answers."]):
        b.append(text(392, 226 + 14 * i, l, "s", "middle"))
    s, _ = pill(354, 310, "3a", "HTTP 3a")
    b.append(s)
    b.append('<rect x="346" y="350" width="92" height="120" rx="6" fill="none" stroke="#a8a8a2" stroke-width="1" stroke-dasharray="3 2"/>')
    for i, l in enumerate(["Binary RPC", "HL7 over MLLP", "3270 screens", "MQ and batch", "gRPC"]):
        b.append(text(392, 370 + 16 * i, l, "s", "middle"))
    s, _ = pill(358, 480, "later", "later")
    b.append(s)
    for i, l in enumerate(["Generated by", "Specify, approved,", "pinned to this", "migration."]):
        b.append(text(392, 520 + 14 * i, l, "s", "middle"))

    planes = [
        ("Traffic plane", ["Route map from request to capability, request router,",
                           "old-system proxy, shadow dispatcher, cohort and session maps."], ["3a", "3b"]),
        ("Control plane", ["Capability entity per capability holds mode, fence, epoch and",
                           "hold. Migration controller runs one guarded action at a time."], ["3a", "3b", "3c"]),
        ("Evidence plane", ["Transition log, diff store, drill records and readings with",
                            "their ages. Each record is exported when it is written."], ["3a", "3b"]),
        ("Data plane", ["Capture contract, reverse-sync workflow and cursor, new-side",
                        "outbox, ID map, fence state and comparison at the fence."], ["3b", "3c"]),
    ]
    y = 160
    for t, lines, rels in planes:
        b.append(box(462, y, 472, 108, t, lines, "plane", anchor="start"))
        b.append(pills(472, y + 84, rels))
        y += 120

    # Inputs
    b.append(text(20, 112, "INPUTS", "h"))
    ins = [
        ("Callers' requests", ["through the customer edge", "or directly to the router"], "n"),
        ("Migration plan and controls", ["from Specify and the console:", "topology, failure rule, target"], "spec"),
        ("Approvals from people", ["named approvers, two for a", "fenced rollback"], "spec"),
        ("Adapter definitions", ["written and tested by Specify", "for a protocol it has not seen"], "spec"),
        ("Readings from the old system", ["request counts, lag, grant state,", "table counts; read-only grant"], "old"),
        ("Old-system change capture", ["ordered changes from the", "customer's capture tool"], "old"),
    ]
    iy = 130
    for t, lines, tone in ins:
        b.append(box(20, iy, 230, 70, t, lines, tone))
        b.append(arrow([(250, iy + 35), (334, iy + 35)]))
        iy += 84
    # Outputs
    b.append(text(1010, 112, "OUTPUTS", "h"))
    outs = [
        ("Requests to the old system", ["through the old-system proxy"], "old"),
        ("Requests to the new system", ["primary path for its cohort"], "new"),
        ("Shadow and mirror copies", ["responses discarded, effects held"], "new"),
        ("Parity results", ["per request, classified"], "n"),
        ("Stage and state readings", ["to Specify's console, with ages"], "spec"),
        ("Evidence records and export", ["to the customer's archive"], "old"),
        ("Alerts and holds", ["to the migration lead and Specify"], "spec"),
    ]
    oy = 130
    for t, lines, tone in outs:
        b.append(box(1010, oy, 220, 58, t, lines, tone))
        b.append(arrow([(950, oy + 29), (1008, oy + 29)]))
        oy += 72

    # Customer network
    b.append(region(20, 720, 1210, 220, "Customer network"))
    b.append(box(40, 790, 210, 64, "Capture tool", ["customer-run, reads the old", "database log under its grants"], "old"))
    b.append(arrow([(145, 790), (145, 616)]))
    b.append(box(520, 770, 240, 96, "Executor", ["customer-run, signed; the only writer", "to the old system; accepts registered",
                                              "capabilities and current epochs only"], "old"))
    b.append(arrow([(610, 644), (610, 768)], "instructions with epoch", lx=600, ly=702, anchor="end"))
    b.append(arrow([(680, 768), (680, 644)], "read back", dash=True, lx=690, ly=702))
    b.append(box(800, 770, 190, 96, "Fence", ["write permission on migrating", "tables revoked, then read back;", "router proxy refuses writes too"], "old"))
    b.append(box(1030, 770, 180, 96, "Old system", ["application and its", "database"], "old"))
    b.append(arrow([(760, 818), (798, 818)]))
    b.append(arrow([(990, 818), (1028, 818)]))
    b.append(text(40, 900, "The platform holds no old-system credential. Grants stay with the customer's executor and capture tool.", "l"))
    b.append(text(40, 918, "Writes to the old system, replay and grant changes, pass only through the executor (D-02).", "l"))

    # Legend
    ly = 966
    b.append(text(20, ly, "LEGEND", "h"))
    lx = 20
    for r in ("3a", "3b", "3c", "later"):
        s, w = pill(lx, ly + 12, r)
        b.append(s)
        b.append(text(lx + w + 6, ly + 24, REL_NAME[r][3:] if r != "later" else "concept, not in the first release"))
        lx += w + 6 + (200 if r == "later" else 110)
    lx = 20
    for tone, name in (("router", "Akka router"), ("spec", "Specify and people"), ("old", "Customer network"), ("new", "New system")):
        fill, stroke, _ = TONES[tone]
        b.append(f'<rect x="{lx}" y="{ly + 40}" width="22" height="14" rx="3" fill="{fill}" stroke="{stroke}"/>')
        b.append(text(lx + 28, ly + 51, name))
        lx += 160
    b.append(arrow([(lx, ly + 47), (lx + 36, ly + 47)]))
    b.append(text(lx + 42, ly + 51, "request, write or instruction"))
    lx += 220
    b.append(arrow([(lx, ly + 47), (lx + 36, ly + 47)], dash=True))
    b.append(text(lx + 42, ly + 51, "read back"))
    return svg(W, H, "".join(b), standalone)


# ---------------------------------------------------------------- flows

def flow_canary():
    b = []
    b.append(box(10, 90, 120, 60, "Caller", ["sends a request"], "n"))
    b.append(box(170, 90, 140, 60, "Edge or ingress", ["HTTP adapter frames it"], "router"))
    b.append(box(350, 90, 150, 60, "Route map", ["request key to capability"], "router"))
    b.append(box(540, 90, 150, 60, "Cohort map", ["sticky assignment, pin"], "router"))
    b.append(box(740, 20, 170, 60, "New system", ["canary cohort: primary"], "new"))
    b.append(box(740, 160, 170, 60, "Old system", ["other cohorts: primary"], "old"))
    b.append(box(540, 230, 150, 60, "Shadow copy", ["to the other side, flagged"], "mute"))
    b.append(box(300, 230, 200, 60, "Diff store and parity", ["classified per request"], "router"))
    b.append(box(60, 230, 200, 60, "Transition and readings", ["exported when written"], "router"))
    b.append(arrow([(130, 120), (168, 120)]))
    b.append(arrow([(310, 120), (348, 120)]))
    b.append(arrow([(500, 120), (538, 120)]))
    b.append(arrow([(690, 110), (720, 110), (720, 50), (738, 50)]))
    b.append(arrow([(690, 130), (720, 130), (720, 190), (738, 190)]))
    b.append(arrow([(615, 150), (615, 228)]))
    b.append(arrow([(538, 260), (502, 260)]))
    b.append(arrow([(300, 260), (262, 260)]))
    b.append(text(10, 330, "Only the primary response returns to the caller. An unmapped request is refused and counted. A breach of a limit raises a hold.", "l"))
    return svg(920, 345, "".join(b))


def flow_rollback():
    b = []
    steps = [
        ("Two approvals", ["recorded with identities"], "spec"),
        ("Persist intent", ["record with the next epoch"], "router"),
        ("Fence the new side", ["new writes refused"], "router"),
        ("Barrier", ["admitted writes finish"], "router"),
        ("Replay", ["executor applies the rest", "to the old system"], "old"),
        ("Comparison", ["zero differences required"], "router"),
        ("Restore old writes", ["executor restores the", "grant; read back"], "old"),
        ("Flip and record", ["mode old, fence cleared,", "route read back"], "router"),
    ]
    for i, (t, lines, tone) in enumerate(steps):
        col, row = i % 4, i // 4
        x, y = 10 + col * 228, 20 + row * 120
        b.append(box(x, y, 190, 70, t, lines, tone))
        if col < 3:
            b.append(arrow([(x + 190, y + 35), (x + 226, y + 35)]))
    b.append(arrow([(790, 90), (790, 112), (105, 112), (105, 138)]))
    b.append(text(10, 240, "A revoke or restore that does not read back aborts the step and holds writes. The same sequence runs forward cutover in the other direction.", "l"))
    b.append(text(10, 258, "Live use follows three passing drills on a copy (3c).", "l"))
    return svg(920, 270, "".join(b))


def flow_adapter():
    b = []
    steps = [
        ("Discover finds", ["a protocol no adapter covers"], "spec"),
        ("Record a sample", ["old-system traffic under", "the customer's grant"], "old"),
        ("Specify writes", ["adapter code and tests", "to the contract (AD-20)"], "spec"),
        ("Verify with counts", ["framed, named, writes", "classified, normalised"], "spec"),
        ("Shadow the adapter", ["alone, before any", "capability uses it"], "router"),
        ("A person approves", ["the migration lead"], "spec"),
        ("Router loads it", ["for this migration only,", "version pinned"], "router"),
    ]
    for i, (t, lines, tone) in enumerate(steps):
        col, row = i % 4, i // 4
        x, y = 10 + col * 228, 20 + row * 120
        b.append(box(x, y, 190, 70, t, lines, tone, dash=True))
        if col < 3 and i < len(steps) - 1:
            b.append(arrow([(x + 190, y + 35), (x + 226, y + 35)]))
    b.append(arrow([(790, 90), (790, 112), (105, 112), (105, 138)]))
    b.append(text(10, 240, "Every step is a later concept; the first release carries HTTP only (D-04). Raw TCP from an Akka service is unverified (Q-A).", "l"))
    return svg(920, 255, "".join(b))


# ---------------------------------------------------------------- capabilities

CAPS = [
    ("Traffic", [
        ("Routing by capability", "3a", "The router maps each request on a migrating route to its capability and sends it to the side that the capability's mode names."),
        ("Topology per capability", "3a", "Each capability records whether the router is its entry point or the customer's edge sends its routes to the router, and the router reads back that traffic arrives."),
        ("Unmapped request refusal", "3a", "A request whose key maps to no capability is refused with an error and counted for that capability's window."),
        ("Stop back to the old system", "3a", "A stop sends a capability that has no new-side writes back to the old system without a second approval."),
        ("Health and failure rule enforcement", "3a", "When the router cannot serve a request, it applies the failure rule the planner chose for that capability."),
        ("Shadow", "3b", "The router sends a flagged copy of a request to the side that is not primary and discards that response."),
        ("Mirror", "3b", "The router copies traffic to the new system at the edge or in its own path, as AD-11 decides."),
        ("Outbound effect suppression", "3b", "A shadow request's outbound effects, such as payments or messages, are held and counted instead of sent."),
        ("Shadow load cap", "3b", "Shadow traffic is shed first when the new system or the router nears its limit."),
        ("Percentage split", "3b", "The router sends a stated share of a capability's requests to the new system."),
        ("Cohort split", "3b", "The router assigns callers, tenants or conversations to the canary cohort and keeps that assignment sticky."),
        ("Session pinning and drain", "3b", "A session stays on one side until it ends or is drained at a stated mark."),
        ("Idempotency across the switch", "3b", "A retried request carries its key across a change of side, so it is applied once."),
    ]),
    ("Protocol adapters", [
        ("HTTP adapter", "3a", "HTTP and JSON APIs are router-native, with shadow, split and fence on that path."),
        ("Protocol adapter contract", "later", "An adapter states framing, operation name and key, write classification, comparison normaliser, handshake probe and shadow suppression."),
        ("Adapter generation by Specify", "later", "Specify writes an adapter for a protocol it has not seen, from traffic recorded under the customer's grant."),
        ("Adapter verification", "later", "A written adapter passes counted tests on its sample and a shadow period on its own before a capability uses it."),
    ]),
    ("Data", [
        ("Change data capture", "3b", "A customer-run tool reads the old database log and sends ordered changes, and the router checks each source against the capture contract."),
        ("Router-read capture", "later", "The router reads the old database log itself instead of relying on a customer tool."),
        ("Backfill", "later", "Existing records are loaded into the new system before capture takes over, by a method AD-13 decides."),
        ("ID mapping", "3c", "The old key is written into the new entity's first event, and a view gives the reverse lookup."),
        ("Reverse sync", "3c", "A workflow per capability replays new-side changes into the old system in order and holds its cursor."),
        ("Reverse-sync conflict handling", "3c", "A replayed write that conflicts with the old system's row is parked and reported under the rule AD-15 decides."),
        ("Customer-run executor", "3c", "A signed program in the customer network applies replay and grant changes and is the only writer to the old system."),
        ("Fences and read-back", "3c", "Revoking write permission on the migrating tables and reading the grant back is the required fence; the router proxy refuses writes as a second layer."),
        ("Epoch and single writer", "3c", "Each fence raises the epoch, and the executor refuses any instruction with a lower epoch."),
        ("Barrier and drain mark", "3c", "Writes admitted before the fence finish or are rejected within a timeout before the comparison runs."),
        ("Comparison at the fence", "3c", "A full comparison of the two sides at the fence must report zero differences before the mode flips."),
        ("Event-sourced import and reverse projection", "later", "An event-sourced new system imports history and projects its events back to old rows by the method AD-17 decides."),
    ]),
    ("Control", [
        ("Lifecycle provisioning", "3a", "The router is provisioned when the migration's start is approved and exists only for that migration."),
        ("Hold and resume", "3a", "A hold stops every action on a capability until a named person resumes it."),
        ("Stale-reading and freeze holds", "3a", "A reading older than its limit, or a freeze window, raises a hold automatically."),
        ("One action at a time", "3a", "The controller locks a capability while an action runs, so actions never overlap."),
        ("Read API for Specify", "3a", "Specify reads mode, fence, hold, counters and backlog through the router's API and holds no old-system credential."),
        ("Direct readings of the old system", "3a", "The router reads request counts, lag, grant state and table counts from the old system under a read-only grant."),
        ("Advance with approvals", "3b", "A share increase or cutover proceeds only when its guards pass with current readings and its approvers have signed."),
        ("Automatic triggers", "3b", "A breach of a limit the customer set holds the capability or stops it back to the old system."),
        ("Fenced rollback", "3c", "A capability with new-side writes returns to the old system through the fence sequence, after two approvals."),
        ("Risk-scored checkpoints", "later", "Checkpoints that need more approvers are placed where the plan scores the risk higher."),
        ("Router upgrades during a migration", "later", "A change to the router during a migration follows a rule AD-05 decides and resets the drill record."),
        ("Routers per environment", "later", "Each environment of a release has its own router, and a non-production router is the drill environment."),
        ("Removal at decommission", "later", "The router is removed once every capability is retired and its evidence export is verified."),
    ]),
    ("Evidence", [
        ("Transition log", "3a", "Every transition is recorded with its actor, approvers, readings and their ages, and its epoch."),
        ("Evidence export", "3a", "Each record goes to the customer's archive when it is written, with a checksum manifest."),
        ("Alerts", "3a", "Holds, refusals and breaches are sent to the migration lead and shown in Specify."),
        ("Availability measurement", "3a", "The router measures its availability on each migrating route against the target the planner stated."),
        ("Drills", "3a", "Stop drills run from 3a, and fenced rollback drills pass three times on a copy before live use."),
        ("Parity comparison", "3b", "The diff store classifies each shadow comparison and the parity record states the result against its bound."),
        ("Last-caller evidence", "later", "Retirement rests on evidence from three sources that no caller still uses the old route."),
    ]),
]

OPEN = [
    ("AD-01", "Identity, the stop path and hold authority."),
    ("AD-02", "Where capability state and the reverse-sync cursor persist."),
    ("AD-03", "How the single writer is enforced."),
    ("AD-09", "Traffic assignment, read-your-writes and session drain."),
    ("AD-10", "Idempotency across the switch."),
    ("AD-11", "Shadow in the path or as a tap, and outbound effects."),
    ("AD-12", "Platform weighted and mirrored routes."),
    ("AD-13", "Capture and backfill ownership."),
    ("AD-16", "The zero-difference proof method."),
    ("AD-18", "Fenced rollback scope: capability or cohort."),
    ("AD-19", "Evidence export and the removal condition."),
    ("AD-20", "The protocol adapter contract and how Specify writes one."),
    ("AD-21", "Which component reads the old system, and under which grant."),
    ("AD-22", "Which failure rules each topology allows."),
    ("AD-23", "One router per environment or one per migration."),
    ("AD-24", "Executor distribution and trust."),
]

INTRO = ("The migration router is Akka infrastructure that exists for one migration. It runs in the Akka platform domain, "
         "carries each migrating capability's traffic and data between the old and new systems, admits or refuses each step, "
         "and records every decision. This page is confidential and internal to Akka.")
MAIN_CAP = ("Inputs enter on the left and outputs leave on the right. The router is provisioned when the migration starts and "
            "removed at decommission. Writes to the old system pass only through the customer-run executor, and the fence is the "
            "revoked write permission read back (D-02). Router first is the default topology, and the customer's edge comes first "
            "where it cannot change (D-01). The planner chooses each capability's failure rule and availability target (D-03).")
RULINGS = [
    "D-01. Router first by default; the customer's edge first where it cannot change; recorded per capability.",
    "D-02. A customer-run executor writes to the old system; revoking write permission with read-back is the required fence; the router proxy is a second layer.",
    "D-03. The planner chooses the failure rule per capability and states the availability target.",
    "D-04. Protocols are extensible through adapters; Specify can add one for a system it has not seen; the first release carries HTTP.",
    "D-05. The router integrates directly into the old system for its readings.",
    "D-06. Phase 3 ships in order: 3a hold and stop, 3b forward, 3c fenced rollback.",
]


def counts():
    c = {k: 0 for k in REL}
    for _, items in CAPS:
        for _, r, _ in items:
            c[r] += 1
    return c


CSS = """
:root { --ink:#1f2328; --muted:#5f6670; --hair:#e2e2de; --bg:#fbfbf9; }
* { box-sizing:border-box; }
html, body { overflow-x:hidden; }
body { margin:0; background:var(--bg); color:var(--ink); font-family:'Instrument Sans', system-ui, sans-serif; line-height:1.5; }
main { max-width:1120px; margin:0 auto; padding:40px 24px 80px; }
h1 { font-size:30px; font-weight:600; margin:0 0 20px; letter-spacing:-0.01em; }
h2 { font-size:21px; font-weight:600; margin:44px 0 12px; padding-top:20px; border-top:1px solid var(--hair); }
h3 { font-size:16px; font-weight:600; margin:24px 0 6px; }
p, li { font-size:15px; max-width:780px; }
figure { margin:12px 0 20px; padding:16px; background:#fff; border:1px solid var(--hair); border-radius:8px; max-width:100%; }
.scroll { overflow-x:auto; -webkit-overflow-scrolling:touch; }
.scroll svg { display:block; width:100%; height:auto; min-width:var(--minw); }
figcaption { font-size:14px; color:var(--muted); margin-top:10px; max-width:780px; }
table { border-collapse:collapse; width:100%; font-size:14px; }
td, th { text-align:left; vertical-align:top; padding:7px 8px; border-top:1px solid var(--hair); }
th { font-weight:600; color:var(--muted); font-size:13px; }
td.n { width:240px; font-weight:600; }
td.r { width:150px; white-space:nowrap; }
.tag { font-family:'JetBrains Mono', ui-monospace, monospace; font-size:12px; padding:1px 8px; border-radius:9px; border:1px solid; }
.t3a { background:#eef3f9; border-color:#9fb6d3; } .t3b { background:#eef4f1; border-color:#9cbfab; }
.t3c { background:#f2f0f8; border-color:#b0a6d6; } .tlater { background:#fff; border-color:#a8a8a2; border-style:dashed; color:#5f6670; }
code { font-family:'JetBrains Mono', ui-monospace, monospace; font-size:13px; }
@media (max-width:640px) {
  main { padding:24px 14px 60px; } h1 { font-size:24px; } figure { padding:8px; }
  table, tbody, tr, td { display:block; width:100%; } thead { display:none; }
  tr { border-top:1px solid var(--hair); padding:8px 0; } td { border:0; padding:2px 0; } td.n, td.r { width:auto; }
}
"""


def fig(svgs, minw, caption):
    return (f'<figure><div class="scroll" style="--minw:{minw}px">{svgs}</div>'
            f'<figcaption>{esc(caption)}</figcaption></figure>')


def build():
    c = counts()
    total = sum(c.values())
    count_line = (f"The map lists {total} capabilities: {c['3a']} in 3a, {c['3b']} in 3b, {c['3c']} in 3c "
                  f"and {c['later']} later concepts.")
    flows = [
        ("A request during canary", flow_canary(), 760,
         "The route map finds the capability, the cohort map sends the request to its primary side, and a shadow copy feeds parity. This is 3b."),
        ("A fenced rollback", flow_rollback(), 760,
         "The rollback reuses the cutover fence sequence in the reverse direction. The executor performs both writes to the old system. This is 3c."),
        ("Adding an adapter for an unknown protocol", flow_adapter(), 760,
         "Specify writes the adapter, a person approves it, and the router loads it for one migration. This is a later concept."),
    ]

    h = ['<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">',
         '<meta name="viewport" content="width=device-width, initial-scale=1">',
         '<title>Migration router: conceptual architecture</title>',
         '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
         '<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&family=JetBrains+Mono&display=swap" rel="stylesheet">',
         f"<style>{CSS}</style></head><body><main>",
         "<h1>Migration router: conceptual architecture</h1>",
         f"<p>{esc(INTRO)}</p>",
         "<h2>Architecture</h2>",
         fig(main_diagram(), 980, MAIN_CAP),
         "<h3>Rulings the architecture follows</h3><ul>"]
    h += [f"<li>{esc(r)}</li>" for r in RULINGS]
    h.append("</ul>")
    h.append("<h2>Capabilities</h2>")
    h.append(f"<p>{esc(count_line)}</p>")
    for plane, items in CAPS:
        h.append(f"<h3>{esc(plane)}</h3><table><thead><tr><th>Capability</th><th>Release</th><th>What it does</th></tr></thead><tbody>")
        for n, r, s in items:
            h.append(f'<tr><td class="n">{esc(n)}</td><td class="r"><span class="tag t{r}">{esc(REL_NAME[r])}</span></td><td>{esc(s)}</td></tr>')
        h.append("</tbody></table>")
    h.append("<h2>Flows</h2>")
    for t, s, mw, cap in flows:
        h.append(f"<h3>{esc(t)}</h3>")
        h.append(fig(s, mw, cap))
    h.append("<h2>Open for R&amp;D</h2>")
    h.append("<p>These architectural decisions shape the router and are written for the engineers who will own them in "
             "<code>concepts/decisions-rd.md</code>.</p><ul>")
    h += [f"<li><code>{a}</code> {esc(t)}</li>" for a, t in OPEN]
    h.append("</ul></main></body></html>")
    (OUT / "architecture.html").write_text("".join(h), encoding="utf-8")
    (OUT / "architecture.svg").write_text(main_diagram(standalone=True), encoding="utf-8")

    md = ["# Migration router: conceptual architecture", "", INTRO, "", "## Architecture", "",
          "![Main diagram](architecture.svg)", "", MAIN_CAP, "", "### Rulings the architecture follows", ""]
    md += [f"- {r}" for r in RULINGS]
    md += ["", "## Capabilities", "", count_line, ""]
    for plane, items in CAPS:
        md += [f"### {plane}", "", "| Capability | Release | What it does |", "|---|---|---|"]
        md += [f"| {n} | {REL_NAME[r]} | {s} |" for n, r, s in items]
        md.append("")
    md += ["## Flows", ""]
    for t, _, _, cap in flows:
        md += [f"### {t}", "", cap, ""]
    md += ["## Open for R&D", "",
           "These architectural decisions shape the router and are written for the engineers who will own them in `concepts/decisions-rd.md`.", ""]
    md += [f"- `{a}` {t}" for a, t in OPEN]
    (OUT / "architecture.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print(count_line)


if __name__ == "__main__":
    build()
