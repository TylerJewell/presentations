# Public Comparison Page — Authoring Guide

Rules for building `comparisons/compare-<rival>.html` pages, derived from the approved
reference page `comparisons/compare-langchain.html`. Every new page must follow these.

**Folders:** `battlecards/` holds the sales-rep collateral (dense, internal). `comparisons/`
holds the public website pages (this guide). Keep them separate.

The public comparison page is NOT the sales battlecard. The battlecard
(`battlecards/battlecard-<rival>.md/.html/.pdf`) arms a rep in a live deal — dense,
exhaustive, adversarial, sourced. The public page is read by the prospect alone. It
wins by being **confident, fair, and contrast-driven**, never by cataloguing a rival's
faults. Mine the battlecard for verified facts; strip everything that reads as ammo.

---

## 1. The spine (do this first)

Every page argues **one** category difference, and every section is a facet of it.
Before writing, name the rival's true category and Akka's, then write the spine as the
hero headline: **"<Rival> is a <category>. Akka is a platform."**

- Frameworks/libraries (LangChain, LlamaIndex, CrewAI, PydanticAI, Vercel AI SDK) → *framework vs. platform*.
- Durable-execution / workflow engines (Temporal, Orkes/Conductor) → *orchestration engine vs. full agentic platform*.
- Automation tools (n8n) → *automation tool vs. agentic platform*.
- Cloud/model suites (AWS Bedrock, Azure AI Foundry, Google Gemini Enterprise, Databricks, NVIDIA, Salesforce Agentforce) → *cloud-locked building blocks vs. portable, operated, governed platform*.

Do not list ten unrelated advantages. If a point doesn't serve the spine, cut it.

---

## 2. Section order (fixed — 7 sections)

1. **Hero** — category contrast. Eyebrow `Compare — Akka vs. <Rival>`; headline is the spine with Akka's half in `.accent`; lede opens with ONE memorable thesis line, then generalizes the you-own-it / vendor-owns-it split. (LangChain's line: *"LangChain is the fastest path to a prototype and the slowest path to production."* — craft the rival's equivalent.)
2. **`<Rival> vs. Akka`** — two `.vcard`s side by side. Each: mono `.vlabel` (`<Rival> — <Category>` / `Akka — Platform`), an `<h3>`, and **two prose paragraphs**. Covers what you get, who operates it, who owns the SLA — as sentences, not a list.
3. **Head to head** — the `.maptable`. Eyebrow `Head to head`; h2 `Line by line: who owns production.` Columns: `Dimension` / `With <Rival>` / `With Akka`. Six rows: Availability, State & memory, Governance, Runtime track record, Infrastructure cost, Portability. Akka cell opens with a bold clause; rival cell is factual, never snide.
4. **Governance — "Observe, or enforce."** Akka's strongest differentiator; keep on every page. Section lede states who writes the policy and when it acts. Two `.vcard`s (rival = Observe / after the fact / detect & alert; Akka = Enforce / before the action / block & escalate), two prose paragraphs each. Akka side must carry: risk/compliance define policies **independently of the agents in a separate versioned lifecycle, no developer code**; runtime enforces inline — human-in-the-loop approvals, human-on-the-loop halt switches, sanitizers, guardrails, evaluations, testing gates, simulations — before the action; every call auto-traced into **petabyte-scale tamper-evident storage**; **continuous production evaluations run co-resident with the agents** on live trace data.
5. **Choosing between them** — h2 `Pick for where you are.` Two `.vcard`s: `Choose the <category> when` / `Choose the platform when`, one honest prose paragraph each. This section **concedes real cases to the rival** — it is what makes the page read as fair, not a hit piece. Keep it.
6. **Proof** — the single deliberately one-sided section. Eyebrow `Proof`; h2 `Akka is proven in production.`; lede `A sample of agentic and real-time systems on Akka Platform:`. The fixed 5-card `.proofbar` (below), identical on every page.
7. **Close** — h2 restates the spine (`Build on a platform, not a framework.`), one lede sentence, single `.cta` → `https://akka.io/contact` (`Talk to Akka →`).

---

## 3. The contrast rule (non-negotiable)

- **Every section is a two-sided contrast.** A number appears only opposite the rival's counterpart (99.5%/~44 hrs vs. 99.9999%/~31 sec; external checkpoint vs. 4 ms in-memory). **Never blurt a standalone Akka stat.**
- **Proof is the ONLY allowed one-sided section**, and it is titled plainly as evidence.
- If you can't state the rival's side of a row, the row doesn't belong on the page.

---

## 4. Language rules (see also memory: feedback_public_comparison_language)

**Banned words / phrasings** — never use:
- "AXIS", "the production axis", "platform side"
- "the contrast turns on ___", "The deeper difference is ___", and any essayistic setup that narrates the comparison instead of stating the point.
- "and it does that well", "done well", and other sycophantic filler that pats the rival on the head. Credit a rival only with a concrete factual capability, never with praise-for-its-own-sake.

**Never over-promote the competition.** Describe a rival by what it *does*, factually and neutrally — never how good it is. Banned superlatives/praise: "best-in-class", "excellent", "world-class", "powerful", "great", "does that well", and the like. Say "Temporal is an engine for durably running workflows," not "a best-in-class engine." The contrast carries the argument; extra credit to the rival only weakens it. (§5 still concedes real use cases to the rival — but as neutral fit statements, not praise.)

**Prose, not bullets.** Never write `<b>Label</b> fragment` bullet lists inside cards — that is the AI tell. Use full, plain, layman's sentences. The `.maptable` matrix is the only list-like structure allowed.

**Positioning.** Rival and Akka are different products, not the same thing. Never imply Akka runs/hosts the rival's agents; never say "Same agent." Frame as category contrast.

**No migration/coexistence/skill-transfer framing.** There is no migration path and Akka does not run the rival's work. Banned: "keep your agent patterns", "carry over from <Rival>", "adopted incrementally, service by service", "run alongside your existing <Rival>". The close states the choice and invites a conversation — nothing more.

**Voice.** Declarative, confident, human, plain. Say "the Akka Agentic AI Platform," never "Akka Platform." Credit the rival where fair (esp. §5). One earned thesis line per page is fine; otherwise not quippy.

**Strip from the rep battlecard — never on the public page:** GitHub issue numbers, "founded 2023 / Series B" digs, euro-denominated penalty tables, the sources column, objection Q&A, per-defect call-outs.

---

## 5. Fixed assets (copy verbatim across pages)

**Proof roster** (obey no-Dojo / no-Fluree public rules — use only these):
- Manulife — 2,000 — developers across 100 projects on one governed platform
- Tubi — 5B tok/s — real-time hyper-personalization engine
- Swiggy — 71 ms — order-assignment AI, ~50% latency reduction
- John Deere — 1,000+ — tractor sensors turned into real-time insight
- Verizon — 750% — order-processing capacity gain; 6s → 2.4s response

**Reusable Akka facts** (each must sit opposite the rival's number): 99.9999% SLA / ~31-sec yearly budget, active-active, sub-1-min RTO, zero-byte RPO; durable in-memory state 4 ms reads / sub-10 ms writes; 18 years / 100,000+ deployments; up to 90% less infrastructure, fixed annual fee; any cloud / on-prem / sovereign, portable specs, BSL.

---

## 6. Visual system & scaffolding (copy the CSS block from compare-langchain.html unchanged)

- **Design DNA** = akka.io/platform-intro, shared with the industry pages: black canvas `#000`, accent `#F5C518`, cards `#131316`, `Instrument Sans` body + `JetBrains Mono` eyebrows.
- **Components already defined:** `.eyebrow`, `.sec-head`, `.hero-headline`, `.versus`/`.vcard`(`.akka`)/`.vlabel`/`.sub`/`.vbody`, `.maptable`, `.proofbar`/`.pcard`, `.cta`, `.rv` reveal. Reuse; don't reinvent.
- **Section bands alternate** `.band--hair` (hairline top border) and `.band--panel` (`#07070C`) down the page.
- **Reveal:** keep the IntersectionObserver `.rv` script at the bottom; it is JS-driven so it works regardless of prefers-reduced-motion.

**`<head>` per page:** `<title>Akka vs. <Rival></title>`; meta description = the spine sentence; `<link rel="canonical" href="https://akka.io/compare/akka-vs-<slug>">`; favicon + fonts preconnect exactly as the reference.

**File:** `comparisons/compare-<slug>.html`. Pull verified facts from `battlecards/battlecard-<slug>.md`.

---

## 7. Index integration (pending decision)

The public compare pages are not yet linked from the root `index.html` (which lists the
rep briefs under "Competitive briefs"). When approved, add a separate "Comparisons"
section pointing at `comparisons/compare-<slug>.html`. Confirm placement with Tyler first.
